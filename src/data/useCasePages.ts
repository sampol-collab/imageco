import type { CompressionMode, OutputFormatOption } from '../lib/compression/types';

export interface UseCaseProfile {
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  presetMode: CompressionMode;
  presetTargetKb: number;
  presetFormat: OutputFormatOption;
  presetQuality: number;
  recommendedSpecs: { label: string; value: string }[];
  workflowSteps: string[];
  deepGuidance: string[];
  faqs: { q: string; a: string }[];
}

export const USE_CASE_PROFILES: UseCaseProfile[] = [
  {
    slug: 'compress-image-for-website',
    title: 'Compress Images for Website Speed & Core Web Vitals',
    metaDescription:
      'Optimize JPG, PNG, and WebP images for websites locally in your browser. Improve Largest Contentful Paint without sacrificing visual clarity.',
    h1: 'Compress Images for Website Performance',
    directAnswer:
      'For fast websites and strong Core Web Vitals, aim for 100KB–200KB on hero banners and 40KB–90KB on content cards using WebP or optimized JPEG sized to your layout’s actual display width.',
    presetMode: 'target-size',
    presetTargetKb: 100,
    presetFormat: 'image/webp',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'Hero Banners', value: '1200–1920 px wide · 120–220 KB' },
      { label: 'Blog & Card Thumbnails', value: '600–1000 px wide · 40–90 KB' },
      { label: 'Best Format', value: 'WebP (with JPG fallback if needed)' },
    ],
    workflowSteps: [
      'Drop your website hero or article images into the workbench.',
      'Target 100 KB (or switch to Optimize for Web mode) and choose WebP.',
      'Compare Before/After sharpness and download individual assets or a ZIP.',
    ],
    deepGuidance: [
      'Uncompressed 4000px photos are the #1 cause of slow Largest Contentful Paint (LCP) scores. Even when CSS shrinks an image visually to 800px wide, the browser still downloads every original pixel.',
      'Encoding through ImageCompressPlus caps unnecessary resolution, strips hidden camera EXIF metadata, and finds the sweet spot where text, faces, and product textures look crisp at a fraction of the byte weight.',
    ],
    faqs: [
      {
        q: 'What is the best image format for websites?',
        a: 'WebP offers the best balance of universal browser support and compact file size—typically 25%–35% smaller than JPEG while also supporting transparency.',
      },
      {
        q: 'What file size should website images be under?',
        a: 'Keep regular in-page images under 100KB and large hero visuals under 200KB–250KB whenever visual complexity permits.',
      },
    ],
  },
  {
    slug: 'compress-image-for-email',
    title: 'Compress Images for Email Attachments & Newsletters',
    metaDescription:
      'Shrink oversized photos for email attachments and newsletters locally in your browser. Avoid bounced messages and slow inbox rendering.',
    h1: 'Compress Images for Email Attachments',
    directAnswer:
      'Keep inline newsletter images under 100KB–150KB (600–800px wide) and individual photo attachments under 500KB–1MB so emails send quickly and stay well beneath provider attachment caps.',
    presetMode: 'target-size',
    presetTargetKb: 250,
    presetFormat: 'image/jpeg',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'Newsletter Inline Graphics', value: '600–800 px wide · 50–150 KB' },
      { label: 'Photo Attachments', value: '1600 px max · 250–500 KB per photo' },
      { label: 'Best Format', value: 'JPG (widest email client compatibility)' },
    ],
    workflowSteps: [
      'Upload all photos you plan to attach to your email.',
      'Select 200 KB or 500 KB depending on how many photos you are sending.',
      'Keep Output Format on JPG for guaranteed rendering in Outlook, Gmail, and Apple Mail.',
      'Download your compressed batch as a ZIP or attach files directly.',
    ],
    deepGuidance: [
      'Most email providers enforce a 20MB–25MB total message limit (including base64 encoding overhead, which adds ~33% to attachment size). Five raw 5MB smartphone photos easily bounce.',
      'Compressing each photo to 250KB–500KB shrinks a 25MB batch down to ~2MB while looking identical on laptop and phone screens.',
    ],
    faqs: [
      {
        q: 'Should I use WebP or JPG in email newsletters?',
        a: 'Use JPG for photographs and PNG for crisp flat logos. Some older desktop email clients still struggle with WebP.',
      },
    ],
  },
  {
    slug: 'compress-product-images',
    title: 'Compress Product Images for E-Commerce Stores',
    metaDescription:
      'Reduce e-commerce product photo file size without blurring labels, stitching, or textures. Built for faster product pages and higher mobile speed.',
    h1: 'Compress Product Images Without Blurring Details',
    directAnswer:
      'Target 100KB–200KB in WebP or JPEG at 1000×1000 to 1600×1600 pixels for primary product photos so shoppers get crisp zoomable detail without multi-second mobile page delays.',
    presetMode: 'target-size',
    presetTargetKb: 150,
    presetFormat: 'original',
    presetQuality: 84,
    recommendedSpecs: [
      { label: 'Catalog Thumbnails', value: '600×600 px · 40–75 KB' },
      { label: 'Main Product Gallery', value: '1200×1200 px · 100–180 KB' },
      { label: 'Zoom / High-Detail Shots', value: '1600×1600 px · 180–300 KB' },
    ],
    workflowSteps: [
      'Drop an entire product SKU folder into the batch compressor.',
      'Set a consistent 150 KB target (or assign custom targets per angle).',
      'Inspect packaging labels and fabric grain in the Before/After comparison slider.',
      'Download all optimized product images in one ZIP archive.',
    ],
    deepGuidance: [
      'Product pages often load 6–12 gallery thumbnails plus variant swatches. Cutting each photo from 1.8MB down to 150KB removes over 15MB of redundant mobile payload per product view.',
      'All processing happens locally on your computer, keeping unreleased product photography private prior to launch.',
    ],
    faqs: [
      {
        q: 'Will compressing product photos blur fine ingredient labels?',
        a: 'Not when you keep dimensions around 1200px+ and quality at 78%–86%. Use the interactive split-slider before downloading to verify label legibility.',
      },
    ],
  },
  {
    slug: 'compress-images-for-wordpress',
    title: 'Compress Images for WordPress — Faster Media Library Uploads',
    metaDescription:
      'Pre-compress JPG, PNG, and WebP images before uploading to WordPress. Keep your Media Library lean and improve Google PageSpeed scores.',
    h1: 'Compress Images Before Uploading to WordPress',
    directAnswer:
      'Compressing images to 75KB–150KB in WebP or JPG before uploading to WordPress prevents bloated `/wp-content/uploads/` storage, speeds up backups, and avoids server CPU bottlenecks.',
    presetMode: 'target-size',
    presetTargetKb: 100,
    presetFormat: 'image/webp',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'Featured Post Images', value: '1200×630 px · 75–120 KB' },
      { label: 'In-Post Screenshots', value: '1000–1400 px wide · 60–140 KB' },
      { label: 'WordPress Native Format', value: 'WebP (supported natively since WP 5.8)' },
    ],
    workflowSteps: [
      'Drop your blog screenshots and featured photos into ImageCompressPlus.',
      'Choose 100 KB and WebP (or JPG for universal theme compatibility).',
      'Compress locally and upload the lean files straight into WordPress.',
    ],
    deepGuidance: [
      'WordPress generates multiple thumbnail sizes on upload, but the original file you upload stays on disk and is often served as the full-size fallback. Pre-compressing locally keeps hosting storage low without paying for third-party plugin API credits.',
    ],
    faqs: [
      {
        q: 'Does WordPress support WebP uploads natively?',
        a: 'Yes. WordPress 5.8 and newer natively support uploading and displaying WebP images without extra plugins.',
      },
    ],
  },
  {
    slug: 'compress-images-for-shopify',
    title: 'Compress Images for Shopify Storefronts',
    metaDescription:
      'Optimize Shopify product, collection, and hero banner images in your browser before uploading. Improve mobile storefront speed.',
    h1: 'Compress Images for Shopify Without Server Uploads',
    directAnswer:
      'Prepare Shopify product shots around 100KB–200KB (2048×2048px max for square zoom) and collection banners under 250KB so storefront themes stay fast on mobile.',
    presetMode: 'target-size',
    presetTargetKb: 150,
    presetFormat: 'image/jpeg',
    presetQuality: 84,
    recommendedSpecs: [
      { label: 'Square Product Photos', value: '1200–2048 px · 120–220 KB' },
      { label: 'Homepage Hero Slides', value: '1600–1920 px wide · 150–250 KB' },
      { label: 'Format Note', value: 'Upload clean JPG/PNG; Shopify CDN auto-serves WebP' },
    ],
    workflowSteps: [
      'Add your Shopify product and banner images to the batch queue.',
      'Target 150 KB for product shots or 250 KB for wide hero banners.',
      'Export as a ZIP and upload straight to Shopify Admin.',
    ],
    deepGuidance: [
      'While Shopify’s CDN automatically negotiates WebP delivery, starting from a 6MB unoptimized upload still causes heavy compressed derivatives. Pre-optimizing to 150KB–200KB gives Shopify’s CDN a clean, lightweight master.',
    ],
    faqs: [
      {
        q: 'What resolution should Shopify product photos have?',
        a: '1200×1200 to 2048×2048 pixels works well for zoom themes while keeping file size under 200KB.',
      },
    ],
  },
  {
    slug: 'compress-images-for-woocommerce',
    title: 'Compress Images for WooCommerce Catalogs',
    metaDescription:
      'Batch-compress WooCommerce product images locally before uploading. Reduce hosting bandwidth and speed up category archive pages.',
    h1: 'Compress Images for WooCommerce Stores',
    directAnswer:
      'Optimize WooCommerce catalog images to 80KB–150KB before uploading to reduce WordPress hosting disk usage and eliminate slow archive grid loads.',
    presetMode: 'target-size',
    presetTargetKb: 120,
    presetFormat: 'image/webp',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'Catalog Grid Cards', value: '800×800 px · 50–100 KB' },
      { label: 'Single Product View', value: '1200×1200 px · 100–160 KB' },
      { label: 'Best Format', value: 'WebP or optimized JPG' },
    ],
    workflowSteps: [
      'Drag your WooCommerce product image batch into the tool.',
      'Set Target Size to 120 KB (or customize per image).',
      'Download the ZIP and upload to your store.',
    ],
    deepGuidance: [
      'WooCommerce shops with hundreds of SKUs accumulate gigabytes of oversized product photos quickly. Local batch compression keeps your WordPress database and media folder fast without per-image API fees.',
    ],
    faqs: [
      {
        q: 'Can I compress 20 product photos at once for WooCommerce?',
        a: 'Yes. Queue multiple images, process them off the main thread in your browser, and download them in a single ZIP file.',
      },
    ],
  },
  {
    slug: 'compress-images-for-social-media',
    title: 'Compress Images for Social Media Without Ugly Re-Encoding',
    metaDescription:
      'Pre-compress photos for LinkedIn, Instagram, X, and Facebook so platforms apply less aggressive server-side compression.',
    h1: 'Compress Images for Social Media Uploads',
    directAnswer:
      'Pre-sizing and compressing images to 1080–1600px wide under 300KB–500KB prevents social platforms from aggressively re-compressing oversized camera files into blurry mush.',
    presetMode: 'target-size',
    presetTargetKb: 300,
    presetFormat: 'image/jpeg',
    presetQuality: 86,
    recommendedSpecs: [
      { label: 'Square / Portrait Feed', value: '1080×1080 or 1080×1350 px · 150–350 KB' },
      { label: 'Landscape Link Cards', value: '1200×630 px · 100–250 KB' },
      { label: 'Best Format', value: 'JPG (sRGB) or crisp PNG for text graphics' },
    ],
    workflowSteps: [
      'Upload your social graphics or photographs.',
      'Use 300 KB target (or use our Image Resizer for exact 1080×1080 / 1200×630 dimensions).',
      'Download and post with cleaner edges.',
    ],
    deepGuidance: [
      'When you upload a massive 8MB 4000px photo directly to social networks, their automated pipelines aggressively strip resolution and re-quantize at low quality. Delivering an already clean 1200px 300KB master gives platforms far less reason to mangle details.',
    ],
    faqs: [
      {
        q: 'Should text-heavy social graphics be JPG or PNG?',
        a: 'Keep clean flat-color quote cards or charts as PNG (under 500KB) so edges around letters remain razor sharp.',
      },
    ],
  },
  {
    slug: 'compress-image-without-losing-quality',
    title: 'Compress Image Without Losing Visible Quality',
    metaDescription:
      'Learn how to shrink image file sizes by 50–80% while preserving visual clarity using smart perceptual quality and lossless PNG tools.',
    h1: 'Compress Images Without Losing Visible Quality',
    directAnswer:
      'No lossy format (JPG or lossy WebP) is mathematically lossless, but encoding between 78% and 88% perceptual quality—and resizing oversized 4000px images to actual viewing dimensions—cuts file size by 60%–80% with virtually imperceptible visual change.',
    presetMode: 'quality',
    presetTargetKb: 200,
    presetFormat: 'original',
    presetQuality: 85,
    recommendedSpecs: [
      { label: 'Perceptual Sweet Spot', value: '78% – 88% Quality (JPG / WebP)' },
      { label: 'True Lossless', value: 'PNG (strips metadata without altering pixels)' },
      { label: 'Verification', value: 'Always verify via Before / After Split Slider' },
    ],
    workflowSteps: [
      'Upload your image and select Quality Control mode (start around 82%–85%) or a realistic Target Size.',
      'Avoid forcing extreme tiny targets like 10KB on large photographs.',
      'Open the interactive Before/After Compare slider to inspect fine textures before downloading.',
    ],
    deepGuidance: [
      'We believe in complete technical honesty: lossy compression works by discarding subtle high-frequency pixel variations the human eye rarely distinguishes, whereas lossless PNG retains every exact pixel unless palette quantization or scaling is applied.',
      'Most "quality loss" users notice happens when a 12-megapixel photo is forced into a tiny 20KB limit without resizing, or re-compressed repeatedly at 30% quality.',
    ],
    faqs: [
      {
        q: 'Is it possible to compress JPG with zero data loss?',
        a: 'Standard JPEG re-encoding is always lossy, though at 82%–90% quality the visual difference is typically invisible to the naked eye while saving 50%+ space.',
      },
    ],
  },
  {
    slug: 'compress-image-without-uploading',
    title: 'Compress Images Without Uploading to Any Server (100% Local)',
    metaDescription:
      'Compress sensitive documents, IDs, and private photos directly inside your browser. Zero server uploads, zero cloud retention.',
    h1: 'Compress Images Without Uploading to Any Server',
    directAnswer:
      'ImageCompressPlus processes every image 100% locally in your browser using HTML5 Canvas, OffscreenCanvas, and Web Workers. Your files never leave your device and are never transmitted to any backend server.',
    presetMode: 'target-size',
    presetTargetKb: 100,
    presetFormat: 'original',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'Data Transmission', value: '0 bytes uploaded to external servers' },
      { label: 'Metadata Privacy', value: 'Canvas re-encoding strips EXIF GPS & camera tags' },
      { label: 'Memory Cleanup', value: 'Object URLs revoked when items are cleared' },
    ],
    workflowSteps: [
      'Select your sensitive document scan, passport photo, or unreleased asset.',
      'Wait for local browser processing (works even if you disconnect Wi-Fi after page load).',
      'Download your compressed image directly from browser memory.',
    ],
    deepGuidance: [
      'Traditional online compressors upload your files to remote cloud servers, process them in temporary buckets, and send back a download link. For IDs, tax forms, medical scans, or client NDAs, server uploads introduce unnecessary privacy risk.',
      'Because ImageCompressPlus has no upload API or file storage database, your privacy is enforced architecturally—you can even verify zero upload network traffic in your browser’s Developer Tools Network tab.',
    ],
    faqs: [
      {
        q: 'How can I verify my images are not uploaded?',
        a: 'Open your browser Developer Tools Network tab while dropping and compressing an image. You will see zero file upload requests leave your device.',
      },
      {
        q: 'Does browser-side compression work offline once loaded?',
        a: 'Yes. Once the page and scripts are loaded in your browser tab, all compression, resizing, and ZIP packaging run offline locally.',
      },
    ],
  },
  {
    slug: 'compress-images-for-online-application',
    title: 'Compress Images for Online Applications, Job Portals & Document Uploads',
    metaDescription:
      'Shrink passport photos, signatures, ID cards, and certificate scans to exact 20KB, 50KB, or 100KB limits for job, visa, and university portals without server uploads.',
    h1: 'Compress Images for Online Applications & Document Uploads',
    directAnswer:
      'Government, job, scholarship, and visa portals typically reject files larger than 20KB–100KB or reject WebP files. Use Target Size mode in JPG format with "Below limit (≤)" enabled to guarantee portal compliance while keeping private documents on your own device.',
    presetMode: 'target-size',
    presetTargetKb: 50,
    presetFormat: 'image/jpeg',
    presetQuality: 80,
    recommendedSpecs: [
      { label: 'Passport Headshot', value: '350×450 px · 20–50 KB (JPG)' },
      { label: 'Scanned Signature', value: '300×120 px · 10–25 KB (JPG)' },
      { label: 'Certificates & IDs', value: '1000–1400 px · 80–200 KB (JPG)' },
    ],
    workflowSteps: [
      'Upload your passport photo, signature, or certificate scan—files stay 100% inside your browser.',
      'Select 20 KB, 50 KB, or 90 KB (for strict sub-100KB forms) and keep Output Format on JPG.',
      'Click Compress Image, inspect text and facial legibility in the Compare modal, and download.',
    ],
    deepGuidance: [
      'Many official forms enforce decimal size limits (e.g., 100,000 bytes instead of 102,400 bytes). Choosing 90 KB or 45 KB inside Target File Size ensures your upload never bounces over a 2% measurement mismatch.',
      'Because sensitive identity scans never touch any third-party cloud server, ImageCompressPlus is ideal for passports, tax slips, diplomas, and job application forms.',
    ],
    faqs: [
      {
        q: 'What format should I use for job applications and government forms?',
        a: 'Always select JPG / JPEG unless the portal explicitly asks for PNG. Most legacy application validators reject WebP and AVIF.',
      },
      {
        q: 'Are my passport or ID scans stored anywhere?',
        a: 'No. Zero bytes leave your computer or smartphone; all compression happens locally in browser memory.',
      },
    ],
  },
  {
    slug: 'compress-images-for-blog',
    title: 'Compress Images for Blogs, Web Publishing & Creative Portfolios',
    metaDescription:
      'Optimize blog post graphics, case study visuals, and photography portfolio images locally for fast page loads and sharp high-DPI presentation.',
    h1: 'Compress Images for Blogs & Portfolios',
    directAnswer:
      'Keep inline blog screenshots around 50KB–120KB and full-width photography portfolio showcases around 150KB–300KB in WebP or crisp JPG so articles rank better in search without dulling visual impact.',
    presetMode: 'target-size',
    presetTargetKb: 100,
    presetFormat: 'image/webp',
    presetQuality: 84,
    recommendedSpecs: [
      { label: 'Featured Blog Cover', value: '1200×630 or 1600×900 px · 80–150 KB' },
      { label: 'Portfolio Showcase', value: '1600–2000 px wide · 150–300 KB' },
      { label: 'Best Format', value: 'WebP (web speed) or PNG (crisp UI text)' },
    ],
    workflowSteps: [
      'Drop an entire post’s screenshots or portfolio folder into the batch compressor.',
      'Pick 100 KB for fast blog cards or 200 KB for full-bleed photography.',
      'Verify sharpness in the Before/After split slider and download your ZIP.',
    ],
    deepGuidance: [
      'Image-heavy case studies and photography portfolios frequently lose mobile visitors when uncompressed gallery pages exceed 15 MB. Pre-optimizing to 120KB–250KB keeps scrolling smooth while preserving subtle highlights and shadows.',
    ],
    faqs: [
      {
        q: 'How big should featured images for blog posts be?',
        a: 'Sizing featured blog images to 1200px wide and compressing to 75KB–140KB in WebP or JPG keeps Google Core Web Vitals green.',
      },
    ],
  },
  {
    slug: 'compress-camera-photos',
    title: 'Compress High-Resolution DSLR & Smartphone Camera Photos',
    metaDescription:
      'Shrink 5MB–25MB DSLR and smartphone camera photos down by 80%–92% in your browser without sacrificing print-ready clarity or uploading private albums.',
    h1: 'Compress DSLR & Smartphone Camera Photos Locally',
    directAnswer:
      'Modern smartphone and DSLR cameras export massive 12MP–48MP JPEGs at 95%–100% quality stuffed with EXIF thumbnails. Compressing to 250KB–1MB (or scaling 6000px down to 1920px–2500px) saves up to 90% storage while looking virtually identical on screens.',
    presetMode: 'target-size',
    presetTargetKb: 500,
    presetFormat: 'image/jpeg',
    presetQuality: 85,
    recommendedSpecs: [
      { label: 'Archival / Client Proof', value: '2400–3200 px wide · 500 KB – 1 MB' },
      { label: 'Web / Cloud Sharing', value: '1600–1920 px wide · 150–300 KB' },
      { label: 'Privacy Bonus', value: 'Automatically strips EXIF GPS location tags' },
    ],
    workflowSteps: [
      'Select your camera photo folder or drop raw JPG exports straight from your SD card.',
      'Choose 500 KB or 1 MB (or switch to Quality Mode at 82%–86%).',
      'Review skin tones and foliage via Before/After Compare and download.',
    ],
    deepGuidance: [
      'Reducing 100 camera photos from 8 MB each down to 500 KB recovers over 750 MB of disk and cloud backup space immediately—without paying for monthly cloud storage upgrades.',
    ],
    faqs: [
      {
        q: 'How much can a 10MB DSLR photo be compressed without visible loss?',
        a: 'Most 10MB camera JPEGs shrink cleanly to 400KB–900KB (an 11:1 to 25:1 compression ratio) with negligible visual difference on laptops and phones.',
      },
    ],
  },
  {
    slug: 'lossless-image-compression',
    title: 'Lossless Image Compression Tool — Shrink PNG & Vector Files Safely',
    metaDescription:
      'Compress PNG and SVG images without blurry JPEG artifacts. Strip redundant XML/metadata, optimize PNG entropy, and keep razor-sharp pixels locally.',
    h1: 'Lossless Image Optimization Tool',
    directAnswer:
      'True lossless image compression reduces file size by packing repeating pixel sequences more efficiently (PNG DEFLATE / lossless WebP) or stripping redundant XML markup (SVG) without introducing blurry 8×8 compression blocks around crisp UI text, logos, or transparent graphics.',
    presetMode: 'optimize-web',
    presetTargetKb: 150,
    presetFormat: 'image/png',
    presetQuality: 95,
    recommendedSpecs: [
      { label: 'Best Lossless Formats', value: 'PNG (raster) & SVG (scalable vector)' },
      { label: 'Zero-Artifact Subjects', value: 'Brand logos, UI screenshots, CAD charts, icons' },
      { label: 'Typical File Savings', value: '15% – 55% lossless · up to 70% with PNG palette' },
      { label: 'Metadata Handling', value: 'Strips bloated editor comments & EXIF chunks locally' },
    ],
    workflowSteps: [
      'Drop your PNG screenshots, transparent product cutouts, or SVG vector logos into the workbench.',
      'Choose "Keep original format" (or Optimize for Web with PNG selected to avoid converting into lossy JPEG).',
      'Leave "Optimize PNG color palette" unchecked for bit-exact pixel parity, or enable it for flat-color graphics needing extra KB reduction.',
      'Inspect crisp typography edges and alpha transparency in the Before/After split slider before downloading.',
    ],
    deepGuidance: [
      'Be skeptical of tools promising "lossless compression" that turn an 8MB camera JPEG into a 50KB file—that level of size reduction is mathematically impossible without discarding pixel data. True lossless encoding preserves every single pixel value exactly as decoded, typically achieving 15%–55% byte savings on unoptimized screenshots and SVG exports.',
      'For vector company logos, icons, and line illustrations, SVG optimization is the cleanest lossless choice: ImageCompressPlus sanitizes unsafe script attributes, strips editor metadata from Figma or Illustrator, and collapses redundant decimal precision locally inside your browser without rasterizing shapes into pixels.',
      'For raster screenshots or transparent overlays that require `.png`, remember that full 24-bit RGBA screenshots from Retina displays contain millions of almost-identical pixels. If bit-exact pixel parity is unnecessary, enabling PNG color palette quantization or converting to lossless/near-lossless WebP preserves sharp edges while cutting megabytes down to tens of kilobytes.',
    ],
    faqs: [
      {
        q: 'Can any image be compressed completely without losing quality?',
        a: 'PNG, SVG, and lossless WebP support mathematically lossless optimization where every decoded pixel or vector curve matches the original—though realistic camera photographs usually save only 10%–30% losslessly compared to 70%–90% in lossy WebP or JPG.',
      },
      {
        q: 'Why does turning off PNG color palette optimization matter for some files?',
        a: 'Palette quantization maps similar colors onto a compact 256-color table (technically near-lossless), which shrinks UI screenshots dramatically but can introduce subtle banding on photographic gradients. Uncheck it when exact 24-bit RGB accuracy is mandatory.',
      },
      {
        q: 'When should I choose lossless PNG vs. lossless/high-quality WebP?',
        a: 'Keep PNG for archival masters, print proofs, and legacy software that rejects WebP. Choose WebP when publishing UI screenshots or transparent graphics onto modern websites for faster Core Web Vitals.',
      },
    ],
  },
  {
    slug: 'lossy-image-compression',
    title: 'Lossy Image Compression Tool — Maximum Size Reduction for Photos',
    metaDescription:
      'Shrink photographs by 70%–92% using controlled perceptual lossy compression in JPG, WebP, or AVIF directly inside your browser.',
    h1: 'Controlled Lossy Image Compression Tool',
    directAnswer:
      'Controlled lossy compression separates image brightness from subtle color variations and discards imperceptible high-frequency sensor noise—routinely cutting smartphone and DSLR photographs by 60%–92% in JPG, WebP, or AVIF while preserving natural photographic clarity.',
    presetMode: 'quality',
    presetTargetKb: 100,
    presetFormat: 'image/webp',
    presetQuality: 80,
    recommendedSpecs: [
      { label: 'Recommended Lossy Formats', value: 'WebP (web default), JPG / JPEG (universal), AVIF' },
      { label: 'Artifact-Free Range', value: '75% – 86% Quality Slider for photography' },
      { label: 'Typical Compression Ratio', value: '5:1 to 14:1 on multi-megapixel camera JPEGs' },
      { label: 'Transparency Support', value: 'Full alpha in WebP & AVIF · white fill in JPG' },
    ],
    workflowSteps: [
      'Drop your camera photos or website hero images into the workbench and select Quality Control (or Target Size for strict KB budgets).',
      'Pick 78%–84% quality as your starting point, or switch Output Format to WebP for 25%–35% smaller files than JPG at the same visual sharpness.',
      'Keep "Allow gradual dimension scaling" enabled when targeting tight KB caps on 4000px+ photos so the encoder avoids harsh blocking artifacts.',
      'Zoom and drag the Before/After split slider across faces, sky gradients, and fine text before downloading individual files or a batch ZIP.',
    ],
    deepGuidance: [
      'Lossy compression relies on human visual perception: our eyes notice sharp changes in brightness far more easily than subtle shifts in neighboring color tones. Encoders such as JPEG (DCT), WebP (VP8), and AVIF convert RGB channels into luminance-chrominance space and quantize redundant high-frequency detail first.',
      'The biggest mistake users make with lossy compression is squeezing a 4000×3000px photo down to 15% quality just to satisfy a 50KB upload limit. Crushing quality below 55% creates visible square blocks around edges and color banding in skies. Scaling pixel dimensions gently to ~900×600px first lets the encoder run around 72%–78% quality—delivering a much cleaner 50KB file.',
      'Unlike opaque one-click compressors that hide what happened to your photo, ImageCompressPlus reports the exact compression ratio (`X:1`), achieved quality percentage, output pixel dimensions, and iteration feedback so you stay in full control of the quality-versus-size boundary.',
    ],
    faqs: [
      {
        q: 'How do I prevent blocky artifacts during lossy compression?',
        a: 'Keep quality at 72% or higher for everyday photography, enable Smart Dimension Scaling when targeting strict KB caps on huge camera files, and switch to WebP or AVIF when your destination platform supports modern formats.',
      },
      {
        q: 'Is lossy compression safe for e-commerce and photography portfolios?',
        a: 'Yes—when calibrated between 78% and 88% quality (plus layout-matched pixel dimensions), lossy JPG and WebP images look indistinguishable from 100% exports on mobile and desktop screens while speeding up Largest Contentful Paint.',
      },
      {
        q: 'Can I undo lossy compression or recover discarded detail later?',
        a: 'No. Because lossy encoding discards fine pixel frequencies mathematically, re-exporting an already compressed 50KB JPG at 100% quality only increases file size without restoring lost detail. Always keep an untouched original copy.',
      },
    ],
  },
  {
    slug: 'compress-image-on-iphone-and-android',
    title: 'Compress Images on iPhone, iPad & Android Browser (No App Needed)',
    metaDescription:
      'Reduce smartphone photo file sizes on iPhone, iPad, and Android directly inside Safari or Chrome—no third-party app install and zero photo uploads.',
    h1: 'Compress Photos on iPhone, iPad & Android Without Installing an App',
    directAnswer:
      'Open ImageCompressPlus directly in iOS Safari or Android Chrome, tap Browse Files to pick directly from your camera roll, and shrink oversized mobile photos to 50KB, 100KB, or 500KB locally with zero app permissions.',
    presetMode: 'target-size',
    presetTargetKb: 100,
    presetFormat: 'image/jpeg',
    presetQuality: 82,
    recommendedSpecs: [
      { label: 'iPhone / iPad (iOS)', value: 'Works natively in Safari (auto-converts HEIC)' },
      { label: 'Android Phones', value: 'Works natively in Chrome & Samsung Internet' },
      { label: 'App Install Needed', value: 'None — zero App Store / Play Store bloat' },
    ],
    workflowSteps: [
      'Tap Browse Files on your phone and pick one or multiple photos from your gallery.',
      'Select your desired target KB (such as 50 KB or 100 KB).',
      'Tap Compress Image and save directly to your phone Downloads or Files app.',
    ],
    deepGuidance: [
      'Mobile app stores are packed with ad-heavy photo compressors demanding full photo library permissions and cloud uploads. Running compression inside your mobile browser avoids unnecessary storage bloat and keeps private camera rolls off external servers.',
    ],
    faqs: [
      {
        q: 'Does compressing on iPhone Safari work with HEIC camera roll photos?',
        a: 'Yes! When selecting from Photo Library in iOS Safari, iOS automatically provides a standard JPEG/PNG stream that compresses cleanly to any target KB.',
      },
    ],
  },
  {
    slug: 'compress-image-on-windows-and-mac',
    title: 'Compress Images on Windows, Mac & Laptop Browsers Locally',
    metaDescription:
      'Compress single photos or entire image folders on Windows 10/11, macOS, MacBook, and Chromebook without installing desktop software.',
    h1: 'Compress Images on Windows, Mac & Desktop Browsers',
    directAnswer:
      'Skip installing heavy desktop utilities—drag individual images or an entire folder from Windows Explorer or macOS Finder straight into ImageCompressPlus in Chrome, Edge, Safari, or Firefox to compress locally to exact KB targets.',
    presetMode: 'target-size',
    presetTargetKb: 150,
    presetFormat: 'original',
    presetQuality: 84,
    recommendedSpecs: [
      { label: 'Windows 10 / 11 PC', value: 'Drag folders directly from File Explorer' },
      { label: 'macOS / MacBook', value: 'Works in Safari, Chrome, Arc, and Firefox' },
      { label: 'Batch ZIP Output', value: 'Preserves folder structure inside one .zip' },
    ],
    workflowSteps: [
      'Drag a folder or click Select Folder on your Windows PC or MacBook.',
      'Pick a shared KB limit or switch to Quality / Optimize for Web mode.',
      'Compress everything offline using browser Web Workers and download a clean ZIP.',
    ],
    deepGuidance: [
      'Built-in Windows Photos and Apple Preview require repetitive manual clicks and cannot hit exact 50KB/100KB targets across a folder. Our browser engine handles folder hierarchies cleanly with zero installation.',
    ],
    faqs: [
      {
        q: 'Can I compress an entire folder of images on Windows or Mac?',
        a: 'Yes. Click Select Folder or drag any folder from Explorer or Finder directly into the dropzone—even nested subfolders are supported.',
      },
    ],
  },
];

export const USE_CASE_MAP = new Map(USE_CASE_PROFILES.map((p) => [p.slug, p]));
