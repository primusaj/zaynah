export type MetalId =
  | 'yellow-gold'
  | 'champagne-gold'
  | 'rose-gold'
  | 'platinum'
  | 'white-gold';

export type DiamondCutId =
  | 'round'
  | 'oval'
  | 'emerald'
  | 'cushion'
  | 'pear'
  | 'marquise'
  | 'radiant'
  | 'asscher';

export type SettingId =
  | 'solitaire'
  | 'cathedral'
  | 'split-shank'
  | 'pave'
  | 'bezel'
  | 'three-stone';

export type BandFinishId = 'high-polish' | 'satin-brushed' | 'hammered';
export type BandProfileId = 'comfort-dome' | 'knife-edge' | 'flat-cigar';
export type StoneOrientation = 'north-south' | 'east-west';
export type GemstoneId =
  | 'white-diamond'
  | 'champagne'
  | 'salt-pepper'
  | 'canary'
  | 'emerald-gem'
  | 'morganite';

export type DiamondColorGrade = 'D' | 'E' | 'F' | 'G' | 'H';
export type DiamondClarityGrade = 'FL' | 'VVS1' | 'VVS2' | 'VS1' | 'VS2';
export type DiamondOrigin = 'lab-grown' | 'natural';
export type EngravingFont = 'garamond' | 'script' | 'classic-caps';
export type EngravingFinish = 'laser-dark' | 'deep-etch' | 'gold-leaf';

export type CollectionSlug =
  | 'bridal'
  | 'fine-jewelry'
  | 'loose-natural-diamonds'
  | 'new-in'
  | 'engagement-rings'
  | 'ready-to-ship'
  | 'wedding-bands'
  | 'mens-bands'
  | 'pinky-rings'
  | 'handchains'
  | 'bracelets-anklets'
  | 'chains'
  | 'charms-medallions'
  | 'earrings'
  | 'necklaces'
  | 'rings'
  | 'high-jewelry'
  | 'personalizable'
  | 'diamond-vault'
  | 'past-bespoke'
  | 'bridal-edit'
  | 'signature-pinky';

export interface MetalOption {
  id: MetalId;
  label: string;
  shortLabel: string;
  karat: string;
  hex: string;
  sheenHex: string;
  roughness: number;
  metalness: number;
  priceDelta: number;
}

export interface GemstoneOption {
  id: GemstoneId;
  label: string;
  subtitle: string;
  color: string;
  attenuation: string;
  priceMultiplier: number;
  ior: number;
  transmission: number;
  roughness: number;
  swatchHex: string;
}

export interface DiamondCutOption {
  id: DiamondCutId;
  label: string;
  ratio: string;
  description: string;
  baseMultiplier: number;
}

export interface RingSettingOption {
  id: SettingId;
  label: string;
  subtitle: string;
  basePrice: number;
  defaultBandWidthMm: number;
  prongCount: 0 | 4 | 6;
}

export interface VaultStonePreset {
  id: string;
  name: string;
  originNote: string;
  cutId: DiamondCutId;
  gemstone: GemstoneId;
  carat: number;
  orientation: StoneOrientation;
  colorGrade: DiamondColorGrade;
  clarityGrade: DiamondClarityGrade;
  origin: DiamondOrigin;
  badge: string;
}

export interface EngravingConfig {
  bandText: string;
  bandFont: EngravingFont;
  bandFinish: EngravingFinish;
  outerMonogram: string;
  diamondInscription: string;
}

export interface RingConfiguration {
  settingId: SettingId;
  metalId: MetalId;
  prongMetalId: MetalId;
  bandFinish: BandFinishId;
  bandProfile: BandProfileId;
  bandWidthMm: number;
  hiddenHalo: boolean;
  cutId: DiamondCutId;
  orientation: StoneOrientation;
  gemstone: GemstoneId;
  carat: number;
  colorGrade: DiamondColorGrade;
  clarityGrade: DiamondClarityGrade;
  origin: DiamondOrigin;
  ringSize: string;
  engraving: EngravingConfig;
}

export interface SavedDesign {
  id: string;
  name: string;
  savedAt: string;
  totalUsd: number;
  config: RingConfiguration;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  group: 'Bridal' | 'Fine Jewelry' | 'Bespoke & Edits';
  subtitle: string;
  description: string;
  curatorNote: string;
  image: string;
  alt: string;
  itemCountLabel: string;
}

export interface JewelryProduct {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Engagement'
    | 'Pinky Rings'
    | 'Wedding Bands'
    | "Men's Bands"
    | 'Handchains'
    | 'Bracelets + Anklets'
    | 'Earrings'
    | 'Necklaces'
    | 'Chains'
    | 'Charms + Medallions'
    | 'Rings'
    | 'High Jewelry'
    | 'Vault';
  collectionSlug: CollectionSlug;
  tags: CollectionSlug[];
  collection: string;
  price: number;
  availability: 'Ready to Ship' | 'Made to Order';
  shipWindow: 'Ships in Under 5 Days' | 'Made in 2–3 Weeks' | 'Bespoke · 6–8 Weeks';
  image: string;
  alt: string;
  summary: string;
  specs: string[];
  metals: MetalId[];
  defaultMetal: MetalId;
  engravable?: boolean;
  isNew?: boolean;
  customizable?: Partial<RingConfiguration>;
}

export interface JournalStory {
  id: string;
  slug: string;
  kicker: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  image: string;
  body: string[];
}

export interface CartItem {
  id: string;
  kind: 'ready-to-wear' | 'bespoke-ring';
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  metalId: MetalId;
  ringSize: string;
  productId?: string;
  ringConfig?: RingConfiguration;
}

export const METALS: MetalOption[] = [
  { id: 'yellow-gold', label: '18k Yellow Gold', shortLabel: 'Yellow Gold', karat: '750', hex: '#DFBA73', sheenHex: '#F3DA9E', roughness: 0.14, metalness: 0.98, priceDelta: 0 },
  { id: 'champagne-gold', label: '18k Champagne Gold', shortLabel: 'Champagne Gold', karat: '750', hex: '#D4C3A3', sheenHex: '#E8DEC7', roughness: 0.16, metalness: 0.96, priceDelta: 120 },
  { id: 'rose-gold', label: '18k Rose Gold', shortLabel: 'Rose Gold', karat: '750', hex: '#D9A08B', sheenHex: '#EBC2B2', roughness: 0.15, metalness: 0.97, priceDelta: 50 },
  { id: 'platinum', label: 'Platinum 950', shortLabel: 'Platinum', karat: '950', hex: '#D9DDE0', sheenHex: '#F4F6F8', roughness: 0.12, metalness: 0.99, priceDelta: 350 },
  { id: 'white-gold', label: '14k White Gold', shortLabel: 'White Gold', karat: '585', hex: '#D5D2CA', sheenHex: '#F0EDE7', roughness: 0.16, metalness: 0.96, priceDelta: -150 },
];

export const GEMSTONES: GemstoneOption[] = [
  { id: 'white-diamond', label: 'White Diamond', subtitle: 'Pure colorless refraction', color: '#FFFFFF', attenuation: '#F4F8FF', priceMultiplier: 1.0, ior: 2.417, transmission: 0.94, roughness: 0.03, swatchHex: '#F4F6F8' },
  { id: 'champagne', label: 'Champagne Diamond', subtitle: 'Warm honey-brown earth tone', color: '#C79B68', attenuation: '#8A5E34', priceMultiplier: 0.78, ior: 2.417, transmission: 0.88, roughness: 0.04, swatchHex: '#B68955' },
  { id: 'salt-pepper', label: 'Salt & Pepper', subtitle: 'One-of-a-kind galaxy inclusions', color: '#7E7F80', attenuation: '#3D3D3E', priceMultiplier: 0.56, ior: 2.4, transmission: 0.35, roughness: 0.07, swatchHex: '#6F7072' },
  { id: 'canary', label: 'Fancy Light Yellow', subtitle: 'Soft sunlit radiance', color: '#F2DE88', attenuation: '#C9A538', priceMultiplier: 1.12, ior: 2.417, transmission: 0.9, roughness: 0.04, swatchHex: '#E8CC64' },
  { id: 'emerald-gem', label: 'Colombian Emerald', subtitle: 'Deep botanical velvet green', color: '#2A7A52', attenuation: '#12462C', priceMultiplier: 0.86, ior: 1.58, transmission: 0.86, roughness: 0.06, swatchHex: '#2A7A52' },
  { id: 'morganite', label: 'Blush Morganite', subtitle: 'Muted rose-peach luminosity', color: '#E6B9B4', attenuation: '#C2827B', priceMultiplier: 0.45, ior: 1.59, transmission: 0.9, roughness: 0.04, swatchHex: '#DEB0AA' },
];

export const DIAMOND_CUTS: DiamondCutOption[] = [
  { id: 'oval', label: 'Oval', ratio: '1.42', description: 'Elongated silhouette that flatters the finger with soft scintillation.', baseMultiplier: 1.0 },
  { id: 'emerald', label: 'Emerald', ratio: '1.45', description: 'Architectural step-cut facets creating calm, hall-of-mirrors clarity.', baseMultiplier: 0.96 },
  { id: 'cushion', label: 'Cushion', ratio: '1.08', description: 'Pillow-soft antique corners honoring Old Mine romance.', baseMultiplier: 0.97 },
  { id: 'round', label: 'Round', ratio: '1.00', description: '57 precision facets tuned for maximum return of white light.', baseMultiplier: 1.08 },
  { id: 'pear', label: 'Pear', ratio: '1.55', description: 'Teardrop brilliance balancing classic curvature with a tapered tip.', baseMultiplier: 0.98 },
  { id: 'marquise', label: 'Marquise', ratio: '1.85', description: 'Sculptural boat shape engineered for generous apparent spread.', baseMultiplier: 0.95 },
  { id: 'radiant', label: 'Radiant', ratio: '1.30', description: 'Cropped architectural corners combined with lively brilliant faceting.', baseMultiplier: 1.02 },
  { id: 'asscher', label: 'Asscher', ratio: '1.02', description: 'Square windmill step-cut symmetry echoing early Art Deco geometry.', baseMultiplier: 0.99 },
];

export const RING_SETTINGS: RingSettingOption[] = [
  { id: 'bezel', label: 'Sora Bezel', subtitle: 'Sculptural protective collar framing the stone girdle', basePrice: 1590, defaultBandWidthMm: 2.6, prongCount: 0 },
  { id: 'split-shank', label: 'Mae Split-Shank', subtitle: 'Twin sculpted gold rails opening toward the gallery', basePrice: 1780, defaultBandWidthMm: 3.1, prongCount: 4 },
  { id: 'solitaire', label: 'Clair Solitaire', subtitle: 'Whisper-low basket seated on a clean architectural band', basePrice: 1290, defaultBandWidthMm: 2.0, prongCount: 4 },
  { id: 'cathedral', label: 'Mercer Cathedral', subtitle: 'Arched shoulders ascending to a secure 6-prong crown', basePrice: 1580, defaultBandWidthMm: 2.2, prongCount: 6 },
  { id: 'pave', label: 'Celeste Pavé', subtitle: 'Micro-set diamond melee lining both upper shoulders', basePrice: 1960, defaultBandWidthMm: 1.9, prongCount: 4 },
  { id: 'three-stone', label: 'Vesper Three-Stone', subtitle: 'Flanking side diamonds amplifying structural presence', basePrice: 2490, defaultBandWidthMm: 2.4, prongCount: 4 },
];

export const VAULT_STONES: VaultStonePreset[] = [
  { id: 'vault-ew-oval', name: 'No. 104 · East-West Oval', originNote: 'Antwerp parcel · Eye-clean', cutId: 'oval', gemstone: 'white-diamond', carat: 2.15, orientation: 'east-west', colorGrade: 'E', clarityGrade: 'VVS2', origin: 'natural', badge: 'Signature Look' },
  { id: 'vault-champagne-cushion', name: 'No. 218 · Honey Champagne Cushion', originNote: 'Old Mine warm cut · One-of-a-kind', cutId: 'cushion', gemstone: 'champagne', carat: 2.4, orientation: 'north-south', colorGrade: 'H', clarityGrade: 'VS1', origin: 'natural', badge: 'Vault Exclusive' },
  { id: 'vault-salt-pepper', name: 'No. 309 · Nebula Salt & Pepper', originNote: 'Speckled galaxy inclusions · Natural', cutId: 'marquise', gemstone: 'salt-pepper', carat: 1.9, orientation: 'east-west', colorGrade: 'G', clarityGrade: 'VS2', origin: 'natural', badge: 'One of One' },
  { id: 'vault-emerald-step', name: 'No. 412 · Architectural Emerald', originNote: 'Crisp step-cut table · Lab-Grown', cutId: 'emerald', gemstone: 'white-diamond', carat: 2.6, orientation: 'north-south', colorGrade: 'D', clarityGrade: 'VVS1', origin: 'lab-grown', badge: 'Modern Classic' },
];

export const DIAMOND_COLOR_GRADES: { id: DiamondColorGrade; label: string; tint: string; mult: number }[] = [
  { id: 'D', label: 'D · Colorless', tint: '#FFFFFF', mult: 1.18 },
  { id: 'E', label: 'E · Colorless', tint: '#FCFCFD', mult: 1.1 },
  { id: 'F', label: 'F · Colorless', tint: '#F9F9F7', mult: 1.04 },
  { id: 'G', label: 'G · Near Colorless', tint: '#F5F2E8', mult: 0.96 },
  { id: 'H', label: 'H · Warm White', tint: '#F0EAD6', mult: 0.9 },
];

export const DIAMOND_CLARITY_GRADES: { id: DiamondClarityGrade; label: string; mult: number }[] = [
  { id: 'FL', label: 'FL · Flawless', mult: 1.25 },
  { id: 'VVS1', label: 'VVS1', mult: 1.14 },
  { id: 'VVS2', label: 'VVS2', mult: 1.07 },
  { id: 'VS1', label: 'VS1', mult: 1.0 },
  { id: 'VS2', label: 'VS2', mult: 0.93 },
];

export const RING_SIZES = ['3.5', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'];

export const BAND_ENGRAVING_PRICE = 95;
export const OUTER_MONOGRAM_PRICE = 120;
export const DIAMOND_INSCRIPTION_PRICE = 145;
export const HIDDEN_HALO_PRICE = 380;

export const DEFAULT_RING_CONFIG: RingConfiguration = {
  settingId: 'bezel',
  metalId: 'yellow-gold',
  prongMetalId: 'yellow-gold',
  bandFinish: 'satin-brushed',
  bandProfile: 'flat-cigar',
  bandWidthMm: 2.8,
  hiddenHalo: false,
  cutId: 'oval',
  orientation: 'east-west',
  gemstone: 'white-diamond',
  carat: 2.0,
  colorGrade: 'E',
  clarityGrade: 'VS1',
  origin: 'lab-grown',
  ringSize: '6',
  engraving: {
    bandText: 'Always & Still · 2026',
    bandFont: 'garamond',
    bandFinish: 'laser-dark',
    outerMonogram: '',
    diamondInscription: 'ZN-2026-SORA',
  },
};

export function calculateRingPrice(config: RingConfiguration) {
  const setting = RING_SETTINGS.find((s) => s.id === config.settingId) ?? RING_SETTINGS[0];
  const metal = METALS.find((m) => m.id === config.metalId) ?? METALS[0];
  const cut = DIAMOND_CUTS.find((c) => c.id === config.cutId) ?? DIAMOND_CUTS[0];
  const gem = GEMSTONES.find((g) => g.id === config.gemstone) ?? GEMSTONES[0];
  const color = DIAMOND_COLOR_GRADES.find((c) => c.id === config.colorGrade) ?? DIAMOND_COLOR_GRADES[1];
  const clarity = DIAMOND_CLARITY_GRADES.find((c) => c.id === config.clarityGrade) ?? DIAMOND_CLARITY_GRADES[3];

  const clampedCarat = Math.min(4.0, Math.max(0.75, Number(config.carat) || 1.5));
  const widthAdj = Math.round(Math.max(0, config.bandWidthMm - 2.0) * 185);
  const finishAdj = config.bandFinish === 'hammered' ? 140 : config.bandFinish === 'satin-brushed' ? 60 : 0;
  const twoToneAdj = config.prongMetalId !== config.metalId ? 150 : 0;
  const hiddenHaloPrice = config.hiddenHalo ? HIDDEN_HALO_PRICE : 0;

  const settingPrice = setting.basePrice + metal.priceDelta + widthAdj + finishAdj + twoToneAdj + hiddenHaloPrice;
  const baseDiamondRate = config.origin === 'natural' ? 4650 : 1280;
  const stonePrice =
    Math.round(
      (baseDiamondRate * Math.pow(clampedCarat, 1.82) * cut.baseMultiplier * gem.priceMultiplier * color.mult * clarity.mult) / 10
    ) * 10;

  const hasBandEngraving = config.engraving.bandText.trim().length > 0;
  const hasOuterMonogram = config.engraving.outerMonogram.trim().length > 0;
  const hasDiamondInscription = config.engraving.diamondInscription.trim().length > 0;

  const engravingPrice =
    (hasBandEngraving ? BAND_ENGRAVING_PRICE : 0) +
    (hasOuterMonogram ? OUTER_MONOGRAM_PRICE : 0) +
    (hasDiamondInscription ? DIAMOND_INSCRIPTION_PRICE : 0);

  return {
    settingPrice,
    stonePrice,
    engravingPrice,
    hiddenHaloPrice,
    total: settingPrice + stonePrice + engravingPrice,
    hasBandEngraving,
    hasOuterMonogram,
    hasDiamondInscription,
  };
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Exact Aaryah-mirrored Category & Collection taxonomy
 */
export const SHOP_BY_CATEGORY_TILES: Array<{
  slug: CollectionSlug;
  label: string;
  image: string;
  alt: string;
}> = [
  { slug: 'pinky-rings', label: 'Pinky Rings', image: '/images/pinky-signet.jpg', alt: 'Signature gold pinky ring with champagne diamond' },
  { slug: 'engagement-rings', label: 'Engagement Rings', image: '/images/eastwest-bezel.jpg', alt: 'East-west oval bezel engagement ring' },
  { slug: 'handchains', label: 'Handchains', image: '/images/fine-earrings.jpg', alt: 'Bezel diamond handchain on cream stone' },
  { slug: 'wedding-bands', label: 'Wedding Bands', image: '/images/wedding-stack.jpg', alt: 'Stacked gold and baguette diamond wedding bands' },
  { slug: 'earrings', label: 'Earrings', image: '/images/fine-earrings.jpg', alt: 'Sculptural gold drop hoop earrings' },
  { slug: 'personalizable', label: 'Personalizable', image: '/images/engraved-band.jpg', alt: 'Custom engraved brushed gold cigar band' },
];

export const FINE_JEWELRY_NAV_LINKS: Array<{ slug: CollectionSlug; label: string }> = [
  { slug: 'new-in', label: 'New In' },
  { slug: 'bracelets-anklets', label: 'Bracelets + Anklets' },
  { slug: 'chains', label: 'Chains' },
  { slug: 'charms-medallions', label: 'Charms + Medallions' },
  { slug: 'earrings', label: 'Earrings' },
  { slug: 'handchains', label: 'Handchains' },
  { slug: 'high-jewelry', label: 'High Jewelry' },
  { slug: 'necklaces', label: 'Necklaces' },
  { slug: 'personalizable', label: 'Personalizable' },
  { slug: 'pinky-rings', label: 'Pinky Rings' },
  { slug: 'rings', label: 'Rings' },
];

export const BRIDAL_NAV_LINKS: Array<{ slug: CollectionSlug; label: string }> = [
  { slug: 'ready-to-ship', label: 'Ready-to-Ship Engagement Rings' },
  { slug: 'engagement-rings', label: 'Shop All Engagement Rings' },
  { slug: 'wedding-bands', label: 'Wedding Bands' },
  { slug: 'mens-bands', label: "Men's Bands" },
  { slug: 'past-bespoke', label: 'Past Bespoke' },
];

export const PRIMARY_COLLECTIONS: Array<{
  slug: 'bridal' | 'fine-jewelry' | 'loose-natural-diamonds';
  label: string;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
}> = [
  {
    slug: 'bridal',
    label: 'Bridal',
    eyebrow: 'Engagement & Bands',
    description: 'Low-profile engagement rings, sculptural bezels, wedding bands, and custom 3D settings crafted to order.',
    image: '/images/eastwest-bezel.jpg',
    alt: 'East-west oval diamond bezel engagement ring',
  },
  {
    slug: 'fine-jewelry',
    label: 'Fine Jewelry',
    eyebrow: 'Everyday Heirlooms',
    description: 'Bold simplicity in solid recycled 18k gold — signature pinky rings, drop huggies, handchains, and engravable signets.',
    image: '/images/pinky-signet.jpg',
    alt: 'Gold pinky ring with champagne diamond',
  },
  {
    slug: 'loose-natural-diamonds',
    label: 'Loose Natural Diamonds',
    eyebrow: 'The Diamond Vault',
    description: 'One-of-a-kind certified natural diamonds hand-selected from Antwerp and Botswana, ready to set in your signature ring.',
    image: '/images/diamond-vault.jpg',
    alt: 'Loose natural diamonds on crisp white gemologist paper',
  },
];

export const SHOP_BY_STYLE_LINKS: Array<{
  label: string;
  href: string;
}> = [
  { label: 'Solitaire', href: '/collections/bridal?style=solitaire' },
  { label: 'Hidden Halo', href: '/collections/bridal?style=hidden-halo' },
  { label: 'Bezel', href: '/collections/bridal?style=bezel' },
  { label: 'Split-Shank', href: '/collections/bridal?style=split-shank' },
  { label: 'East-West', href: '/collections/bridal?style=east-west' },
  { label: 'Tension', href: '/designer' },
  { label: 'Pavé', href: '/collections/bridal?style=pave' },
  { label: 'Basket', href: '/designer' },
];

export const LOOSE_DIAMOND_VAULT_CARDS: Array<{
  id: string;
  title: string;
  price: number;
  originBadge?: string;
  image?: string;
  alt?: string;
  isSignatureSetting?: boolean;
  preset?: Partial<RingConfiguration>;
}> = [
  {
    id: 'vault-card-setting',
    title: 'ZAYNAH SIGNATURE SETTING',
    price: 7500,
    isSignatureSetting: true,
    preset: { settingId: 'bezel', cutId: 'oval', orientation: 'east-west', metalId: 'yellow-gold' },
  },
  {
    id: 'vault-card-moval',
    title: '4.32 CRT M VS1 MOVAL BRILLIANT CUT DIAMOND',
    price: 48000,
    originBadge: 'Botswana',
    image: '/images/diamond-vault.jpg',
    alt: '4.32 carat warm champagne moval brilliant natural diamond',
    preset: { cutId: 'oval', gemstone: 'champagne', carat: 3.5, origin: 'natural', colorGrade: 'H', clarityGrade: 'VS1' },
  },
  {
    id: 'vault-card-oval-n',
    title: '2.52 CRT N VS2 OVAL BRILLIANT CUT DIAMOND',
    price: 19000,
    originBadge: 'Antwerp',
    image: '/images/eastwest-bezel.jpg',
    alt: '2.52 carat warm oval brilliant cut natural diamond',
    preset: { cutId: 'oval', gemstone: 'champagne', carat: 2.52, origin: 'natural', colorGrade: 'H', clarityGrade: 'VS2' },
  },
  {
    id: 'vault-card-emerald',
    title: '2.01 CRT G VS1 EMERALD STEP CUT DIAMOND',
    price: 24000,
    originBadge: 'Canada',
    image: '/images/emerald-ring.jpg',
    alt: '2.01 carat G VS1 emerald step-cut natural diamond',
    preset: { cutId: 'emerald', gemstone: 'white-diamond', carat: 2.01, origin: 'natural', colorGrade: 'G', clarityGrade: 'VS1' },
  },
];

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'bridal',
    title: 'Bridal',
    group: 'Bridal',
    subtitle: 'Engagement rings, wedding bands & custom settings',
    description: 'Modern architectural engagement rings, east-west bezels, solitaire crowns, and stacking wedding bands crafted to order in New York City.',
    curatorNote: 'Every setting is proportioned individually to the millimeter of your diamond.',
    image: '/images/eastwest-bezel.jpg',
    alt: 'East-west oval diamond bezel engagement ring',
    itemCountLabel: '7 pieces',
  },
  {
    slug: 'fine-jewelry',
    title: 'Fine Jewelry',
    group: 'Fine Jewelry',
    subtitle: 'Everyday heirlooms in solid recycled 18k gold',
    description: 'Bold, timeless, and crafted to last — our Fine Jewelry Collection is designed for effortless elegance and everyday luxury. Explore sculptural pinky rings, statement earrings, handchains, and engravable signets.',
    curatorNote: 'Layer effortlessly across finishes and textures.',
    image: '/images/pinky-signet.jpg',
    alt: 'Fine gold pinky ring and earrings',
    itemCountLabel: '6 pieces',
  },
  {
    slug: 'loose-natural-diamonds',
    title: 'Loose Natural Diamonds',
    group: 'Bespoke & Edits',
    subtitle: 'Certified natural rarities from The Diamond Vault',
    description: 'Hand-selected antique cushions, elongated movals, warm champagne cuts, and architectural emerald step-cuts available to reserve loose or pair with your ZAYNAH Signature Setting.',
    curatorNote: 'Each loose diamond carries full GIA grading documentation and origin provenance.',
    image: '/images/diamond-vault.jpg',
    alt: 'Loose natural diamonds on crisp white gemologist paper',
    itemCountLabel: '4 stones',
  },
  { slug: 'new-in', title: 'New In', group: 'Fine Jewelry', subtitle: 'Freshly debuted silhouettes and seasonal editions', description: 'Explore the latest arrivals from our New York atelier — new sculptural rings, east-west bezels, champagne diamond pinky statements, and everyday gold.', curatorNote: 'Small-batch releases crafted in solid recycled 18k gold and certified natural diamonds.', image: '/images/hero-luxury-ring.jpg', alt: 'New arrival split-shank oval diamond ring', itemCountLabel: '6 pieces' },
  { slug: 'engagement-rings', title: 'Engagement Rings', group: 'Bridal', subtitle: 'Modern structural settings & custom solitaires', description: 'From our signature East-West brushed oval bezel to split-shank solitaires, emerald cuts, and pear halos, every engagement ring is built low to the hand.', curatorNote: 'Every setting is proportioned individually to the millimeter of your stone.', image: '/images/eastwest-bezel.jpg', alt: 'East-west oval diamond bezel engagement ring', itemCountLabel: '4 pieces' },
  { slug: 'ready-to-ship', title: 'Ready-to-Ship Engagement', group: 'Bridal', subtitle: 'In-stock heirloom rings shipping within 5 days', description: 'Finished and GIA-inspected engagement rings ready for immediate insured dispatch from our SoHo showroom.', curatorNote: 'Complimentary resizing is included after your proposal.', image: '/images/emerald-ring.jpg', alt: 'Ready-to-ship emerald solitaire engagement ring', itemCountLabel: '3 pieces' },
  { slug: 'wedding-bands', title: 'Wedding Bands', group: 'Bridal', subtitle: 'Baguette eternities, knife-edge & satin domes', description: 'Architectural wedding bands engineered to stack harmoniously beneath every engagement silhouette or stand boldly on their own.', curatorNote: 'Pair brushed gold beside polished platinum for quiet tonal contrast.', image: '/images/wedding-stack.jpg', alt: 'Stacked wedding bands on travertine stone', itemCountLabel: '3 pieces' },
  { slug: 'mens-bands', title: "Men's Bands", group: 'Bridal', subtitle: 'Wide satin cigar bands & comfort-fit profiles', description: 'Substantial, architectural gold and platinum bands tailored in satin-brushed, hammered, or high-polish finishes with optional inner or outer engraving.', curatorNote: 'Each band is lathe-turned with comfort-fit curvature for effortless daily wear.', image: '/images/engraved-band.jpg', alt: 'Wide brushed gold men’s band ring', itemCountLabel: '2 pieces' },
  { slug: 'pinky-rings', title: 'Pinky Rings', group: 'Fine Jewelry', subtitle: 'Iconic sculptural domes & champagne diamond statements', description: 'Our house signature: heavyweight 18k gold pinky rings gypsy-set with rare brown champagne diamonds and sculptural domes symbolizing quiet personal power.', curatorNote: 'Sized cleanly from US 3 through 11 with balanced inner heft.', image: '/images/pinky-signet.jpg', alt: 'Signature gold pinky ring with champagne diamond', itemCountLabel: '2 pieces' },
  { slug: 'handchains', title: 'Handchains', group: 'Fine Jewelry', subtitle: 'Fluid diamond bezel ring-to-wrist drapery', description: 'Delicate 18k solid gold handchains anchored with floating bezel-set natural diamonds that move effortlessly with every gesture.', curatorNote: 'Custom wrist and finger bridge sizing offered through our studio.', image: '/images/fine-earrings.jpg', alt: 'Fine diamond bezel handchain on stone', itemCountLabel: '1 piece' },
  { slug: 'bracelets-anklets', title: 'Bracelets + Anklets', group: 'Fine Jewelry', subtitle: 'Tennis strands, box chains & everyday cuffs', description: 'Refined wrist and ankle layers crafted to wear permanently from studio morning to evening.', curatorNote: 'Engineered with secure heirloom box clasps and solid 18k links.', image: '/images/fine-earrings.jpg', alt: 'Gold chain bracelet draped over travertine', itemCountLabel: '2 pieces' },
  { slug: 'chains', title: 'Chains', group: 'Fine Jewelry', subtitle: 'Heavyweight gold links built for layering', description: 'Tactile box, rope, and architectural paperclip chains cast in solid recycled 18k yellow gold.', curatorNote: 'Designed to carry medallions, charms, or stand cleanly solo.', image: '/images/sculptural-signet.jpg', alt: 'Solid gold fine jewelry styling', itemCountLabel: '1 piece' },
  { slug: 'charms-medallions', title: 'Charms + Medallions', group: 'Fine Jewelry', subtitle: 'Engravable talismans & personal stories', description: 'Modern medallions and detachable hoop drops meant to commemorate initials, milestones, and private symbols.', curatorNote: 'Personalize with custom font engraving and laser proofing.', image: '/images/sculptural-signet.jpg', alt: 'Minimal gold medallion and signet styling', itemCountLabel: '2 pieces' },
  { slug: 'earrings', title: 'Earrings', group: 'Fine Jewelry', subtitle: 'Sculptural drop hoops & diamond bezel studs', description: 'Hollow-form sculpted 18k gold drop hoops and low-profile bezel diamond studs tuned for weightless all-day wear.', curatorNote: 'Detachable charms let one pair transition across three looks.', image: '/images/fine-earrings.jpg', alt: 'Sculptural 18k gold drop hoop earrings', itemCountLabel: '2 pieces' },
  { slug: 'necklaces', title: 'Necklaces', group: 'Fine Jewelry', subtitle: 'Solitaire pendants & layered diamond lines', description: 'Architectural diamond pendants and clean collar chains resting lightly along the collarbone.', curatorNote: 'Set with natural Antwerp-cut stones matched for tone and symmetry.', image: '/images/fine-earrings.jpg', alt: 'Fine diamond necklace detail', itemCountLabel: '1 piece' },
  { slug: 'rings', title: 'Rings', group: 'Fine Jewelry', subtitle: 'Everyday signets, stacks & sculptural silhouettes', description: 'Every fine jewelry ring silhouette in one edit — dome signets, cigar bands, pinky statements, and diamond stacks.', curatorNote: 'Curated for tonal layering across yellow, champagne, and rose gold.', image: '/images/wedding-stack.jpg', alt: 'Stacked fine gold rings', itemCountLabel: '6 pieces' },
  { slug: 'high-jewelry', title: 'High Jewelry', group: 'Fine Jewelry', subtitle: 'Museum-grade rarities & collector editions', description: 'Rare large-carat champagne cushions, old mine cuts, and one-of-a-kind commission pieces curated for lifelong collectors.', curatorNote: 'Available for private viewing at our Mercer Street showroom.', image: '/images/diamond-vault.jpg', alt: 'High jewelry loose diamond parcel', itemCountLabel: '2 pieces' },
  { slug: 'personalizable', title: 'Personalizable', group: 'Bespoke & Edits', subtitle: 'Engravable cigar bands, monograms & secret inscriptions', description: 'Celebrate dates, initials, and quiet mantras laser-engraved on wide satin cigar bands, hidden inner rims, or the 20µm girdle of your diamond.', curatorNote: 'Complimentary typographic proof before engraving begins.', image: '/images/engraved-band.jpg', alt: 'Custom engraved E.M. brushed gold cigar band', itemCountLabel: '3 pieces' },
  { slug: 'diamond-vault', title: 'The Diamond Vault', group: 'Bespoke & Edits', subtitle: 'Loose certified natural, champagne & antique cuts', description: 'Reserve rare unmounted stones straight from Antwerp and Jaipur cutters, then pair any stone with your custom setting inside our 3D Ring Designer.', curatorNote: 'Each Vault diamond carries unique warmth, proportion, and dossier documentation.', image: '/images/diamond-vault.jpg', alt: 'Loose diamond parcel inside The Diamond Vault', itemCountLabel: '4 stones' },
  { slug: 'past-bespoke', title: 'Past Bespoke', group: 'Bespoke & Edits', subtitle: 'Archive of custom commissions & heirloom resets', description: 'Explore bespoke engagement rings, family stone resets, and custom trilogy creations built one-on-one with our clients.', curatorNote: 'Use any archived commission as a starting point in our 3D Ring Designer.', image: '/images/atelier-bench.jpg', alt: 'Goldsmith bench with custom wax ring models', itemCountLabel: '3 pieces' },
  { slug: 'bridal-edit', title: 'The Bridal Edit', group: 'Bridal', subtitle: 'Architectural engagement rings & stacks', description: 'All bridal silhouettes in one curated gallery.', curatorNote: 'Low-profile settings crafted for effortless everyday wear.', image: '/images/eastwest-bezel.jpg', alt: 'East-west oval diamond bezel engagement ring', itemCountLabel: '4 pieces' },
  { slug: 'signature-pinky', title: 'Signature Pinky & Signet', group: 'Fine Jewelry', subtitle: 'Heavyweight gold domes & champagne stones', description: 'Our signature statement pinky and signet ring edit.', curatorNote: 'Poured solid in recycled 18k gold.', image: '/images/pinky-signet.jpg', alt: 'Gold pinky ring with champagne diamond', itemCountLabel: '2 pieces' },
];

export const CATALOG_PRODUCTS: JewelryProduct[] = [
  {
    id: 'prod-sora-eastwest',
    slug: 'sora-east-west-bezel',
    title: 'Sora East-West Bezel',
    category: 'Engagement',
    collectionSlug: 'engagement-rings',
    tags: ['new-in', 'engagement-rings', 'ready-to-ship', 'bridal', 'bridal-edit', 'rings'],
    collection: 'Bridal',
    price: 4680,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/eastwest-bezel.jpg',
    alt: 'Sora East-West oval diamond bezel engagement ring in satin brushed 18k yellow gold',
    summary: 'Our defining modern engagement silhouette: an elongated oval diamond turned horizontally inside a satin-brushed 18k gold bezel.',
    specs: ['2.00ct Oval Brilliant', 'East-West Orientation', 'Brushed 18k Yellow Gold', 'Open Side Gallery'],
    metals: ['yellow-gold', 'champagne-gold', 'platinum', 'rose-gold'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    isNew: true,
    customizable: { settingId: 'bezel', cutId: 'oval', orientation: 'east-west', bandFinish: 'satin-brushed', bandProfile: 'flat-cigar', bandWidthMm: 2.8, carat: 2.0 },
  },
  {
    id: 'prod-mae-split-oval',
    slug: 'mae-split-shank-oval',
    title: 'Mae Split-Shank Oval',
    category: 'Engagement',
    collectionSlug: 'engagement-rings',
    tags: ['new-in', 'engagement-rings', 'bridal', 'bridal-edit', 'past-bespoke', 'rings'],
    collection: 'Bridal',
    price: 5150,
    availability: 'Made to Order',
    shipWindow: 'Made in 2–3 Weeks',
    image: '/images/hero-luxury-ring.jpg',
    alt: 'Mae split-shank 18k yellow gold oval diamond engagement ring on travertine stone',
    summary: 'Sculptural twin gold rails split gracefully from the finger base to cradle a floating oval diamond with generous presence.',
    specs: ['2.10ct Oval Brilliant', 'Twin Split-Shank Profile', 'High-Polish 18k Gold', 'GIA Dossier Included'],
    metals: ['yellow-gold', 'platinum', 'rose-gold', 'champagne-gold'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    isNew: true,
    customizable: { settingId: 'split-shank', cutId: 'oval', orientation: 'north-south', bandFinish: 'high-polish', bandProfile: 'comfort-dome', bandWidthMm: 3.1, carat: 2.1 },
  },
  {
    id: 'prod-lenox-emerald',
    slug: 'lenox-emerald-solitaire',
    title: 'Lenox Emerald Solitaire',
    category: 'Engagement',
    collectionSlug: 'engagement-rings',
    tags: ['engagement-rings', 'ready-to-ship', 'bridal', 'bridal-edit', 'rings'],
    collection: 'Bridal',
    price: 4280,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/emerald-ring.jpg',
    alt: 'Lenox architectural emerald-cut diamond solitaire ring in platinum 950',
    summary: 'Step-cut calm held in four razor-tapered claw prongs over a minimal knife-edge gallery. Hand-finished in our New York studio.',
    specs: ['1.80ct GIA Emerald Cut', 'E Color · VVS2 Clarity', 'Recycled Platinum 950', 'Free Laser Engraving'],
    metals: ['platinum', 'yellow-gold', 'rose-gold', 'white-gold'],
    defaultMetal: 'platinum',
    engravable: true,
    customizable: { settingId: 'solitaire', cutId: 'emerald', orientation: 'north-south', bandFinish: 'high-polish', bandProfile: 'knife-edge', bandWidthMm: 2.0, carat: 1.8, metalId: 'platinum', prongMetalId: 'platinum' },
  },
  {
    id: 'prod-aurelia-pear',
    slug: 'aurelia-pear-halo',
    title: 'Aurelia Pear Pavé',
    category: 'Engagement',
    collectionSlug: 'engagement-rings',
    tags: ['engagement-rings', 'bridal', 'bridal-edit', 'past-bespoke', 'rings'],
    collection: 'Bridal',
    price: 4950,
    availability: 'Made to Order',
    shipWindow: 'Made in 2–3 Weeks',
    image: '/images/pear-halo.jpg',
    alt: 'Aurelia 18k rose gold pear-shaped diamond ring with micro-pave gallery',
    summary: 'A luminous pear-shaped center stone paired with a whisper-thin hidden diamond collar and micro-pavé shoulders in warm rose gold.',
    specs: ['1.65ct Pear Brilliant', 'Hidden Halo Gallery', '18k Rose Gold', 'Girdle Inscription Ready'],
    metals: ['rose-gold', 'yellow-gold', 'platinum', 'white-gold'],
    defaultMetal: 'rose-gold',
    engravable: true,
    customizable: { settingId: 'pave', cutId: 'pear', orientation: 'north-south', hiddenHalo: true, carat: 1.65, metalId: 'rose-gold', prongMetalId: 'platinum' },
  },
  {
    id: 'prod-deepa-pinky',
    slug: 'deepa-champagne-pinky',
    title: 'Deepa Champagne Pinky',
    category: 'Pinky Rings',
    collectionSlug: 'pinky-rings',
    tags: ['new-in', 'pinky-rings', 'signature-pinky', 'rings', 'fine-jewelry', 'high-jewelry'],
    collection: 'Fine Jewelry',
    price: 3890,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/pinky-signet.jpg',
    alt: 'Deepa heavyweight 18k yellow gold pinky ring set with a warm brown champagne cushion diamond',
    summary: 'Our iconic sculptural pinky ring flush-set with an antique champagne brown cushion diamond inside poured solid 18k gold.',
    specs: ['1.45ct Natural Champagne Cushion', 'Solid 18k Recycled Gold', 'Balanced Weighted Shank', 'Custom Sizing 3–11'],
    metals: ['yellow-gold', 'champagne-gold', 'rose-gold'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    isNew: true,
    customizable: { settingId: 'bezel', cutId: 'cushion', gemstone: 'champagne', bandWidthMm: 4.1, bandProfile: 'comfort-dome', bandFinish: 'high-polish', carat: 1.45 },
  },
  {
    id: 'prod-meridian-signet',
    slug: 'meridian-dome-signet',
    title: 'Meridian Dome Signet',
    category: 'Pinky Rings',
    collectionSlug: 'pinky-rings',
    tags: ['pinky-rings', 'signature-pinky', 'rings', 'personalizable', 'charms-medallions', 'fine-jewelry'],
    collection: 'Fine Jewelry',
    price: 1180,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/sculptural-signet.jpg',
    alt: 'Meridian sculptural 18k gold dome signet ring beside a bezel diamond stud',
    summary: 'Substantial hand-carved dome signet poured in solid recycled 18k gold with smooth curved face built for effortless daily permanence.',
    specs: ['11.4g Solid 18k Gold', 'Mirror Satin Finish', 'Interior Band Engraving', 'Cast in New York'],
    metals: ['yellow-gold', 'rose-gold', 'platinum'],
    defaultMetal: 'yellow-gold',
    engravable: true,
  },
  {
    id: 'prod-karolina-stack',
    slug: 'karolina-baguette-stack',
    title: 'Karolina Baguette Stack',
    category: 'Wedding Bands',
    collectionSlug: 'wedding-bands',
    tags: ['new-in', 'wedding-bands', 'bridal', 'rings', 'personalizable'],
    collection: 'Bridal',
    price: 3420,
    availability: 'Made to Order',
    shipWindow: 'Made in 2–3 Weeks',
    image: '/images/wedding-stack.jpg',
    alt: 'Karolina trio stack featuring knife-edge band, baguette eternity ring, and brushed dome gold band',
    summary: 'Three harmonious profiles engineered as one statement stack: crisp knife-edge band, channel-set baguette eternity, and plush satin dome.',
    specs: ['1.50ctw Baguette Diamonds', 'Satin + High-Polish Mix', 'Solid 18k Yellow Gold', 'Available Individually or Set'],
    metals: ['yellow-gold', 'platinum', 'rose-gold', 'champagne-gold'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    isNew: true,
  },
  {
    id: 'prod-celeste-pave',
    slug: 'celeste-pave-eternity',
    title: 'Celeste Pavé Band',
    category: 'Wedding Bands',
    collectionSlug: 'wedding-bands',
    tags: ['wedding-bands', 'bridal', 'ready-to-ship', 'rings'],
    collection: 'Bridal',
    price: 1690,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/pave-band.jpg',
    alt: 'Celeste 18k yellow gold diamond pave eternity band resting on pale limestone',
    summary: 'Continuous French-cut pavé diamonds set under microscope for an unbroken ribbon of light along a 2.0mm comfort-fit shank.',
    specs: ['0.75ct Total Weight', 'F–G Color · VS1 Clarity', '18k Solid Recycled Gold', 'Stackable Low Profile'],
    metals: ['yellow-gold', 'rose-gold', 'platinum', 'white-gold'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    customizable: { settingId: 'pave', cutId: 'round', carat: 1.25 },
  },
  {
    id: 'prod-jax-handchain',
    slug: 'jax-bezel-handchain',
    title: 'Jax Bezel Handchain',
    category: 'Handchains',
    collectionSlug: 'handchains',
    tags: ['new-in', 'handchains', 'bracelets-anklets', 'chains', 'necklaces', 'fine-jewelry'],
    collection: 'Fine Jewelry',
    price: 890,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/fine-earrings.jpg',
    alt: 'Jax delicate 18k gold handchain accented with bezel-set natural diamonds',
    summary: 'Fluid 18k gold link handchain tracing the back of the hand with seven floating natural bezel-set diamonds.',
    specs: ['0.35ctw Natural Bezel Diamonds', '18k Solid Recycled Gold', 'Adjustable Wrist Clasp', 'Custom Sizing Available'],
    metals: ['yellow-gold', 'rose-gold', 'champagne-gold'],
    defaultMetal: 'yellow-gold',
    isNew: true,
  },
  {
    id: 'prod-solis-hoops',
    slug: 'solis-sculptural-drop-hoops',
    title: 'Solis Sculptural Drop Hoops',
    category: 'Earrings',
    collectionSlug: 'earrings',
    tags: ['earrings', 'charms-medallions', 'fine-jewelry'],
    collection: 'Fine Jewelry',
    price: 1120,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/fine-earrings.jpg',
    alt: 'Solis sculptural 18k yellow gold drop hoop earrings on pale travertine',
    summary: 'Hollow-form sculpted teardrop charms suspended on hinged huggie hoops — wear solo or remove charms for minimalist daily polish.',
    specs: ['18k Solid Recycled Gold', 'Detachable Sculpted Drops', 'Featherlight Balance', 'Hinged Click Closure'],
    metals: ['yellow-gold', 'rose-gold', 'champagne-gold'],
    defaultMetal: 'yellow-gold',
  },
  {
    id: 'prod-bodhi-cigar',
    slug: 'bodhi-engraved-cigar-band',
    title: 'Bodhi Engraved Cigar Band',
    category: "Men's Bands",
    collectionSlug: 'mens-bands',
    tags: ['mens-bands', 'wedding-bands', 'bridal', 'personalizable', 'rings'],
    collection: 'Bridal',
    price: 1840,
    availability: 'Made to Order',
    shipWindow: 'Made in 2–3 Weeks',
    image: '/images/engraved-band.jpg',
    alt: 'Wide brushed 18k yellow gold cigar band ring custom engraved with initials E.M.',
    summary: 'Architectural 6mm satin-brushed cigar band with chamfered inner rims, custom laser-engraved outside with initials and inside with your date.',
    specs: ['6.0mm Wide Solid 18k Gold', 'Satin Brushed + Beveled Rim', 'Outer Monogram Included', 'Inner Band Inscription'],
    metals: ['yellow-gold', 'champagne-gold', 'rose-gold', 'platinum'],
    defaultMetal: 'yellow-gold',
    engravable: true,
    customizable: { settingId: 'bezel', bandFinish: 'satin-brushed', bandProfile: 'flat-cigar', bandWidthMm: 4.2, engraving: { bandText: 'Forever · 2026', bandFont: 'garamond', bandFinish: 'laser-dark', outerMonogram: 'E.M.', diamondInscription: 'ZN-2026' } },
  },
  {
    id: 'prod-vault-parcel',
    slug: 'vault-parcel-218',
    title: '4.32 CRT M VS1 Moval Brilliant Diamond',
    category: 'Vault',
    collectionSlug: 'loose-natural-diamonds',
    tags: ['loose-natural-diamonds', 'diamond-vault', 'high-jewelry', 'past-bespoke'],
    collection: 'Loose Natural Diamonds',
    price: 48000,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/diamond-vault.jpg',
    alt: 'Curated Botswana natural diamond vault parcel including emerald, champagne cushion, and moval cuts',
    summary: 'Reserve one of our rare unmounted natural Vault diamonds — including antique champagne cushions, movals, and emerald step cuts — then build your custom ring in 3D.',
    specs: ['Botswana & Antwerp Origin', 'GIA Certified Natural Stone', 'Complimentary Design Consultation', 'Direct to 3D Studio'],
    metals: ['yellow-gold', 'champagne-gold', 'platinum', 'rose-gold'],
    defaultMetal: 'champagne-gold',
    customizable: { settingId: 'bezel', cutId: 'oval', gemstone: 'champagne', carat: 3.5, origin: 'natural', metalId: 'champagne-gold', prongMetalId: 'champagne-gold' },
  },
  {
    id: 'prod-vault-emerald-201',
    slug: 'vault-emerald-201',
    title: '2.01 CRT G VS1 Emerald Cut Diamond',
    category: 'Vault',
    collectionSlug: 'loose-natural-diamonds',
    tags: ['loose-natural-diamonds', 'diamond-vault', 'high-jewelry'],
    collection: 'Loose Natural Diamonds',
    price: 24000,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/emerald-ring.jpg',
    alt: '2.01 carat G VS1 emerald cut loose natural diamond',
    summary: 'Architectural step-cut natural emerald diamond featuring luminous hall-of-mirrors clarity and crisp bevel symmetry.',
    specs: ['2.01ct Natural Emerald Cut', 'G Color · VS1 Clarity', 'Canada Origin Verified', 'Ready for Custom Setting'],
    metals: ['platinum', 'yellow-gold', 'white-gold'],
    defaultMetal: 'platinum',
    customizable: { settingId: 'solitaire', cutId: 'emerald', gemstone: 'white-diamond', carat: 2.01, origin: 'natural', colorGrade: 'G', clarityGrade: 'VS1', metalId: 'platinum', prongMetalId: 'platinum' },
  },
  {
    id: 'prod-vault-oval-252',
    slug: 'vault-oval-252',
    title: '2.52 CRT N VS2 Oval Brilliant Diamond',
    category: 'Vault',
    collectionSlug: 'loose-natural-diamonds',
    tags: ['loose-natural-diamonds', 'diamond-vault', 'high-jewelry'],
    collection: 'Loose Natural Diamonds',
    price: 19000,
    availability: 'Ready to Ship',
    shipWindow: 'Ships in Under 5 Days',
    image: '/images/eastwest-bezel.jpg',
    alt: '2.52 carat warm N VS2 oval brilliant cut natural diamond',
    summary: 'Warm antique-toned oval brilliant natural diamond with generous spread — exceptional when framed east-west in satin 18k yellow gold.',
    specs: ['2.52ct Natural Oval Cut', 'N Color · VS2 Clarity', 'Antwerp Cut Parcel', 'GIA Dossier Included'],
    metals: ['yellow-gold', 'champagne-gold', 'rose-gold'],
    defaultMetal: 'yellow-gold',
    customizable: { settingId: 'bezel', cutId: 'oval', orientation: 'east-west', gemstone: 'champagne', carat: 2.52, origin: 'natural', colorGrade: 'H', clarityGrade: 'VS2', metalId: 'yellow-gold' },
  },
  {
    id: 'prod-vault-setting',
    slug: 'zaynah-signature-setting',
    title: 'ZAYNAH Signature Setting',
    category: 'Vault',
    collectionSlug: 'loose-natural-diamonds',
    tags: ['loose-natural-diamonds', 'diamond-vault', 'bridal', 'engagement-rings'],
    collection: 'Loose Natural Diamonds',
    price: 7500,
    availability: 'Made to Order',
    shipWindow: 'Made in 2–3 Weeks',
    image: '/images/hero-luxury-ring.jpg',
    alt: 'ZAYNAH Signature bespoke engagement ring mounting',
    summary: 'Our iconic sculpted low-profile mounting engineered individually around any loose natural diamond from The Diamond Vault.',
    specs: ['Custom-Fitted to Your Stone', 'Recycled 18k Gold or Platinum', 'Complimentary Laser Engraving', 'Interactive 3D Preview'],
    metals: ['yellow-gold', 'champagne-gold', 'platinum', 'rose-gold'],
    defaultMetal: 'yellow-gold',
    customizable: { settingId: 'bezel', bandFinish: 'satin-brushed', bandProfile: 'flat-cigar', bandWidthMm: 2.8 },
  },
];

export const JOURNAL_STORIES: JournalStory[] = [
  {
    id: 'journal-antwerp-cuts',
    slug: 'anatomy-of-quiet-brilliance',
    kicker: 'Beyond The Ring',
    title: 'The Anatomy of Quiet Brilliance: Step Cuts & Champagne Earth Tones',
    excerpt: 'Why elongated ovals, emerald step cuts, and warm brown diamonds define the new heirloom silhouette.',
    readTime: '4 min read',
    publishedAt: 'November 2026',
    image: '/images/diamond-vault.jpg',
    body: [
      'True radiance rarely shouts. When evaluating loose parcels in Antwerp, our gemologists begin not with sterile color charts, but with light temperament—the calm interplay between broad flashes and organic warmth that gives an antique cushion or champagne stone character.',
      'Step-cut emerald and Asscher diamonds behave like miniature architectural halls. We pair them with low-profile brushed bezels or ultra-fine claw prongs so the metal frames the stone cleanly from every angle.',
      'Before setting, every diamond receives an optional 20-micron laser inscription along its girdle—an invisible personal signature permanently bonded to your heirloom.',
    ],
  },
  {
    id: 'journal-bezel-revival',
    slug: 'east-west-bezel-revival',
    kicker: 'Design Notes',
    title: 'Why the East-West Bezel Became Our Signature Silhouette',
    excerpt: 'How turning a diamond horizontally and wrapping its waist in satin 18k gold reimagines daily bridal wear.',
    readTime: '3 min read',
    publishedAt: 'October 2026',
    image: '/images/eastwest-bezel.jpg',
    body: [
      'Setting an oval or emerald cut East-West immediately changes the relationship between diamond and hand—spanning across the finger with architectural ease and sitting lower so sweaters and gloves never snag.',
      'By sculpting an open side gallery underneath the bezel rim, horizontal daylight enters the pavilion freely, preserving full brilliance while eliminating visual clutter.',
    ],
  },
];
