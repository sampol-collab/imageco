import type { OutputFormatOption } from '../lib/compression/types';

export interface FormatPageProfile {
  slug: string;
  formatName: string;
  outputFormat: OutputFormatOption;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  howItWorks: string;
  limitations: string[];
  bestUseCases: string[];
  faqs: { q: string; a: string }[];
}

export const FORMAT_PAGE_PROFILES: FormatPageProfile[] = [
  {
    slug: 'compress-jpg',
    formatName: 'JPG',
    outputFormat: 'image/jpeg',
    title: 'JPG Compressor Online — Compress JPG to Exact KB Size',
    metaDescription:
      'Compress JPG images to a target KB or MB size directly in your browser. Preserve photographic detail with zero server uploads.',
    h1: 'JPG Image Compressor with Target Size Control',
    directAnswer:
      'JPG (JPEG) uses lossy Discrete Cosine Transform (DCT) compression designed for continuous-tone photographs. Lowering quality from 95% to 78%–85% typically cuts JPG file size by 50%–75% with minimal visible change.',
    howItWorks:
      'When compressing a JPG to a target size, ImageCompressPlus runs an iterative binary search across quality values (25%–95%) inside your browser. If a strict target like 20KB or 50KB requires fewer pixels, gradual dimension scaling preserves edge sharpness rather than introducing blocky artifacts.',
    limitations: [
      'JPG is always lossy—every re-save discards a small amount of high-frequency color detail.',
      'JPG does not support transparent backgrounds; transparent PNG or WebP inputs converted to JPG receive a clean white background.',
      'Sharp text screenshots and UI diagrams can show subtle ringing around letters at aggressive compression.',
    ],
    bestUseCases: [
      'Digital camera and smartphone photographs',
      'Government, exam, visa, and job portals requiring .jpg files under strict KB limits',
      'E-commerce product shots and travel blogs',
    ],
    faqs: [
      {
        q: 'What is the best JPG quality setting for websites?',
        a: 'Between 75% and 85% offers the best balance between crisp detail and fast page load speeds for most web photography.',
      },
      {
        q: 'Does JPG compression remove camera metadata?',
        a: 'Yes. Re-encoding through the browser Canvas API strips hidden EXIF data such as GPS coordinates and camera model tags.',
      },
    ],
  },
  {
    slug: 'compress-jpeg',
    formatName: 'JPEG',
    outputFormat: 'image/jpeg',
    title: 'JPEG Compressor Online — Shrink .JPEG Photos to Target KB',
    metaDescription:
      'Free browser-based JPEG compressor to shrink .jpeg files to 50KB, 100KB, or custom sizes without uploading photos to any server.',
    h1: 'Compress JPEG Images to Exact File Size',
    directAnswer:
      'JPG and JPEG are the exact same image encoding standard—only the three-letter versus four-letter file extension differs (a legacy Windows 8.3 naming convention). You can compress .jpeg photos to exact KB targets directly in your browser.',
    howItWorks:
      'JPEG compression separates brightness (luminance) from color (chrominance) and discards subtle variations the human eye rarely notices. Our binary search engine tests multiple quality levels locally until your .jpeg meets your target file size.',
    limitations: [
      'Repeatedly editing and re-saving the same JPEG degrades quality over generations; always compress from your cleanest master export.',
      'No alpha channel transparency support.',
      'Avoid setting targets below 20KB for large multi-megapixel photos without allowing dimension scaling.',
    ],
    bestUseCases: [
      'Standardizing .jpeg camera exports for faster cloud storage and web publishing',
      'Meeting 100KB–500KB limits on submission portals',
      'Batch-shrinking photo albums locally',
    ],
    faqs: [
      {
        q: 'Is there any quality difference between .jpg and .jpeg?',
        a: 'None at all. Both extensions use identical ISO/IEC 10918 JPEG encoding.',
      },
      {
        q: 'Can I convert PNG screenshots to JPEG here?',
        a: 'Yes. Select "Convert to JPG / JPEG" in the Output Format menu—we never convert formats silently without your choice.',
      },
    ],
  },
  {
    slug: 'compress-png',
    formatName: 'PNG',
    outputFormat: 'image/png',
    title: 'PNG Compressor Online — Reduce PNG File Size & Keep Transparency',
    metaDescription:
      'Reduce PNG file size in your browser while preserving alpha transparency. Supports palette optimization, smart scaling, or optional WebP conversion.',
    h1: 'PNG Compressor with Transparency & Palette Control',
    directAnswer:
      'PNG uses lossless DEFLATE compression, which makes it sharp for logos, UI screenshots, and transparent graphics—but much larger than JPG for real-world photographs. To shrink a PNG without changing format, ImageCompressPlus optimizes color palette depth and optionally scales dimensions.',
    howItWorks:
      'Because standard browser canvas PNG encoding ignores quality sliders, our engine applies controlled color-depth quantization with subtle ordered dithering (reducing redundant color entropy while keeping crisp alpha transparency) and smart dimension scaling when targeting strict KB limits.',
    limitations: [
      'Because PNG is lossless, full-resolution DSLR photos saved as PNG often stay in the megabytes even after optimization.',
      'If you do not strictly require lossless PNG or legacy transparency, converting photographic PNGs to WebP (which also supports transparency!) typically reduces file size by 60%–85%.',
      'ImageCompressPlus never silently converts your PNG to JPG or WebP—you choose the output format explicitly.',
    ],
    bestUseCases: [
      'Logos, icons, and transparent product cutouts',
      'Software UI screenshots with crisp text',
      'Diagrams and charts with flat solid colors',
    ],
    faqs: [
      {
        q: 'Why is a PNG larger than a JPG?',
        a: 'JPG discards subtle imperceptible color variations using lossy math, whereas PNG stores exact lossless pixel values across every row. Photographs contain millions of noisy pixel variations that compress poorly in lossless PNG.',
      },
      {
        q: 'How do I shrink a PNG below 100KB?',
        a: 'Keep "Optimize PNG color palette" and "Allow gradual dimension scaling" enabled, or switch Output Format to WebP if transparency + tiny file size are both needed.',
      },
    ],
  },
  {
    slug: 'compress-webp',
    formatName: 'WebP',
    outputFormat: 'image/webp',
    title: 'WebP Compressor Online — Shrink & Convert to WebP for Web',
    metaDescription:
      'Compress WebP images or convert JPG/PNG to lightweight WebP in your browser. Achieve 25–35% smaller web files for better Core Web Vitals.',
    h1: 'WebP Image Compressor & Converter',
    directAnswer:
      'WebP is Google’s modern web image format supporting both lossy and lossless compression plus alpha transparency. WebP typically produces files 25%–35% smaller than comparable JPEGs and 60%+ smaller than PNGs.',
    howItWorks:
      'Using predictive block coding inside your browser’s native WebP encoder, ImageCompressPlus searches for the highest WebP quality that hits your target KB budget—whether optimizing existing .webp assets or converting heavy JPG/PNG uploads.',
    limitations: [
      'Older government upload portals, legacy desktop apps, and some email clients still require JPG or PNG instead of WebP.',
      'Very old Safari versions (pre-macOS Big Sur / iOS 14) lacked WebP support, though all modern browsers support it natively.',
    ],
    bestUseCases: [
      'WordPress, Shopify, WooCommerce, and Astro/Next.js web performance optimization',
      'Improving Largest Contentful Paint (LCP) in Core Web Vitals',
      'Transparent graphics that need dramatically smaller sizes than PNG',
    ],
    faqs: [
      {
        q: 'Which image format produces the smallest file for websites?',
        a: 'Among universally supported web formats (JPG, PNG, WebP), WebP consistently delivers the smallest file size at equivalent visual quality.',
      },
      {
        q: 'Can I convert PNGs with transparent backgrounds to WebP?',
        a: 'Yes. Select "Convert to WebP" in Output Format—browser WebP encoding preserves your alpha transparency channel cleanly.',
      },
    ],
  },
  {
    slug: 'compress-svg',
    formatName: 'SVG',
    outputFormat: 'original',
    title: 'SVG Optimizer & File Size Reducer — Clean SVG Vector XML Online',
    metaDescription:
      'Reduce SVG file size locally in your browser without rasterizing. Strip XML comments, editor metadata, and extra decimals while preserving infinite vector scaling.',
    h1: 'SVG Vector Optimizer & File Size Reducer',
    directAnswer:
      'SVG is XML vector code rather than a grid of pixels. Optimizing an SVG safely strips XML comments, editor metadata (Inkscape/Illustrator/Sketch), empty groups, and excessive decimal places—cutting SVG file size by 15%–55% while preserving infinite vector sharpness.',
    howItWorks:
      'Keep Output Format set to "Keep original format" when dropping .svg files. ImageCompressPlus runs a pure client-side XML vector minifier that cleans markup without rasterizing. Or select PNG, WebP, or JPG if you intentionally want to export a raster version.',
    limitations: [
      'Complex illustrations with thousands of hand-drawn bezier nodes cannot shrink to tiny KB sizes via XML cleanup alone unless simplified in a vector editor.',
      'Target-KB slider scaling applies to raster formats (JPG, PNG, WebP, AVIF); vector SVG size depends directly on path count and XML complexity.',
    ],
    bestUseCases: [
      'Company logos, UI icons, and hero vector illustrations',
      'Reducing inline HTML SVG bloat for faster website rendering',
      'Converting SVG artwork cleanly to PNG, WebP, or JPG when required by portals',
    ],
    faqs: [
      {
        q: 'Does optimizing an SVG reduce image quality or sharpness?',
        a: 'No. Because SVG remains vector math rather than pixels, cleaned SVGs stay infinitely crisp at any zoom level or Retina display density.',
      },
      {
        q: 'Can I convert an SVG icon to PNG or WebP here?',
        a: 'Yes. Upload your .svg file and select PNG or WebP in the Output Format selector to render and compress a raster copy locally.',
      },
    ],
  },
  {
    slug: 'compress-avif',
    formatName: 'AVIF',
    outputFormat: 'image/avif',
    title: 'AVIF Compressor & File Size Reducer Online — Next-Gen Web Images',
    metaDescription:
      'Compress AVIF images or convert JPG/PNG/WebP to lightweight AVIF directly in your browser. Achieves up to 50% smaller files than JPG.',
    h1: 'AVIF Image Compressor & Optimizer',
    directAnswer:
      'AVIF (AV1 Image File Format) delivers dramatically smaller file sizes than JPG and often 20%–30% smaller files than WebP at matching visual clarity, supporting both HDR color and alpha transparency.',
    howItWorks:
      'ImageCompressPlus decodes AVIF natively inside modern browsers and uses native AVIF canvas encoding when supported by your browser (Chrome/Firefox). On browsers lacking native AVIF canvas encoding (such as older Safari), it transparently falls back to WebP so you always receive a working, lightweight file.',
    limitations: [
      'Not all browsers expose native AVIF canvas encoding yet; ImageCompressPlus detects support automatically and notes when WebP fallback is used.',
      'Government upload portals, email clients, and legacy desktop viewers generally require JPG or PNG rather than AVIF.',
    ],
    bestUseCases: [
      'Ultra-fast landing page hero visuals and photography portfolios',
      'Modern web apps targeting minimal bandwidth and strong Core Web Vitals',
      'Compressing existing .avif downloads to strict KB targets',
    ],
    faqs: [
      {
        q: 'Is AVIF smaller than WebP and JPG?',
        a: 'In most photographic benchmarks, yes—AVIF frequently compresses 20%–30% smaller than WebP and 40%–50% smaller than JPEG at equivalent perceptual clarity.',
      },
      {
        q: 'What happens if my browser cannot encode AVIF directly?',
        a: 'Our engine tests native AVIF encoder availability in your browser and automatically saves as compact WebP with a transparent explanation instead of failing.',
      },
    ],
  },
  {
    slug: 'compress-bmp',
    formatName: 'BMP',
    outputFormat: 'image/webp',
    title: 'BMP Compressor Online — Shrink Uncompressed Bitmap Images Fast',
    metaDescription:
      'Compress huge .bmp bitmap images locally in your browser by converting to lightweight WebP, JPG, or lossless PNG—saving 85%+ storage space.',
    h1: 'BMP Image Compressor & Web Converter',
    directAnswer:
      'Windows BMP bitmaps store raw uncompressed pixels, making even simple graphics consume megabytes of disk space. Decoding BMP locally and saving as WebP, JPG, or PNG immediately reduces file size by 75%–95%.',
    howItWorks:
      'Drop any .bmp file into the workbench. Your browser decodes the bitmap locally via HTML5 Canvas and re-encodes it into compact WebP (default), JPG, or PNG at your target KB size—without uploading anything.',
    limitations: [
      'Browsers cannot write uncompressed .bmp files natively; compressed outputs save as compact WebP, JPG, or PNG.',
    ],
    bestUseCases: [
      'Shrinking multi-megabyte Windows screenshots and scanner exports',
      'Converting legacy .bmp assets for web publishing or email attachments',
    ],
    faqs: [
      {
        q: 'Why are BMP files so huge compared to JPG or PNG?',
        a: 'Standard BMP stores raw pixel RGB values row-by-row with virtually no compression, whereas JPG, PNG, and WebP pack pixels mathematically.',
      },
    ],
  },
  {
    slug: 'compress-gif',
    formatName: 'GIF',
    outputFormat: 'image/webp',
    title: 'GIF Size Reducer & Optimizer — Compress Static GIFs to WebP/PNG',
    metaDescription:
      'Reduce static GIF image file size locally in your browser via WebP or PNG conversion. Honest note on animated multi-frame GIF limits.',
    h1: 'GIF Image Size Reducer & Honest Frame Guide',
    directAnswer:
      'Static single-frame GIFs compress dramatically (often 50%–85% smaller) when decoded in your browser and saved as modern WebP or palette-optimized PNG.',
    howItWorks:
      'When you drop a .gif file, ImageCompressPlus inspects GIF header blocks locally. Static single-frame GIFs are decoded and compressed cleanly to WebP, PNG, or JPG. Multi-frame animated GIFs are flagged honestly rather than silently flattened to a frozen frame.',
    limitations: [
      'Multi-frame animated GIF optimization requires frame-by-frame palette muxing outside standard 2D Canvas and is not currently flattened or altered here.',
      'GIF is restricted to 256 colors; photographs look sharper and weigh less when saved as WebP or JPG.',
    ],
    bestUseCases: [
      'Reducing legacy static .gif web icons and diagrams to crisp PNG or WebP',
      'Checking whether a GIF is single-frame or multi-frame locally',
    ],
    faqs: [
      {
        q: 'Why does ImageCompressPlus warn on animated GIFs?',
        a: 'Drawing an animated GIF onto standard browser Canvas only captures frame 1 and drops animation. Rather than silently deleting your animation frames, we notify you clearly.',
      },
    ],
  },
  {
    slug: 'compress-heic',
    formatName: 'HEIC',
    outputFormat: 'image/jpeg',
    title: 'How to Compress HEIC Photos from iPhone & Mac (Honest Browser Guide)',
    metaDescription:
      'Need to compress Apple iPhone HEIC images? Understand browser HEIC limits and the fastest zero-upload steps to compress iPhone photos to exact KB.',
    h1: 'Compress iPhone HEIC Images to Exact KB',
    directAnswer:
      'Apple HEIC files are natively supported in iOS Safari and macOS Photos, but most desktop Windows/Linux browsers (Chrome, Firefox, Edge) cannot decode raw .heic headers directly for security and licensing reasons.',
    howItWorks:
      'On an iPhone or iPad, selecting a photo from your Photos library inside Safari automatically supplies a browser-compatible JPEG/PNG copy so ImageCompressPlus can compress it straight to 20KB, 50KB, or 100KB. On Windows or desktop Chrome, export your photo as JPG in Apple Photos / Windows Photos first, then compress locally here.',
    limitations: [
      'Desktop Chrome, Firefox, and Edge reject raw .heic magic bytes because native HEVC hardware decoders are not exposed to JavaScript Canvas.',
    ],
    bestUseCases: [
      'Shrinking 48MP iPhone camera photos down to 100KB–500KB for visa and job portals',
      'Setting iPhone Camera → Formats → Most Compatible for universal JPG workflows',
    ],
    faqs: [
      {
        q: 'Why do most websites reject HEIC uploads?',
        a: 'HEIC relies on patented HEVC video compression codecs that desktop browsers do not natively decode inside standard web image engines.',
      },
      {
        q: 'How can I compress an iPhone photo directly without installing an app?',
        a: 'Open ImageCompressPlus in Safari on your iPhone, tap Browse Files → Photo Library, and pick your photo—iOS automatically hands Safari a compatible stream ready for exact KB compression.',
      },
    ],
  },
  {
    slug: 'compress-tiff',
    formatName: 'TIFF',
    outputFormat: 'image/jpeg',
    title: 'TIFF Compression Guide — Prepare High-MB TIFF Scans for Web & Portals',
    metaDescription:
      'Learn why browsers cannot decode raw TIFF scans natively and how to export and compress large print/scanner TIFF files to exact KB limits.',
    h1: 'Compressing Large TIFF Files for Web & Portals',
    directAnswer:
      'TIFF is a heavy archival print and scanner format ranging from 10MB to 100MB+ per page. Because desktop web browsers do not natively decode multi-strip TIFF containers in Canvas, export your TIFF once to PNG or JPG in Preview/Photos, then use ImageCompressPlus to hit exact portal KB targets.',
    howItWorks:
      'On macOS Preview (File → Export → PNG/JPEG) or Windows Photos (Save As → JPEG/PNG), convert your TIFF master once without shrinking pixels too aggressively, then drop the file here to hit 100KB, 200KB, or 500KB cleanly.',
    limitations: [
      'Native browser ImageBitmap decoders do not support TIFF compression variants (LZW, PackBits, CMYK TIFF) client-side.',
    ],
    bestUseCases: [
      'Preparing 600 DPI scanner TIFF certificates for online application forms',
      'Shrinking print proofs for client email review',
    ],
    faqs: [
      {
        q: 'Why is TIFF unsuitable for direct website or portal uploads?',
        a: 'TIFF files lack compression efficiency for web delivery and are unsupported by Chrome, Edge, and Firefox image rendering.',
      },
    ],
  },
];

export const FORMAT_PAGE_MAP = new Map(FORMAT_PAGE_PROFILES.map((p) => [p.slug, p]));
