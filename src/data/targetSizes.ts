export interface TargetSizeProfile {
  slug: string;
  kb: number;
  label: string;
  title: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  idealUseCases: string[];
  recommendedDimensions: string;
  recommendedFormat: string;
  expectedQualityRange: string;
  limitations: string;
  steps: string[];
  faqs: { q: string; a: string }[];
}

export const TARGET_SIZE_PROFILES: TargetSizeProfile[] = [
  {
    slug: 'compress-image-to-10kb',
    kb: 10,
    label: '10 KB',
    title: 'Compress Image to 10KB Online Free (JPG, PNG, WebP)',
    metaDescription:
      'Reduce an image below 10KB in your browser without server uploads. Ideal for tiny signatures, icons, and strict portal thumbnails.',
    h1: 'Compress Image to 10KB Without Uploading',
    directAnswer:
      'To compress an image to 10KB or less, encode as JPEG or WebP and scale dimensions down to roughly 150×150 to 320×240 pixels. A multi-megapixel photo cannot fit inside 10KB at full resolution without unreadable artifacts, so smart resizing is essential.',
    idealUseCases: [
      'Handwritten signature scans on strict government or banking forms',
      'Tiny profile avatars and micro-thumbnails (under 200×200 px)',
      'Legacy email icons and lightweight HTML email badges',
    ],
    recommendedDimensions: '150×150 px to 300×200 px',
    recommendedFormat: 'JPG or WebP (avoid lossless PNG for photos)',
    expectedQualityRange: '45% – 70% after scaling down',
    limitations:
      '10KB leaves roughly 10,240 bytes including file headers. Complex photographs at HD resolution (1280px+) will exceed 10KB even at minimum quality unless Smart Dimension Scaling is enabled.',
    steps: [
      'Upload your JPG, PNG, or WebP file—processing runs locally in your browser.',
      'Confirm the 10 KB target is selected and keep Smart Dimension Scaling enabled.',
      'If your source is a PNG signature or photo, consider switching Output Format to JPG or WebP.',
      'Click Compress Image, inspect the Before/After preview, and download your file.',
    ],
    faqs: [
      {
        q: 'Can a 12MP smartphone photo be compressed to 10KB at full resolution?',
        a: 'No. Even at the lowest JPEG quality setting, a 4000×3000 pixel image requires far more than 10KB just to store block headers. Smart dimension scaling reduces pixel dimensions alongside quality so text and edges remain legible.',
      },
      {
        q: 'Why does my 10KB PNG stay larger than 10KB?',
        a: 'PNG uses lossless compression, which preserves every pixel group. Switching Output Format to JPG or WebP usually reaches 10KB cleanly.',
      },
    ],
  },
  {
    slug: 'compress-image-to-20kb',
    kb: 20,
    label: '20 KB',
    title: 'Compress Image to 20KB Online — Passport & Form Ready',
    metaDescription:
      'Shrink JPG, PNG, or WebP images under 20KB locally in your browser. Built for exam portals, signature uploads, and passport photos.',
    h1: 'Compress Image to 20KB in Your Browser',
    directAnswer:
      'Compressing an image to 20KB works best for passport-style headshots, exam application photos, and signature scans sized between 200×200 and 450×350 pixels in JPG or WebP format.',
    idealUseCases: [
      'Competitive exam and university admission photo/signature uploads (10KB–20KB range)',
      'ID card thumbnails and employee directory avatars',
      'Small UI icons and compact web badges',
    ],
    recommendedDimensions: '200×250 px to 420×320 px',
    recommendedFormat: 'JPG (standard for portals) or WebP',
    expectedQualityRange: '55% – 78% at passport dimensions',
    limitations:
      'Detailed scenes with busy backgrounds compress poorly at 20KB. Plain white or neutral backgrounds behind portraits allocate more bytes to facial clarity.',
    steps: [
      'Drop your portrait or signature image into the compressor.',
      'Keep the 20 KB preset active (with "Below limit ≤" mode for strict form validators).',
      'Leave Output Format on JPG if the destination portal rejects WebP.',
      'Run compression and verify legibility using the Compare modal.',
    ],
    faqs: [
      {
        q: 'How do I keep a signature readable at 20KB?',
        a: 'Crop tightly around the signature before compressing and keep Smart Dimension Scaling enabled. Cropping out empty white margins lets the encoder spend the 20KB budget on ink strokes.',
      },
      {
        q: 'Will 20KB compression upload my ID photo to a server?',
        a: 'No. All decoding, scaling, and encoding happen inside your browser memory without transmitting your image.',
      },
    ],
  },
  {
    slug: 'compress-image-to-25kb',
    kb: 25,
    label: '25 KB',
    title: 'Compress Image to 25KB Online Free — Photo Compressor Under 25KB',
    metaDescription:
      'Reduce or compress an image below 25KB in your browser without uploads. Built for exam forms, passport photos, and compact web avatars.',
    h1: 'Compress Image to 25KB Without Server Uploads',
    directAnswer:
      'To get an image under 25KB with sharp facial or text clarity, encode as JPG or WebP around 250×250 to 480×360 pixels using iterative quality search.',
    idealUseCases: [
      'Government, scholarship, and competitive exam portals requiring photos under 25KB',
      'Handwritten signature scans and ID card thumbnails',
      'Small author avatars and email footer icons',
    ],
    recommendedDimensions: '240×240 px to 480×360 px',
    recommendedFormat: 'JPG (portals) or WebP (web)',
    expectedQualityRange: '58% – 80%',
    limitations:
      'Busy outdoor backgrounds consume extra bytes; cropping tightly around faces or signatures preserves noticeably more detail under 25KB.',
    steps: [
      'Drop your JPG, PNG, or WebP photo into the compressor.',
      'Verify the 25 KB preset is active in "Below limit (≤)" mode.',
      'Keep Smart Dimension Scaling enabled if starting from a large camera photo.',
      'Inspect the Before/After slider and download your compressed 25KB file.',
    ],
    faqs: [
      {
        q: 'How do I compress a photo under 25KB without making it blurry?',
        a: 'Crop excess margins first and allow Smart Dimension Scaling so the encoder spends the 25KB byte budget on a clean ~350×450px frame at 68%+ quality.',
      },
      {
        q: 'Does compressing to 25KB work offline in my browser?',
        a: 'Yes. Processing runs locally using HTML5 Canvas and Web Workers with zero server uploads.',
      },
    ],
  },
  {
    slug: 'compress-image-to-30kb',
    kb: 30,
    label: '30 KB',
    title: 'Compress Image to 30KB Online Free — No Server Upload',
    metaDescription:
      'Compress JPG, PNG, or WebP images below 30KB locally. Ideal for visa applications, KYC verification, and crisp thumbnails.',
    h1: 'Compress Image to 30KB with Quality Control',
    directAnswer:
      'A 30KB file size target comfortably supports clean 300×400 to 500×400 pixel JPG portraits and mid-sized thumbnails with good facial and text clarity.',
    idealUseCases: [
      'KYC identity verification and visa application photo slots',
      'Author headshots and forum profile avatars',
      'Compact newsletter thumbnails',
    ],
    recommendedDimensions: '300×300 px to 550×400 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '60% – 82%',
    limitations:
      'High-resolution screenshots containing sharp small text may blur if scaled too far; crop to the relevant area first when targeting 30KB.',
    steps: [
      'Select or drop your image into the workspace.',
      'Verify the 30 KB preset is active.',
      'Click Compress Image to run iterative quality search.',
      'Check the output dimensions and download.',
    ],
    faqs: [
      {
        q: 'Is 30KB enough for a passport-sized portrait?',
        a: 'Yes. At roughly 350×450 pixels in JPEG format, 30KB provides clear facial detail for standard web portal verification.',
      },
      {
        q: 'What if the output stops at 32KB instead of 30KB?',
        a: 'Ensure "Below limit (≤)" and "Allow gradual dimension scaling" are checked so the engine can step down dimensions slightly if quality alone hits its visual floor.',
      },
    ],
  },
  {
    slug: 'compress-image-to-40kb',
    kb: 40,
    label: '40 KB',
    title: 'Compress Image to 40KB Online — Fast & Private',
    metaDescription:
      'Reduce JPG, PNG, and WebP photos under 40KB directly in your browser. Great for job applications, avatars, and lightweight web cards.',
    h1: 'Compress Image to 40KB Without Losing Clarity',
    directAnswer:
      'Targeting 40KB gives enough headroom for 450×450 to 640×480 pixel JPEG or WebP images with minimal visible compression blocks.',
    idealUseCases: [
      'Job portal profile photos and resume attachments',
      'Category card thumbnails in mobile-first web layouts',
      'Lightweight social avatars and team bio photos',
    ],
    recommendedDimensions: '400×400 px to 640×480 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '65% – 84%',
    limitations:
      'Transparent PNG graphics with photographic gradients rarely fit under 40KB unless quantized or scaled below 400px wide.',
    steps: [
      'Add one or more images to the queue.',
      'Keep 40 KB selected as your target size.',
      'Click Compress Image and review the Before/After slider.',
      'Download individually or as a ZIP archive.',
    ],
    faqs: [
      {
        q: 'Which format looks sharper at 40KB: JPG or WebP?',
        a: 'WebP typically preserves smoother gradients and cleaner edges than JPG at 40KB, though JPG remains safest for older portal forms.',
      },
    ],
  },
  {
    slug: 'compress-image-to-50kb',
    kb: 50,
    label: '50 KB',
    title: 'Compress Image to 50KB Online Free (JPG, PNG, WebP)',
    metaDescription:
      'Compress any JPG, PNG, or WebP image to 50KB or less locally in your browser. Ideal for visa portals, resumes, and fast web thumbnails.',
    h1: 'Compress Image to 50KB Online Without Uploading',
    directAnswer:
      'To compress an image to 50KB, use iterative JPEG or WebP quality tuning (typically 65%–82%) paired with sensible dimensions around 500–800 pixels wide. ImageCompressPlus automatically finds the highest visual quality that stays under 50KB.',
    idealUseCases: [
      'Government, immigration, and scholarship portals with 50KB upload caps',
      'Fast-loading blog card thumbnails and mobile web imagery',
      'Email signatures and crisp resume headshots',
    ],
    recommendedDimensions: '500×500 px to 800×600 px',
    recommendedFormat: 'JPG (portals) or WebP (websites)',
    expectedQualityRange: '68% – 85%',
    limitations:
      'Very large 4K PNG screenshots cannot stay full-resolution under 50KB; enable Smart Dimension Scaling or convert to WebP/JPG for best clarity.',
    steps: [
      'Upload your JPG, PNG, or WebP photo into the compressor above.',
      'Verify 50 KB is highlighted in Target File Size.',
      'Click Compress Image—our engine runs up to 10 optimization passes locally.',
      'Inspect the Before & After comparison and download your 50KB image.',
    ],
    faqs: [
      {
        q: 'How do I compress an image to 50KB without losing quality?',
        a: 'Resize oversized camera dimensions (e.g., 4000px down to 800px) rather than crushing JPEG quality down to 10%. Our engine prioritizes high quality first and only scales dimensions when needed.',
      },
      {
        q: 'Can I compress multiple images to 50KB at once?',
        a: 'Yes. Drop a batch of images and compress them together, then download all results in a single ZIP file.',
      },
    ],
  },
  {
    slug: 'compress-image-to-60kb',
    kb: 60,
    label: '60 KB',
    title: 'Compress Image to 60KB Online — Photo Compressor 60KB Free',
    metaDescription:
      'Shrink JPG, PNG, or WebP photos under 60KB locally in your browser. Ideal for visa uploads, job portals, and fast web thumbnails.',
    h1: 'Compress Image to 60KB in Your Browser',
    directAnswer:
      'Targeting 60KB provides comfortable headroom for 600–850 pixel wide JPG or WebP photos—delivering cleaner edges than 40KB–50KB limits on strict submission portals.',
    idealUseCases: [
      'Document and job application portals with 60KB–100KB size caps',
      'Mobile blog thumbnails and directory portraits',
      'Fast-loading newsletter spot illustrations',
    ],
    recommendedDimensions: '550×400 px to 850×600 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '70% – 85%',
    limitations:
      'Full-resolution PNG screenshots with thousands of colors usually need WebP conversion or gentle scaling to fit under 60KB.',
    steps: [
      'Upload one or more photos into the workbench.',
      'Confirm the 60 KB target preset is highlighted.',
      'Run compression and verify clarity via Before/After compare.',
      'Download individual images or a ZIP archive.',
    ],
    faqs: [
      {
        q: 'Is 60KB better than 50KB for scanned certificates or ID photos?',
        a: 'Yes, when a portal accepts up to 60KB–100KB, using the extra headroom keeps small printed letters noticeably sharper.',
      },
    ],
  },
  {
    slug: 'compress-image-to-75kb',
    kb: 75,
    label: '75 KB',
    title: 'Compress Image to 75KB Online — High Clarity Utility',
    metaDescription:
      'Reduce image file size under 75KB in your browser. Ideal for e-commerce thumbnails, blog cards, and strict form uploads.',
    h1: 'Compress Image to 75KB with Smart Quality Tuning',
    directAnswer:
      'A 75KB budget produces sharp 700–1000 pixel wide JPG or WebP images suitable for product grids, blog thumbnails, and multi-page form submissions.',
    idealUseCases: [
      'E-commerce collection cards and marketplace thumbnails',
      'Blog post preview cards with crisp typography or photography',
      'Online portal document photos requiring high facial detail',
    ],
    recommendedDimensions: '640×480 px to 1000×750 px',
    recommendedFormat: 'WebP or JPG',
    expectedQualityRange: '72% – 86%',
    limitations:
      'Dense foliage, textured fabrics, and noisy low-light photos require slightly smaller dimensions to stay crisp under 75KB.',
    steps: [
      'Add your images via drag-and-drop or Browse Files.',
      'Confirm the 75 KB target size is set.',
      'Run compression and compare original vs compressed detail.',
      'Download your optimized file.',
    ],
    faqs: [
      {
        q: 'Why choose 75KB instead of 50KB for web thumbnails?',
        a: 'That extra 25KB noticeably reduces edge ringing around high-contrast subjects like product packaging and text overlays.',
      },
    ],
  },
  {
    slug: 'compress-image-to-80kb',
    kb: 80,
    label: '80 KB',
    title: 'Compress Image to 80KB Online — Photo Compressor Under 80KB',
    metaDescription:
      'Reduce JPG, PNG, and WebP file size under 80KB in your browser. Balanced quality for websites, e-commerce cards, and online forms.',
    h1: 'Compress Image to 80KB Without Server Uploads',
    directAnswer:
      'An 80KB budget cleanly supports 800–1100 pixel wide WebP and JPG photos at ~75%–85% quality—widely used for blog hero cards and fast marketplace galleries.',
    idealUseCases: [
      'High-speed blog feature cards and Core Web Vitals optimization',
      'Online application document scans requiring sub-100KB clarity',
      'Product category grid thumbnails',
    ],
    recommendedDimensions: '700×525 px to 1100×733 px',
    recommendedFormat: 'WebP (web) or JPG (portals)',
    expectedQualityRange: '74% – 86%',
    limitations:
      'Raw multi-megapixel DSLR photos still benefit from capping width around 1200px so bytes preserve subject sharpness.',
    steps: [
      'Drop your JPG, PNG, or WebP files above.',
      'Verify 80 KB is active in Target File Size.',
      'Click Compress Image and review byte reduction and compression ratio.',
      'Download your compressed image locally.',
    ],
    faqs: [
      {
        q: 'Does compressing an image to 80KB remove EXIF GPS metadata?',
        a: 'Yes. Browser Canvas re-encoding automatically removes hidden GPS location and camera tags for cleaner privacy and smaller byte size.',
      },
    ],
  },
  {
    slug: 'compress-image-to-90kb',
    kb: 90,
    label: '90 KB',
    title: 'Compress Image to 90KB Online — Safe Buffer Under 100KB',
    metaDescription:
      'Compress photos to 90KB or less locally in your browser. Leaves a reliable 10KB safety margin for strict sub-100KB upload portals.',
    h1: 'Compress Image to 90KB for Strict Sub-100KB Limits',
    directAnswer:
      'Targeting 90KB gives you a safe 10% buffer beneath strict 100KB upload validators (which sometimes measure decimal 100,000 bytes rather than 102,400 bytes) while keeping crisp 900–1300px visual quality.',
    idealUseCases: [
      'Portals enforcing strict 100KB (100,000 byte) maximum limits',
      'Responsive blog content photos and WordPress article cards',
      'Product thumbnails with fine typography or labels',
    ],
    recommendedDimensions: '800×600 px to 1300×866 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '75% – 86%',
    limitations:
      'Always use Below-Limit (≤) mode when targeting 90KB so no output accidentally drifts above a portal’s byte cap.',
    steps: [
      'Select your image or folder of images.',
      'Confirm the 90 KB target size preset.',
      'Run compression and inspect the Before/After slider.',
      'Download your file directly from browser memory.',
    ],
    faqs: [
      {
        q: 'Why target 90KB instead of 100KB for strict forms?',
        a: 'Some web forms check decimal 100,000 bytes (≈97.6 KiB). Setting 90 KB guarantees your compressed file passes both binary and decimal size validators.',
      },
    ],
  },
  {
    slug: 'compress-image-to-100kb',
    kb: 100,
    label: '100 KB',
    title: 'Compress Image to 100KB Online Free — Fast & Private',
    metaDescription:
      'Compress JPG, PNG, and WebP images to 100KB or under locally in your browser. Ideal for websites, Core Web Vitals, and online applications.',
    h1: 'Compress Image to 100KB Without Losing Quality',
    directAnswer:
      '100KB is the benchmark target for fast web images. Most 1000–1400 pixel wide photographs compress cleanly under 100KB in WebP or JPG at 75%–85% quality with virtually invisible visual difference.',
    idealUseCases: [
      'WordPress, Shopify, and blog content images optimized for Core Web Vitals',
      'Scanned PDF-ready documents and official upload portals with 100KB caps',
      'Product catalog cards and responsive desktop thumbnails',
    ],
    recommendedDimensions: '800×600 px to 1400×933 px',
    recommendedFormat: 'WebP (web) or JPG (universal)',
    expectedQualityRange: '74% – 86%',
    limitations:
      'Full-width 4K lossless PNGs exceed 100KB due to lossless pixel storage; convert photographic PNGs to WebP or JPG to hit 100KB at HD resolution.',
    steps: [
      'Drag one or multiple images into the dropzone.',
      'Confirm 100 KB is selected as your target size.',
      'Choose Keep Original Format or switch to WebP for maximum sharpness.',
      'Click Compress Image and download your result or ZIP archive.',
    ],
    faqs: [
      {
        q: 'How do I compress an image to 100KB for a website?',
        a: 'Upload your photo with the 100KB preset active and select WebP or JPG output. For hero images wider than 1400px, Smart Dimension Scaling keeps edges sharp without exceeding 100KB.',
      },
      {
        q: 'Does compressing to 100KB always reduce resolution?',
        a: 'No. If your image already fits within 100KB by adjusting JPEG or WebP quality alone, ImageCompressPlus preserves your exact original pixel dimensions.',
      },
    ],
  },
  {
    slug: 'compress-image-to-120kb',
    kb: 120,
    label: '120 KB',
    title: 'Compress Image to 120KB Online — Photo Compressor 120KB Free',
    metaDescription:
      'Reduce JPG, PNG, and WebP photos below 120KB directly in your browser. Ideal for Shopify, WooCommerce, and responsive article banners.',
    h1: 'Compress Image to 120KB with High Visual Detail',
    directAnswer:
      'At 120KB, 1100–1500 pixel wide JPG and WebP images retain natural skin tones, crisp product textures, and smooth gradients—making it a top choice for e-commerce stores and blogs.',
    idealUseCases: [
      'WooCommerce and Shopify catalog images with zoom-friendly clarity',
      'Blog post hero graphics and social share cards',
      'Scanned PDF-ready documents under 150KB caps',
    ],
    recommendedDimensions: '1000×750 px to 1500×1000 px',
    recommendedFormat: 'WebP or JPG',
    expectedQualityRange: '76% – 88%',
    limitations:
      'High-resolution PNG images with photographic backgrounds should be converted to WebP or JPG to hit 120KB cleanly.',
    steps: [
      'Add one or multiple photos to the queue.',
      'Keep 120 KB active in Target File Size.',
      'Click Compress Image and compare quality before saving.',
      'Download individual images or a batch ZIP.',
    ],
    faqs: [
      {
        q: 'Is 120KB fast enough for mobile PageSpeed and Core Web Vitals?',
        a: 'Yes. Serving 120KB WebP images for main visuals typically achieves fast Largest Contentful Paint scores even on 4G mobile connections.',
      },
    ],
  },
  {
    slug: 'compress-image-to-150kb',
    kb: 150,
    label: '150 KB',
    title: 'Compress Image to 150KB Online — Web & Portal Optimizer',
    metaDescription:
      'Shrink JPG, PNG, and WebP images below 150KB in your browser. Built for e-commerce product photos, web articles, and fast mobile pages.',
    h1: 'Compress Image to 150KB with Precision Quality',
    directAnswer:
      'At 150KB, standard 1200–1600 pixel wide JPG and WebP images retain rich color gradients and crisp textures suitable for e-commerce galleries and editorial headers.',
    idealUseCases: [
      'WooCommerce and Shopify primary product gallery images',
      'In-article featured images and instructional screenshots',
      'Email newsletter hero graphics',
    ],
    recommendedDimensions: '1000×750 px to 1600×1066 px',
    recommendedFormat: 'WebP or JPG',
    expectedQualityRange: '76% – 88%',
    limitations:
      'Screenshots with thousands of distinct colors saved as lossless PNG may require gentle palette optimization or WebP conversion to reach 150KB.',
    steps: [
      'Drop your product or article images into the workbench.',
      'Keep 150 KB selected.',
      'Click Compress All and inspect the Before/After preview.',
      'Download individual files or a single ZIP.',
    ],
    faqs: [
      {
        q: 'Is 150KB good for Shopify or WooCommerce product photos?',
        a: 'Yes. Keeping product photos around 100KB–150KB keeps product pages fast on 4G mobile connections while preserving fabric, metal, and label detail.',
      },
    ],
  },
  {
    slug: 'compress-image-to-200kb',
    kb: 200,
    label: '200 KB',
    title: 'Compress Image to 200KB Online Free — Batch Supported',
    metaDescription:
      'Compress images to 200KB or under locally in your browser. Ideal for hero banners, portfolio photos, and government portals.',
    h1: 'Compress Image to 200KB Online Without Uploads',
    directAnswer:
      'A 200KB limit easily accommodates Full HD (1920px wide) WebP images or crisp 1400–1800px JPG photographs at 78%–88% perceptual quality.',
    idealUseCases: [
      'Website hero banners and landing page feature visuals',
      'Government, tax, and real-estate listing portals with 200KB limits',
      'High-detail product photography and portfolio showcases',
    ],
    recommendedDimensions: '1200×800 px to 1920×1080 px',
    recommendedFormat: 'WebP or JPG',
    expectedQualityRange: '78% – 88%',
    limitations:
      'Very noisy high-ISO night photos or massive 6000px DSLR exports may still need mild scaling to 1920px to stay under 200KB.',
    steps: [
      'Upload one or multiple images.',
      'Confirm the 200 KB preset is active.',
      'Run compression and check the byte-savings readout.',
      'Download your compressed image or ZIP.',
    ],
    faqs: [
      {
        q: 'Can I compress a 5MB DSLR photo to 200KB without ruining it?',
        a: 'Yes. Most 5MB camera photos are 4000–6000px wide; scaling down to 1600–1920px and encoding at ~82% quality yields a razor-sharp ~180KB image.',
      },
    ],
  },
  {
    slug: 'compress-image-to-250kb',
    kb: 250,
    label: '250 KB',
    title: 'Compress Image to 250KB Online — Crisp Web Photography',
    metaDescription:
      'Reduce JPG, PNG, and WebP file sizes under 250KB in your browser. Great for photography portfolios, banners, and CMS uploads.',
    h1: 'Compress Image to 250KB While Keeping Detail',
    directAnswer:
      '250KB provides ample capacity for 1600–2000 pixel JPGs or Full HD transparent PNG UI screenshots with clean sharpness and accurate color.',
    idealUseCases: [
      'Full-width blog banners and OpenGraph social share cards',
      'Portfolio case study imagery',
      'Medium-resolution transparent PNG product cutouts',
    ],
    recommendedDimensions: '1400×933 px to 2000×1333 px',
    recommendedFormat: 'JPG, WebP, or optimized PNG',
    expectedQualityRange: '80% – 90%',
    limitations:
      'Raw camera exports wider than 4000px still benefit from capping width at 2000px so bytes go toward detail rather than redundant pixels.',
    steps: [
      'Select your files to compress.',
      'Keep 250 KB active in the target selector.',
      'Click Compress Image and inspect visual fidelity.',
      'Save your file locally.',
    ],
    faqs: [
      {
        q: 'Can transparent PNGs fit inside 250KB?',
        a: 'Yes, especially logos, flat UI diagrams, and medium-sized cutouts. Enabling PNG palette optimization helps strip unused color entropy.',
      },
    ],
  },
  {
    slug: 'compress-image-to-300kb',
    kb: 300,
    label: '300 KB',
    title: 'Compress Image to 300KB Online Free — Fast Browser Tool',
    metaDescription:
      'Compress JPG, PNG, and WebP files under 300KB without uploading to servers. Ideal for large web banners and email-ready visuals.',
    h1: 'Compress Image to 300KB Locally in Your Browser',
    directAnswer:
      'Compressing to 300KB preserves near-original visual quality for 1920×1080 HD banners, detailed infographics, and zoomable store photos.',
    idealUseCases: [
      'Full-width desktop hero sections and carousels',
      'Zoom-enabled e-commerce apparel and electronics photos',
      'Detailed charts and infographics',
    ],
    recommendedDimensions: '1600×1066 px to 2200×1466 px',
    recommendedFormat: 'JPG, WebP, or PNG',
    expectedQualityRange: '82% – 91%',
    limitations:
      'Multi-megabyte PNG photographs with complex gradients may still need WebP conversion to remain below 300KB at 2000px+.',
    steps: [
      'Upload your images.',
      'Verify the 300 KB target preset.',
      'Click Compress Image and compare side-by-side.',
      'Download your compressed image.',
    ],
    faqs: [
      {
        q: 'Will Google PageSpeed Insights still approve 300KB hero images?',
        a: 'For large above-the-fold desktop hero visuals, 150KB–300KB in WebP or optimized JPEG is common, though smaller 100KB–180KB sizes load even faster on mobile.',
      },
    ],
  },
  {
    slug: 'compress-image-to-400kb',
    kb: 400,
    label: '400 KB',
    title: 'Compress Image to 400KB Online — High Resolution Utility',
    metaDescription:
      'Shrink large photos below 400KB in your browser. Ideal for high-resolution galleries, print proofs, and real estate photos.',
    h1: 'Compress Image to 400KB with High Visual Fidelity',
    directAnswer:
      'A 400KB target maintains crisp 2000–2500 pixel resolution for photography portfolios, real-estate listings, and detailed product zoom.',
    idealUseCases: [
      'Real-estate interior photography portals',
      'Photography galleries and client proofing',
      'High-DPI Retina web banners',
    ],
    recommendedDimensions: '1800×1200 px to 2560×1706 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '84% – 92%',
    limitations:
      'Images already smaller than 400KB are returned untouched in Below-Limit mode to avoid needless re-encoding.',
    steps: [
      'Drop your high-resolution images above.',
      'Confirm 400 KB is selected.',
      'Run compression and download.',
    ],
    faqs: [
      {
        q: 'What happens if my image is already 320KB?',
        a: 'In Below-Limit mode, ImageCompressPlus detects that your file is already under 400KB and leaves it unchanged so zero quality is lost.',
      },
    ],
  },
  {
    slug: 'compress-image-to-500kb',
    kb: 500,
    label: '500 KB',
    title: 'Compress Image to 500KB Online Free (No Watermark)',
    metaDescription:
      'Compress large JPG, PNG, or WebP images below 500KB locally in your browser. Great for portals, email attachments, and Retina displays.',
    h1: 'Compress Image to 500KB Without Losing Quality',
    directAnswer:
      'Compressing a large 4MB–10MB camera photo down to 500KB typically preserves 2000–3000px resolution at ~85%–90% JPEG/WebP quality—visually indistinguishable from the original at normal viewing distance.',
    idealUseCases: [
      'University, grant, and healthcare portals with 500KB upload limits',
      'High-resolution Retina hero imagery',
      'Sharing multiple photos cleanly in email attachments',
    ],
    recommendedDimensions: '1920×1080 px to 2800×1866 px',
    recommendedFormat: 'JPG, WebP, or PNG',
    expectedQualityRange: '85% – 93%',
    limitations:
      'Uncompressed 24MP PNG exports can easily exceed 15MB; switching to WebP or JPG drops them under 500KB effortlessly.',
    steps: [
      'Drop your large photos into the compressor.',
      'Confirm 500 KB is selected.',
      'Click Compress Image and verify clarity in the Compare view.',
      'Download single images or a batch ZIP.',
    ],
    faqs: [
      {
        q: 'Can I compress a 5MB photo to 500KB without resizing?',
        a: 'Often yes! Many 5MB JPEGs are saved at 98–100% quality; reducing quality to ~82–88% frequently brings them under 500KB at original dimensions.',
      },
    ],
  },
  {
    slug: 'compress-image-to-600kb',
    kb: 600,
    label: '600 KB',
    title: 'Compress Image to 600KB Online — Retina & Gallery Ready',
    metaDescription:
      'Reduce oversized image files under 600KB locally in your browser. Ideal for high-DPI web photography and client attachments.',
    h1: 'Compress Image to 600KB in Your Browser',
    directAnswer:
      '600KB comfortably supports full-size 2400–3000 pixel photography at high JPEG or WebP quality settings with virtually zero visible artifacts.',
    idealUseCases: [
      'Retina showcase photography and lookbooks',
      'Submission portals with 600KB–1MB caps',
      'Large transparent PNG product shots',
    ],
    recommendedDimensions: '2000×1333 px to 3000×2000 px',
    recommendedFormat: 'JPG, WebP, or PNG',
    expectedQualityRange: '86% – 94%',
    limitations:
      'Extremely noisy RAW-converted PNGs may still need WebP/JPG encoding if kept above 3000px wide.',
    steps: [
      'Upload your images into the tool.',
      'Keep 600 KB selected.',
      'Click Compress Image and download.',
    ],
    faqs: [
      {
        q: 'Does 600KB compression strip camera EXIF GPS data?',
        a: 'Yes. Re-encoding through the browser canvas naturally strips hidden EXIF metadata such as GPS coordinates and camera serial numbers.',
      },
    ],
  },
  {
    slug: 'compress-image-to-800kb',
    kb: 800,
    label: '800 KB',
    title: 'Compress Image to 800KB Online — Large Photo Optimizer',
    metaDescription:
      'Compress high-megapixel photos under 800KB directly in your browser. Built for print previews, architecture galleries, and fast uploads.',
    h1: 'Compress Image to 800KB Without Server Uploads',
    directAnswer:
      'An 800KB target shrinks bulky 5MB–15MB smartphone or DSLR JPEGs down by 80%–90% while maintaining large print-friendly pixel dimensions.',
    idealUseCases: [
      'Architecture and interior design portfolios',
      'Digital document submissions under 1MB',
      'Multi-photo email threads',
    ],
    recommendedDimensions: '2400×1600 px to 3600×2400 px',
    recommendedFormat: 'JPG or WebP',
    expectedQualityRange: '87% – 94%',
    limitations:
      'Very large PNG scans of multi-page documents should be saved as JPG to stay below 800KB cleanly.',
    steps: [
      'Select your large photos.',
      'Keep 800 KB selected.',
      'Run compression and download.',
    ],
    faqs: [
      {
        q: 'Why is an 800KB JPEG almost identical to a 6MB original?',
        a: 'Camera manufacturers often export at 96–100% quality, where the top 10% of quality doubles or triples file size for imperceptible high-frequency noise.',
      },
    ],
  },
  {
    slug: 'compress-image-to-1mb',
    kb: 1024,
    label: '1 MB',
    title: 'Compress Image to 1MB Online Free — Shrink Multi-MB Photos',
    metaDescription:
      'Compress large 5MB–25MB JPG, PNG, and WebP images under 1MB in your browser with near-original visual quality.',
    h1: 'Compress Image to 1MB Without Losing Visible Quality',
    directAnswer:
      'Compressing an image to 1MB (1,024 KB) easily reduces 5MB–20MB DSLR and smartphone photos by 80%+ while retaining crisp full-resolution detail for print proofs, portals, and email.',
    idealUseCases: [
      'Government, insurance, and marketplace forms with strict 1MB limits',
      'Sending high-resolution photo collections via email',
      'Archiving family and studio photos to save cloud storage space',
    ],
    recommendedDimensions: '2500×1667 px to 4000×3000 px',
    recommendedFormat: 'JPG, WebP, or PNG',
    expectedQualityRange: '88% – 95%',
    limitations:
      'Files over 50 MB per image are blocked for browser memory safety. If an uncompressed PNG exceeds 1MB at 4K, convert to WebP or JPG for massive savings.',
    steps: [
      'Drop your multi-megabyte photos into the compressor.',
      'Confirm 1 MB is selected in Target File Size.',
      'Click Compress Image and review your saved megabytes.',
      'Download individual files or export everything as a ZIP.',
    ],
    faqs: [
      {
        q: 'How can I reduce a 10MB photo to under 1MB?',
        a: 'Upload the 10MB file with the 1 MB preset active. Our binary quality search will typically hit ~900KB–1MB around 85%–92% quality while keeping high resolution.',
      },
      {
        q: 'Is 1MB equal to 1000KB or 1024KB?',
        a: 'Software and operating systems commonly measure 1 MB as 1,024 KB (1,048,576 bytes). If a strict web form uses decimal 1,000,000 bytes, simply type 975 KB in the custom input box.',
      },
    ],
  },
];

export const TARGET_SIZE_MAP = new Map(TARGET_SIZE_PROFILES.map((p) => [p.slug, p]));
