'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_RING_CONFIG,
  DIAMOND_CUTS,
  GEMSTONES,
  METALS,
  RING_SETTINGS,
  calculateRingPrice,
  type CartItem,
  type JewelryProduct,
  type JournalStory,
  type MetalId,
  type RingConfiguration,
  type SavedDesign,
} from '@/lib/catalog';

const CART_STORAGE_KEY = 'zaynah_bag_v1';
const DESIGNS_STORAGE_KEY = 'zaynah_designs_v1';
const RECENT_STORAGE_KEY = 'zaynah_recent_v1';
const PROFILE_STORAGE_KEY = 'zaynah_profile_v1';

export interface AccountProfile {
  name: string;
  email: string;
}

interface StoreContextValue {
  cart: CartItem[];
  bagCount: number;
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (open: boolean) => void;
  appointmentOpen: boolean;
  setAppointmentOpen: (open: boolean) => void;
  activeProduct: JewelryProduct | null;
  setActiveProduct: (product: JewelryProduct | null) => void;
  activeStory: JournalStory | null;
  setActiveStory: (story: JournalStory | null) => void;
  ringConfig: RingConfiguration;
  setRingConfig: React.Dispatch<React.SetStateAction<RingConfiguration>>;
  savedDesigns: SavedDesign[];
  saveCurrentDesign: (name: string) => void;
  removeSavedDesign: (id: string) => void;
  recentlyViewed: JewelryProduct[];
  recordProductView: (product: JewelryProduct) => void;
  accountProfile: AccountProfile;
  setAccountProfile: (profile: AccountProfile) => void;
  addReadyToWear: (product: JewelryProduct, metalId: MetalId, ringSize: string) => void;
  addBespokeRing: (config: RingConfiguration) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<JewelryProduct[]>([]);
  const [accountProfile, setAccountProfileState] = useState<AccountProfile>({ name: '', email: '' });
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [activeProduct, setActiveProductState] = useState<JewelryProduct | null>(null);
  const [activeStory, setActiveStory] = useState<JournalStory | null>(null);
  const [ringConfig, setRingConfig] = useState<RingConfiguration>(DEFAULT_RING_CONFIG);

  const hydratedRef = useRef(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedList = window.localStorage.getItem(DESIGNS_STORAGE_KEY);
        if (savedList) {
          const parsed = JSON.parse(savedList);
          if (Array.isArray(parsed)) setSavedDesigns(parsed);
        }
        const savedRecent = window.localStorage.getItem(RECENT_STORAGE_KEY);
        if (savedRecent) {
          const parsed = JSON.parse(savedRecent);
          if (Array.isArray(parsed)) setRecentlyViewed(parsed);
        }
        const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          if (parsed && typeof parsed.name === 'string' && typeof parsed.email === 'string') {
            setAccountProfileState(parsed);
          }
        }
      } catch {
        // Ignore storage errors
      } finally {
        hydratedRef.current = true;
      }
    });
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(DESIGNS_STORAGE_KEY, JSON.stringify(savedDesigns));
    } catch {
      // Ignore quota errors
    }
  }, [savedDesigns]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore quota errors
    }
  }, [recentlyViewed]);

  function recordProductView(product: JewelryProduct) {
    setRecentlyViewed((prev) => [product, ...prev.filter((p) => p.id !== product.id)].slice(0, 4));
  }

  function setActiveProduct(product: JewelryProduct | null) {
    setActiveProductState(product);
    if (product) recordProductView(product);
  }

  function setAccountProfile(profile: AccountProfile) {
    setAccountProfileState(profile);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addReadyToWear(product: JewelryProduct, metalId: MetalId, ringSize: string) {
    const metal = METALS.find((m) => m.id === metalId) ?? METALS[0];
    const itemId = `${product.id}-${metalId}-${ringSize}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) => (i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        {
          id: itemId,
          kind: 'ready-to-wear',
          title: product.title,
          subtitle: `${metal.label} · Size ${ringSize}`,
          unitPrice: product.price,
          quantity: 1,
          image: product.image,
          metalId,
          ringSize,
          productId: product.id,
        },
        ...prev,
      ];
    });
    setBagOpen(true);
  }

  function addBespokeRing(config: RingConfiguration) {
    const pricing = calculateRingPrice(config);
    const setting = RING_SETTINGS.find((s) => s.id === config.settingId) ?? RING_SETTINGS[0];
    const metal = METALS.find((m) => m.id === config.metalId) ?? METALS[0];
    const cut = DIAMOND_CUTS.find((c) => c.id === config.cutId) ?? DIAMOND_CUTS[0];
    const gem = GEMSTONES.find((g) => g.id === config.gemstone) ?? GEMSTONES[0];

    const orientLabel = config.orientation === 'east-west' ? 'East-West' : 'North-South';
    const image =
      config.settingId === 'bezel' && config.orientation === 'east-west'
        ? '/images/eastwest-bezel.jpg'
        : config.cutId === 'emerald'
          ? '/images/emerald-ring.jpg'
          : config.cutId === 'pear'
            ? '/images/pear-halo.jpg'
            : config.gemstone === 'champagne'
              ? '/images/pinky-signet.jpg'
              : '/images/hero-luxury-ring.jpg';

    const item: CartItem = {
      id: `bespoke-${Date.now()}`,
      kind: 'bespoke-ring',
      title: `Bespoke ${setting.label}`,
      subtitle: `${config.carat.toFixed(2)}ct ${orientLabel} ${cut.label} ${gem.label} · ${metal.shortLabel} · ${config.bandWidthMm.toFixed(1)}mm ${config.bandFinish.replace('-', ' ')} · Size ${config.ringSize}`,
      unitPrice: pricing.total,
      quantity: 1,
      image,
      metalId: config.metalId,
      ringSize: config.ringSize,
      ringConfig: structuredClone(config),
    };

    setCart((prev) => [item, ...prev]);
    setBagOpen(true);
  }

  function saveCurrentDesign(name: string) {
    const pricing = calculateRingPrice(ringConfig);
    const cleanName = name.trim() || `Study #${savedDesigns.length + 1}`;
    const entry: SavedDesign = {
      id: `design-${Date.now()}`,
      name: cleanName,
      savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      totalUsd: pricing.total,
      config: structuredClone(ringConfig),
    };
    setSavedDesigns((prev) => [entry, ...prev].slice(0, 6));
  }

  function removeSavedDesign(id: string) {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id));
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        bagCount,
        bagOpen,
        setBagOpen,
        searchOpen,
        setSearchOpen,
        accountOpen,
        setAccountOpen,
        appointmentOpen,
        setAppointmentOpen,
        activeProduct,
        setActiveProduct,
        activeStory,
        setActiveStory,
        ringConfig,
        setRingConfig,
        savedDesigns,
        saveCurrentDesign,
        removeSavedDesign,
        recentlyViewed,
        recordProductView,
        accountProfile,
        setAccountProfile,
        addReadyToWear,
        addBespokeRing,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
