import type { SupportedMime, ValidationResult } from './types';

export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB safety cap per image
export const MAX_IMAGE_DIMENSION = 16384; // Browser canvas safety bound

export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
  const value = bytes / Math.pow(k, i);
  return `${value.toFixed(i === 0 ? 0 : decimals)} ${sizes[i]}`;
}

export function calculateCompressionRatio(originalBytes: number, compressedBytes: number): number {
  if (!Number.isFinite(originalBytes) || !Number.isFinite(compressedBytes) || compressedBytes <= 0) {
    return 1;
  }
  return originalBytes / compressedBytes;
}

export function mimeToExtension(mime: SupportedMime): 'jpg' | 'png' | 'webp' | 'avif' | 'svg' {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/avif') return 'avif';
  if (mime === 'image/svg+xml') return 'svg';
  return 'jpg';
}

export function mimeToLabel(mime: SupportedMime): string {
  if (mime === 'image/png') return 'PNG';
  if (mime === 'image/webp') return 'WebP';
  if (mime === 'image/avif') return 'AVIF';
  if (mime === 'image/bmp') return 'BMP';
  if (mime === 'image/gif') return 'GIF';
  if (mime === 'image/svg+xml') return 'SVG';
  return 'JPG / JPEG';
}

export function isIgnorableSystemFile(filename: string): boolean {
  const lower = filename.toLowerCase();
  return (
    lower === '.ds_store' ||
    lower === 'thumbs.db' ||
    lower === 'desktop.ini' ||
    lower.startsWith('._')
  );
}

function matchesBytes(bytes: Uint8Array, signature: number[], offset = 0): boolean {
  if (bytes.length < offset + signature.length) return false;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[offset + i] !== signature[i]) return false;
  }
  return true;
}

function asciiAt(bytes: Uint8Array, start: number, len: number): string {
  let out = '';
  for (let i = start; i < start + len && i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i]);
  }
  return out;
}

/**
 * Checks whether a GIF file has multiple Graphic Control Extensions (animation frames).
 */
async function isAnimatedGif(file: File): Promise<boolean> {
  try {
    const sampleSize = Math.min(file.size, 512 * 1024);
    const buf = new Uint8Array(await file.slice(0, sampleSize).arrayBuffer());
    let gceCount = 0;
    for (let i = 0; i < buf.length - 3; i++) {
      if (buf[i] === 0x21 && buf[i + 1] === 0xf9 && buf[i + 2] === 0x04) {
        gceCount++;
        if (gceCount > 1) return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

/**
 * Validates an uploaded image using magic-byte file headers rather than trusting file extensions alone.
 */
export async function validateImageFile(file: File): Promise<ValidationResult> {
  if (!file || file.size === 0) {
    return { valid: false, error: 'This file is empty (0 bytes) and cannot be processed.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size (${formatBytes(file.size)}) exceeds the 50 MB per-image browser safety limit.`,
    };
  }

  let header: Uint8Array;
  try {
    const buffer = await file.slice(0, 64).arrayBuffer();
    header = new Uint8Array(buffer);
  } catch {
    return { valid: false, error: 'Unable to read the file header. The file may be corrupted or locked.' };
  }

  // JPEG: FF D8 FF
  if (matchesBytes(header, [0xff, 0xd8, 0xff])) {
    return { valid: true, detectedMime: 'image/jpeg', formatLabel: 'JPEG' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (matchesBytes(header, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { valid: true, detectedMime: 'image/png', formatLabel: 'PNG' };
  }

  // WebP: "RIFF" .... "WEBP"
  if (asciiAt(header, 0, 4) === 'RIFF' && asciiAt(header, 8, 4) === 'WEBP') {
    return { valid: true, detectedMime: 'image/webp', formatLabel: 'WebP' };
  }

  // BMP: 42 4D ("BM")
  if (matchesBytes(header, [0x42, 0x4d])) {
    return { valid: true, detectedMime: 'image/bmp', formatLabel: 'BMP' };
  }

  // ISO BMFF family (AVIF / HEIC)
  if (asciiAt(header, 4, 4) === 'ftyp') {
    const brand = asciiAt(header, 8, 4);
    if (brand === 'avif' || brand === 'avis') {
      return { valid: true, detectedMime: 'image/avif', formatLabel: 'AVIF' };
    }
    if (brand === 'heic' || brand === 'heix' || brand === 'mif1' || brand === 'msf1') {
      return {
        valid: false,
        error: 'HEIC / HEIF files are not natively decodable in most desktop browsers.',
        unsupportedReason: 'Export from iPhone/Mac Photos as JPG or PNG, then compress here with exact KB control.',
      };
    }
  }

  // GIF: Check whether static single-frame vs multi-frame animated
  if (asciiAt(header, 0, 3) === 'GIF') {
    const animated = await isAnimatedGif(file);
    if (animated) {
      return {
        valid: false,
        error: `Animated GIF "${file.name}" cannot be frame-compressed via standard browser Canvas.`,
        unsupportedReason: 'Multi-frame GIF animation requires server or WASM frame muxing. Static GIFs and animated WebP/images are supported.',
      };
    }
    return { valid: true, detectedMime: 'image/gif', formatLabel: 'GIF (Static)' };
  }

  // TIFF: II*\0 or MM\0*
  if (matchesBytes(header, [0x49, 0x49, 0x2a, 0x00]) || matchesBytes(header, [0x4d, 0x4d, 0x00, 0x2a])) {
    return {
      valid: false,
      error: 'TIFF files are not natively decodable in desktop web browsers.',
      unsupportedReason: 'Save or export the TIFF image as PNG or JPG in your image viewer first.',
    };
  }

  // SVG vector XML check (inspect first 1KB cleanly)
  try {
    const textProbe = (await file.slice(0, 1024).text()).replace(/^\uFEFF/, '').trim().toLowerCase();
    if (textProbe.startsWith('<svg') || (textProbe.startsWith('<?xml') && textProbe.includes('<svg')) || textProbe.startsWith('<!--') && textProbe.includes('<svg')) {
      return { valid: true, detectedMime: 'image/svg+xml', formatLabel: 'SVG' };
    }
  } catch {
    // Continue to unsupported error
  }

  return {
    valid: false,
    error: `Unsupported or corrupted file "${file.name}". Please upload a valid JPG, JPEG, PNG, WebP, AVIF, SVG, BMP, or static GIF image.`,
  };
}

/**
 * Generates a realistic, high-detail local sample JPEG image on canvas so visitors can test compression immediately.
 */
export async function createSampleImageFile(): Promise<File> {
  const width = 1600;
  const height = 1066;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable in this browser.');
  }

  // Sky & warm sunset gradient backdrop
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.7);
  sky.addColorStop(0, '#0f294a');
  sky.addColorStop(0.45, '#1d4ed8');
  sky.addColorStop(0.85, '#60a5fa');
  sky.addColorStop(1, '#fde68a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Subtle radial sun glow
  const sun = ctx.createRadialGradient(width * 0.72, height * 0.34, 20, width * 0.72, height * 0.34, 340);
  sun.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
  sun.addColorStop(0.3, 'rgba(253, 224, 71, 0.45)');
  sun.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, width, height);

  // Layered architectural mountain ridges for fine texture & compression challenge
  const layers = [
    { baseY: 560, amp: 95, freq: 0.0032, color: '#1e3a8a' },
    { baseY: 660, amp: 70, freq: 0.0051, color: '#1e293b' },
    { baseY: 780, amp: 45, freq: 0.0085, color: '#0f172a' },
  ];
  layers.forEach((layer, idx) => {
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width; x += 6) {
      const y =
        layer.baseY +
        Math.sin(x * layer.freq + idx * 1.9) * layer.amp +
        Math.cos(x * layer.freq * 2.7 + idx) * (layer.amp * 0.35);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = layer.color;
    ctx.fill();
  });

  // Fine architectural grid lines & textured foreground details to stress-test compression
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 48; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 36, height * 0.76);
    ctx.lineTo(i * 36 + 180, height);
    ctx.stroke();
  }

  // Deterministic film grain noise across pixels to produce realistic ~450-650 KB JPEG size
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;
  let seed = 1337;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const grain = ((seed & 0xff) - 128) * 0.09;
    d[i] = Math.min(255, Math.max(0, d[i] + grain));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + grain));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to create sample JPEG'))),
      'image/jpeg',
      0.94,
    );
  });

  return new File([blob], 'sample-landscape-photo.jpg', { type: 'image/jpeg' });
}
