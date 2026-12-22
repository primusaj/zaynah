'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { Camera, ChevronDown, ChevronUp, RotateCcw, Search, Sparkles } from 'lucide-react';
import {
  GEMSTONES,
  METALS,
  type RingConfiguration,
} from '@/lib/catalog';
import {
  createBandEngravingTexture,
  createBezelCollarGeometry,
  createContactShadowTexture,
  createDiamondGeometry,
  createGirdleInscriptionTexture,
  createGirdleRibbonGeometry,
  createMetalFinishTexture,
  createProfiledBandGeometry,
  createSaltPepperTexture,
  getCutProfile,
} from '@/lib/ring-geometry';

export type CameraPresetId = 'hero' | 'top' | 'profile' | 'engraving' | 'girdle' | 'monogram';
export type LightingMood = 'daylight' | 'candle' | 'editorial';

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { label: 'Studio', pos: [2.4, 2.0, 3.25], target: [0, 0.36, 0] },
  top: { label: 'Top', pos: [0, 4.1, 0.35], target: [0, 1.05, 0] },
  profile: { label: 'Profile', pos: [3.6, 0.6, 0.12], target: [0, 0.4, 0] },
  engraving: { label: 'Inner Band', pos: [0.05, 0.35, 2.15], target: [0, -0.78, 0] },
  monogram: { label: 'Outer Band', pos: [2.45, -0.5, 1.45], target: [0.85, -0.42, 0] },
  girdle: { label: '40× Loupe', pos: [0.55, 1.65, 1.48], target: [0, 1.45, 0] },
};

const LIGHTING_MOODS: Record<
  LightingMood,
  { label: string; bg: number; pedestal: number; keyColor: number; keyInt: number; fillColor: number; fillInt: number; exp: number }
> = {
  daylight: { label: 'Daylight', bg: 0xf4f1eb, pedestal: 0xe9e4db, keyColor: 0xfff8ec, keyInt: 2.3, fillColor: 0xe4edf8, fillInt: 1.0, exp: 1.12 },
  candle: { label: 'Warm Salon', bg: 0xebe3d5, pedestal: 0xddd2c1, keyColor: 0xffd79e, keyInt: 2.5, fillColor: 0xdcccb8, fillInt: 0.72, exp: 1.06 },
  editorial: { label: 'Dark Slate', bg: 0x1b1917, pedestal: 0x262320, keyColor: 0xfff6e8, keyInt: 2.8, fillColor: 0xaab7c7, fillInt: 0.85, exp: 1.16 },
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummy = new THREE.Object3D();

interface RingViewer3DProps {
  config: RingConfiguration;
  activePreset: CameraPresetId;
  onPresetChange: (preset: CameraPresetId) => void;
  lightingMood: LightingMood;
  onLightingChange: (mood: LightingMood) => void;
  tall?: boolean;
}

export default function RingViewer3D({
  config,
  activePreset,
  onPresetChange,
  lightingMood,
  onLightingChange,
  tall = false,
}: RingViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const configRef = useRef<RingConfiguration>(config);
  const presetRef = useRef<CameraPresetId>(activePreset);
  const moodRef = useRef<LightingMood>(lightingMood);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const rebuildRef = useRef<((next: RingConfiguration) => void) | null>(null);
  const triggerCameraRef = useRef<((preset: CameraPresetId) => void) | null>(null);
  const triggerMoodRef = useRef<((mood: LightingMood) => void) | null>(null);
  const snapshotRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    configRef.current = config;
    rebuildRef.current?.(config);
  }, [config]);

  useEffect(() => {
    presetRef.current = activePreset;
    triggerCameraRef.current?.(activePreset);
  }, [activePreset]);

  useEffect(() => {
    moodRef.current = lightingMood;
    triggerMoodRef.current?.(lightingMood);
  }, [lightingMood]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 600;
    const mood0 = LIGHTING_MOODS[moodRef.current];

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = mood0.exp;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(mood0.bg, 1);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(mood0.bg);
    scene.fog = new THREE.Fog(mood0.bg, 8.5, 19);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.08, 40);
    const initial = CAMERA_PRESETS[presetRef.current];
    camera.position.set(...initial.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initial.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.8;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.update();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0xded4c3, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(mood0.keyColor, mood0.keyInt);
    keyLight.position.set(4.5, 6.2, 4.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    const d = 2.8;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(mood0.fillColor, mood0.fillInt);
    fillLight.position.set(-4.5, 3.0, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35);
    rimLight.position.set(-1.5, 4.2, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight(0xffffff, 2.2, 4.5, 4.5);
      softboxTop.position.set(0, 5.2, 0.8);
      softboxTop.lookAt(0, 0.8, 0);
      scene.add(softboxTop);
    }

    const pedestalMat = new THREE.MeshStandardMaterial({
      color: mood0.pedestal,
      roughness: 0.84,
      metalness: 0.04,
    });
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.76, 0.24, 64), pedestalMat);
    pedestal.position.y = -1.32;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: 0xb79b6f,
      roughness: 0.34,
      metalness: 0.88,
    });
    const pedestalRing = new THREE.Mesh(new THREE.TorusGeometry(2.61, 0.012, 12, 96), brassTrimMat);
    pedestalRing.rotation.x = Math.PI / 2;
    pedestalRing.position.y = -1.2;
    scene.add(pedestalRing);

    const shadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.19;
    scene.add(contactShadow);

    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy?.() ?? 4;

    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let cameraTransitioning = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext | null;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (cameraTransitioning) {
          const lambda = isSoftwareGl ? 100 : 7.5;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, lambda, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, lambda, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, lambda, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, lambda, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, lambda, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, lambda, delta);

          if (camera.position.distanceTo(_targetPos) < 0.01 && controls.target.distanceTo(_targetLook) < 0.01) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            cameraTransitioning = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('start', () => {
      cameraTransitioning = false;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    function disposeGroupChildren(group: THREE.Group) {
      while (group.children.length > 0) {
        const obj = group.children[0];
        group.remove(obj);
        obj.traverse((child) => {
          if (child instanceof THREE.Mesh || child instanceof THREE.InstancedMesh) {
            child.geometry.dispose();
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => {
              if ('map' in m && m.map instanceof THREE.Texture) m.map.dispose();
              if ('bumpMap' in m && m.bumpMap instanceof THREE.Texture) m.bumpMap.dispose();
              m.dispose();
            });
          }
        });
      }
    }

    function buildRing(cfg: RingConfiguration) {
      disposeGroupChildren(ringGroup);

      const bandMetalOpt = METALS.find((m) => m.id === cfg.metalId) ?? METALS[0];
      const prongMetalOpt = METALS.find((m) => m.id === cfg.prongMetalId) ?? bandMetalOpt;
      const gemOpt = GEMSTONES.find((g) => g.id === cfg.gemstone) ?? GEMSTONES[0];

      const innerRadius = 0.94;
      const bandThickness = 0.21;
      const bandWidth = 0.18 + (cfg.bandWidthMm - 1.5) * 0.16;
      const stoneScale = 0.34 + (cfg.carat - 0.75) * 0.115;

      const finishTex = createMetalFinishTexture(cfg.bandFinish);
      const bandRoughness =
        cfg.bandFinish === 'satin-brushed'
          ? Math.max(0.32, bandMetalOpt.roughness + 0.2)
          : cfg.bandFinish === 'hammered'
            ? Math.max(0.26, bandMetalOpt.roughness + 0.14)
            : bandMetalOpt.roughness;

      // Primary Band Material (reacts unmistakably to Finish + Metal!)
      const bandMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(bandMetalOpt.hex),
        metalness: bandMetalOpt.metalness,
        roughness: bandRoughness,
        bumpMap: finishTex ?? undefined,
        bumpScale: cfg.bandFinish === 'hammered' ? 0.025 : cfg.bandFinish === 'satin-brushed' ? 0.008 : 0,
        clearcoat: cfg.bandFinish === 'high-polish' ? 0.5 : 0.1,
        clearcoatRoughness: cfg.bandFinish === 'high-polish' ? 0.06 : 0.35,
        anisotropy: cfg.bandFinish === 'satin-brushed' ? 0.75 : 0.2,
        envMapIntensity: 1.35,
      });

      // Independent Two-Tone Prong / Head Material
      const headMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(prongMetalOpt.hex),
        metalness: prongMetalOpt.metalness,
        roughness: prongMetalOpt.roughness,
        clearcoat: 0.45,
        envMapIntensity: 1.4,
      });

      // Gemstone / Fancy Diamond Material
      const saltTex = cfg.gemstone === 'salt-pepper' ? createSaltPepperTexture() : null;
      const stoneMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(gemOpt.color),
        map: saltTex ?? undefined,
        attenuationColor: new THREE.Color(gemOpt.attenuation),
        attenuationDistance: 1.2,
        metalness: cfg.gemstone === 'salt-pepper' ? 0.15 : isSoftwareGl ? 0.16 : 0.04,
        roughness: gemOpt.roughness,
        flatShading: true,
        ior: gemOpt.ior,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        iridescence: cfg.gemstone === 'white-diamond' ? 0.88 : 0.45,
        iridescenceIOR: 1.85,
        iridescenceThicknessRange: [180, 480],
        transmission: isSoftwareGl ? 0 : gemOpt.transmission,
        thickness: 1.25,
        transparent: true,
        opacity: isSoftwareGl ? (cfg.gemstone === 'salt-pepper' ? 0.96 : 0.88) : 1.0,
        envMapIntensity: 2.25,
      });

      // 1. Primary Shank (or Twin Split-Shank Rails!)
      if (cfg.settingId === 'split-shank') {
        [-1, 1].forEach((offsetSign) => {
          const railGeo = createProfiledBandGeometry(innerRadius, bandWidth * 0.42, bandThickness * 0.96, cfg.bandProfile);
          const railMesh = new THREE.Mesh(railGeo, bandMat);
          railMesh.position.z = offsetSign * bandWidth * 0.34;
          railMesh.castShadow = true;
          railMesh.receiveShadow = true;
          ringGroup.add(railMesh);
        });
        // Join at base with solid comfort bridge
        const joinGeo = createProfiledBandGeometry(innerRadius, bandWidth * 0.92, bandThickness, cfg.bandProfile);
        const joinMesh = new THREE.Mesh(joinGeo, bandMat);
        joinMesh.scale.set(1, 0.52, 1);
        joinMesh.position.y = -0.45;
        ringGroup.add(joinMesh);
      } else {
        const bandGeo = createProfiledBandGeometry(innerRadius, bandWidth, bandThickness, cfg.bandProfile);
        const bandMesh = new THREE.Mesh(bandGeo, bandMat);
        bandMesh.castShadow = true;
        bandMesh.receiveShadow = true;
        ringGroup.add(bandMesh);
      }

      // 2. Inner Band Laser Engraving Strip
      const engravingTex = createBandEngravingTexture(
        cfg.engraving.bandText,
        cfg.engraving.bandFont,
        cfg.engraving.bandFinish,
        maxAnisotropy,
        false
      );
      const engMat = new THREE.MeshBasicMaterial({
        map: engravingTex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      const arcRadius = innerRadius - 0.004;
      const arcSpan = Math.PI * 0.62;
      const stripPos: number[] = [];
      const stripUvs: number[] = [];
      const stripIdx: number[] = [];
      const hw = bandWidth * 0.34;
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const theta = -Math.PI * 0.5 - arcSpan * 0.5 + u * arcSpan;
        const x = Math.cos(theta) * arcRadius;
        const y = Math.sin(theta) * arcRadius;
        stripPos.push(x, y, -hw, x, y, hw);
        stripUvs.push(u, 1, u, 0);
      }
      for (let i = 0; i < 40; i++) {
        const a = i * 2;
        stripIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const stripGeo = new THREE.BufferGeometry();
      stripGeo.setAttribute('position', new THREE.Float32BufferAttribute(stripPos, 3));
      stripGeo.setAttribute('uv', new THREE.Float32BufferAttribute(stripUvs, 2));
      stripGeo.setIndex(stripIdx);
      stripGeo.computeVertexNormals();
      ringGroup.add(new THREE.Mesh(stripGeo, engMat));

      // 3. Optional Outer Band Monogram Crest (like Aaryah E.M. cigar band!)
      if (cfg.engraving.outerMonogram.trim().length > 0) {
        const monoTex = createBandEngravingTexture(
          cfg.engraving.outerMonogram,
          cfg.engraving.bandFont,
          cfg.engraving.bandFinish,
          maxAnisotropy,
          true
        );
        const monoMat = new THREE.MeshBasicMaterial({
          map: monoTex,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        });
        const outerR = innerRadius + bandThickness + 0.005;
        const mPos: number[] = [];
        const mUvs: number[] = [];
        const mIdx: number[] = [];
        const mSpan = Math.PI * 0.28;
        const mHalfW = bandWidth * 0.4;
        for (let i = 0; i <= 24; i++) {
          const u = i / 24;
          const theta = -0.35 - mSpan * 0.5 + u * mSpan;
          const x = Math.cos(theta) * outerR;
          const y = Math.sin(theta) * outerR;
          mPos.push(x, y, -mHalfW, x, y, mHalfW);
          mUvs.push(u, 1, u, 0);
        }
        for (let i = 0; i < 24; i++) {
          const a = i * 2;
          mIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
        }
        const monoGeo = new THREE.BufferGeometry();
        monoGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPos, 3));
        monoGeo.setAttribute('uv', new THREE.Float32BufferAttribute(mUvs, 2));
        monoGeo.setIndex(mIdx);
        monoGeo.computeVertexNormals();
        ringGroup.add(new THREE.Mesh(monoGeo, monoMat));
      }

      // 4. Center Stone Head Sub-Group (rotates 90° smoothly for East-West!)
      const headBaseY = innerRadius + bandThickness - 0.01;
      const stoneCenterY = headBaseY + stoneScale * 0.72 + (cfg.settingId === 'cathedral' ? 0.08 : 0.02);

      const headGroup = new THREE.Group();
      headGroup.position.y = stoneCenterY;
      headGroup.rotation.y = cfg.orientation === 'east-west' ? Math.PI / 2 : 0;
      ringGroup.add(headGroup);

      // Gallery Collar
      const collarGeo = new THREE.TorusGeometry(stoneScale * 0.56, 0.042, 16, 48);
      collarGeo.rotateX(Math.PI / 2);
      const collarMesh = new THREE.Mesh(collarGeo, headMat);
      collarMesh.position.y = -(stoneCenterY - (headBaseY + 0.09));
      headGroup.add(collarMesh);

      // Center Diamond / Gemstone
      const diamondGeo = createDiamondGeometry(cfg.cutId);
      const diamondMesh = new THREE.Mesh(diamondGeo, stoneMat);
      diamondMesh.scale.setScalar(stoneScale);
      diamondMesh.castShadow = true;
      headGroup.add(diamondMesh);

      // Laser Girdle Inscription Ribbon
      const girdleTex = createGirdleInscriptionTexture(cfg.engraving.diamondInscription, maxAnisotropy);
      const girdleGeo = createGirdleRibbonGeometry(cfg.cutId, 0.074);
      const girdleMat = new THREE.MeshBasicMaterial({
        map: girdleTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      const girdleMesh = new THREE.Mesh(girdleGeo, girdleMat);
      girdleMesh.scale.setScalar(stoneScale);
      headGroup.add(girdleMesh);

      // Optional Hidden Halo (16 sparkling diamonds encircling under the girdle!)
      if (cfg.hiddenHalo) {
        const haloProfile = getCutProfile(cfg.cutId, 16);
        const haloCount = haloProfile.length;
        const haloGeo = createDiamondGeometry('round');
        const haloDiamondMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          metalness: 0.2,
          roughness: 0.03,
          flatShading: true,
          clearcoat: 1,
          envMapIntensity: 2.2,
        });
        const haloInst = new THREE.InstancedMesh(haloGeo, haloDiamondMat, haloCount);
        haloProfile.forEach(([px, pz], idx) => {
          _dummy.position.set(px * stoneScale * 0.92, -stoneScale * 0.28, pz * stoneScale * 0.92);
          _dummy.rotation.set(Math.PI * 0.48, Math.atan2(px, pz), 0);
          _dummy.scale.setScalar(stoneScale * 0.14);
          _dummy.updateMatrix();
          haloInst.setMatrixAt(idx, _dummy.matrix);
        });
        haloInst.instanceMatrix.needsUpdate = true;
        haloInst.computeBoundingSphere();
        headGroup.add(haloInst);
      }

      // Setting Prongs or Contoured Bezel Collar
      if (cfg.settingId === 'bezel') {
        const bezelGeo = createBezelCollarGeometry(cfg.cutId);
        const bezelMesh = new THREE.Mesh(bezelGeo, headMat);
        bezelMesh.scale.setScalar(stoneScale);
        bezelMesh.position.y = 0.03;
        bezelMesh.castShadow = true;
        headGroup.add(bezelMesh);
      } else {
        const prongProfile = getCutProfile(cfg.cutId, 16);
        const prongIndices =
          cfg.settingId === 'cathedral'
            ? [0, 2, 5, 8, 10, 13]
            : cfg.cutId === 'emerald' || cfg.cutId === 'radiant' || cfg.cutId === 'asscher'
              ? [1, 5, 9, 13].map((i) => i % prongProfile.length)
              : [2, 6, 10, 14].map((i) => i % prongProfile.length);

        prongIndices.forEach((idx) => {
          const [px, pz] = prongProfile[idx % prongProfile.length];
          const pCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(px * stoneScale * 0.42, -(stoneCenterY - headBaseY - 0.02), pz * stoneScale * 0.42),
            new THREE.Vector3(px * stoneScale * 0.97, -stoneScale * 0.2, pz * stoneScale * 0.97),
            new THREE.Vector3(px * stoneScale * 1.04, stoneScale * 0.06, pz * stoneScale * 1.04),
            new THREE.Vector3(px * stoneScale * 0.87, stoneScale * 0.24, pz * stoneScale * 0.87),
          ]);
          const prongMesh = new THREE.Mesh(new THREE.TubeGeometry(pCurve, 16, 0.038, 10, false), headMat);
          prongMesh.castShadow = true;
          headGroup.add(prongMesh);

          const tip = new THREE.Mesh(new THREE.SphereGeometry(0.039, 10, 10), headMat);
          tip.position.set(px * stoneScale * 0.87, stoneScale * 0.24, pz * stoneScale * 0.87);
          headGroup.add(tip);
        });
      }

      if (cfg.settingId === 'cathedral') {
        [-1, 1].forEach((side) => {
          const archCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(side * 0.96, 0.56, 0),
            new THREE.Vector3(side * 0.68, 0.98, 0),
            new THREE.Vector3(side * stoneScale * 0.62, headBaseY + 0.14, 0),
          ]);
          const archMesh = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 20, 0.072, 12, false), bandMat);
          archMesh.castShadow = true;
          ringGroup.add(archMesh);
        });
      }

      if (cfg.settingId === 'pave') {
        const meleeCount = 20;
        const meleeGeo = createDiamondGeometry('round');
        const meleeMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          metalness: 0.2,
          roughness: 0.03,
          flatShading: true,
          clearcoat: 1,
          envMapIntensity: 2.2,
        });
        const meleeInst = new THREE.InstancedMesh(meleeGeo, meleeMat, meleeCount);
        const beadInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 8, 8), headMat, meleeCount * 2);

        let mIdx = 0;
        let bIdx = 0;
        const outerR = innerRadius + bandThickness - 0.004;
        for (const side of [-1, 1]) {
          for (let k = 0; k < 10; k++) {
            const angle = Math.PI * 0.5 + side * (0.28 + k * 0.095);
            const mx = Math.cos(angle) * outerR;
            const my = Math.sin(angle) * outerR;
            _dummy.position.set(mx, my, 0);
            _dummy.rotation.set(0, 0, angle - Math.PI * 0.5);
            _dummy.scale.setScalar(0.068);
            _dummy.updateMatrix();
            meleeInst.setMatrixAt(mIdx++, _dummy.matrix);

            for (const bz of [-0.06, 0.06]) {
              _dummy.position.set(mx * 1.005, my * 1.005, bz);
              _dummy.rotation.set(0, 0, 0);
              _dummy.scale.setScalar(1);
              _dummy.updateMatrix();
              beadInst.setMatrixAt(bIdx++, _dummy.matrix);
            }
          }
        }
        meleeInst.instanceMatrix.needsUpdate = true;
        meleeInst.computeBoundingSphere();
        beadInst.instanceMatrix.needsUpdate = true;
        beadInst.computeBoundingSphere();
        ringGroup.add(meleeInst);
        ringGroup.add(beadInst);
      }

      if (cfg.settingId === 'three-stone') {
        [-1, 1].forEach((side) => {
          const sx = side * (stoneScale * 1.2 + 0.16);
          const sy = stoneCenterY - 0.14;
          const sideStone = new THREE.Mesh(createDiamondGeometry('round'), stoneMat);
          sideStone.scale.setScalar(stoneScale * 0.45);
          sideStone.position.set(sx, sy, 0);
          sideStone.rotation.z = -side * 0.3;
          sideStone.castShadow = true;
          ringGroup.add(sideStone);

          const seat = new THREE.Mesh(new THREE.CylinderGeometry(stoneScale * 0.25, 0.08, 0.18, 16), headMat);
          seat.position.set(sx * 0.96, sy - 0.13, 0);
          seat.rotation.z = -side * 0.3;
          ringGroup.add(seat);
        });
      }

      const bottomY = -(innerRadius + bandThickness);
      ringGroup.position.y = -1.19 - bottomY;
      requestRender();
    }

    buildRing(configRef.current);

    if (!isSoftwareGl) renderer.compile(scene, camera);

    rebuildRef.current = (next) => buildRing(next);

    triggerCameraRef.current = (preset) => {
      const p = CAMERA_PRESETS[preset];
      const offsetY = ringGroup.position.y;
      _targetPos.set(p.pos[0], p.pos[1] + offsetY * 0.85, p.pos[2]);
      _targetLook.set(p.target[0], p.target[1] + offsetY * 0.85, p.target[2]);
      cameraTransitioning = true;
      requestRender();
    };

    triggerMoodRef.current = (mood) => {
      const m = LIGHTING_MOODS[mood];
      scene.background = new THREE.Color(m.bg);
      scene.fog = new THREE.Fog(m.bg, 8.5, 19);
      renderer.setClearColor(m.bg, 1);
      renderer.toneMappingExposure = m.exp;
      pedestalMat.color.setHex(m.pedestal);
      keyLight.color.setHex(m.keyColor);
      keyLight.intensity = m.keyInt;
      fillLight.color.setHex(m.fillColor);
      fillLight.intensity = m.fillInt;
      requestRender();
    };

    snapshotRef.current = () => {
      renderer.render(scene, camera);
      const dataUrl = renderer.domElement.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `zaynah-${configRef.current.settingId}-${configRef.current.cutId}.png`;
      link.href = dataUrl;
      link.click();
    };

    const initialOffsetY = ringGroup.position.y;
    camera.position.set(initial.pos[0], initial.pos[1] + initialOffsetY * 0.85, initial.pos[2]);
    controls.target.set(initial.target[0], initial.target[1] + initialOffsetY * 0.85, initial.target[2]);
    controls.update();

    const resizeObserver = new ResizeObserver(() => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        requestRender();
      }
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      disposeGroupChildren(ringGroup);
      pedestalMat.dispose();
      brassTrimMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  const showLoupe = activePreset === 'girdle';
  const isDark = lightingMood === 'editorial';

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#E2E6E4] bg-[#F4F6F5] ${
        tall ? 'h-[540px] lg:h-[760px]' : 'h-[480px] lg:h-[620px]'
      }`}
    >
      <div ref={mountRef} className="h-full w-full" />

      {webglUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F6F5] p-8 text-center">
          <Sparkles className="mb-3 h-7 w-7 text-[#9A7B4F]" />
          <p className="font-serif text-2xl text-[#111820]">Interactive 3D Preview</p>
          <p className="mt-2 max-w-sm text-sm text-[#525C64]">
            WebGL is unavailable in this browser context. All configurator controls remain active.
          </p>
        </div>
      )}

      {/* Top Bar: Hint + Studio Lighting Mood Switcher */}
      <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-4">
        <span
          className={`pointer-events-none text-[11px] tracking-[0.04em] ${
            isDark ? 'text-[#DDD6CA]' : 'text-[#525C64]'
          }`}
        >
          Drag to orbit · Scroll to zoom
        </span>

        <div className="flex items-center gap-1 border border-[#E5E5E5] bg-white/95 p-0.5">
          {(Object.keys(LIGHTING_MOODS) as LightingMood[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onLightingChange(m)}
              className={`px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                lightingMood === m
                  ? 'bg-[#111820] text-white'
                  : 'text-[#666666] hover:text-[#111820]'
              }`}
            >
              {LIGHTING_MOODS[m].label}
            </button>
          ))}
        </div>
      </div>

      {/* 40x Diamond Girdle Loupe Callout */}
      {showLoupe && (
        <div className="pointer-events-none absolute top-16 right-4 z-10 w-56 border border-[#E5E5E5] bg-white/95 p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7B603A]">
            <Search className="h-3.5 w-3.5" />
            <span>40× Girdle Loupe</span>
          </div>
          <div className="mt-2.5 flex h-11 items-center justify-center border border-[#E5E5E5] bg-[#F5F5F5]">
            <span className="truncate px-2 font-sans text-xs font-semibold tracking-[0.2em] text-[#111820]">
              {(config.engraving.diamondInscription.trim() || 'ZN-2026-SORA').toUpperCase()}
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-[#525C64]">
            Microscopic laser etching along the stone waist.
          </p>
        </div>
      )}

      {/* Collapsible Bottom Angle & Snapshot Dock */}
      <div className="absolute bottom-4 left-1/2 z-20 flex w-[min(680px,95%)] -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="mb-1.5 flex items-center gap-1.5 border border-[#E2E6E4] bg-[#FFFFFF]/95 px-3 py-1 text-[11px] font-medium text-[#525C64] hover:text-[#111820]"
        >
          {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          <span>{dockOpen ? 'Hide View Controls' : 'View Controls'}</span>
        </button>

        {dockOpen && (
          <div className="flex w-full flex-wrap items-center justify-center gap-1 border border-[#E2E6E4] bg-[#FFFFFF]/95 p-1.5 shadow-sm">
            {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((presetKey) => (
              <button
                key={presetKey}
                type="button"
                onClick={() => onPresetChange(presetKey)}
                className={`px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activePreset === presetKey
                    ? 'bg-[#111820] text-[#FFFFFF]'
                    : 'text-[#525C64] hover:bg-[#EEF3F1] hover:text-[#111820]'
                }`}
              >
                {CAMERA_PRESETS[presetKey].label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onPresetChange('hero')}
              aria-label="Reset camera"
              title="Reset camera"
              className="flex h-7 w-7 items-center justify-center text-[#525C64] hover:bg-[#EEF3F1] hover:text-[#111820]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => snapshotRef.current?.()}
              aria-label="Download ring snapshot"
              title="Download PNG snapshot"
              className="inline-flex h-7 items-center gap-1 border-l border-[#E2E6E4] pl-2.5 pr-2 text-[11px] font-medium text-[#111820] hover:text-[#7B603A]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save PNG</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
