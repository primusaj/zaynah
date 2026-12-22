import * as THREE from 'three';
import type {
  BandFinishId,
  BandProfileId,
  DiamondCutId,
  EngravingFinish,
  EngravingFont,
} from '@/lib/catalog';

/**
 * Generates radial XZ coordinates for all 8 diamond cut silhouettes at unit radius.
 */
export function getCutProfile(cutId: DiamondCutId, segments = 24): Array<[number, number]> {
  const pts: Array<[number, number]> = [];

  if (cutId === 'emerald' || cutId === 'radiant' || cutId === 'asscher') {
    const sx = cutId === 'asscher' ? 1.0 : cutId === 'emerald' ? 0.85 : 0.92;
    const sz = cutId === 'asscher' ? 1.04 : cutId === 'emerald' ? 1.28 : 1.2;
    const chamfer = cutId === 'asscher' ? 0.34 : cutId === 'emerald' ? 0.24 : 0.2;
    const corners: Array<[number, number]> = [
      [sx - chamfer, sz],
      [sx, sz - chamfer],
      [sx, -(sz - chamfer)],
      [sx - chamfer, -sz],
      [-(sx - chamfer), -sz],
      [-sx, -(sz - chamfer)],
      [-sx, sz - chamfer],
      [-(sx - chamfer), sz],
    ];
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i];
      const b = corners[(i + 1) % corners.length];
      pts.push(a);
      if (cutId === 'radiant') {
        pts.push([(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5]);
      }
    }
    return pts;
  }

  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    let x = Math.cos(t);
    let z = Math.sin(t);

    if (cutId === 'oval') {
      x *= 0.84;
      z *= 1.26;
    } else if (cutId === 'cushion') {
      // Superellipse pillow silhouette
      const sx = Math.sign(x);
      const sz = Math.sign(z);
      x = sx * Math.pow(Math.abs(x), 0.72) * 0.98;
      z = sz * Math.pow(Math.abs(z), 0.72) * 1.08;
    } else if (cutId === 'pear') {
      const taper = 1 - 0.36 * Math.max(0, -z);
      x *= 0.88 * taper;
      z = z < 0 ? z * 1.4 : z * 0.98;
      z += 0.14;
    } else if (cutId === 'marquise') {
      const absSin = Math.abs(Math.sin(t));
      x = Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 0.74) * (1 - 0.72 * Math.pow(absSin, 1.85)) * 0.78;
      z = Math.sin(t) * 1.48;
    }
    pts.push([x, z]);
  }
  return pts;
}

/**
 * Builds a flat-shaded faceted diamond BufferGeometry with table, crown, girdle, and pavilion.
 */
export function createDiamondGeometry(cutId: DiamondCutId): THREE.BufferGeometry {
  const isStepCut = cutId === 'emerald' || cutId === 'asscher';
  const profile = getCutProfile(cutId, isStepCut ? 8 : cutId === 'radiant' ? 16 : 20);
  const n = profile.length;

  const crownHeight = isStepCut ? 0.25 : 0.31;
  const girdleHalf = 0.036;
  const pavilionDepth = isStepCut ? 0.58 : 0.65;

  const tableScale = isStepCut ? 0.66 : 0.56;
  const midCrownScale = isStepCut ? 0.84 : 0.8;
  const midCrownY = crownHeight * 0.55;

  const midPavScale = isStepCut ? 0.54 : 0.44;
  const midPavY = -pavilionDepth * 0.55;

  const positions: number[] = [];
  const uvs: number[] = [];

  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number]
  ) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    // Simple planar projection UVs so salt-and-pepper inclusions map seamlessly
    uvs.push(
      a[0] * 0.36 + 0.5,
      a[2] * 0.36 + 0.5,
      b[0] * 0.36 + 0.5,
      b[2] * 0.36 + 0.5,
      c[0] * 0.36 + 0.5,
      c[2] * 0.36 + 0.5
    );
  };

  let cx = 0;
  let cz = 0;
  for (const [x, z] of profile) {
    cx += x;
    cz += z;
  }
  cx /= n;
  cz /= n;

  const pt = (i: number, scale: number, y: number): [number, number, number] => {
    const [px, pz] = profile[(i + n) % n];
    return [cx + (px - cx) * scale, y, cz + (pz - cz) * scale];
  };

  const tableCenter: [number, number, number] = [cx, crownHeight, cz];
  const culet: [number, number, number] = [cx, -pavilionDepth, cz];

  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    pushTri(tableCenter, pt(next, tableScale, crownHeight), pt(i, tableScale, crownHeight));

    const rMid = !isStepCut && i % 2 === 1 ? midCrownScale * 0.96 : midCrownScale;
    pushTri(pt(i, tableScale, crownHeight), pt(next, tableScale, crownHeight), pt(next, rMid, midCrownY));
    pushTri(pt(i, tableScale, crownHeight), pt(next, rMid, midCrownY), pt(i, midCrownScale, midCrownY));

    pushTri(pt(i, midCrownScale, midCrownY), pt(next, midCrownScale, midCrownY), pt(next, 1.0, girdleHalf));
    pushTri(pt(i, midCrownScale, midCrownY), pt(next, 1.0, girdleHalf), pt(i, 1.0, girdleHalf));

    pushTri(pt(i, 1.0, girdleHalf), pt(next, 1.0, girdleHalf), pt(next, 1.0, -girdleHalf));
    pushTri(pt(i, 1.0, girdleHalf), pt(next, 1.0, -girdleHalf), pt(i, 1.0, -girdleHalf));

    pushTri(pt(i, 1.0, -girdleHalf), pt(next, 1.0, -girdleHalf), pt(next, midPavScale, midPavY));
    pushTri(pt(i, 1.0, -girdleHalf), pt(next, midPavScale, midPavY), pt(i, midPavScale, midPavY));

    pushTri(pt(i, midPavScale, midPavY), pt(next, midPavScale, midPavY), culet);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

/**
 * Procedural metallic surface bump/roughness map for Satin Brushed & Hammered finishes.
 */
export function createMetalFinishTexture(finish: BandFinishId): THREE.CanvasTexture | null {
  if (finish === 'high-polish') return null;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (finish === 'satin-brushed') {
    ctx.fillStyle = '#888888';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const shade = 112 + Math.floor(Math.sin(y * 0.9) * 14 + (Math.random() - 0.5) * 38);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  } else {
    // Hammered artisan facets
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 320; i++) {
      const rx = ((i * 73) % size);
      const ry = ((i * 139) % size);
      const rad = 14 + (i % 16);
      const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, rad);
      g.addColorStop(0, 'rgba(30,30,30,0.58)');
      g.addColorStop(0.75, 'rgba(130,130,130,0.2)');
      g.addColorStop(1, 'rgba(220,220,220,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(finish === 'hammered' ? 3 : 2, finish === 'hammered' ? 2 : 1);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural speckled inclusion texture for Salt & Pepper galaxy diamonds.
 */
export function createSaltPepperTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size * 0.45, size * 0.45, 20, size / 2, size / 2, size * 0.55);
    grad.addColorStop(0, '#c8cacb');
    grad.addColorStop(0.55, '#8a8d8e');
    grad.addColorStop(1, '#4c4e50');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 650; i++) {
      const x = ((i * 197 + 31) % size);
      const y = ((i * 311 + 83) % size);
      const r = 1 + (i % 6) * 0.85;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(245,245,246,0.5)' : 'rgba(18,18,20,0.68)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a smooth comfort-fit, knife-edge, or architectural flat cigar band.
 */
export function createProfiledBandGeometry(
  innerRadius: number,
  width: number,
  thickness: number,
  profileType: BandProfileId
): THREE.LatheGeometry {
  const profile: THREE.Vector2[] = [];
  const halfW = width * 0.5;
  const outerR = innerRadius + thickness;

  if (profileType === 'knife-edge') {
    const midR = innerRadius + thickness * 0.35;
    const pts: Array<[number, number]> = [
      [innerRadius, -halfW * 0.72],
      [innerRadius + thickness * 0.14, -halfW],
      [midR, -halfW],
      [outerR + 0.035, 0],
      [midR, halfW],
      [innerRadius + thickness * 0.14, halfW],
      [innerRadius, halfW * 0.72],
      [innerRadius - 0.015, 0],
      [innerRadius, -halfW * 0.72],
    ];
    pts.forEach(([r, y]) => profile.push(new THREE.Vector2(r, y)));
  } else if (profileType === 'flat-cigar') {
    const bev = Math.min(0.055, thickness * 0.25);
    const pts: Array<[number, number]> = [
      [innerRadius, -halfW + bev],
      [innerRadius + bev, -halfW],
      [outerR - bev, -halfW],
      [outerR, -halfW + bev],
      [outerR, halfW - bev],
      [outerR - bev, halfW],
      [innerRadius + bev, halfW],
      [innerRadius, halfW - bev],
      [innerRadius, -halfW + bev],
    ];
    pts.forEach(([r, y]) => profile.push(new THREE.Vector2(r, y)));
  } else {
    const steps = 22;
    const midR = innerRadius + thickness * 0.5;
    const halfT = thickness * 0.5;
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const r = cos >= 0 ? midR + Math.pow(cos, 0.85) * halfT : midR - Math.pow(-cos, 1.08) * halfT;
      profile.push(new THREE.Vector2(Math.min(outerR, Math.max(innerRadius, r)), sin * halfW));
    }
  }

  const geo = new THREE.LatheGeometry(profile, 80);
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an engraving CanvasTexture for either inner band messages or outer monograms.
 */
export function createBandEngravingTexture(
  text: string,
  font: EngravingFont,
  finish: EngravingFinish,
  maxAnisotropy: number,
  isOuterMonogram = false
): THREE.CanvasTexture {
  const width = isOuterMonogram ? 1024 : 2048;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    const display = text.trim();
    if (display.length > 0) {
      const renderedText = font === 'classic-caps' || isOuterMonogram ? display.toUpperCase() : display;
      const fontSpec = isOuterMonogram
        ? '400 132px "EB Garamond", Georgia, serif'
        : font === 'script'
          ? 'italic 500 92px "EB Garamond", Georgia, serif'
          : font === 'classic-caps'
            ? '500 68px "Open Sans", sans-serif'
            : '400 84px "EB Garamond", Georgia, serif';

      ctx.font = fontSpec;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cx = width / 2;
      const cy = height / 2;

      if (finish === 'gold-leaf') {
        ctx.fillStyle = 'rgba(42, 30, 12, 0.45)';
        ctx.fillText(renderedText, cx + 2, cy + 2);
        ctx.fillStyle = 'rgba(248, 218, 140, 0.96)';
      } else if (finish === 'deep-etch') {
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.fillText(renderedText, cx - 2, cy - 2);
        ctx.fillStyle = 'rgba(52, 46, 40, 0.8)';
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillText(renderedText, cx + 2, cy + 2);
        ctx.fillStyle = 'rgba(20, 18, 15, 0.92)';
      }

      ctx.fillText(renderedText, cx, cy);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

export function createGirdleInscriptionTexture(
  text: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 2048;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    const clean = (text.trim() || 'GIA · SORELL').toUpperCase();
    ctx.fillStyle = 'rgba(235, 240, 248, 0.24)';
    ctx.fillRect(0, 0, width, height);
    ctx.font = '600 48px "Open Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(20, 22, 26, 0.92)';
    ctx.fillText(clean, width * 0.25, height * 0.5);
    ctx.fillText(clean, width * 0.75, height * 0.5);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createGirdleRibbonGeometry(cutId: DiamondCutId, height = 0.072): THREE.BufferGeometry {
  const profile = getCutProfile(cutId, cutId === 'emerald' || cutId === 'asscher' ? 8 : 32);
  const n = profile.length;
  const scale = 1.015;
  const halfH = height * 0.5;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= n; i++) {
    const [x, z] = profile[i % n];
    const u = i / n;
    positions.push(x * scale, halfH, z * scale, x * scale, -halfH, z * scale);
    uvs.push(u, 1, u, 0);
  }
  for (let i = 0; i < n; i++) {
    const a = i * 2;
    indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createBezelCollarGeometry(cutId: DiamondCutId): THREE.ExtrudeGeometry {
  const outerProfile = getCutProfile(cutId, cutId === 'emerald' || cutId === 'asscher' ? 8 : 32);
  const shape = new THREE.Shape();
  outerProfile.forEach(([x, z], idx) => {
    const px = x * 1.15;
    const py = z * 1.15;
    if (idx === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();

  const hole = new THREE.Path();
  for (let i = outerProfile.length - 1; i >= 0; i--) {
    const [x, z] = outerProfile[i];
    const px = x * 0.96;
    const py = z * 0.96;
    if (i === outerProfile.length - 1) hole.moveTo(px, py);
    else hole.lineTo(px, py);
  }
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, 0.065, 0);
  geo.computeVertexNormals();
  return geo;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(24, 21, 16, 0.36)');
    grad.addColorStop(0.55, 'rgba(24, 21, 16, 0.14)');
    grad.addColorStop(1, 'rgba(24, 21, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
