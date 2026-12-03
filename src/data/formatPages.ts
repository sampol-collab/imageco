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
  extraSections?: { heading: string; paragraphs: string[] }[];
  targetLinks?: { href: string; label: string }[];
  limitations: string[];
  bestUseCases: string[];
  faqs: { q: string; a: string }[];
}

export const FORMAT_PAGE_PROFILES: FormatPageProfile[] = [
  {
    slug: 'compress-jpg',
    formatName: 'JPG',
    outputFormat: 'image/jpeg',
    title: 'JPG Compressor Online – Compress JPG to Exact KB',
    metaDescription:
      'Compress .jpg camera and web photos online to exact KB limits in your browser. Reduce JPG file size, strip EXIF GPS tags, and preview clarity.',
    h1: 'JPG Compressor Online – Reduce JPG File Size to Exact KB',
    directAnswer:
      'Use this free JPG compressor to compress JPG online without server uploads. Lowering photographic quality from 95% to 78%–85% inside your browser typically trims 55%–75% of file weight so you can make JPG smaller cleanly for websites, email, and strict application forms.',
    howItWorks:
      'ImageCompressPlus works as a precision jpg image compressor, jpg size reducer, and jpg quality optimizer directly inside browser Web Workers. Our jpg compression utility runs an iterative binary search across perceptual quality steps (25%–95%) to shrink JPG file uploads toward your target byte cap. When strict limits like 20KB or 50KB make quality tuning alone insufficient, smart dimension scaling steps resolution down gradually rather than introducing harsh artifacts.',
    extraSections: [
      {
        heading: 'JPG Quality Optimizer & Small Size JPG Converter',
        paragraphs: [
          'Every encoding pass also strips hidden camera EXIF metadata (GPS location, shutter logs, embedded thumbnails), turning this browser tool into a private jpg image size optimizer and jpg file optimizer online for passports, camera exports, and client photography.',
          'Need a small size jpg converter for a transparent PNG or oversized WebP? Switch Output Format to JPG to flatten transparent backgrounds onto a crisp white canvas, then use our jpg file size minimizer to decrease JPG size down to 20KB, 50KB, 100KB, or 1MB.',
        ],
      },
      {
        heading: 'JPG vs. JPEG: Which One Should You Compress?',
        paragraphs: [
          'Technically, `.jpg` and `.jpeg` share the identical ISO/IEC 10918 compression format—older Windows DOS limits simply shortened four-letter `.jpeg` extensions to three-letter `.jpg`. If an academic or government uploader strictly checks filename extensions and demands `.jpeg` files, use our dedicated JPEG Compressor so your downloaded filename keeps `.jpeg` without manual renaming.',
        ],
      },
    ],
    targetLinks: [
      { href: '/compress-image-to-20kb', label: 'Compress JPG to 20KB' },
      { href: '/compress-image-to-50kb', label: 'Compress JPG to 50KB' },
      { href: '/compress-image-to-100kb', label: 'Compress JPG to 100KB' },
      { href: '/reduce-image-size-in-kb', label: 'All KB Size Targets' },
      { href: '/compress-jpeg', label: 'Need .JPEG? Open JPEG Compressor' },
    ],
    limitations: [
      'Every JPG export is lossy—never re-compress an already tiny 40KB thumbnail; start from your full-resolution master to reduce jpg file size cleanly.',
      'JPG never supports alpha transparency; transparent PNG inputs converted to `.jpg` receive a solid white fill.',
      'Line logos and UI screenshots with sharp typography stay cleaner in PNG or SVG than JPG below 75% quality.',
    ],
    bestUseCases: [
      'Shrinking 4MB–15MB DSLR and smartphone `.jpg` photos for email attachments or cloud backup',
      'Meeting strict 20KB, 50KB, and 100KB visa, job, and exam portal upload limits',
      'Stripping hidden EXIF GPS location coordinates before publishing photos online',
    ],
    faqs: [
      {
        q: 'How to compress JPG without losing quality visibly?',
        a: 'Set Quality Control between 78% and 85% (or choose a realistic target KB limit paired with gradual dimension scaling) and check faces or text in the Before/After split slider before downloading.',
      },
      {
        q: 'What is the difference between JPG and JPEG when compressing?',
        a: 'Both use the exact same lossy compression math. The only difference is the file extension—use our JPG Compressor for `.jpg` uploads or our JPEG Compressor when a portal validates `.jpeg` filenames.',
      },
      {
        q: 'Does JPG compression strip GPS coordinates and camera EXIF tags?',
        a: 'Yes. Decoding and re-encoding through your browser HTML5 Canvas omits embedded EXIF metadata such as GPS coordinates, camera serial numbers, and shooting timestamps.',
      },
      {
        q: 'Should I keep .jpg or switch to WebP for my website?',
        a: 'Keep `.jpg` for email attachments and external portals that require JPG. Switch to WebP for modern websites to save an additional 25%–35% in page weight.',
      },
    ],
  },
  {
    slug: 'compress-jpeg',
    formatName: 'JPEG',
    outputFormat: 'image/jpeg',
    title: 'JPEG Compressor Online – Reduce .JPEG File Size',
    metaDescription:
      'Compress .jpeg files online to 20KB, 50KB, or 100KB locally in your browser. Reduce JPEG file size without renaming extensions and keep text sharp.',
    h1: 'JPEG Compressor Online – Shrink .JPEG Files Locally',
    directAnswer:
      'Compress JPEG online with standard ISO/IEC 10918 encoding right in your browser. When academic, medical, or enterprise validators require `image/jpeg` files under 50KB or 100KB, this JPEG compressor shrinks byte size locally without uploading sensitive scans or forcing manual file renaming.',
    howItWorks:
      'What does JPEG compression do to an image? Our browser-based jpeg image compressor converts RGB pixels into luminance (brightness, Y) and chrominance (color, Cb/Cr) channels, applies 4:2:0 chroma subsampling, and uses Discrete Cosine Transform (DCT) quantization across 8×8 pixel blocks to remove invisible high-frequency noise. Running locally inside Web Workers, this jpeg quality optimizer and jpeg compression utility tests quality steps until your `.jpeg` fits safely beneath your byte target.',
    extraSections: [
      {
        heading: 'Precision JPEG Size Reducer & File Optimizer Online',
        paragraphs: [
          'Built as a zero-upload jpeg size reducer, jpeg image size optimizer, and jpeg file optimizer online, ImageCompressPlus lets you make JPEG smaller or decrease JPEG size for passport photos, academic transcripts, and tax scans without creating cloud copies.',
          'Whenever reducing quality alone cannot clear a strict byte limit on a 12-megapixel export, enable gradual scaling inside our jpeg file size minimizer to reduce JPEG dimensions and size proportionally—preventing ugly square blocking around printed letters and facial features.',
        ],
      },
      {
        heading: 'JPG vs. JPEG: Why Separate Workflows Help',
        paragraphs: [
          'Although `.jpg` and `.jpeg` follow identical JPEG compression rules, automated MIME and extension checks on university portals or healthcare forms often specifically demand `.jpeg` (and reject `.jpg` unless manually renamed). Use this page for native `.jpeg` handling, or switch to our JPG Compressor when exporting `.jpg` assets for blogs and camera libraries.',
        ],
      },
    ],
    targetLinks: [
      { href: '/compress-image-to-20kb', label: 'Compress JPEG to 20KB' },
      { href: '/compress-image-to-50kb', label: 'Compress JPEG to 50KB' },
      { href: '/compress-image-to-100kb', label: 'Compress JPEG to 100KB' },
      { href: '/reduce-image-size-in-kb', label: 'All KB Size Targets' },
      { href: '/compress-jpg', label: 'JPG vs JPEG: Open JPG Compressor' },
    ],
    limitations: [
      'Repeatedly opening, editing, and re-saving the same `.jpeg` accumulates generation loss across 8×8 DCT blocks; always start from your untouched master file.',
      'Portals enforcing strict `100KB` limits often count 100,000 decimal bytes—target 90KB or 95KB to build a safe margin.',
      'Forcing a 4000×3000px `.jpeg` under 20KB without allowing gradual dimension scaling triggers visible blocking artifacts.',
    ],
    bestUseCases: [
      'Meeting institutional, university, and clinical portals demanding strict `image/jpeg` files under 100KB–500KB',
      'Shrinking scanned `.jpeg` certificates and forms while keeping fine printed typography readable',
      'Batch-optimizing `.jpeg` photo archives locally with client-side ZIP download',
    ],
    faqs: [
      {
        q: 'What does JPEG compression do to an image?',
        a: 'JPEG compression separates brightness from subtle color variations, subsamples color resolution slightly, and quantizes tiny high-frequency pixel changes inside 8×8 blocks—delivering 65%–90% smaller photographic files.',
      },
      {
        q: 'Why do both .jpg and .jpeg exist if they are the same format?',
        a: 'Early MS-DOS and Windows 3.x restricted extensions to three letters (`.jpg`), while Unix, macOS, and web MIME types (`image/jpeg`) kept the four-letter `.jpeg` name.',
      },
      {
        q: 'Does simply renaming .jpg to .jpeg change file size or quality?',
        a: 'No—changing a filename never re-encodes pixels or reduces bytes. Run the file through our JPEG compressor to actually shrink KB size.',
      },
      {
        q: 'How can I shrink a scanned .jpeg document without blurring small text?',
        a: 'Keep quality above 75%, allow gradual dimension scaling (e.g., 1200px wide), and inspect the Before/After preview zoom before downloading.',
      },
    ],
  },
  {
    slug: 'compress-png',
    formatName: 'PNG',
    outputFormat: 'image/png',
    title: 'PNG Compressor Online – Reduce PNG & Transparency',
    metaDescription:
      'Compress PNG images online while keeping transparent backgrounds crisp. Reduce PNG file size via palette optimization and smart dimension scaling.',
    h1: 'PNG Compressor Online – Reduce PNG Size & Keep Transparency',
    directAnswer:
      'Compress PNG online while keeping crisp edges and transparent backgrounds intact. Because standard PNG uses lossless DEFLATE encoding, effective PNG size optimization pairs controlled color-palette quantization with smart dimension scaling—or optional WebP conversion when you want dramatically smaller transparent web assets.',
    howItWorks:
      'Standard HTML5 canvas exports ignore quality sliders on PNG because lossless encoding retains every exact color channel. As a dedicated png compressor, image compressor png, and png optimization online tool, ImageCompressPlus solves this locally in two ways: toggle "Optimize PNG color palette" to reduce redundant 24-bit color depth cleanly with subtle dithering, and allow gradual scaling to reduce PNG dimensions and size whenever you target tight KB limits.',
    extraSections: [
      {
        heading: 'How to Reduce PNG Size with Transparency',
        paragraphs: [
          'If you need to reduce transparent PNG size or look for how to reduce PNG size with transparency without breaking product cutouts, company logos, or UI badges, keep Output Format on "Keep original format" with PNG palette optimization enabled. That acts as a small PNG file generator, PNG image weight reducer, and PNG storage size reducer while preserving your `.png` extension and transparent alpha edges.',
          'Working as a complete PNG optimization tool, PNG image size optimizer, and PNG compression utility, this workbench lets you make PNG smaller, decrease PNG file size, minimize PNG image bloat, and shrink PNG file exports cleanly. Whether you treat it as a png file optimizer online, png file size minimizer, or png image size minimizer for Retina screenshots, you always see exact KB savings before saving.',
        ],
      },
      {
        heading: 'Image Compression: JPEG vs. PNG Comparison',
        paragraphs: [
          'Understanding an image compression JPEG PNG comparison saves massive storage space: PNG excels at sharp UI text, vector-like diagrams, and transparent cutouts because lossless DEFLATE preserves crisp borders. Real-world DSLR or phone photographs, however, contain millions of noisy gradient pixels that inflate `.png` files 4× to 10× heavier than `.jpg`.',
          'For web publishing where you want to compress images online PNG cleanly or switch formats: keep PNG (or SVG) for logos and crisp interface captures, switch to our JPG Compressor for non-transparent photographs, or choose WebP when you need both full alpha transparency and 60%–85% smaller files.',
        ],
      },
    ],
    targetLinks: [
      { href: '/compress-image-to-20kb', label: 'Compress PNG to 20KB' },
      { href: '/compress-image-to-50kb', label: 'Compress PNG to 50KB' },
      { href: '/compress-image-to-100kb', label: 'Compress PNG to 100KB' },
      { href: '/reduce-image-size-in-kb', label: 'All KB Size Targets' },
      { href: '/compress-jpg', label: 'Switch Photos to JPG' },
      { href: '/compress-webp', label: 'Convert PNG to WebP' },
    ],
    limitations: [
      'Pure lossless PNG without palette quantization cannot shrink noisy camera photos into tiny KB sizes—reduce PNG file size further by enabling palette optimization or converting to WebP/JPG.',
      'We never silently convert PNG to JPG behind your back; transparent PNGs stay transparent unless you pick JPG.',
      'Semi-transparent gradients and drop shadows should always be checked in the Before/After preview after quantization.',
    ],
    bestUseCases: [
      'Logos, UI icons, and transparent product cutouts for storefronts and decks',
      'Retina software screenshots and tutorials containing small readable text',
      'Charts, CAD snippets, and diagrams with solid colors needing sharp edges',
    ],
    faqs: [
      {
        q: 'How to compress PNG without losing quality?',
        a: 'Uncheck palette optimization if you require mathematically lossless 24-bit pixel parity (or leave palette optimization enabled for near-lossless 35%–65% savings on UI screenshots) and trim excessive pixel widths.',
      },
      {
        q: 'How to reduce PNG size with transparency without turning the background black or white?',
        a: 'Keep Output Format on Original (PNG) with palette optimization enabled—or switch Output Format to WebP—because both PNG and WebP preserve full alpha transparency natively.',
      },
      {
        q: 'Why is a PNG file larger than a JPG of the same photo?',
        a: 'In an image compression JPEG PNG comparison, PNG stores every noisy pixel losslessly whereas JPG removes subtle imperceptible color variations. Converting a photo from PNG to JPG or WebP usually shrinks it by 60%–85%.',
      },
      {
        q: 'How can I shrink a transparent PNG below 50KB or 100KB?',
        a: 'Keep both "Optimize PNG color palette" and "Allow gradual dimension scaling" enabled, or select 50KB / 100KB in Target Size mode above.',
      },
    ],
  },
  {
    slug: 'compress-webp',
    formatName: 'WebP',
    outputFormat: 'image/webp',
    title: 'WebP Compressor Online – Compress WebP & Convert',
    metaDescription:
      'Compress WebP images online or convert JPG and PNG files to lightweight WebP in your browser. Cut web image weight by 25–35% for faster loading.',
    h1: 'WebP Compressor Online – Shrink & Convert to WebP',
    directAnswer:
      'Use this browser-based WebP compressor and WebP image compressor to compress WebP online or convert bloated JPG and PNG photos to WebP with 25%–35% smaller file sizes while keeping crisp details and full alpha transparency.',
    howItWorks:
      'Built on predictive VP8/VP8L block encoding inside your browser’s native WebP engine, ImageCompressPlus helps you reduce WebP file size cleanly toward an exact KB budget or a calibrated 78%–84% web quality target. Whether you compress images online WebP one by one or optimize an entire product folder in batch mode, all conversion stays 100% private in browser memory.',
    extraSections: [
      {
        heading: 'WebP for Websites, WordPress, Shopify & Transparency',
        paragraphs: [
          'Unlike JPG, WebP supports full alpha transparency—making it the fastest replacement for heavy photographic PNGs on WordPress, Shopify, WooCommerce, and Astro landing pages. Shrinking large hero visuals from 1.5 MB down to 100 KB–150 KB in WebP boosts Largest Contentful Paint (LCP) across mobile connections.',
          'Need to hit an exact byte budget in WebP for a CMS upload validator? Choose 20KB, 50KB, or 100KB below or enter any custom KB cap in the workbench.',
        ],
      },
    ],
    targetLinks: [
      { href: '/compress-image-to-20kb', label: 'Compress WebP to 20KB' },
      { href: '/compress-image-to-50kb', label: 'Compress WebP to 50KB' },
      { href: '/compress-image-to-100kb', label: 'Compress WebP to 100KB' },
      { href: '/reduce-image-size-in-kb', label: 'All KB Size Targets' },
      { href: '/bulk-image-compressor', label: 'Bulk WebP Optimization' },
    ],
    limitations: [
      'Older government upload portals, legacy desktop viewers, and some email clients still reject WebP and require JPG or PNG.',
      'Always verify transparent edges in the Before/After preview when converting low-resolution PNG badges to lossy WebP.',
    ],
    bestUseCases: [
      'WordPress, Shopify, WooCommerce, and static site image optimization',
      'Improving Largest Contentful Paint (LCP) in Google Core Web Vitals',
      'Replacing heavy 500KB+ transparent PNG photos with lightweight WebP cutouts',
    ],
    faqs: [
      {
        q: 'Which image format produces the smallest file for modern websites?',
        a: 'Among universally supported web formats (JPG, PNG, WebP), WebP consistently delivers 25%–35% smaller files than JPG and 60%–85% smaller files than photographic PNGs.',
      },
      {
        q: 'Can I convert transparent PNG files to WebP without losing transparency?',
        a: 'Yes. Select WebP in Output Format—browser WebP encoding preserves your transparent alpha channel cleanly while cutting byte size dramatically.',
      },
      {
        q: 'Are WebP images supported by Safari, Chrome, Edge, and iOS?',
        a: 'Yes. All modern desktop and mobile browsers (Chrome, Safari, Firefox, Edge, iOS 14+, and Android) render WebP natively.',
      },
      {
        q: 'How can I compress dozens of WebP assets at once?',
        a: 'Drag all your `.webp`, `.jpg`, or `.png` files into the Bulk Image Compressor, pick WebP as Output Format, and download one local ZIP.',
      },
    ],
  },
  {
    slug: 'compress-svg',
    formatName: 'SVG',
    outputFormat: 'original',
    title: 'SVG Optimizer Online – Minify Vector XML Free',
    metaDescription:
      'Optimize SVG files locally in your browser without rasterizing. Strip XML comments, editor metadata, and extra decimals while keeping crisp vectors.',
    h1: 'SVG Vector Optimizer & File Size Reducer',
    directAnswer:
      'SVG is scalable XML markup rather than a pixel grid. Optimizing an SVG safely strips XML comments, Figma/Illustrator/Inkscape editor metadata, empty groups, and excessive decimal precision—cutting SVG file weight by 15%–55% locally while keeping logos infinitely crisp.',
    howItWorks:
      'Keep Output Format set to "Keep original format" when dropping `.svg` files. ImageCompressPlus runs a pure client-side XML vector minifier that cleans markup and unsafe script attributes in browser memory without rasterizing your artwork into pixels. Or intentionally select PNG, WebP, or JPG in Output Format whenever you need to render and compress a raster copy.',
    extraSections: [
      {
        heading: 'Vector Minification vs. Raster Export',
        paragraphs: [
          'For company logos, navigation icons, and UI badges displayed inside web pages, clean `.svg` remains far lighter and sharper across Retina screens than any PNG export. Every coordinate in `<path>` tags gets rounded cleanly without distorting geometry, reducing inline HTML and external icon payloads.',
          'If a third-party social network or upload portal rejects `.svg` uploads, drop your vector logo here and set Output Format to PNG or WebP to export a lightweight raster image sized for that portal.',
        ],
      },
    ],
    limitations: [
      'Complex vector illustrations containing thousands of hand-drawn bezier nodes cannot reach tiny KB caps through XML cleanup alone unless simplified in a vector editor.',
      'Target-KB slider scaling applies to raster outputs (JPG, PNG, WebP, AVIF); minified SVG file size depends directly on path complexity.',
    ],
    bestUseCases: [
      'Brand logos, UI icons, and crisp hero vector illustrations for websites',
      'Trimming bloated Figma, Sketch, or Illustrator export metadata before publishing',
      'Rendering clean PNG or WebP raster copies from SVG sources locally',
    ],
    faqs: [
      {
        q: 'Does optimizing an SVG reduce image sharpness or print quality?',
        a: 'No. Because SVG stays vector XML math rather than fixed pixels, cleaned SVGs scale smoothly to any mobile, Retina, or billboard resolution.',
      },
      {
        q: 'Can I convert an SVG icon to PNG or WebP in this tool?',
        a: 'Yes. Drop your `.svg` file and choose PNG or WebP in the Output Format selector to render and compress a raster copy right inside your browser.',
      },
      {
        q: 'Does browser SVG minification strip unsafe scripts or editor bloat?',
        a: 'Yes. Client-side SVG cleanup removes comments, editor namespaces, empty groups, and excessive decimal digits locally before download.',
      },
    ],
  },
  {
    slug: 'compress-avif',
    formatName: 'AVIF',
    outputFormat: 'image/avif',
    title: 'AVIF Compressor Online – Reduce AVIF Images Free',
    metaDescription:
      'Compress AVIF images or convert JPG, PNG, and WebP photos to next-gen AVIF directly in your browser. Enjoy up to 50% smaller web image files free.',
    h1: 'AVIF Image Compressor & Optimizer',
    directAnswer:
      'AVIF (AV1 Image File Format) produces files roughly 40%–50% smaller than JPEG and 20%–30% smaller than WebP on many smooth photographic subjects, while supporting both HDR color depth and full alpha transparency.',
    howItWorks:
      'ImageCompressPlus decodes AVIF inputs natively inside modern browsers and uses native AVIF canvas encoding whenever supported by your browser engine (such as Chrome and Firefox). On browsers that do not yet expose native AVIF canvas encoding, our tool transparently falls back to compact WebP so your export always completes cleanly.',
    extraSections: [
      {
        heading: 'When AVIF Beats WebP and When WebP Is Safer',
        paragraphs: [
          'Smooth portraits, architectural gradients, and soft hero banners shrink dramatically in AVIF without banding. On images containing heavy fine film grain or synthetic textures, test both AVIF and WebP in the Before/After viewer to pick whichever delivers better clarity at your target KB.',
          'Because older enterprise tools, email apps, and government application forms rarely accept `.avif` uploads, pair AVIF website delivery with `.jpg` or `.png` copies whenever files go to third-party portals.',
        ],
      },
    ],
    limitations: [
      'Not all browser engines expose native AVIF canvas encoders yet; ImageCompressPlus automatically detects capability and notes when WebP fallback runs.',
      'Government portals, PDF form builders, and legacy desktop viewers generally reject AVIF in favor of JPG or PNG.',
    ],
    bestUseCases: [
      'High-speed SaaS hero banners and visual photography portfolios',
      'Cutting bandwidth costs on Core Web Vitals-focused Astro, Next.js, and modern storefronts',
      'Compressing existing `.avif` assets down to custom KB limits locally',
    ],
    faqs: [
      {
        q: 'Is AVIF always smaller than WebP and JPG?',
        a: 'Across most clean photography benchmarks, yes—AVIF frequently compresses 20%–30% smaller than WebP and 40%–50% smaller than JPG at equivalent clarity, though noisy textures occasionally favor WebP.',
      },
      {
        q: 'What happens if my browser cannot encode AVIF directly?',
        a: 'ImageCompressPlus tests native AVIF canvas support locally and automatically falls back to lightweight WebP with clear feedback instead of failing.',
      },
      {
        q: 'Does AVIF support transparent backgrounds?',
        a: 'Yes. AVIF natively preserves an alpha transparency channel just like PNG and WebP.',
      },
    ],
  },
  {
    slug: 'compress-bmp',
    formatName: 'BMP',
    outputFormat: 'image/webp',
    title: 'BMP Compressor Online – Shrink Bitmap Images Fast',
    metaDescription:
      'Compress huge .bmp bitmap images locally in your browser by converting to lightweight WebP, JPG, or lossless PNG—saving 75%–95% disk space free.',
    h1: 'BMP Compressor Online – Convert & Shrink Bitmap Images',
    directAnswer:
      'Use this free BMP compressor to convert bloated uncompressed `.bmp` bitmap images into compact WebP, JPG, or lossless PNG directly inside your browser—typically cutting file weight by 75% to 95% with zero server uploads.',
    howItWorks:
      'Windows `.bmp` files store raw uncompressed RGB pixel rows, making even simple desktop captures or flatbed scanner exports weigh 5 MB to 30 MB. Dropping a `.bmp` file into ImageCompressPlus decodes the raw bitmap locally via HTML5 Canvas and re-encodes it into WebP (default), JPG for portal compatibility, or lossless PNG at your exact KB target.',
    extraSections: [
      {
        heading: 'Choosing WebP, JPG, or PNG When Compressing BMP',
        paragraphs: [
          'If your `.bmp` came from a camera scan or digital photo, select JPG or WebP to save 85%–95% disk space cleanly. If your `.bmp` captures software UI text, engineering diagrams, or CAD drawings where sharp crisp lines matter most, choose PNG (with palette optimization if targeting a specific KB cap) for crystal-clear lossless readability.',
          'Once converted and compressed inside your browser, review edge sharpness in the Before/After split slider before saving individual files or a batch ZIP.',
        ],
      },
    ],
    limitations: [
      'Web browsers do not encode raw uncompressed `.bmp` output natively; compressed results export as compact WebP, JPG, or PNG.',
      'For portal forms that reject WebP, switch Output Format explicitly to JPG or PNG before clicking Compress.',
    ],
    bestUseCases: [
      'Shrinking multi-megabyte Windows screenshots and legacy `.bmp` scanner exports',
      'Converting uncompressed `.bmp` archives into web-ready JPG, PNG, or WebP batches',
      'Fitting oversized `.bmp` receipts and certificates under strict 100KB–500KB email caps',
    ],
    faqs: [
      {
        q: 'Why are BMP files so huge compared to JPG, PNG, or WebP?',
        a: 'Standard BMP bitmaps write raw pixel RGB values row-by-row with virtually no mathematical compression, whereas JPG, PNG, and WebP pack color data compactly.',
      },
      {
        q: 'Can I compress multiple BMP files at once?',
        a: 'Yes. Drop a batch of `.bmp` files here or in the Bulk Image Compressor, pick JPG, PNG, or WebP output, and download a single local ZIP.',
      },
      {
        q: 'Should I convert BMP screenshots to PNG or JPG?',
        a: 'Choose PNG (or WebP) for sharp UI text and diagrams, and choose JPG for real-world scanned photographs.',
      },
    ],
  },
  {
    slug: 'compress-gif',
    formatName: 'GIF',
    outputFormat: 'image/webp',
    title: 'GIF Compressor Online – Shrink Static GIF to WebP',
    metaDescription:
      'Compress GIF online when working with static single-frame .gif icons via WebP or PNG conversion. Includes honest notes on animated multi-frame GIF.',
    h1: 'GIF Compressor Online – Static GIF Optimizer & Honest Guide',
    directAnswer:
      'When you need a GIF compressor to compress GIF online cleanly for static single-frame `.gif` badges, icons, and web graphics, decoding locally in your browser and exporting to modern WebP or palette-optimized PNG typically trims file size by 50%–85%.',
    howItWorks:
      'Every time you drop a `.gif` file into ImageCompressPlus, our local validator inspects GIF binary blocks right inside browser memory. Static single-frame GIFs are decoded via Canvas and compressed smoothly to WebP, PNG, or JPG at your chosen KB budget or quality percentage. Multi-frame animated GIFs are detected immediately with an honest warning rather than silently flattening your animation down to a frozen first frame.',
    extraSections: [
      {
        heading: 'Why Static GIFs Shrink Dramatically in PNG or WebP',
        paragraphs: [
          'Legacy `.gif` files rely on dated 1980s LZW encoding and cap palettes at 256 colors. Re-encoding a static single-frame `.gif` graphic as modern WebP or PNG removes obsolete framing headers and packs flat color blocks far more efficiently—often cutting weight in half while keeping razor-sharp pixel art and transparent backgrounds.',
          'What about animated multi-frame `.gif` clips? Because standard 2D HTML5 Canvas cannot encode multi-frame animated GIF loops client-side without stripping animation frames, our tool honestly alerts you instead of quietly deleting movement from your clip.',
        ],
      },
    ],
    limitations: [
      'Multi-frame animated GIF optimization requires dedicated frame-by-frame palette muxing outside standard 2D Canvas and is rejected cleanly here rather than flattened into a still image.',
      'GIF is limited to 256 colors; photographs saved as GIF always look sharper and weigh far less when converted to WebP or JPG.',
    ],
    bestUseCases: [
      'Reducing legacy static `.gif` web icons, banners, and diagrams to PNG or WebP',
      'Inspecting locally whether a downloaded `.gif` is static single-frame or animated multi-frame',
      'Shrinking static 1-frame graphics under strict 20KB or 50KB portal caps',
    ],
    faqs: [
      {
        q: 'Why does ImageCompressPlus warn on animated multi-frame GIFs?',
        a: 'Drawing an animated GIF onto standard browser Canvas captures only frame 1 and drops every subsequent animation frame. Rather than silently ruining your animation, we flag multi-frame GIFs clearly.',
      },
      {
        q: 'What format replaces static GIFs best on modern websites?',
        a: 'Use WebP or PNG for sharp static graphics with transparency, and use vector SVG whenever artwork comes from simple geometric shapes.',
      },
      {
        q: 'Are single-frame GIF files uploaded anywhere during inspection?',
        a: 'No. Header inspection, decoding, and conversion run 100% inside local browser memory.',
      },
    ],
  },
  {
    slug: 'compress-heic',
    formatName: 'HEIC',
    outputFormat: 'image/jpeg',
    title: 'HEIC Compressor Guide – Compress HEIC Images Free',
    metaDescription:
      'Need a HEIC compressor for iPhone or Mac photos? Learn browser HEIC limits and the fastest private zero-upload steps to compress HEIC image files.',
    h1: 'HEIC Compressor Guide – Compress HEIC Image Files Safely',
    directAnswer:
      'Looking for a zero-upload HEIC compressor to compress HEIC image captures from an iPhone or Mac? Because desktop Chrome, Firefox, and Edge cannot natively decode raw `.heic` containers in Canvas, the fastest private workflow is selecting from iOS Safari Photo Library (which converts automatically) or exporting once in Apple Photos / Windows Photos before hitting your exact KB target here.',
    howItWorks:
      'Apple HEIC uses patented HEVC video compression rather than open web image codecs. On an iPhone or iPad, tapping Browse Files → Photo Library inside iOS Safari automatically hands our workbench a compatible JPEG/PNG stream so you can shrink 48MP shots straight to 20KB, 50KB, or 100KB locally. On Windows or desktop browsers where raw `.heic` files are rejected by browser `ImageBitmap` decoders, saving as JPG first lets you batch-compress with zero server uploads.',
    extraSections: [
      {
        heading: 'Fastest Ways to Compress iPhone & Mac HEIC Photos Privately',
        paragraphs: [
          '1) On iPhone or iPad: Open ImageCompressPlus directly in Safari and choose photos from your Photo Library—iOS handles HEIC conversion on-device so compression runs immediately in browser RAM. You can also switch Settings → Camera → Formats → Most Compatible if portals constantly reject HEIC.',
          '2) On Windows 11 or macOS: Right-click `.heic` photos in Apple Preview (File → Export → JPEG) or Windows Photos, then drop the exported copies into our Bulk Image Compressor to hit exact 50KB, 100KB, or 200KB limits locally.',
        ],
      },
    ],
    limitations: [
      'Desktop Chrome, Firefox, and Edge reject raw `.heic` magic bytes because native HEVC hardware decoders are not exposed to JavaScript Canvas—our validator flags them honestly instead of failing silently.',
    ],
    bestUseCases: [
      'Shrinking 48MP iPhone camera photos down to 100KB–500KB in iOS Safari for visa and job portals',
      'Configuring iPhone Camera settings for universal `.jpg` compatibility across upload forms',
      'Compressing macOS Preview JPG exports in bulk with client-side ZIP download',
    ],
    faqs: [
      {
        q: 'Why do desktop browsers reject raw .heic files?',
        a: 'HEIC relies on patented HEVC codecs that desktop Chromium and Firefox browsers do not natively decode inside standard JavaScript image pipelines.',
      },
      {
        q: 'How can I compress an iPhone HEIC photo directly without installing an app?',
        a: 'Open ImageCompressPlus in Safari on your iPhone, tap Browse Files → Photo Library, and pick your photo—iOS automatically hands Safari a compatible stream ready for exact KB compression.',
      },
      {
        q: 'Are HEIC or exported JPG files ever uploaded to a server?',
        a: 'No. Every step takes place inside your own device and browser memory.',
      },
    ],
  },
  {
    slug: 'compress-tiff',
    formatName: 'TIFF',
    outputFormat: 'image/jpeg',
    title: 'TIFF Compressor Guide – Shrink Heavy TIFF Scans',
    metaDescription:
      'Need a TIFF compressor for 600 DPI scanner files? Learn why browsers do not decode raw TIFF and how to export and compress TIFF scans to exact KB.',
    h1: 'TIFF Compressor Guide – Prepare Heavy TIFF Scans for Portals',
    directAnswer:
      'If you searched for a browser TIFF compressor to shrink 15MB–100MB scanner files, note that desktop web browsers cannot natively decode multi-strip or LZW/CMYK `.tiff` containers client-side. Export your TIFF master once to PNG or JPG in macOS Preview or Windows Photos, then drop it into ImageCompressPlus to hit 50KB, 100KB, or 500KB safely.',
    howItWorks:
      'Archival scanners, photography labs, and print workflows generate `.tif` / `.tiff` masters using PackBits, LZW, or CMYK color spaces unsupported by standard browser Canvas decoders. Rather than pretending to accept raw TIFF or silently failing, ImageCompressPlus validates headers honestly and gives you a fast two-step offline workflow: convert once from TIFF to PNG/JPG locally using built-in OS tools, then apply exact KB target compression here.',
    extraSections: [
      {
        heading: 'Preserving Readable Text When Shrinking Scanned TIFF Documents',
        paragraphs: [
          'When exporting a 600 DPI scanned certificate or legal form from macOS Preview (File → Export → PNG/JPEG) or Windows Photos, keep resolution high (1200–2000 px wide) so letters stay razor sharp. Then drop that export into ImageCompressPlus with Target Size set to 100 KB, 200 KB, or 500 KB—and verify legibility in our Before/After split slider before submitting to government or university upload portals.',
        ],
      },
    ],
    limitations: [
      'Native browser `ImageBitmap` decoders do not support TIFF compression variants (LZW, PackBits, multi-page, or CMYK TIFF) client-side.',
    ],
    bestUseCases: [
      'Preparing 600 DPI scanner TIFF certificates, diplomas, and ID scans for online application forms',
      'Converting heavy archival print proofs into sub-500KB email review JPGs',
      'Verifying fine printed typography in Before/After preview after local export',
    ],
    faqs: [
      {
        q: 'Why is TIFF unsuitable for direct website or application portal uploads?',
        a: 'TIFF files prioritize print archival fidelity over file size, routinely reaching 20MB–100MB per page, and are unsupported by Chrome, Edge, and Firefox image rendering.',
      },
      {
        q: 'Should I export my TIFF scan to PNG or JPG before compressing here?',
        a: 'Export to PNG for crisp black-and-white text scans or diagrams, or export to high-quality JPG for continuous-tone photographs and certificates—then compress to your exact KB cap locally.',
      },
      {
        q: 'Does ImageCompressPlus ever upload scanned TIFF exports to a server?',
        a: 'Never. All target-KB optimization runs locally inside your browser tab.',
      },
    ],
  },
];

export const FORMAT_PAGE_MAP = new Map(FORMAT_PAGE_PROFILES.map((p) => [p.slug, p]));
