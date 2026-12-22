'use client';

import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Eye, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';
import {
  BAND_ENGRAVING_PRICE,
  DEFAULT_RING_CONFIG,
  DIAMOND_CLARITY_GRADES,
  DIAMOND_COLOR_GRADES,
  DIAMOND_CUTS,
  DIAMOND_INSCRIPTION_PRICE,
  GEMSTONES,
  HIDDEN_HALO_PRICE,
  METALS,
  OUTER_MONOGRAM_PRICE,
  RING_SETTINGS,
  RING_SIZES,
  VAULT_STONES,
  calculateRingPrice,
  formatCurrency,
  type BandFinishId,
  type BandProfileId,
  type EngravingFinish,
  type EngravingFont,
  type RingConfiguration,
} from '@/lib/catalog';
import { useStore } from '@/lib/store-context';
import RingViewer3D, { type CameraPresetId, type LightingMood } from '@/components/RingViewer3D';

type DesignerStep = 'setting' | 'metal' | 'stone' | 'engraving';

export default function DesignerStudio() {
  const {
    ringConfig,
    setRingConfig,
    addBespokeRing,
    savedDesigns,
    saveCurrentDesign,
    removeSavedDesign,
    setAppointmentOpen,
  } = useStore();

  const [step, setStep] = useState<DesignerStep>('setting');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('hero');
  const [lightingMood, setLightingMood] = useState<LightingMood>('daylight');
  const [designName, setDesignName] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const pricing = useMemo(() => calculateRingPrice(ringConfig), [ringConfig]);
  const selectedSetting = RING_SETTINGS.find((s) => s.id === ringConfig.settingId) ?? RING_SETTINGS[0];
  const selectedMetal = METALS.find((m) => m.id === ringConfig.metalId) ?? METALS[0];
  const selectedProngMetal = METALS.find((m) => m.id === ringConfig.prongMetalId) ?? selectedMetal;
  const selectedCut = DIAMOND_CUTS.find((c) => c.id === ringConfig.cutId) ?? DIAMOND_CUTS[0];
  const selectedGem = GEMSTONES.find((g) => g.id === ringConfig.gemstone) ?? GEMSTONES[0];

  function goToStep(next: DesignerStep) {
    setStep(next);
    if (next === 'stone') setCameraPreset('top');
    else if (next === 'engraving') setCameraPreset('engraving');
    else setCameraPreset('hero');
  }

  function applyVaultStone(stoneId: string) {
    const stone = VAULT_STONES.find((s) => s.id === stoneId);
    if (!stone) return;
    setRingConfig((prev) => ({
      ...prev,
      cutId: stone.cutId,
      gemstone: stone.gemstone,
      carat: stone.carat,
      orientation: stone.orientation,
      colorGrade: stone.colorGrade,
      clarityGrade: stone.clarityGrade,
      origin: stone.origin,
    }));
    setCameraPreset('top');
  }

  function handleSaveStudy() {
    saveCurrentDesign(designName || `${selectedCut.label} ${selectedSetting.label.split(' ')[0]}`);
    setDesignName('');
  }

  function handleAddToBag() {
    addBespokeRing(ringConfig);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  }

  function updateConfig<K extends keyof RingConfiguration>(key: K, value: RingConfiguration[K]) {
    setRingConfig((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-10 lg:px-10 lg:py-14">
      {/* Studio Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E2E6E4] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0F3D2E]">
            Bespoke 3D Atelier
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[#111820] lg:text-5xl">
            Design your ring
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#525C64]">
          <button
            type="button"
            onClick={() => {
              setRingConfig(DEFAULT_RING_CONFIG);
              setCameraPreset('hero');
            }}
            className="inline-flex items-center gap-1.5 border border-[#E2E6E4] px-3.5 py-2 font-medium text-[#111820] transition-colors hover:border-[#0F3D2E] hover:text-[#0F3D2E]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => setAppointmentOpen(true)}
            className="border border-[#0B1F3A] px-4 py-2 font-medium text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
          >
            Review with a Gemologist
          </button>
        </div>
      </div>

      {/* Main Split Studio */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Live 3D Studio Viewport + Saved Studies Tray */}
        <div className="lg:col-span-7 lg:sticky lg:top-20">
          <RingViewer3D
            config={ringConfig}
            activePreset={cameraPreset}
            onPresetChange={setCameraPreset}
            lightingMood={lightingMood}
            onLightingChange={setLightingMood}
            tall
          />

          {/* Live Spec Readout Bar */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525C64]">
            <span className="font-medium text-[#111820]">{selectedSetting.label}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedMetal.shortLabel}</span>
            {ringConfig.prongMetalId !== ringConfig.metalId && (
              <>
                <span aria-hidden="true">/</span>
                <span>{selectedProngMetal.shortLabel} Head</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{ringConfig.bandWidthMm.toFixed(1)}mm {ringConfig.bandFinish.replace('-', ' ')}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {ringConfig.carat.toFixed(2)}ct {ringConfig.orientation === 'east-west' ? 'East-West' : ''} {selectedCut.label} {selectedGem.label}
            </span>
          </div>

          {/* Save & Compare Designs Tray */}
          <div className="mt-6 border-t border-[#E2E6E4] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                Saved Ring Studies ({savedDesigns.length})
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={28}
                  value={designName}
                  onChange={(e) => setDesignName(e.target.value)}
                  placeholder="Name this study…"
                  className="w-44 border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#111820] focus:border-[#111820] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveStudy}
                  className="inline-flex items-center gap-1.5 border border-[#111820] px-3 py-1.5 text-xs font-medium text-[#111820] hover:bg-[#111820] hover:text-[#FFFFFF]"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>

            {savedDesigns.length > 0 && (
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                {savedDesigns.map((study) => (
                  <div
                    key={study.id}
                    className="flex items-center justify-between border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setRingConfig(structuredClone(study.config));
                        setCameraPreset('hero');
                      }}
                      className="min-w-0 text-left"
                    >
                      <div className="truncate font-serif text-sm text-[#111820]">{study.name}</div>
                      <div className="text-[11px] text-[#525C64] tabular-nums">
                        {formatCurrency(study.totalUsd)} · {study.savedAt}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedDesign(study.id)}
                      aria-label={`Remove ${study.name}`}
                      className="ml-2 text-[#525C64] hover:text-[#111820]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Deep 4-Step Configurator */}
        <div className="flex flex-col border border-[#E2E6E4] bg-white lg:col-span-5">
          {/* 4 Step Tabs */}
          <div className="grid grid-cols-4 border-b border-[#E2E6E4]">
            {(
              [
                { id: 'setting', label: '1. Setting' },
                { id: 'metal', label: '2. Band' },
                { id: 'stone', label: '3. Stone' },
                { id: 'engraving', label: '4. Engrave' },
              ] as { id: DesignerStep; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => goToStep(tab.id)}
                className={`border-b-2 px-2 py-4 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 ${
                  step === tab.id
                    ? 'border-[#0F3D2E] bg-[#EEF3F1] text-[#0F3D2E]'
                    : 'border-transparent text-[#525C64] hover:text-[#111820]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Step Body */}
          <div className="p-6 lg:p-7">
            {step === 'setting' && (
              <div className="space-y-6">
                <div>
                  <span className="mb-3 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Architectural Setting
                  </span>
                  <div className="space-y-2">
                    {RING_SETTINGS.map((setting) => {
                      const active = ringConfig.settingId === setting.id;
                      return (
                        <button
                          key={setting.id}
                          type="button"
                          onClick={() =>
                            setRingConfig((prev) => ({
                              ...prev,
                              settingId: setting.id,
                              bandWidthMm: setting.defaultBandWidthMm,
                            }))
                          }
                          className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-colors ${
                            active
                              ? 'border-[#111820] bg-[#EEF3F1]'
                              : 'border-[#E2E6E4] hover:border-[#9A7B4F]'
                          }`}
                        >
                          <div className="pr-3">
                            <div className="font-serif text-lg leading-tight text-[#111820]">
                              {setting.label}
                            </div>
                            <div className="mt-0.5 text-xs text-[#525C64]">{setting.subtitle}</div>
                          </div>
                          <span className="text-xs font-medium text-[#111820] tabular-nums whitespace-nowrap shrink-0">
                            {formatCurrency(setting.basePrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hidden Halo Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    updateConfig('hiddenHalo', !ringConfig.hiddenHalo);
                    setCameraPreset('profile');
                  }}
                  className={`flex w-full items-center justify-between border px-4 py-3.5 text-left transition-colors ${
                    ringConfig.hiddenHalo
                      ? 'border-[#111820] bg-[#EEF3F1]'
                      : 'border-[#E2E6E4] hover:border-[#9A7B4F]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#111820]">
                      Hidden Diamond Halo
                    </div>
                    <div className="mt-0.5 text-xs text-[#525C64]">
                      16 micro-diamonds encircling beneath the center stone
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#7B603A] tabular-nums whitespace-nowrap shrink-0">
                    {ringConfig.hiddenHalo ? 'Added' : `+${formatCurrency(HIDDEN_HALO_PRICE)}`}
                  </span>
                </button>
              </div>
            )}

            {step === 'metal' && (
              <div className="space-y-6">
                {/* Band Metal */}
                <div>
                  <span className="mb-2.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Band Metal
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {METALS.map((metal) => (
                      <button
                        key={metal.id}
                        type="button"
                        onClick={() => updateConfig('metalId', metal.id)}
                        className={`flex items-center gap-2.5 border px-3 py-2.5 text-left transition-colors ${
                          ringConfig.metalId === metal.id
                            ? 'border-[#111820] bg-[#EEF3F1]'
                            : 'border-[#E2E6E4] hover:border-[#9A7B4F]'
                        }`}
                      >
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: metal.hex }}
                        />
                        <span className="text-xs font-medium text-[#111820] truncate">
                          {metal.shortLabel}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Two-Tone Head / Prong Metal */}
                <div>
                  <div className="mb-2.5 flex items-baseline justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Head &amp; Prong Metal (Two-Tone)
                    </span>
                    <span className="text-[11px] text-[#525C64]">
                      {ringConfig.prongMetalId !== ringConfig.metalId ? '+$150' : 'Matching'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {METALS.map((metal) => (
                      <button
                        key={metal.id}
                        type="button"
                        onClick={() => updateConfig('prongMetalId', metal.id)}
                        title={metal.label}
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] transition-colors ${
                          ringConfig.prongMetalId === metal.id
                            ? 'border-[#111820] bg-[#EEF3F1] text-[#111820]'
                            : 'border-[#E2E6E4] text-[#525C64]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: metal.hex }}
                        />
                        <span>{metal.shortLabel.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Band Width Slider */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label htmlFor="band-width-slider" className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Band Width
                    </label>
                    <span className="font-serif text-xl text-[#111820] tabular-nums">
                      {ringConfig.bandWidthMm.toFixed(1)} mm
                    </span>
                  </div>
                  <input
                    id="band-width-slider"
                    type="range"
                    min={1.6}
                    max={4.5}
                    step={0.1}
                    value={ringConfig.bandWidthMm}
                    onChange={(e) => updateConfig('bandWidthMm', parseFloat(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none bg-[#E2E6E4] accent-[#111820]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#525C64]">
                    <span>Whisper 1.6mm</span>
                    <span>Cigar 4.5mm</span>
                  </div>
                </div>

                {/* Band Surface Finish */}
                <div>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Surface Finish
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'high-polish', label: 'High Polish' },
                        { id: 'satin-brushed', label: 'Satin Brushed' },
                        { id: 'hammered', label: 'Hammered' },
                      ] as { id: BandFinishId; label: string }[]
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => updateConfig('bandFinish', f.id)}
                        className={`border py-2.5 text-xs font-medium transition-colors ${
                          ringConfig.bandFinish === f.id
                            ? 'border-[#111820] bg-[#111820] text-[#FFFFFF]'
                            : 'border-[#E2E6E4] text-[#525C64] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Band Profile */}
                <div>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Band Profile
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'flat-cigar', label: 'Flat Cigar' },
                        { id: 'comfort-dome', label: 'Comfort Dome' },
                        { id: 'knife-edge', label: 'Knife Edge' },
                      ] as { id: BandProfileId; label: string }[]
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => updateConfig('bandProfile', p.id)}
                        className={`border py-2.5 text-xs font-medium transition-colors ${
                          ringConfig.bandProfile === p.id
                            ? 'border-[#111820] bg-[#EEF3F1] text-[#111820]'
                            : 'border-[#E2E6E4] text-[#525C64] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ring Size */}
                <div>
                  <label htmlFor="designer-size" className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Ring Size (US)
                  </label>
                  <select
                    id="designer-size"
                    value={ringConfig.ringSize}
                    onChange={(e) => updateConfig('ringSize', e.target.value)}
                    className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111820] focus:border-[#111820] focus:outline-none"
                  >
                    {RING_SIZES.map((sz) => (
                      <option key={sz} value={sz}>
                        US Size {sz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 'stone' && (
              <div className="space-y-6">
                {/* Vault Quick-Pick Loose Stones */}
                <div>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#7B603A]">
                    Quick-Pick from the Diamond Vault
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {VAULT_STONES.map((stone) => (
                      <button
                        key={stone.id}
                        type="button"
                        onClick={() => applyVaultStone(stone.id)}
                        className="border border-[#E2E6E4] bg-[#FFFFFF] p-2.5 text-left transition-colors hover:border-[#111820]"
                      >
                        <div className="truncate font-serif text-sm text-[#111820]">{stone.name}</div>
                        <div className="mt-0.5 text-[10px] text-[#525C64]">{stone.originNote}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Gemstone / Fancy Diamond Hue */}
                <div>
                  <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                    Stone Hue / Gemstone
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {GEMSTONES.map((gem) => (
                      <button
                        key={gem.id}
                        type="button"
                        onClick={() => updateConfig('gemstone', gem.id)}
                        className={`flex flex-col items-start border p-2.5 text-left transition-colors ${
                          ringConfig.gemstone === gem.id
                            ? 'border-[#111820] bg-[#EEF3F1]'
                            : 'border-[#E2E6E4] hover:border-[#9A7B4F]'
                        }`}
                      >
                        <span
                          className="mb-1.5 h-4 w-4 rounded-full border border-black/15"
                          style={{ backgroundColor: gem.swatchHex }}
                        />
                        <span className="text-[11px] font-medium leading-tight text-[#111820]">
                          {gem.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cut + Orientation */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Cut Shape
                    </span>
                    <div className="flex border border-[#E2E6E4] bg-[#EEF3F1] p-0.5">
                      {(
                        [
                          { id: 'north-south', label: 'N–S' },
                          { id: 'east-west', label: 'East–West' },
                        ] as const
                      ).map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => updateConfig('orientation', o.id)}
                          className={`px-2.5 py-1 text-[10px] font-medium ${
                            ringConfig.orientation === o.id
                              ? 'bg-[#FFFFFF] text-[#111820]'
                              : 'text-[#525C64]'
                          }`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {DIAMOND_CUTS.map((cut) => (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => updateConfig('cutId', cut.id)}
                        className={`border px-2 py-2 text-center text-[11px] font-medium transition-colors ${
                          ringConfig.cutId === cut.id
                            ? 'border-[#111820] bg-[#111820] text-[#FFFFFF]'
                            : 'border-[#E2E6E4] text-[#525C64] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {cut.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Carat Slider */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label htmlFor="studio-carat" className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Carat Weight
                    </label>
                    <span className="font-serif text-2xl text-[#111820] tabular-nums">
                      {ringConfig.carat.toFixed(2)} ct
                    </span>
                  </div>
                  <input
                    id="studio-carat"
                    type="range"
                    min={0.75}
                    max={4.0}
                    step={0.05}
                    value={ringConfig.carat}
                    onChange={(e) => updateConfig('carat', parseFloat(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none bg-[#E2E6E4] accent-[#111820]"
                  />
                </div>

                {/* Origin + Grades */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="origin-sel" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#525C64]">
                      Origin
                    </label>
                    <select
                      id="origin-sel"
                      value={ringConfig.origin}
                      onChange={(e) =>
                        updateConfig('origin', e.target.value as RingConfiguration['origin'])
                      }
                      className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-2.5 py-2 text-xs text-[#111820]"
                    >
                      <option value="lab-grown">Lab-Grown</option>
                      <option value="natural">Antwerp Natural</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="color-sel" className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#525C64]">
                      Color / Clarity
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        id="color-sel"
                        value={ringConfig.colorGrade}
                        onChange={(e) =>
                          updateConfig('colorGrade', e.target.value as RingConfiguration['colorGrade'])
                        }
                        className="w-1/2 border border-[#E2E6E4] bg-[#FFFFFF] px-2 py-2 text-xs"
                      >
                        {DIAMOND_COLOR_GRADES.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.id}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="Clarity grade"
                        value={ringConfig.clarityGrade}
                        onChange={(e) =>
                          updateConfig('clarityGrade', e.target.value as RingConfiguration['clarityGrade'])
                        }
                        className="w-1/2 border border-[#E2E6E4] bg-[#FFFFFF] px-2 py-2 text-xs"
                      >
                        {DIAMOND_CLARITY_GRADES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.id}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 'engraving' && (
              <div className="space-y-6">
                {/* Inner Band Engraving */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="inner-eng" className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Inner Band Engraving
                    </label>
                    <span className="text-xs text-[#525C64] tabular-nums">
                      +{formatCurrency(BAND_ENGRAVING_PRICE)}
                    </span>
                  </div>
                  <input
                    id="inner-eng"
                    type="text"
                    maxLength={30}
                    value={ringConfig.engraving.bandText}
                    onFocus={() => setCameraPreset('engraving')}
                    onChange={(e) =>
                      updateConfig('engraving', { ...ringConfig.engraving, bandText: e.target.value })
                    }
                    placeholder="e.g. Always & Still · 2026"
                    className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3.5 py-2.5 font-serif text-base text-[#111820]"
                  />
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#525C64]">
                    <span>{ringConfig.engraving.bandText.length} / 30 chars</span>
                    <button
                      type="button"
                      onClick={() => setCameraPreset('engraving')}
                      className="inline-flex items-center gap-1 font-medium text-[#7B603A]"
                    >
                      <Eye className="h-3 w-3" /> Focus inner band
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'garamond', label: 'EB Garamond' },
                        { id: 'script', label: 'Italic Script' },
                        { id: 'classic-caps', label: 'Caps' },
                      ] as { id: EngravingFont; label: string }[]
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setCameraPreset('engraving');
                          updateConfig('engraving', { ...ringConfig.engraving, bandFont: f.id });
                        }}
                        className={`border py-2 text-[11px] font-medium ${
                          ringConfig.engraving.bandFont === f.id
                            ? 'border-[#111820] bg-[#EEF3F1] text-[#111820]'
                            : 'border-[#E2E6E4] text-[#525C64]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'laser-dark', label: 'Laser Dark' },
                        { id: 'deep-etch', label: 'Deep Etch' },
                        { id: 'gold-leaf', label: 'Gold Leaf' },
                      ] as { id: EngravingFinish; label: string }[]
                    ).map((fin) => (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() => {
                          setCameraPreset('engraving');
                          updateConfig('engraving', { ...ringConfig.engraving, bandFinish: fin.id });
                        }}
                        className={`border py-1.5 text-[11px] font-medium ${
                          ringConfig.engraving.bandFinish === fin.id
                            ? 'border-[#111820] bg-[#111820] text-[#FFFFFF]'
                            : 'border-[#E2E6E4] text-[#525C64]'
                        }`}
                      >
                        {fin.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Outer Band Monogram */}
                <div className="border-t border-[#E2E6E4] pt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="outer-mono" className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Outer Band Monogram
                    </label>
                    <span className="text-xs text-[#525C64] tabular-nums">
                      +{formatCurrency(OUTER_MONOGRAM_PRICE)}
                    </span>
                  </div>
                  <input
                    id="outer-mono"
                    type="text"
                    maxLength={6}
                    value={ringConfig.engraving.outerMonogram}
                    onFocus={() => setCameraPreset('monogram')}
                    onChange={(e) =>
                      updateConfig('engraving', {
                        ...ringConfig.engraving,
                        outerMonogram: e.target.value,
                      })
                    }
                    placeholder="e.g. E.M."
                    className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3.5 py-2.5 font-serif text-base uppercase tracking-[0.2em] text-[#111820]"
                  />
                  <button
                    type="button"
                    onClick={() => setCameraPreset('monogram')}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#7B603A]"
                  >
                    <Eye className="h-3 w-3" /> Focus outer crest
                  </button>
                </div>

                {/* Microscopic Diamond Girdle Inscription */}
                <div className="border-t border-[#E2E6E4] pt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <label htmlFor="girdle-eng" className="text-xs font-medium uppercase tracking-[0.14em] text-[#525C64]">
                      Diamond Girdle Inscription
                    </label>
                    <span className="text-xs text-[#525C64] tabular-nums">
                      +{formatCurrency(DIAMOND_INSCRIPTION_PRICE)}
                    </span>
                  </div>
                  <input
                    id="girdle-eng"
                    type="text"
                    maxLength={18}
                    value={ringConfig.engraving.diamondInscription}
                    onFocus={() => setCameraPreset('girdle')}
                    onChange={(e) =>
                      updateConfig('engraving', {
                        ...ringConfig.engraving,
                        diamondInscription: e.target.value,
                      })
                    }
                    placeholder="e.g. ZN-2026-SORA"
                    className="w-full border border-[#E5E5E5] bg-white px-3.5 py-2.5 font-sans text-sm uppercase tracking-[0.14em] text-[#111820]"
                  />
                  <button
                    type="button"
                    onClick={() => setCameraPreset('girdle')}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#7B603A]"
                  >
                    <Eye className="h-3 w-3" /> Open 40× diamond loupe
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Pricing & Checkout Footer */}
          <div className="border-t border-[#E5E5E5] bg-white p-6 lg:p-7">
            <div className="space-y-1.5 text-xs text-[#666666]">
              <div className="flex justify-between">
                <span>Setting, metal &amp; finish</span>
                <span className="tabular-nums text-[#111820]">{formatCurrency(pricing.settingPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>Center stone ({ringConfig.carat.toFixed(2)}ct {selectedCut.label})</span>
                <span className="tabular-nums text-[#111820]">{formatCurrency(pricing.stonePrice)}</span>
              </div>
              {pricing.engravingPrice > 0 && (
                <div className="flex justify-between">
                  <span>Laser engraving &amp; monogram</span>
                  <span className="tabular-nums text-[#111820]">{formatCurrency(pricing.engravingPrice)}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-[#E5E5E5] pt-4">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#666666]">
                Total Commission
              </span>
              <span className="font-serif text-3xl text-[#111820] tabular-nums">
                {formatCurrency(pricing.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-[#0F3D2E] py-4 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C]"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add Bespoke Ring to Bag</span>
              )}
            </button>

            <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[11px] text-[#525C64]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9A7B4F]" />
              <span>Lifetime Warranty · Insured Delivery · Free Resizing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
