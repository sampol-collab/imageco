import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Calculator, Sliders } from 'lucide-react';
import { formatPresetLabel, formatPresetSlug, TARGET_SIZE_PRESETS_KB } from '../config/site';
import { formatBytes } from '../lib/compression/validation';
import { localizePath, type LocaleCode } from '../i18n/locales';
import { getExtensionsUi } from '../i18n/extensionsUi';

export interface CompressionRatioCalculatorProps {
  locale?: LocaleCode;
}

export default function CompressionRatioCalculator({
  locale = 'en',
}: CompressionRatioCalculatorProps) {
  const extUi = getExtensionsUi(locale);
  const ui = extUi.calculator;

  const [tab, setTab] = useState<'ratio' | 'estimator'>('ratio');
  const ratioTabRef = useRef<HTMLButtonElement | null>(null);
  const estTabRef = useRef<HTMLButtonElement | null>(null);

  // Ratio calculator state
  const [origVal, setOrigVal] = useState<number>(2.4);
  const [origUnit, setOrigUnit] = useState<'KB' | 'MB'>('MB');
  const [compVal, setCompVal] = useState<number>(180);
  const [compUnit, setCompUnit] = useState<'KB' | 'MB'>('KB');

  // Resolution/size estimator state
  const [widthPx, setWidthPx] = useState<number>(1920);
  const [heightPx, setHeightPx] = useState<number>(1080);
  const [format, setFormat] = useState<'jpeg' | 'webp' | 'avif' | 'png'>('webp');
  const [tier, setTier] = useState<'light' | 'balanced' | 'high'>('balanced');

  const ratioResults = useMemo(() => {
    const origBytes = Math.max(1024, origVal * (origUnit === 'MB' ? 1024 * 1024 : 1024));
    const compBytes = Math.max(256, compVal * (compUnit === 'MB' ? 1024 * 1024 : 1024));
    const ratio = origBytes / compBytes;
    const savedBytes = origBytes - compBytes;
    const reductionPct = origBytes > 0 ? (savedBytes / origBytes) * 100 : 0;
    const bandwidthPer10k = Math.max(0, savedBytes) * 10_000;

    return {
      ratio,
      savedBytes,
      reductionPct,
      bandwidthPer10k,
    };
  }, [origVal, origUnit, compVal, compUnit]);

  const estimatorResults = useMemo(() => {
    const w = Math.max(16, Math.round(widthPx || 16));
    const h = Math.max(16, Math.round(heightPx || 16));
    const pixels = w * h;
    const rawRgbBytes = pixels * 3; // 24-bit RGB

    // Empirically calibrated BPP factors across natural photographic scenes
    const baseBpp: Record<typeof format, Record<typeof tier, number>> = {
      jpeg: { light: 0.55, balanced: 0.95, high: 1.75 },
      webp: { light: 0.38, balanced: 0.68, high: 1.25 },
      avif: { light: 0.28, balanced: 0.48, high: 0.92 },
      png: { light: 3.2, balanced: 5.5, high: 8.4 },
    };

    const bpp = baseBpp[format][tier];
    const midBytes = (pixels * bpp) / 8;
    const lowBytes = midBytes * 0.72;
    const highBytes = midBytes * 1.35;
    const midKb = Math.max(10, Math.round(midBytes / 1024));

    // Snap to nearest TARGET_SIZE_PRESETS_KB >= 10
    let nearestPreset: number = TARGET_SIZE_PRESETS_KB[0];
    let bestDiff = Infinity;
    for (const p of TARGET_SIZE_PRESETS_KB) {
      const diff = Math.abs(p - midKb);
      if (diff < bestDiff) {
        bestDiff = diff;
        nearestPreset = p;
      }
    }

    return {
      rawRgbBytes,
      lowBytes,
      highBytes,
      midKb,
      bpp,
      targetUrl: localizePath(formatPresetSlug(nearestPreset), locale),
      nearestPresetLabel: formatPresetLabel(nearestPreset, locale),
    };
  }, [widthPx, heightPx, format, tier, locale]);

  const zeroSizeLabel = locale === 'fr' ? '0 o' : '0 B';

  const handleCalcTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = tab === 'ratio' ? 'estimator' : 'ratio';
      setTab(next);
      (next === 'ratio' ? ratioTabRef.current : estTabRef.current)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setTab('ratio');
      ratioTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      setTab('estimator');
      estTabRef.current?.focus();
    }
  };

  return (
    <section
      aria-label={ui.tabRatioCalc}
      className="bg-[#F5F5F4] dark:bg-[#1C1917] border border-[#D6D3D1] dark:border-[#3F3A36] rounded-xl overflow-hidden"
    >
      {/* Tabs */}
      <div
        role="tablist"
        aria-label={ui.tabRatioCalc}
        className="px-4 sm:px-6 border-b border-[#D6D3D1] dark:border-[#3F3A36] bg-[#FAFAF9] dark:bg-[#141210] flex flex-wrap items-center gap-2"
      >
        <button
          ref={ratioTabRef}
          id="calc-tab-ratio"
          type="button"
          role="tab"
          aria-selected={tab === 'ratio'}
          aria-controls="calc-tabpanel"
          tabIndex={tab === 'ratio' ? 0 : -1}
          onClick={() => setTab('ratio')}
          onKeyDown={handleCalcTabKeyDown}
          className={`inline-flex items-center gap-2 px-3.5 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'ratio'
              ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
              : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
          }`}
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          {ui.tabRatioCalc}
        </button>

        <button
          ref={estTabRef}
          id="calc-tab-estimator"
          type="button"
          role="tab"
          aria-selected={tab === 'estimator'}
          aria-controls="calc-tabpanel"
          tabIndex={tab === 'estimator' ? 0 : -1}
          onClick={() => setTab('estimator')}
          onKeyDown={handleCalcTabKeyDown}
          className={`inline-flex items-center gap-2 px-3.5 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'estimator'
              ? 'border-[#C2410C] text-[#C2410C] dark:text-[#FB923C]'
              : 'border-transparent text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]'
          }`}
        >
          <Sliders className="w-4 h-4" aria-hidden="true" />
          {ui.tabSizeEstimator}
        </button>
      </div>

      <div
        id="calc-tabpanel"
        role="tabpanel"
        aria-labelledby={tab === 'ratio' ? 'calc-tab-ratio' : 'calc-tab-estimator'}
        tabIndex={0}
        className="p-5 sm:p-6 space-y-6 focus:outline-none"
      >
        {tab === 'ratio' ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="calc-orig-size"
                  className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]"
                >
                  {ui.originalSizeLabel}
                </label>
                <div className="flex items-center border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] overflow-hidden focus-within:border-[#C2410C]">
                  <input
                    id="calc-orig-size"
                    type="number"
                    min={0.1}
                    step={0.1}
                    value={origVal}
                    onChange={(e) => setOrigVal(Math.max(0.01, Number(e.target.value)))}
                    className="w-full px-3 h-10 text-base font-mono tabular-nums bg-transparent text-[#1C1917] dark:text-[#F5F5F4] focus:outline-none"
                  />
                  <div className="flex border-l border-[#D6D3D1] dark:border-[#44403C] bg-[#E7E5E4]/60 dark:bg-[#1C1917]">
                    {(['KB', 'MB'] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setOrigUnit(u)}
                        className={`px-3 h-10 text-xs font-semibold ${
                          origUnit === u
                            ? 'bg-[#C2410C] text-[#FAFAF9]'
                            : 'text-[#57534E] dark:text-[#A8A29E]'
                        }`}
                      >
                        {u === 'KB' ? ui.unitKb : ui.unitMb}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="calc-comp-size"
                  className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]"
                >
                  {ui.compressedSizeLabel}
                </label>
                <div className="flex items-center border border-[#D6D3D1] dark:border-[#44403C] rounded-lg bg-[#FAFAF9] dark:bg-[#292524] overflow-hidden focus-within:border-[#C2410C]">
                  <input
                    id="calc-comp-size"
                    type="number"
                    min={1}
                    step={1}
                    value={compVal}
                    onChange={(e) => setCompVal(Math.max(0.1, Number(e.target.value)))}
                    className="w-full px-3 h-10 text-base font-mono tabular-nums bg-transparent text-[#1C1917] dark:text-[#F5F5F4] focus:outline-none"
                  />
                  <div className="flex border-l border-[#D6D3D1] dark:border-[#44403C] bg-[#E7E5E4]/60 dark:bg-[#1C1917]">
                    {(['KB', 'MB'] as const).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setCompUnit(u)}
                        className={`px-3 h-10 text-xs font-semibold ${
                          compUnit === u
                            ? 'bg-[#C2410C] text-[#FAFAF9]'
                            : 'text-[#57534E] dark:text-[#A8A29E]'
                        }`}
                      >
                        {u === 'KB' ? ui.unitKb : ui.unitMb}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#FAFAF9] dark:bg-[#141210] border border-[#D6D3D1] dark:border-[#3F3A36]">
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.ratioMetric}</span>
                <span className="text-xl font-bold font-mono tabular-nums text-[#C2410C] dark:text-[#FB923C] mt-1 block">
                  {ratioResults.ratio.toFixed(2)} : 1
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.reductionMetric}</span>
                <span className="text-xl font-bold font-mono tabular-nums text-[#16A34A] dark:text-[#4ADE80] mt-1 block">
                  {ratioResults.reductionPct.toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.savedMetric}</span>
                <span className="text-xl font-bold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4] mt-1 block">
                  {ratioResults.savedBytes >= 0 ? formatBytes(ratioResults.savedBytes, 1, locale) : zeroSizeLabel}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">
                  {ui.bandwidthMetric} ({ui.per10kViews})
                </span>
                <span className="text-xl font-bold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4] mt-1 block">
                  {formatBytes(ratioResults.bandwidthPer10k, 1, locale)}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="est-width" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                  {ui.widthLabel}
                </label>
                <input
                  id="est-width"
                  type="number"
                  min={16}
                  max={12000}
                  value={widthPx}
                  onChange={(e) => setWidthPx(Number(e.target.value))}
                  className="w-full px-3 h-10 text-base font-mono tabular-nums border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="est-height" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                  {ui.heightLabel}
                </label>
                <input
                  id="est-height"
                  type="number"
                  min={16}
                  max={12000}
                  value={heightPx}
                  onChange={(e) => setHeightPx(Number(e.target.value))}
                  className="w-full px-3 h-10 text-base font-mono tabular-nums border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="est-format" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                  {ui.formatLabel}
                </label>
                <select
                  id="est-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as 'jpeg' | 'webp' | 'avif' | 'png')}
                  className="w-full px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg"
                >
                  <option value="webp">WebP</option>
                  <option value="jpeg">JPG / JPEG</option>
                  <option value="avif">AVIF</option>
                  <option value="png">{extUi.pngLosslessOption}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="est-tier" className="block text-sm font-semibold text-[#1C1917] dark:text-[#F5F5F4]">
                  {ui.qualityTierLabel}
                </label>
                <select
                  id="est-tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value as 'light' | 'balanced' | 'high')}
                  className="w-full px-3 h-10 text-sm border border-[#D6D3D1] dark:border-[#44403C] bg-[#FAFAF9] dark:bg-[#292524] text-[#1C1917] dark:text-[#F5F5F4] rounded-lg"
                >
                  <option value="light">{ui.tierLight}</option>
                  <option value="balanced">{ui.tierBalanced}</option>
                  <option value="high">{ui.tierHigh}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#FAFAF9] dark:bg-[#141210] border border-[#D6D3D1] dark:border-[#3F3A36] items-center">
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.rawBitmapLabel}</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4] mt-1 block">
                  {formatBytes(estimatorResults.rawRgbBytes, 1, locale)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.estimatedOutputLabel}</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#C2410C] dark:text-[#FB923C] mt-1 block">
                  {formatBytes(estimatorResults.lowBytes, 0, locale)} – {formatBytes(estimatorResults.highBytes, 0, locale)}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.bppLabel}</span>
                <span className="text-base font-bold font-mono tabular-nums text-[#1C1917] dark:text-[#F5F5F4] mt-1 block">
                  {estimatorResults.bpp.toFixed(2)} bpp
                </span>
              </div>
              <div>
                <a
                  href={estimatorResults.targetUrl}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 h-10 ember-btn-primary text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap"
                >
                  <span>
                    {ui.openInCompressor} ({estimatorResults.nearestPresetLabel})
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{ui.noteText}</p>
          </>
        )}
      </div>
    </section>
  );
}
