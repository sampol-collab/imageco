import { quantizeImageDataForPng } from './quantizer';
import { optimizeSvgMarkup } from './svg';
import type {
  CompressionOptions,
  CompressionResult,
  OutputFormatOption,
  SupportedMime,
  TargetAttainmentStatus,
} from './types';
import {
  MAX_IMAGE_DIMENSION,
  calculateCompressionRatio,
  formatBytes,
  mimeToExtension,
} from './validation';

interface DecodedImage {
  width: number;
  height: number;
  drawToCanvas: (
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    w: number,
    h: number,
  ) => void;
  cleanup: () => void;
}

let cachedAvifEncodeSupported: boolean | null = null;

async function supportsAvifEncoding(): Promise<boolean> {
  if (cachedAvifEncodeSupported !== null) return cachedAvifEncodeSupported;
  try {
    const { canvas } = createSurface(2, 2);
    const blob = await encodeCanvasRaw(canvas, 'image/avif', 0.8);
    cachedAvifEncodeSupported = blob.type === 'image/avif' && blob.size > 0;
  } catch {
    cachedAvifEncodeSupported = false;
  }
  return cachedAvifEncodeSupported;
}

async function decodeImage(blob: Blob, detectedMime: SupportedMime): Promise<DecodedImage> {
  if (detectedMime !== 'image/svg+xml' && typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(blob);
    return {
      width: bitmap.width,
      height: bitmap.height,
      drawToCanvas: (ctx, w, h) => {
        ctx.drawImage(bitmap, 0, 0, w, h);
      },
      cleanup: () => {
        bitmap.close();
      },
    };
  }

  // Fallback / SVG rasterization path via HTMLImageElement
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode image in browser.'));
      el.src = url;
    });
    return {
      width: img.naturalWidth || 512,
      height: img.naturalHeight || 512,
      drawToCanvas: (ctx, w, h) => {
        ctx.drawImage(img, 0, 0, w, h);
      },
      cleanup: () => {
        URL.revokeObjectURL(url);
      },
    };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err;
  }
}

function createSurface(width: number, height: number): {
  canvas: OffscreenCanvas | HTMLCanvasElement;
  ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
} {
  if (typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('OffscreenCanvas 2D context unavailable.');
    return { canvas, ctx };
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('HTMLCanvasElement 2D context unavailable.');
  return { canvas, ctx };
}

async function encodeCanvasRaw(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  mime: SupportedMime,
  quality?: number,
): Promise<Blob> {
  if (typeof OffscreenCanvas !== 'undefined' && canvas instanceof OffscreenCanvas) {
    return canvas.convertToBlob({
      type: mime,
      quality: mime === 'image/png' ? undefined : quality,
    });
  }

  return new Promise<Blob>((resolve, reject) => {
    (canvas as HTMLCanvasElement).toBlob(
      (b) => (b ? resolve(b) : reject(new Error(`Browser failed to encode ${mime}`))),
      mime,
      mime === 'image/png' ? undefined : quality,
    );
  });
}

async function encodeCanvas(
  canvas: OffscreenCanvas | HTMLCanvasElement,
  mime: SupportedMime,
  quality?: number,
): Promise<Blob> {
  return encodeCanvasRaw(canvas, mime, quality);
}

function renderScaled(
  decoded: DecodedImage,
  targetW: number,
  targetH: number,
  outputMime: SupportedMime,
  quantizeLevels?: number,
): { canvas: OffscreenCanvas | HTMLCanvasElement } {
  const w = Math.max(1, Math.round(targetW));
  const h = Math.max(1, Math.round(targetH));
  const { canvas, ctx } = createSurface(w, h);

  // Fill opaque white backdrop when converting transparent PNG/WebP/SVG to JPEG
  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.clearRect(0, 0, w, h);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  decoded.drawToCanvas(ctx, w, h);

  if (quantizeLevels && outputMime === 'image/png') {
    const imgData = ctx.getImageData(0, 0, w, h);
    const quantized = quantizeImageDataForPng(imgData, quantizeLevels);
    ctx.putImageData(quantized, 0, 0);
  }

  return { canvas };
}

function resolveBaseDimensions(
  origW: number,
  origH: number,
  options: CompressionOptions,
): { width: number; height: number; resized: boolean } {
  let w = origW;
  let h = origH;

  if (options.resizePercent && options.resizePercent > 0 && options.resizePercent !== 100) {
    const factor = options.resizePercent / 100;
    w = Math.max(1, Math.round(origW * factor));
    h = Math.max(1, Math.round(origH * factor));
  } else if (options.maxWidth || options.maxHeight) {
    const reqW = options.maxWidth && options.maxWidth > 0 ? options.maxWidth : origW;
    const reqH = options.maxHeight && options.maxHeight > 0 ? options.maxHeight : origH;

    if (options.maintainAspectRatio !== false) {
      const ratio = Math.min(reqW / origW, reqH / origH);
      w = Math.max(1, Math.round(origW * ratio));
      h = Math.max(1, Math.round(origH * ratio));
    } else {
      w = Math.max(1, Math.round(reqW));
      h = Math.max(1, Math.round(reqH));
    }
  }

  // Cap within safe browser canvas limits
  if (w > MAX_IMAGE_DIMENSION || h > MAX_IMAGE_DIMENSION) {
    const ratio = Math.min(MAX_IMAGE_DIMENSION / w, MAX_IMAGE_DIMENSION / h);
    w = Math.round(w * ratio);
    h = Math.round(h * ratio);
  }

  return { width: w, height: h, resized: w !== origW || h !== origH };
}

async function resolveRasterOutputMime(
  detectedMime: SupportedMime,
  requested: OutputFormatOption,
): Promise<{ outputMime: SupportedMime; fallbackNote?: string }> {
  let desired: SupportedMime =
    requested === 'original' ? detectedMime : requested;

  // Browsers cannot encode BMP or GIF via Canvas; convert cleanly to lightweight WebP
  if (desired === 'image/bmp' || desired === 'image/gif') {
    return {
      outputMime: 'image/webp',
      fallbackNote: `${desired === 'image/bmp' ? 'BMP' : 'Static GIF'} was converted to WebP for native browser compression.`,
    };
  }

  if (desired === 'image/avif') {
    const avifSupported = await supportsAvifEncoding();
    if (!avifSupported) {
      return {
        outputMime: 'image/webp',
        fallbackNote:
          'This browser does not support native AVIF encoding yet; encoded as lightweight WebP instead.',
      };
    }
  }

  return { outputMime: desired };
}

export async function compressImageInBrowser(
  file: Blob,
  detectedMime: SupportedMime,
  options: CompressionOptions,
  onProgress?: (percent: number) => void,
): Promise<CompressionResult> {
  onProgress?.(5);

  // 0. Native SVG Vector XML Minification Path (when keeping SVG format and not explicitly resizing raster)
  if (
    detectedMime === 'image/svg+xml' &&
    options.outputFormat === 'original' &&
    !options.maxWidth &&
    !options.maxHeight &&
    (!options.resizePercent || options.resizePercent === 100)
  ) {
    const rawSvg = await file.text();
    onProgress?.(45);
    const { optimizedSvg, width, height } = optimizeSvgMarkup(rawSvg, 2);
    const optBlob = new Blob([optimizedSvg], { type: 'image/svg+xml' });
    const finalBlob = optBlob.size > 0 && optBlob.size < file.size ? optBlob : file;
    const savedBytes = file.size - finalBlob.size;
    const savedPercent = file.size > 0 ? (savedBytes / file.size) * 100 : 0;
    const compressionRatio = calculateCompressionRatio(file.size, finalBlob.size);
    const targetBytes = options.mode === 'target-size' ? Math.max(512, options.targetBytes ?? 100 * 1024) : null;
    const attainment: TargetAttainmentStatus =
      targetBytes === null
        ? 'achieved'
        : finalBlob.size <= targetBytes
          ? file.size <= targetBytes
            ? 'already-under-target'
            : 'achieved'
          : finalBlob.size <= targetBytes * 1.15
            ? 'approximate'
            : 'unachievable';

    onProgress?.(100);
    return {
      blob: finalBlob,
      outputMime: 'image/svg+xml',
      outputExtension: 'svg',
      originalBytes: file.size,
      compressedBytes: finalBlob.size,
      savedBytes,
      savedPercent,
      compressionRatio,
      originalWidth: width,
      originalHeight: height,
      outputWidth: width,
      outputHeight: height,
      qualityUsed: null,
      iterations: 1,
      scaledDown: false,
      paletteReduced: false,
      attainment,
      explanation:
        finalBlob === file
          ? `SVG vector markup (${formatBytes(file.size)}) is already compact; kept original XML untouched.`
          : `Optimized SVG XML vector markup (comments, editor metadata, and redundant decimal precision stripped) while preserving infinite vector scaling.`,
      suggestion:
        attainment === 'unachievable'
          ? 'SVG files contain vector XML instructions; to hit ultra-tiny pixel limits or convert to WebP/PNG, change Output Format above.'
          : undefined,
    };
  }

  const decoded = await decodeImage(file, detectedMime);

  try {
    const origW = decoded.width;
    const origH = decoded.height;
    const origBytes = file.size;

    if (origW <= 0 || origH <= 0) {
      throw new Error('Image has invalid zero dimensions.');
    }
    if (origW > MAX_IMAGE_DIMENSION || origH > MAX_IMAGE_DIMENSION) {
      throw new Error(
        `Image dimensions (${origW}×${origH}) exceed safe browser limit of ${MAX_IMAGE_DIMENSION}px.`,
      );
    }

    const { outputMime, fallbackNote } = await resolveRasterOutputMime(
      detectedMime,
      options.outputFormat,
    );
    const outputExtension = mimeToExtension(outputMime);

    const baseDims = resolveBaseDimensions(origW, origH, options);
    const hasExplicitResize = baseDims.resized;

    onProgress?.(15);

    // 1. Quality / Optimize-for-Web direct modes
    if (options.mode === 'quality' || options.mode === 'optimize-web') {
      let targetW = baseDims.width;
      let targetH = baseDims.height;

      if (options.mode === 'optimize-web' && !hasExplicitResize) {
        const maxWebEdge = 1920;
        if (targetW > maxWebEdge || targetH > maxWebEdge) {
          const factor = Math.min(maxWebEdge / targetW, maxWebEdge / targetH);
          targetW = Math.round(targetW * factor);
          targetH = Math.round(targetH * factor);
        }
      }

      const quality =
        options.mode === 'optimize-web'
          ? 0.82
          : Math.min(1, Math.max(0.05, options.quality));

      const { canvas } = renderScaled(decoded, targetW, targetH, outputMime);
      onProgress?.(60);

      let blob = await encodeCanvas(canvas, outputMime, quality);
      let paletteReduced = false;

      if (outputMime === 'image/png' && blob.size > origBytes && !hasExplicitResize && options.allowPngPaletteOptimization) {
        const { canvas: qCanvas } = renderScaled(decoded, targetW, targetH, outputMime, 32);
        const qBlob = await encodeCanvas(qCanvas, outputMime);
        if (qBlob.size < blob.size) {
          blob = qBlob;
          paletteReduced = true;
        }
      }

      if (
        blob.size >= origBytes &&
        outputMime === detectedMime &&
        !hasExplicitResize &&
        targetW === origW &&
        targetH === origH
      ) {
        blob = file;
      }

      onProgress?.(100);
      const savedBytes = origBytes - blob.size;
      const savedPercent = origBytes > 0 ? (savedBytes / origBytes) * 100 : 0;
      const compressionRatio = calculateCompressionRatio(origBytes, blob.size);

      const baseExplanation =
        blob === file
          ? 'Original file was already maximally compact for this format; returned unchanged to prevent size inflation.'
          : options.mode === 'optimize-web'
            ? `Optimized for fast web delivery (${outputExtension.toUpperCase()}, metadata stripped).`
            : `Compressed at ${Math.round(quality * 100)}% quality setting.`;

      return {
        blob,
        outputMime,
        outputExtension,
        originalBytes: origBytes,
        compressedBytes: blob.size,
        savedBytes,
        savedPercent,
        compressionRatio,
        originalWidth: origW,
        originalHeight: origH,
        outputWidth: targetW,
        outputHeight: targetH,
        qualityUsed: outputMime === 'image/png' ? null : Math.round(quality * 100),
        iterations: 1,
        scaledDown: targetW < origW || targetH < origH,
        paletteReduced,
        attainment: 'achieved',
        explanation: fallbackNote ? `${baseExplanation} ${fallbackNote}` : baseExplanation,
      };
    }

    // 2. TARGET-SIZE MODE (Core Differentiator)
    const targetBytes = Math.max(1024, options.targetBytes ?? 100 * 1024);

    if (
      origBytes <= targetBytes &&
      outputMime === detectedMime &&
      !hasExplicitResize &&
      options.targetStrategy === 'below'
    ) {
      onProgress?.(100);
      return {
        blob: file,
        outputMime,
        outputExtension,
        originalBytes: origBytes,
        compressedBytes: origBytes,
        savedBytes: 0,
        savedPercent: 0,
        compressionRatio: 1,
        originalWidth: origW,
        originalHeight: origH,
        outputWidth: origW,
        outputHeight: origH,
        qualityUsed: null,
        iterations: 0,
        scaledDown: false,
        paletteReduced: false,
        attainment: 'already-under-target',
        explanation: `Original file (${formatBytes(origBytes)}) is already under your ${formatBytes(targetBytes)} target. Kept original pixels untouched.`,
      };
    }

    let iterations = 0;

    // 2A. Lossless PNG target-size path
    if (outputMime === 'image/png') {
      let currentW = baseDims.width;
      let currentH = baseDims.height;
      let bestBlob: Blob | null = null;
      let bestW = currentW;
      let bestH = currentH;
      let bestPaletteReduced = false;

      const tryPng = async (w: number, h: number, quantLevels?: number): Promise<Blob> => {
        iterations++;
        const { canvas } = renderScaled(decoded, w, h, 'image/png', quantLevels);
        return encodeCanvas(canvas, 'image/png');
      };

      const baseBlob = await tryPng(currentW, currentH);
      bestBlob = baseBlob;
      onProgress?.(35);

      if (baseBlob.size <= targetBytes) {
        onProgress?.(100);
        return buildTargetResult({
          blob: baseBlob,
          origBytes,
          origW,
          origH,
          outW: currentW,
          outH: currentH,
          outputMime,
          qualityUsed: null,
          iterations,
          paletteReduced: false,
          targetBytes,
          strategy: options.targetStrategy,
          fallbackNote,
        });
      }

      if (options.allowPngPaletteOptimization) {
        for (const levels of [32, 16, 8, 5]) {
          const qBlob = await tryPng(currentW, currentH, levels);
          if (qBlob.size < bestBlob.size) {
            bestBlob = qBlob;
            bestW = currentW;
            bestH = currentH;
            bestPaletteReduced = true;
          }
          if (qBlob.size <= targetBytes) {
            onProgress?.(100);
            return buildTargetResult({
              blob: qBlob,
              origBytes,
              origW,
              origH,
              outW: currentW,
              outH: currentH,
              outputMime,
              qualityUsed: null,
              iterations,
              paletteReduced: true,
              targetBytes,
              strategy: options.targetStrategy,
              fallbackNote,
            });
          }
        }
      }

      onProgress?.(60);

      if (options.allowDimensionScaling) {
        for (let step = 0; step < 5; step++) {
          const ratio = Math.sqrt(targetBytes / bestBlob.size) * 0.90;
          const clampedRatio = Math.max(0.28, Math.min(0.84, ratio));
          const nextW = Math.max(64, Math.round(currentW * clampedRatio));
          const nextH = Math.max(64, Math.round(currentH * clampedRatio));
          if (nextW === currentW && nextH === currentH) break;
          currentW = nextW;
          currentH = nextH;

          const scaledBlob = await tryPng(currentW, currentH);
          if (scaledBlob.size < bestBlob.size) {
            bestBlob = scaledBlob;
            bestW = currentW;
            bestH = currentH;
            bestPaletteReduced = false;
          }
          if (scaledBlob.size <= targetBytes) break;

          if (options.allowPngPaletteOptimization) {
            const scaledQuant = await tryPng(currentW, currentH, 16);
            if (scaledQuant.size < bestBlob.size) {
              bestBlob = scaledQuant;
              bestW = currentW;
              bestH = currentH;
              bestPaletteReduced = true;
            }
            if (scaledQuant.size <= targetBytes) break;
          }
          onProgress?.(65 + step * 6);
        }
      }

      onProgress?.(100);
      return buildTargetResult({
        blob: bestBlob,
        origBytes,
        origW,
        origH,
        outW: bestW,
        outH: bestH,
        outputMime,
        qualityUsed: null,
        iterations,
        paletteReduced: bestPaletteReduced,
        targetBytes,
        strategy: options.targetStrategy,
        fallbackNote,
      });
    }

    // 2B. Lossy JPG / WebP / AVIF target-size path
    let currentW = baseDims.width;
    let currentH = baseDims.height;

    const qualitySearchAtSize = async (
      w: number,
      h: number,
      minQ: number,
      maxQ: number,
      steps: number,
    ): Promise<{
      bestUnder: { blob: Blob; quality: number } | null;
      smallest: { blob: Blob; quality: number };
      closest: { blob: Blob; quality: number };
    }> => {
      const { canvas } = renderScaled(decoded, w, h, outputMime);

      iterations++;
      const highBlob = await encodeCanvas(canvas, outputMime, maxQ);
      let bestUnder: { blob: Blob; quality: number } | null =
        highBlob.size <= targetBytes ? { blob: highBlob, quality: maxQ } : null;
      let smallest = { blob: highBlob, quality: maxQ };
      let closest = { blob: highBlob, quality: maxQ };

      if (highBlob.size <= targetBytes && options.targetStrategy === 'below') {
        return { bestUnder, smallest, closest };
      }

      let low = minQ;
      let high = maxQ;

      for (let i = 0; i < steps; i++) {
        const mid = (low + high) / 2;
        iterations++;
        const blob = await encodeCanvas(canvas, outputMime, mid);

        if (blob.size < smallest.blob.size) {
          smallest = { blob, quality: mid };
        }
        if (Math.abs(blob.size - targetBytes) < Math.abs(closest.blob.size - targetBytes)) {
          closest = { blob, quality: mid };
        }

        if (blob.size <= targetBytes) {
          if (!bestUnder || mid > bestUnder.quality) {
            bestUnder = { blob, quality: mid };
          }
          low = mid;
        } else {
          high = mid;
        }

        if (high - low < 0.025) break;
      }

      return { bestUnder, smallest, closest };
    };

    const minAcceptableQuality = 0.25;
    let search = await qualitySearchAtSize(currentW, currentH, minAcceptableQuality, 0.95, 8);
    onProgress?.(60);

    let chosen =
      options.targetStrategy === 'closest'
        ? search.closest
        : search.bestUnder ?? search.smallest;

    if (chosen.blob.size > targetBytes && options.allowDimensionScaling) {
      let bestScaledUnder: { blob: Blob; quality: number; w: number; h: number } | null = null;
      let bestOverall = { ...chosen, w: currentW, h: currentH };

      for (let pass = 0; pass < 4; pass++) {
        const ratio = Math.sqrt(targetBytes / bestOverall.blob.size) * 0.92;
        const clampedRatio = Math.max(0.28, Math.min(0.85, ratio));
        const nextW = Math.max(96, Math.round(currentW * clampedRatio));
        const nextH = Math.max(96, Math.round(currentH * clampedRatio));

        if (nextW === currentW && nextH === currentH) break;
        currentW = nextW;
        currentH = nextH;

        const passSearch = await qualitySearchAtSize(currentW, currentH, 0.30, 0.90, 6);
        const candidate =
          options.targetStrategy === 'closest'
            ? passSearch.closest
            : passSearch.bestUnder ?? passSearch.smallest;

        if (candidate.blob.size < bestOverall.blob.size) {
          bestOverall = { ...candidate, w: currentW, h: currentH };
        }
        if (passSearch.bestUnder) {
          bestScaledUnder = { ...passSearch.bestUnder, w: currentW, h: currentH };
          break;
        }
        onProgress?.(65 + pass * 8);
      }

      if (bestScaledUnder) {
        onProgress?.(100);
        return buildTargetResult({
          blob: bestScaledUnder.blob,
          origBytes,
          origW,
          origH,
          outW: bestScaledUnder.w,
          outH: bestScaledUnder.h,
          outputMime,
          qualityUsed: Math.round(bestScaledUnder.quality * 100),
          iterations,
          paletteReduced: false,
          targetBytes,
          strategy: options.targetStrategy,
          fallbackNote,
        });
      }

      onProgress?.(100);
      return buildTargetResult({
        blob: bestOverall.blob,
        origBytes,
        origW,
        origH,
        outW: bestOverall.w,
        outH: bestOverall.h,
        outputMime,
        qualityUsed: Math.round(bestOverall.quality * 100),
        iterations,
        paletteReduced: false,
        targetBytes,
        strategy: options.targetStrategy,
        fallbackNote,
      });
    }

    onProgress?.(100);
    return buildTargetResult({
      blob: chosen.blob,
      origBytes,
      origW,
      origH,
      outW: currentW,
      outH: currentH,
      outputMime,
      qualityUsed: Math.round(chosen.quality * 100),
      iterations,
      paletteReduced: false,
      targetBytes,
      strategy: options.targetStrategy,
      fallbackNote,
    });
  } finally {
    decoded.cleanup();
  }
}

function buildTargetResult(params: {
  blob: Blob;
  origBytes: number;
  origW: number;
  origH: number;
  outW: number;
  outH: number;
  outputMime: SupportedMime;
  qualityUsed: number | null;
  iterations: number;
  paletteReduced: boolean;
  targetBytes: number;
  strategy: 'below' | 'closest';
  fallbackNote?: string;
}): CompressionResult {
  const {
    blob,
    origBytes,
    origW,
    origH,
    outW,
    outH,
    outputMime,
    qualityUsed,
    iterations,
    paletteReduced,
    targetBytes,
    strategy,
    fallbackNote,
  } = params;

  const compressedBytes = blob.size;
  const savedBytes = origBytes - compressedBytes;
  const savedPercent = origBytes > 0 ? (savedBytes / origBytes) * 100 : 0;
  const compressionRatio = calculateCompressionRatio(origBytes, compressedBytes);
  const scaledDown = outW < origW || outH < origH;
  const outputExtension = mimeToExtension(outputMime);

  let attainment: TargetAttainmentStatus;
  let explanation: string;
  let suggestion: string | undefined;

  const toleranceUpper = targetBytes * 1.1;

  if (compressedBytes <= targetBytes) {
    attainment = 'achieved';
    if (scaledDown) {
      explanation = `Target achieved at ${formatBytes(compressedBytes)} (within ${formatBytes(targetBytes)}). Dimensions scaled from ${origW}×${origH} to ${outW}×${outH} to preserve sharpness.`;
    } else if (paletteReduced) {
      explanation = `Target achieved at ${formatBytes(compressedBytes)} using lossless PNG palette optimization at full ${outW}×${outH} resolution.`;
    } else {
      explanation = `Target achieved at ${formatBytes(compressedBytes)} (${qualityUsed !== null ? `${qualityUsed}% quality` : 'lossless PNG'}) at full ${outW}×${outH} dimensions.`;
    }
  } else if (compressedBytes <= toleranceUpper || (strategy === 'closest' && compressedBytes <= targetBytes * 1.15)) {
    attainment = 'approximate';
    explanation = `Approximately achieved at ${formatBytes(compressedBytes)} (target was ${formatBytes(targetBytes)}). Stopping here prevents severe compression artifacts.`;
    suggestion = scaledDown
      ? 'If you strictly need a smaller file, raise compression tolerance or convert to WebP.'
      : 'Enable Smart Dimension Scaling or switch output format to WebP to get strictly below the target.';
  } else {
    attainment = 'unachievable';
    explanation = `Best achievable size at acceptable visual quality is ${formatBytes(compressedBytes)}, which remains above ${formatBytes(targetBytes)}.`;
    suggestion =
      outputMime === 'image/png'
        ? 'PNG is lossless and keeps full pixel detail. Switch Output Format to WebP or JPG, or enable Smart Dimension Scaling.'
        : 'Enable Smart Dimension Scaling to reduce pixel dimensions, or choose a slightly higher target file size.';
  }

  return {
    blob,
    outputMime,
    outputExtension,
    originalBytes: origBytes,
    compressedBytes,
    savedBytes,
    savedPercent,
    compressionRatio,
    originalWidth: origW,
    originalHeight: origH,
    outputWidth: outW,
    outputHeight: outH,
    qualityUsed,
    iterations,
    scaledDown,
    paletteReduced,
    attainment,
    explanation: fallbackNote ? `${explanation} ${fallbackNote}` : explanation,
    suggestion,
  };
}
