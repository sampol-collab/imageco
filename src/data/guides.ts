export interface GuideArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  faqsHeading?: string;
  faqs?: { q: string; a: string }[];
  relatedLinks: { href: string; label: string }[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: 'what-is-image-compression',
    title: 'What Is Image Compression and How Does It Work?',
    metaDescription:
      'Understand what image compression is, how lossy and lossless algorithms shrink image files, and how to balance file size with visual clarity.',
    category: 'Fundamentals',
    readTime: '5 min read',
    publishedDate: '2026-11-15',
    directAnswer:
      'Image compression is the process of encoding digital image data using fewer bytes by removing redundant pixel patterns (lossless) or imperceptible visual details (lossy), reducing storage usage and speeding up web page loads.',
    sections: [
      {
        heading: 'How Image Compression Shrinks File Size',
        paragraphs: [
          'Uncompressed bitmap images store exact Red, Green, and Blue values for every single pixel. A 12-megapixel camera image contains 12 million pixels—roughly 36 megabytes of raw uncompressed data.',
          'Compression encoders analyze adjacent pixels to store them far more compactly. Depending on the format, an image encoder groups repeating colors, separates brightness from subtle color shifts, and removes camera metadata headers such as EXIF GPS coordinates and thumbnail previews.',
        ],
      },
      {
        heading: 'Lossy vs. Lossless Compression Explained',
        paragraphs: [
          'Every image optimization workflow chooses between two fundamental approaches:',
        ],
        bullets: [
          'Lossless compression (PNG, lossless WebP, SVG XML optimization): Reorganizes repeating pixel sequences mathematically so every single pixel restores identically on decode. Best for logos, UI screenshots, and diagrams.',
          'Lossy compression (JPG/JPEG, lossy WebP, AVIF): Discards high-frequency color details the human eye rarely notices. Achieves 60%–90% size reductions on photographs, though discarded data cannot be recovered.',
        ],
      },
      {
        heading: 'Compression vs. Resizing vs. Format Conversion',
        paragraphs: [
          'These three terms are often confused, yet each solves a different bottleneck. Compression changes encoding efficiency while keeping pixel width and height intact. Resizing changes pixel dimensions (e.g., 4000×3000px down to 1200×900px). Format conversion changes the underlying codec (e.g., PNG to WebP or AVIF).',
          'For strict file-size targets like 50KB or 100KB, combining sensible resizing with smart quality tuning yields dramatically sharper visuals than extreme compression alone.',
        ],
      },
    ],
    table: {
      caption: 'Comparison of Lossy vs. Lossless Image Compression',
      headers: ['Attribute', 'Lossy (JPG, Lossy WebP, AVIF)', 'Lossless (PNG, SVG, Lossless WebP)'],
      rows: [
        ['Typical Size Reduction', '60% – 92% on photos', '10% – 55% (more with palette optimization)'],
        ['Pixel Data Preservation', 'Approximate perceptual match', '100% exact pixel/vector match (unless quantized)'],
        ['Best Subject Matter', 'Photographs, gradients, camera shots', 'Logos, sharp text screenshots, line art'],
        ['Transparency Support', 'WebP & AVIF yes · JPG no', 'Yes (full alpha channel / SVG)'],
      ],
    },
    relatedLinks: [
      { href: '/compress-image', label: 'Try the Image Compressor' },
      { href: '/guides/jpg-vs-png-vs-webp', label: 'Read: JPG vs PNG vs WebP' },
      { href: '/compress-image-without-losing-quality', label: 'Keep Visual Quality' },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    title: 'JPG vs PNG vs WebP: Which Image Format Should You Choose?',
    metaDescription:
      'Compare JPG, PNG, WebP, AVIF, and SVG file sizes, transparency support, quality behavior, and ideal use cases for websites, portals, and print.',
    category: 'Formats',
    readTime: '6 min read',
    publishedDate: '2026-11-18',
    directAnswer:
      'Use WebP (or AVIF) for fastest website loading and transparent graphics on the modern web, JPG for universal photography and strict portal uploads, PNG for lossless crispness on screenshots, and SVG for infinitely sharp logos and icons.',
    sections: [
      {
        heading: 'Why Is a PNG Larger Than a JPG?',
        paragraphs: [
          'Photographs contain subtle sensor noise and continuous lighting gradients where almost no two adjacent pixels are identical. Because PNG uses lossless compression, it must record all that pixel variation accurately—producing files 4× to 10× larger than a clean JPG of the exact same photo.',
          'Conversely, a simple two-color logo compresses tightly in PNG and retains razor-sharp edges without the mosquito-noise artifacts JPG creates around crisp text.',
        ],
      },
      {
        heading: 'Which Format Produces the Smallest File?',
        paragraphs: [
          'Among universally supported web formats, WebP delivers 25%–35% smaller files than JPG and 60%–80% smaller files than photographic PNGs while keeping full transparency. Next-gen AVIF pushes photographic compression another 20%–30% smaller when supported by your target platform.',
        ],
      },
      {
        heading: 'Other Formats (SVG, AVIF, BMP, GIF, HEIC, TIFF)',
        paragraphs: [
          'ImageCompressPlus optimizes vector SVG markup locally without rasterizing, converts uncompressed BMP and static single-frame GIF images cleanly into WebP/PNG/JPG, and supports native AVIF encoding in modern browsers (with transparent WebP fallback). Animated multi-frame GIFs, Apple HEIC on desktop Windows/Chrome, and multi-strip archival TIFFs are detected and explained honestly rather than silently degraded.',
        ],
      },
    ],
    table: {
      caption: 'Format Decision Matrix',
      headers: ['Format', 'Compression Type', 'Transparency', 'Best Use Case'],
      rows: [
        ['JPG / JPEG', 'Lossy', 'No', 'Photos, online application portals, email attachments'],
        ['PNG', 'Lossless', 'Yes', 'Logos, screenshots with small text, transparent cutouts'],
        ['WebP', 'Lossy & Lossless', 'Yes', 'Website performance, Core Web Vitals, modern web apps'],
        ['AVIF', 'Lossy & Lossless', 'Yes', 'Next-gen web photography & ultra-light hero visuals'],
        ['SVG', 'Vector XML', 'Yes', 'Company logos, UI icons, infinitely scalable diagrams'],
      ],
    },
    relatedLinks: [
      { href: '/compress-jpg', label: 'JPG Compressor' },
      { href: '/compress-png', label: 'PNG Compressor' },
      { href: '/compress-webp', label: 'WebP Compressor' },
      { href: '/compress-svg', label: 'SVG Optimizer' },
    ],
  },
  {
    slug: 'how-to-compress-images-without-losing-quality',
    title: 'How to Choose Image Quality Settings Without Ruining Visuals',
    metaDescription:
      'Practical guide to choosing JPEG and WebP quality percentages, avoiding repeated re-saves, and hitting target KB sizes cleanly.',
    category: 'Optimization',
    readTime: '5 min read',
    publishedDate: '2026-11-20',
    directAnswer:
      'Start between 78% and 85% quality for JPG or WebP, resize oversized 4000px+ photos down to the width your layout actually displays, and verify fine textures with a side-by-side comparison before downloading.',
    sections: [
      {
        heading: 'The Diminishing Returns of 95%–100% Quality',
        paragraphs: [
          'Exporting a JPEG at 95%–100% quality often doubles or triples the file size compared to 82% quality while adding details invisible to human eyes at normal screen zoom. Dropping from 100% to 82% is the easiest zero-compromise win in image optimization.',
        ],
      },
      {
        heading: 'Why Dimension Scaling Beats Extreme Quality Reduction',
        paragraphs: [
          'If you need a 4000×3000px photo under 50KB, forcing quality down to 10% turns faces and skies into blocky squares. Scaling dimensions to ~800×600px first allows the encoder to run at 75% quality—producing a clean, sharp 50KB image.',
        ],
      },
      {
        heading: 'Browser-Measured Reference Test Conditions',
        paragraphs: [
          'In standard HTML5 Canvas testing on a 1600×1066px detailed landscape gradient JPEG (~520 KB at 94% quality), iterative browser encoding at 80% quality typically reduces file size by ~55%–65% with no dimension change, while targeting 50KB preserves clean structure by gently scaling to ~900×600px around 68% quality. Actual results depend on image noise, texture complexity, and encoder implementation.',
        ],
      },
    ],
    relatedLinks: [
      { href: '/compress-image-to-50kb', label: 'Compress to 50 KB' },
      { href: '/compress-image-to-100kb', label: 'Compress to 100 KB' },
      { href: '/image-resizer', label: 'Image Resizer Tool' },
      { href: '/image-compression-ratio-calculator', label: 'Ratio Calculator' },
    ],
  },
  {
    slug: 'how-to-compress-images-on-devices',
    title: 'How to Compress Images on Windows, Mac, iPhone, and Android',
    metaDescription:
      'Step-by-step ways to reduce image file size on Windows, macOS, iPhone, and Android—and when a browser-based target-size compressor is faster.',
    category: 'Devices',
    readTime: '6 min read',
    publishedDate: '2026-11-22',
    directAnswer:
      'Built-in device apps like macOS Preview or Windows Photos can resize or re-export images, but they rarely let you target an exact KB file size like 50KB or 100KB. A browser-based target-size compressor works identically on every OS without installing software.',
    sections: [
      {
        heading: 'On Windows 10 & 11',
        paragraphs: [
          'Windows Photos lets you right-click an image and choose Resize Image to lower pixel dimensions or JPEG quality, though it estimates output size only roughly. For strict portal limits (e.g., under 50KB), opening ImageCompressPlus in Edge or Chrome lets you enter 50 KB directly or drag entire folders straight from Explorer.',
        ],
      },
      {
        heading: 'On Mac (macOS)',
        paragraphs: [
          'Apple Preview offers File → Export with a JPEG quality slider and live file-size estimate, plus Tools → Adjust Size for batch resizing. For WebP conversion or multi-file folder ZIP output with per-image KB targets, browser-side batch processing saves multiple manual export steps.',
        ],
      },
      {
        heading: 'On iPhone (iOS) and Android',
        paragraphs: [
          'Modern iPhones capture 12MP–48MP photos (often in HEIC or multi-megabyte JPEG). When selecting a photo from your iPhone Photos library in Safari, iOS automatically provides a clean JPEG/PNG stream ready for exact KB compression. Android Chrome and Samsung Internet load native JPEGs directly into our mobile-friendly compressor with zero app install.',
        ],
      },
    ],
    relatedLinks: [
      { href: '/compress-image-on-iphone-and-android', label: 'Mobile Compression Guide' },
      { href: '/compress-image-on-windows-and-mac', label: 'Desktop & Folder Compression' },
      { href: '/compress-image-without-uploading', label: 'Browser Privacy Architecture' },
    ],
  },
  {
    slug: 'how-to-compress-multiple-images-at-once',
    title: 'How to Compress Multiple Images at Once (Batch Workflow)',
    metaDescription:
      'Learn how to batch-compress dozens of JPG, PNG, WebP, and SVG images—or entire folders—locally in your browser with per-file KB targets and one-click ZIP export.',
    category: 'Workflows',
    readTime: '4 min read',
    publishedDate: '2026-11-24',
    directAnswer:
      'Drop multiple images or an entire folder into ImageCompressPlus, choose either a shared target size (like 100KB) or set custom targets per file, run off-thread Web Worker compression, and download everything in a single locally generated ZIP preserving subfolder paths.',
    sections: [
      {
        heading: 'Common Target vs. Individual Per-Image Targets',
        paragraphs: [
          'When preparing a website gallery, a single shared target (such as 120KB) keeps every card lightweight. When submitting mixed portal documents—say a 20KB signature alongside a 50KB portrait and a 200KB document scan—our queue lets you override the target size on each individual file before running the batch.',
        ],
      },
      {
        heading: 'Folder Drop & Web Worker Concurrency',
        paragraphs: [
          'Click Select Folder or drop any directory from Windows Explorer or macOS Finder to import nested photos cleanly. ImageCompressPlus runs compression inside background Web Workers two images at a time, automatically releasing decoded image bitmaps and temporary object URLs so your browser stays responsive.',
        ],
      },
    ],
    relatedLinks: [
      { href: '/bulk-image-compressor', label: 'Open Bulk Image Compressor' },
      { href: '/compress-product-images', label: 'Optimize Product Galleries' },
    ],
  },
  {
    slug: 'how-to-reduce-png-and-webp-file-size',
    title: 'How to Reduce PNG and WebP File Sizes Effectively',
    metaDescription:
      'Why PNG files stay large and practical methods to shrink PNG with transparent backgrounds and WebP assets for websites, apps, and UI libraries.',
    category: 'Technical',
    readTime: '5 min read',
    publishedDate: '2026-11-26',
    directAnswer:
      'To reduce PNG file size while keeping `.png` format and a transparent background, apply controlled palette quantization and resize excess pixel dimensions. For photographic images with transparency, converting PNG to WebP usually cuts file size by 60%–85%.',
    sections: [
      {
        heading: 'Optimizing Transparent PNGs Safely',
        paragraphs: [
          'Standard lossless PNGs store full 24-bit RGB + 8-bit alpha data even for simple icons or UI screenshots. Reducing unnecessary color depth with subtle ordered dithering lowers DEFLATE entropy dramatically while keeping crisp transparent edges intact.',
        ],
      },
      {
        heading: 'When to Keep PNG vs. Switch to WebP',
        paragraphs: [
          'Keep PNG when submitting to legacy software or portals that reject WebP, or when preserving exact pixel-accurate diagrams. Switch to WebP whenever deploying images onto modern websites, blogs, or e-commerce storefronts.',
        ],
      },
    ],
    relatedLinks: [
      { href: '/compress-png', label: 'Open PNG Compressor' },
      { href: '/compress-webp', label: 'Open WebP Compressor' },
    ],
  },
  {
    slug: 'image-compression-faq-and-ratio-guide',
    title: '20 Essential Image Compression Questions Answered (Quality, Ratio & Storage)',
    metaDescription:
      'Direct answers to the top 20 image compression questions: how much an image can shrink, what happens when you compress a photo, saving storage space, and picking quality settings.',
    category: 'AEO Reference',
    readTime: '7 min read',
    publishedDate: '2026-12-01',
    directAnswer:
      'Most camera and smartphone photographs can be compressed by 70%–90% (a 4:1 to 10:1 compression ratio) with negligible visible quality loss by pairing 78%–85% perceptual JPG/WebP encoding with layout-appropriate pixel dimensions.',
    sections: [
      {
        heading: 'How Much Can an Image Be Compressed & What Happens to Pixels?',
        paragraphs: [
          'When you compress a photograph, the encoder removes bloated EXIF metadata (often 30KB–120KB alone), converts RGB values into brightness plus color-difference channels, and discards subtle high-frequency sensor variations the human eye rarely perceives.',
          'Raw camera JPEGs routinely compress 75%–90% (4:1 to 10:1 ratio) without noticeable softness. Lossless PNG screenshots shrink 15%–55% depending on palette uniformity, while SVG logos trim 15%–55% via XML cleanup.',
        ],
      },
      {
        heading: 'Saving Device & Cloud Storage Space vs. Preserving Resolution',
        paragraphs: [
          'Compressing an image only changes file encoding—your pixel width and height stay untouched unless you deliberately resize or force an oversized 4000px image beneath an extreme limit like 20KB. To reclaim gigabytes of camera storage space safely, compress 8MB camera JPEGs at 82%–85% quality or cap longest edge to 2048px.',
        ],
      },
    ],
    table: {
      caption: 'Quick Answers: Recommended Target Sizes & Formats by Scenario',
      headers: ['Task / Scenario', 'Best Format', 'Recommended Target', 'Suggested Quality'],
      rows: [
        ['Job, exam & visa uploads', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82% (+ scaling)'],
        ['Email photo attachments', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['Website blogs & Core Web Vitals', 'WebP or AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['Transparent logos & UI icons', 'PNG or SVG', '15 KB – 120 KB', 'Lossless / Palette'],
        ['Camera photo storage cleanup', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Frequently Asked Image Compression Questions',
    faqs: [
      {
        q: 'How can I make an image file smaller quickly?',
        a: 'Drop your image into ImageCompressPlus, choose a target KB limit (like 100 KB) or 80% quality mode, and click Compress Image—no software install or server upload needed.',
      },
      {
        q: 'How do I decrease photo file size without cropping the subject?',
        a: 'Lower JPEG or WebP quality from 95%–100% down to ~80%, which cuts 60%–80% of bytes cleanly while preserving the full scene.',
      },
      {
        q: 'How can I reduce picture storage space across dozens of camera photos?',
        a: 'Select a whole folder in Bulk Image Compressor, set Quality Mode to 84% (or Target Size 500 KB), and download a compact ZIP replacing bloated 8MB originals.',
      },
      {
        q: 'How much can an image be compressed before quality looks bad?',
        a: 'Most camera photos look great down to 70%–75% quality (often a 75%–88% file size reduction, or 5:1–8:1 compression ratio) before banding or blockiness appears.',
      },
      {
        q: 'What happens when you compress a photo?',
        a: 'Metadata tags like GPS location are stripped, brightness is separated from color detail, and imperceptible high-frequency color noise is quantized into smaller data blocks.',
      },
      {
        q: 'Can images be compressed without losing quality?',
        a: 'Lossless formats like PNG and SVG reduce size (typically 15%–55%) with zero pixel/vector degradation. JPG is always mathematically lossy, though 82%–90% looks virtually identical to eyes.',
      },
      {
        q: 'Does compressing an image reduce resolution?',
        a: 'Not automatically. Quality compression keeps your original width and height in pixels intact; pixel dimensions only scale down if you resize or enforce a tiny KB budget.',
      },
      {
        q: 'Does image compression affect quality?',
        a: 'Extreme compression (under 50% quality or forcing a 4000px photo under 20KB without resizing) introduces blur and blocks. Balanced 78%–86% encoding keeps crisp detail.',
      },
      {
        q: 'What is the best format for compressed images?',
        a: 'Choose WebP or AVIF for fast websites, JPG for universal camera sharing and official forms, PNG for sharp screenshots, and SVG for vector logos.',
      },
      {
        q: 'Which format produces smaller image files?',
        a: 'AVIF usually yields the smallest photographic files, followed closely by WebP (25%–35% smaller than JPG). For flat icons, minified SVG is smallest of all.',
      },
      {
        q: 'Why does PNG have a larger file size than JPG?',
        a: 'PNG saves lossless exact values for every noisy camera pixel, whereas JPG discards subtle variations invisible at normal viewing distance.',
      },
      {
        q: 'How do I reduce PNG size with a transparent background?',
        a: 'Enable "Optimize PNG color palette" to keep `.png` extension + alpha transparency smaller, or switch Output Format to WebP for 60%–85% smaller transparent images.',
      },
      {
        q: 'How do I make JPG files take less space?',
        a: 'Re-encode 95%+ quality JPEGs at 78%–84% and downscale dimensions exceeding 2000px if intended strictly for screens or email.',
      },
      {
        q: 'How do I optimize images for faster website loading?',
        a: 'Switch to Optimize for Web mode, convert photos to WebP (or AVIF), cap maximum widths around 1600px–1920px, and aim for under 100KB–180KB per image.',
      },
      {
        q: 'How do I reduce image size for uploading to job or visa portals?',
        a: 'Use Target Size mode with JPG output and "Below limit (≤)" selected, entering the portal’s exact cap (such as 50 KB or 100 KB).',
      },
      {
        q: 'How do I reduce image size for email attachments?',
        a: 'Batch-compress attachments to 250 KB–500 KB in JPG format so five or ten photos stay comfortably under the 20MB–25MB email cap.',
      },
      {
        q: 'How do I compress images while retaining quality?',
        a: 'Stay between 78% and 88% quality, let Smart Dimension Scaling run gradually instead of crushing quality to 10%, and verify edges in the Before/After split slider.',
      },
      {
        q: 'How can I compress photos in batches?',
        a: 'Open the Bulk Image Compressor, drop multiple photos or click Select Folder, pick one shared or per-image KB target, and export one local ZIP archive.',
      },
      {
        q: 'How do I choose image compression quality settings?',
        a: 'Use 82%–86% for hero photography and portfolios, 75%–80% for fast blog thumbnails, and exact Target KB mode when portals enforce strict limits.',
      },
      {
        q: 'How do I calculate image compression ratio?',
        a: 'Divide original file size by compressed file size (e.g., 2,000 KB ÷ 200 KB = 10:1 ratio, or 90% reduction)—or use our interactive Compression Ratio Calculator.',
      },
    ],
    relatedLinks: [
      { href: '/image-compression-ratio-calculator', label: 'Compression Ratio Calculator' },
      { href: '/compress-image', label: 'Open Image Compressor' },
      { href: '/bulk-image-compressor', label: 'Bulk Folder Compressor' },
    ],
  },
];

export const GUIDE_MAP = new Map(GUIDE_ARTICLES.map((g) => [g.slug, g]));
