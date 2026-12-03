import type { LocaleCode } from './locales';

export interface HomePageContent {
  title: string;
  description: string;
  softwareName: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  targetSizePagesLabel: string;
  benefits: { title: string; desc: string }[];
  howToHeading: string;
  howToIntro: string;
  howToCta: string;
  steps: { tag: string; title: string; desc: string }[];
  formatsHeading: string;
  formatsSubheading: string;
  supportedBadge: string;
  formatCards: { href: string; title: string; desc: string }[];
  formatsNote: string;
  batchTitle: string;
  batchDesc: string;
  batchCta: string;
  resizerTitle: string;
  resizerDesc: string;
  resizerCta: string;
  referenceHeading: string;
  referenceSubheading: string;
  tableHeaders: [string, string, string, string, string];
  tableRows: [string, string, string, string, string][];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  workflowsHeading: string;
  workflowLinks: { href: string; label: string }[];
  targetGridHeading?: string;
  targetGridSubtitle?: string;
  targetGridCta?: string;
  targetSizeCards?: { kb: number; label: string; note: string }[];
  architectureHeading?: string;
  architectureParagraphs?: string[];
}

export interface ToolPagesContent {
  compressImage: {
    breadcrumb: string;
    title: string;
    description: string;
    softwareName: string;
    h1: string;
    intro: string;
    sectionHeading: string;
    sectionBody: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    faqs: { q: string; a: string }[];
  };
  bulkCompressor: {
    breadcrumb: string;
    title: string;
    description: string;
    softwareName: string;
    h1: string;
    intro: string;
    headingHint: string;
    sectionHeading: string;
    sectionBody: string;
    extraBody?: string;
    bullets: string[];
    formatCards?: { title: string; desc: string }[];
    howToHeading?: string;
    howToIntro?: string;
    steps?: { name: string; text: string }[];
    tipText?: string;
    faqHeading?: string;
    faqs: { q: string; a: string }[];
    relatedHeading?: string;
    relatedLinks?: { href: string; label: string; highlight?: boolean }[];
  };
  imageResizer: {
    breadcrumb: string;
    title: string;
    description: string;
    softwareName: string;
    h1: string;
    intro: string;
    sectionHeading: string;
    sectionBody: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    faqs: { q: string; a: string }[];
  };
  imageOptimizer: {
    breadcrumb: string;
    title: string;
    description: string;
    softwareName: string;
    h1: string;
    intro: string;
    headingHint: string;
    sectionHeading: string;
    sectionBody: string;
    faqs: { q: string; a: string }[];
  };
  guidesIndex: {
    breadcrumb: string;
    title: string;
    description: string;
    h1: string;
    intro: string;
  };
}

export const HOME_CONTENT: Record<LocaleCode, HomePageContent> = {
  en: {
    title: 'Free Online Image Compressor – Reduce Image to KB | ImageCompressPlus',
    description:
      'Compress JPG, JPEG, PNG, and WebP images to your desired KB size directly in your browser. Get instant before-and-after previews, clear image quality feedback, batch compression, and convenient ZIP downloads.',
    softwareName: 'ImageCompressPlus Online Image Compressor',
    eyebrow: 'Free Online Image Compressor · Compress Images to Target KB · No Watermarks',
    h1: 'Free Online Image Compressor – Reduce Image to KB',
    subtitle:
      'Compress JPG, JPEG, PNG, and WebP images to your desired KB size directly in your browser. Get instant before-and-after previews, clear image quality feedback, batch compression, and convenient ZIP downloads.',
    targetSizePagesLabel: 'Target Size Pages:',
    benefits: [
      {
        title: 'Target-Size Precision',
        desc: 'Pick 20KB, 50KB, 100KB, 1MB, or any custom size. Iterative optimization finds the highest clarity that fits your limit.',
      },
      {
        title: '100% Private by Design',
        desc: 'Zero backend upload APIs. Passports, signatures, and client assets stay inside your own browser memory from start to finish.',
      },
      {
        title: 'Honest Quality Feedback',
        desc: 'We clearly report whether a target was achieved, approximated, or unachievable at good quality—never fake success metrics.',
      },
      {
        title: 'Free & No Registration',
        desc: 'No account sign-ups, no daily upload quotas, and no watermarks. Process single files or multi-image ZIP batches free.',
      },
    ],
    howToHeading: 'How to Compress Images to an Exact File Size',
    howToIntro:
      'Instead of guessing a random quality percentage and checking file properties repeatedly, let the browser engine converge on your byte budget automatically.',
    howToCta: 'Explore detailed quality controls',
    steps: [
      {
        tag: '01. Select Images',
        title: 'Drop JPG, PNG, or WebP Files',
        desc: 'Upload one photo or a full batch. Magic-byte validation verifies real file headers instantly in your browser.',
      },
      {
        tag: '02. Set Target KB / MB',
        title: 'Choose Preset or Custom Size',
        desc: 'Use one global limit (e.g., 100 KB) or set individual targets per image inside the queue.',
      },
      {
        tag: '03. Iterative Search',
        title: 'Smart Quality & Scaling',
        desc: 'Web Workers binary-search quality first and only scale pixel dimensions if needed to protect visual sharpness.',
      },
      {
        tag: '04. Inspect & Save',
        title: 'Compare & Download ZIP',
        desc: 'Check the Before/After split slider, review exact byte savings, and download individual images or a local ZIP.',
      },
    ],
    formatsHeading: 'Supported Formats & Format-Specific Compression',
    formatsSubheading:
      'We never silently convert your files behind the scenes. Each supported format uses tailored browser encoding rules.',
    supportedBadge: 'Supported',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'JPG Compressor',
        desc: 'Iterative lossy quality tuning ideal for camera photos, portraits, and strict portal forms.',
      },
      {
        href: '/compress-jpeg',
        title: 'JPEG Compressor',
        desc: 'Identical ISO JPEG codec support for .jpeg files with EXIF metadata stripping.',
      },
      {
        href: '/compress-png',
        title: 'PNG Compressor',
        desc: 'Lossless preservation with optional palette optimization and scaling while keeping alpha transparency.',
      },
      {
        href: '/compress-webp',
        title: 'WebP Compressor',
        desc: 'Modern web codec delivering 25%–35% smaller files than JPG plus transparency support.',
      },
    ],
    formatsNote:
      'Additional format support: SVG XML optimization, AVIF encoding (with WebP fallback), uncompressed BMP conversion, and static single-frame GIF conversion run locally in your browser. Animated multi-frame GIFs, desktop raw HEIC, and archival TIFF scans are detected with honest conversion guidance.',
    batchTitle: 'Batch Image Compression with ZIP Export',
    batchDesc:
      'Need to optimize 20 product photos or multiple application documents at once? Queue them together, assign either one global target size or individual KB limits per image, and download a single ZIP archive built locally in your browser.',
    batchCta: 'Open Bulk Image Compressor',
    resizerTitle: 'Dedicated Image Resizer & Dimension Tool',
    resizerDesc:
      'Resize JPG, PNG, and WebP images by exact pixel width and height, percentage scaling, or social/web presets while locking aspect ratio and optionally combining compression.',
    resizerCta: 'Open Image Resizer',
    referenceHeading: 'Image Compression Reference Guide',
    referenceSubheading:
      'Quick technical comparison to help you choose between lossy JPG, lossless PNG, and modern WebP before compressing.',
    tableHeaders: ['Format', 'Compression', 'Alpha Transparency', 'Recommended Use Case', 'Typical Web Target'],
    tableRows: [
      ['JPG / JPEG', 'Lossy (DCT)', 'No', 'Camera photos, forms, portals, email', '50 KB – 250 KB'],
      ['PNG', 'Lossless (DEFLATE)', 'Yes', 'Logos, UI screenshots, crisp text', '40 KB – 300 KB'],
      ['WebP', 'Lossy & Lossless', 'Yes', 'Websites, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'What is image compression?',
        a: 'Image compression reduces the byte size of a digital image by eliminating redundant pixel patterns (lossless) or subtle color variations invisible at normal viewing distance (lossy), making files faster to upload, email, and load on websites.',
      },
      {
        q: 'How do I compress an image to 50KB or 100KB?',
        a: 'Drop your image into the compressor above, select 50 KB or 100 KB (or type a custom KB/MB value), and click Compress Image. Our browser engine runs iterative quality searches—and smart dimension scaling if needed—to hit your target size cleanly.',
      },
      {
        q: 'Can I compress images without uploading them to a server?',
        a: 'Yes. ImageCompressPlus processes 100% of your files locally inside your browser using HTML5 Canvas, OffscreenCanvas, and Web Workers. Your images never leave your device.',
      },
      {
        q: 'Does image compression reduce resolution?',
        a: 'Not unless needed. When adjusting quality alone reaches your target KB size, your exact pixel width and height stay untouched. Smart dimension scaling only activates when a strict target size (like 20KB on a 4000px photo) is impossible at full resolution without heavy artifacts.',
      },
      {
        q: 'Why is a PNG larger than a JPG?',
        a: 'PNG uses lossless compression to preserve every exact pixel and alpha transparency, whereas JPG uses lossy math tailored for continuous-tone photographs. Converting a photographic PNG to WebP or JPG typically shrinks it by 60%–85%.',
      },
      {
        q: 'How can I compress multiple images at once?',
        a: 'Open our dedicated Bulk Image Compressor or drop multiple files above. You can apply one shared target size or assign a different KB target to each file, then export every compressed image in a single browser-generated ZIP archive.',
      },
    ],
    workflowsHeading: 'Specialized Optimization Workflows',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'For Websites' },
      { href: '/compress-image-for-email', label: 'For Email' },
      { href: '/compress-product-images', label: 'Product Images' },
      { href: '/compress-images-for-wordpress', label: 'For WordPress' },
      { href: '/compress-images-for-shopify', label: 'For Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'For WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'For Social Media' },
      { href: '/compress-image-without-losing-quality', label: 'Keep Quality' },
      { href: '/compress-image-without-uploading', label: '100% Local Privacy' },
      { href: '/image-optimizer', label: 'Web Optimizer' },
    ],
  },

  es: {
    title: 'Compresor de Imágenes Gratis a KB – ImageCompressPlus',
    description:
      'Usa nuestro compresor de imágenes online gratis para comprimir imágenes online (JPG, PNG y WebP) a KB o MB exactos sin subir archivos a servidores.',
    softwareName: 'ImageCompressPlus Compresor de Imágenes Gratis',
    eyebrow: 'Compresor de imágenes online gratis · Solo en tu navegador · Sin marcas de agua',
    h1: 'Compresor de Imágenes Gratis Online – Reduce a KB',
    subtitle:
      'Necesitas comprimir imagen online (JPG, JPEG, PNG o WebP) a un peso exacto sin ceder tu privacidad? Nuestro compresor de imágenes gratis procesa cada archivo en la memoria local con vista Antes/Después, feedback transparente de calidad y descarga en ZIP.',
    targetSizePagesLabel: 'Páginas por tamaño objetivo:',
    benefits: [
      {
        title: 'Precisión por tamaño exacto',
        desc: 'Elige 20 KB, 50 KB, 100 KB, 1 MB o cualquier límite propio. La búsqueda iterativa halla la máxima nitidez posible.',
      },
      {
        title: '100% privado por diseño',
        desc: 'Sin servidores de carga. Pasaportes, firmas, fotos de identidad y archivos confidenciales nunca salen de tu navegador.',
      },
      {
        title: 'Resultados transparentes',
        desc: 'Indicamos claramente si el objetivo se cumplió, se aproximó o requirió ajustar píxeles—sin falsas métricas.',
      },
      {
        title: 'Gratis y sin registro',
        desc: 'Sin cuentas, sin cuotas diarias ni marcas de agua. Comprime imágenes individuales o lotes completos en archivo ZIP.',
      },
    ],
    targetGridHeading: 'Elige Tu Límite Exacto en KB o MB',
    targetGridSubtitle:
      'Salta directo a una herramienta preconfigurada para portales de empleo, visados, oposiciones o páginas web ultrarrápidas.',
    targetGridCta: 'Abrir guía de reducción en KB',
    targetSizeCards: [
      { kb: 10, label: '10 KB', note: 'Firmas escaneadas, sellos y microavatares' },
      { kb: 20, label: '20 KB', note: 'Fotos de carné, oposiciones y becas' },
      { kb: 25, label: '25 KB', note: 'Insignias y formularios administrativos estrictos' },
      { kb: 30, label: '30 KB', note: 'Retratos KYC y fichas compactas' },
      { kb: 40, label: '40 KB', note: 'Portales de empleo y tarjetas web' },
      { kb: 50, label: '50 KB', note: 'Visados, currículums y miniaturas móviles' },
      { kb: 75, label: '75 KB', note: 'Cabeceras de boletín y muestras de tienda' },
      { kb: 100, label: '100 KB', note: 'Artículos WordPress y trámites a 100 KB' },
      { kb: 150, label: '150 KB', note: 'Imágenes Open Graph y vistas de producto' },
      { kb: 200, label: '200 KB', note: 'Zoom de catálogo e-commerce y actas A4' },
      { kb: 300, label: '300 KB', note: 'Banners panorámicos de escritorio' },
      { kb: 500, label: '500 KB', note: 'Archivos DSLR, portafolios y reclamaciones' },
      { kb: 1024, label: '1 MB', note: 'Pruebas en alta resolución aligeradas desde 10 MB+' },
    ],
    howToHeading: 'Cómo Comprimir Imagen Online a un Peso Exacto en KB',
    howToIntro:
      'En lugar de exportar diez borradores probando porcentajes al azar para comprimir imágenes online, deja que el motor local converja hacia tu presupuesto exacto en kilobytes.',
    howToCta: 'Explorar control manual de calidad',
    steps: [
      {
        tag: '01. Selecciona imágenes',
        title: 'Suelta archivos JPG, PNG o WebP',
        desc: 'Carga una foto o todo un lote. Validamos la cabecera real del archivo al instante dentro de tu navegador.',
      },
      {
        tag: '02. Define KB o MB',
        title: 'Elige un preajuste o valor propio',
        desc: 'Usa un límite común (ej. 50 KB o 100 KB) o asigna un tamaño distinto a cada imagen de la cola.',
      },
      {
        tag: '03. Búsqueda iterativa',
        title: 'Calidad y escalado inteligente',
        desc: 'Web Workers prueban la mejor calidad primero y solo ajustan píxeles si es indispensable para mantener la nitidez.',
      },
      {
        tag: '04. Revisa y descarga',
        title: 'Compara y exporta en ZIP',
        desc: 'Inspecciona el deslizador Antes/Después, revisa el ahorro en bytes y descarga archivo a archivo o en ZIP.',
      },
    ],
    formatsHeading: 'Formatos Compatibles y Arquitectura Local en Navegador',
    formatsSubheading:
      'Nunca convertimos tus formatos en secreto. Elige la codificación ideal para velocidad web, transparencia o compatibilidad oficial.',
    supportedBadge: 'Compatible',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'Compresor JPG',
        desc: 'Ajuste iterativo con pérdida ideal para fotografías DSLR, retratos, redes sociales y formularios oficiales.',
      },
      {
        href: '/compress-jpeg',
        title: 'Compresor JPEG',
        desc: 'Soporte idéntico del estándar ISO JPEG para archivos .jpeg eliminando metadatos ocultos EXIF.',
      },
      {
        href: '/compress-png',
        title: 'Compresor PNG',
        desc: 'Preservación del canal transparente con optimización opcional de paleta de colores y escalado.',
      },
      {
        href: '/compress-webp',
        title: 'Compresor WebP',
        desc: 'Formato web moderno entre 25% y 35% más ligero que JPG con soporte de transparencia para Core Web Vitals.',
      },
    ],
    formatsNote:
      'Soporte adicional: la optimización XML de SVG, la codificación AVIF (con respaldo WebP), la conversión de BMP sin comprimir y GIF de un solo fotograma funcionan localmente. Los GIF animados, HEIC en escritorio y TIFF reciben aviso claro.',
    batchTitle: 'Compresión Masiva con Exportación ZIP',
    batchDesc:
      '¿Necesitas optimizar 20 fotos de producto o varios documentos a la vez? Agrúpalos, asigna un objetivo global o por archivo y descarga un único archivo ZIP generado localmente.',
    batchCta: 'Abrir compresor por lotes',
    resizerTitle: 'Redimensionador de Imágenes por Píxeles o %',
    resizerDesc:
      'Cambia el ancho y alto exacto en píxeles, escala por porcentaje o usa medidas predefinidas manteniendo la proporción antes de comprimir.',
    resizerCta: 'Abrir redimensionador',
    architectureHeading: 'Compresión Local en Navegador frente a Servidores y CMS',
    architectureParagraphs: [
      'Quienes comparan el mejor compresor de imágenes gratis suelen elegir entre plataformas en la nube y herramientas locales. Mientras los servidores obligan a esperar la subida de tus archivos y almacenan copias temporales remotas, ejecutar Canvas y Web Workers en tu propio dispositivo protege documentos sensibles como pasaportes, contratos y firmas escaneadas.',
      'Además, al eliminar automáticamente las etiquetas EXIF (ubicación GPS, modelo de cámara y fecha) antes de generar la descarga, evitas filtrar metadatos privados en blogs, portales de empleo o tiendas online.',
    ],
    referenceHeading: 'Guía de Referencia Técnica de Compresión',
    referenceSubheading:
      'Comparativa rápida para decidir entre JPG con pérdida, PNG sin pérdida y WebP antes de comprimir.',
    tableHeaders: ['Formato', 'Compresión', 'Transparencia', 'Uso recomendado', 'Peso web típico'],
    tableRows: [
      ['JPG / JPEG', 'Con pérdida (DCT)', 'No', 'Fotos, trámites, portales, correo', '50 KB – 250 KB'],
      ['PNG', 'Sin pérdida (DEFLATE)', 'Sí', 'Logotipos, capturas UI, texto nítido', '40 KB – 300 KB'],
      ['WebP', 'Con y sin pérdida', 'Sí', 'Webs, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'Preguntas Frecuentes',
    faqs: [
      {
        q: '¿Qué es la compresión de imágenes?',
        a: 'Es la reducción del tamaño en bytes de una imagen eliminando patrones repetitivos (sin pérdida) o variaciones imperceptibles al ojo humano (con pérdida), acelerando la carga web y envíos.',
      },
      {
        q: '¿Cómo comprimir imagen online a 50 KB o 100 KB?',
        a: 'Suelta tu imagen arriba, selecciona 50 KB o 100 KB (o escribe tu valor exacto) y pulsa Comprimir imagen. El motor halla la mayor nitidez posible dentro del límite.',
      },
      {
        q: '¿Este compresor de imágenes online gratis sube mis fotos a servidores?',
        a: 'No. ImageCompressPlus ejecuta el 100% del procesamiento en tu propio dispositivo mediante HTML5 Canvas, OffscreenCanvas y Web Workers. Ninguna foto sale de tu navegador.',
      },
      {
        q: '¿La compresión reduce siempre la resolución en píxeles?',
        a: 'No. Si ajustar la calidad ya cumple tu límite en KB, el ancho y alto originales permanecen intactos. El escalado gradual solo actúa en límites muy bajos sobre fotos 4K.',
      },
      {
        q: '¿Por qué un archivo PNG pesa mucho más que un JPG?',
        a: 'PNG conserva cada píxel exacto sin pérdida junto con la transparencia alfa, mientras JPG optimiza fotografías de tono continuo. Pasar fotos PNG a WebP o JPG ahorra un 60%–85%.',
      },
      {
        q: '¿Puedo comprimir varias imágenes a la vez y bajar un ZIP?',
        a: 'Sí. Abre el Compresor por Lotes o suelta varios archivos aquí, fija límites globales o individuales y descarga todo en un único archivo ZIP local.',
      },
      {
        q: '¿Hay marcas de agua, cuentas obligatorias o límites diarios?',
        a: 'Nunca. Todas las descargas salen limpias sin marcas de agua, sin registros de usuario y sin topes diarios de uso.',
      },
      {
        q: '¿Funciona este compresor gratuito en Windows, Mac y teléfono móvil?',
        a: 'Sí. Funciona directamente en navegadores modernos de escritorio y móvil (Chrome, Safari, Edge y Firefox) sin instalar programas.',
      },
    ],
    workflowsHeading: 'Flujos de Optimización Especializados',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Para Sitios Web' },
      { href: '/compress-image-for-email', label: 'Para Correo' },
      { href: '/compress-product-images', label: 'Fotos de Producto' },
      { href: '/compress-images-for-wordpress', label: 'Para WordPress' },
      { href: '/compress-images-for-shopify', label: 'Para Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'Para WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'Redes Sociales' },
      { href: '/compress-image-without-losing-quality', label: 'Mantener Calidad' },
      { href: '/compress-image-without-uploading', label: 'Privacidad 100% Local' },
      { href: '/image-optimizer', label: 'Optimizador Web' },
    ],
  },

  pt: {
    title: 'Compressor de Imagens Grátis para KB – ImageCompressPlus',
    description:
      'Use nosso compressor de imagem online grátis para comprimir imagens online (JPG, PNG e WebP) para KB exatos no navegador sem upload e em lote.',
    softwareName: 'ImageCompressPlus Compressor de Imagens Grátis',
    eyebrow: 'Compressor de imagem online grátis · Processamento local · Sem marca d’água',
    h1: 'Compressor de Imagens Grátis – Reduza para KB Online',
    subtitle:
      'Precisa comprimir imagem online (JPG, JPEG, PNG ou WebP) para um tamanho exato em KB com total privacidade? Nosso compressor de imagens grátis trabalha direto na memória do navegador com comparação Antes/Depois, qualidade honesta e exportação ZIP.',
    targetSizePagesLabel: 'Páginas por tamanho alvo:',
    benefits: [
      {
        title: 'Precisão de tamanho alvo',
        desc: 'Escolha 20 KB, 50 KB, 100 KB, 1 MB ou qualquer valor livre com busca iterativa pela máxima nitidez possível.',
      },
      {
        title: '100% privado no dispositivo',
        desc: 'Sem APIs de upload. Documentos, passaportes, assinaturas e fotos confidenciais nunca saem da memória do navegador.',
      },
      {
        title: 'Transparência técnica',
        desc: 'Mostramos claramente se a meta foi atingida, aproximada ou se precisou reduzir dimensões—sem métricas falsas.',
      },
      {
        title: 'Gratuito e sem cadastro',
        desc: 'Sem login, sem limites diários e sem marcas d’água. Processe uma imagem ou dezenas juntas em um único ZIP.',
      },
    ],
    targetGridHeading: 'Escolha Seu Tamanho Alvo em KB ou MB',
    targetGridSubtitle:
      'Acesse diretamente uma ferramenta pré-configurada para editais, concursos, vistos ou páginas web muito mais rápidas.',
    targetGridCta: 'Abrir guia de redução em KB',
    targetSizeCards: [
      { kb: 10, label: '10 KB', note: 'Assinaturas digitalizadas, selos e microavatares' },
      { kb: 20, label: '20 KB', note: 'Fotos 3x4, vestibulares e editais públicos' },
      { kb: 25, label: '25 KB', note: 'Carteirinhas e cadastros institucionais' },
      { kb: 30, label: '30 KB', note: 'Verificações KYC e miniaturas compactas' },
      { kb: 40, label: '40 KB', note: 'Portais de emprego e cards de site' },
      { kb: 50, label: '50 KB', note: 'Vistos, currículos e miniaturas móveis' },
      { kb: 75, label: '75 KB', note: 'Banners de newsletter e vitrines online' },
      { kb: 100, label: '100 KB', note: 'Posts no WordPress e portais com limite de 100 KB' },
      { kb: 150, label: '150 KB', note: 'Imagens Open Graph e catálogos de loja' },
      { kb: 200, label: '200 KB', note: 'Zoom de produto e-commerce e folhas A4' },
      { kb: 300, label: '300 KB', note: 'Banners largos de desktop e documentos' },
      { kb: 500, label: '500 KB', note: 'Arquivos DSLR, portfólios e sinistros' },
      { kb: 1024, label: '1 MB', note: 'Provas de estúdio reduzidas de 10 MB+' },
    ],
    howToHeading: 'Como Comprimir Imagem Online para um Tamanho Exato em KB',
    howToIntro:
      'Em vez de exportar dez cópias chutando porcentagens para comprimir imagens online, deixe o motor local convergir automaticamente para o limite em bytes.',
    howToCta: 'Explorar controle de qualidade',
    steps: [
      {
        tag: '01. Selecione imagens',
        title: 'Solte arquivos JPG, PNG ou WebP',
        desc: 'Adicione uma foto ou um lote inteiro. A validação de cabeçalho verifica o formato real instantaneamente.',
      },
      {
        tag: '02. Defina KB ou MB',
        title: 'Escolha um preset ou valor próprio',
        desc: 'Defina um alvo único (ex.: 50 KB ou 100 KB) ou personalize cada arquivo individualmente na fila.',
      },
      {
        tag: '03. Busca iterativa',
        title: 'Qualidade e escala inteligente',
        desc: 'Web Workers testam a melhor qualidade possível primeiro e só ajustam dimensões quando indispensável.',
      },
      {
        tag: '04. Compare e salve',
        title: 'Visualize e baixe em ZIP',
        desc: 'Confira o comparador Antes/Depois, veja a economia exata em bytes e baixe individualmente ou em ZIP.',
      },
    ],
    formatsHeading: 'Formatos Suportados e Arquitetura no Navegador',
    formatsSubheading:
      'Nunca convertemos formatos escondido de você. Escolha a codificação ideal para velocidade na web, transparência ou editais.',
    supportedBadge: 'Suportado',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'Compressor JPG',
        desc: 'Ajuste iterativo com perdas ideal para fotos de câmera, retratos, redes sociais e portais oficiais.',
      },
      {
        href: '/compress-jpeg',
        title: 'Compressor JPEG',
        desc: 'Suporte completo ao padrão ISO JPEG para arquivos .jpeg com remoção automática de metadados EXIF.',
      },
      {
        href: '/compress-png',
        title: 'Compressor PNG',
        desc: 'Preservação da transparência alfa com otimização opcional de paleta de cores e escala inteligente.',
      },
      {
        href: '/compress-webp',
        title: 'Compressor WebP',
        desc: 'Formato moderno 25% a 35% menor que JPG mantendo transparência para lojas, blogs e Core Web Vitals.',
      },
    ],
    formatsNote:
      'Suporte adicional: otimização XML de SVG, codificação AVIF (com alternativa WebP), conversão de BMP e GIF estático de quadro único funcionam localmente. GIFs animados, HEIC no desktop e TIFF exibem orientação honesta.',
    batchTitle: 'Compressão em Lote com Exportação ZIP',
    batchDesc:
      'Precisa otimizar 20 fotos de produtos ou documentos de uma só vez? Coloque todos na fila, defina alvos globais ou individuais e baixe um único arquivo ZIP local.',
    batchCta: 'Abrir compressor em lote',
    resizerTitle: 'Redimensionador Dedicado de Imagens',
    resizerDesc:
      'Altere largura e altura em pixels, escale por porcentagem ou use presets sociais mantendo a proporção antes de comprimir.',
    resizerCta: 'Abrir redimensionador',
    architectureHeading: 'Compressão Local no Navegador vs. Servidores Externos',
    architectureParagraphs: [
      'Quem busca um compressor de imagem online grátis costuma comparar ferramentas em nuvem com editores locais. Enquanto plataformas remotas exigem envio pela internet e guardam arquivos temporariamente em servidores terceiros, o processamento via Canvas e Web Workers mantém passaportes, assinaturas e contratos dentro do seu próprio aparelho.',
      'Além disso, ao remover automaticamente tags EXIF ocultas (coordenadas GPS, modelo da câmera e data de captura) antes do download, você protege sua privacidade antes de publicar em blogs, redes ou portais.',
    ],
    referenceHeading: 'Guia Técnico de Comparação de Formatos',
    referenceSubheading:
      'Resumo rápido para escolher entre JPG, PNG sem perdas e WebP moderno antes de comprimir.',
    tableHeaders: ['Formato', 'Compressão', 'Transparência', 'Melhor uso', 'Tamanho típico na web'],
    tableRows: [
      ['JPG / JPEG', 'Com perdas (DCT)', 'Não', 'Fotos, editais, portais, e-mail', '50 KB – 250 KB'],
      ['PNG', 'Sem perdas (DEFLATE)', 'Sim', 'Logotipos, capturas de tela, textos', '40 KB – 300 KB'],
      ['WebP', 'Com e sem perdas', 'Sim', 'Sites, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'Perguntas Frequentes',
    faqs: [
      {
        q: 'O que é compressão de imagens?',
        a: 'É a técnica de reduzir o tamanho em bytes de uma imagem eliminando redundâncias (sem perdas) ou variações sutis invisíveis ao olho humano (com perdas), acelerando sites e envios.',
      },
      {
        q: 'Como comprimir imagem online para 50 KB ou 100 KB?',
        a: 'Solte a imagem na ferramenta acima, escolha 50 KB ou 100 KB (ou digite o valor desejado) e clique em Comprimir imagem.',
      },
      {
        q: 'Este compressor de imagem online grátis envia fotos para servidor?',
        a: 'Não. Todo o processamento ocorre 100% dentro do seu navegador via HTML5 Canvas, OffscreenCanvas e Web Workers. Seus arquivos nunca deixam o dispositivo.',
      },
      {
        q: 'Comprimir reduz sempre a resolução em pixels?',
        a: 'Somente quando necessário. Se ajustar a qualidade já atingir seu limite em KB, largura e altura originais permanecem intactas.',
      },
      {
        q: 'Por que um PNG costuma ser maior que um JPG?',
        a: 'O PNG preserva cada pixel exatamente sem perdas e o canal transparente, enquanto o JPG otimiza fotos de câmera com economia de 60%–85%.',
      },
      {
        q: 'Posso comprimir várias fotos juntas e baixar ZIP?',
        a: 'Sim. Use nosso Compressor em Lote ou arraste vários arquivos juntos e baixe tudo compactado em um único arquivo ZIP local.',
      },
      {
        q: 'Existe limite diário, cadastro obrigatório ou marca d’água?',
        a: 'Nenhum. Todos os downloads saem limpos sem marca d’água, sem login e sem cota diária.',
      },
      {
        q: 'Funciona em Windows, macOS, Android e iPhone?',
        a: 'Sim. Basta abrir no Chrome, Safari, Edge ou Firefox atualizado para usar diretamente no computador ou celular.',
      },
    ],
    workflowsHeading: 'Fluxos Especializados de Otimização',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Para Sites' },
      { href: '/compress-image-for-email', label: 'Para E-mail' },
      { href: '/compress-product-images', label: 'Fotos de Produto' },
      { href: '/compress-images-for-wordpress', label: 'Para WordPress' },
      { href: '/compress-images-for-shopify', label: 'Para Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'Para WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'Redes Sociais' },
      { href: '/compress-image-without-losing-quality', label: 'Manter Qualidade' },
      { href: '/compress-image-without-uploading', label: 'Privacidade Local' },
      { href: '/image-optimizer', label: 'Otimizador Web' },
    ],
  },

  fr: {
    title: 'ImageCompressPlus – Compresser des Images à la Taille Exacte (Ko / Mo)',
    description:
      'Compresseur d’images gratuit dans votre navigateur. Réduisez JPG, JPEG, PNG et WebP à un poids exact en Ko ou Mo sans envoi sur serveur.',
    softwareName: 'ImageCompressPlus Compresseur d’Images en Ligne',
    eyebrow: '100% dans le navigateur · Zéro envoi serveur · Sans filigrane',
    h1: 'Compressez vos Images en Ko ou Mo Exacts Sans Téléversement',
    subtitle:
      'Réduisez vos fichiers JPG, JPEG, PNG et WebP vers une taille cible précise directement dans votre navigateur. Aperçu Avant/Après et export ZIP par lot.',
    targetSizePagesLabel: 'Pages par taille cible :',
    benefits: [
      {
        title: 'Précision sur taille cible',
        desc: 'Choisissez 20 Ko, 50 Ko, 100 Ko, 1 Mo ou un poids personnalisé pour obtenir la meilleure netteté possible.',
      },
      {
        title: 'Confidentialité totale',
        desc: 'Aucune API d’envoi distant. Pièces d’identité, signatures et visuels clients restent dans votre appareil.',
      },
      {
        title: 'Retours honnêtes et clairs',
        desc: 'Nous indiquons clairement si l’objectif est atteint, approché ou s’il nécessite un léger redimensionnement.',
      },
      {
        title: 'Gratuit et sans inscription',
        desc: 'Aucun compte requis, aucun quota journalier et aucun filigrane sur vos exports simples ou ZIP.',
      },
    ],
    howToHeading: 'Comment Compresser une Image à une Taille Exacte',
    howToIntro:
      'Au lieu de deviner un pourcentage de qualité au hasard, laissez le moteur local converger automatiquement vers votre budget en kilo-octets.',
    howToCta: 'Découvrir le contrôle qualité',
    steps: [
      {
        tag: '01. Sélectionnez',
        title: 'Déposez JPG, PNG ou WebP',
        desc: 'Ajoutez une image ou tout un lot. La vérification des octets d’en-tête s’effectue instantanément.',
      },
      {
        tag: '02. Fixez Ko / Mo',
        title: 'Choisissez un préréglage ou sur-mesure',
        desc: 'Appliquez une limite commune (ex. 100 Ko) ou définissez un poids distinct par image.',
      },
      {
        tag: '03. Recherche itérative',
        title: 'Qualité et mise à l’échelle fine',
        desc: 'Les Web Workers recherchent la qualité optimale en priorité et n’ajustent la taille qu’en dernier recours.',
      },
      {
        tag: '04. Vérifiez & exportez',
        title: 'Comparez et téléchargez en ZIP',
        desc: 'Inspectez le curseur Avant/Après et téléchargez chaque image ou l’archive ZIP locale.',
      },
    ],
    formatsHeading: 'Formats Pris en Charge et Compression Dédiée',
    formatsSubheading:
      'Aucune conversion silencieuse à votre insu. Chaque format suit des règles d’encodage adaptées.',
    supportedBadge: 'Supporté',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'Compresseur JPG',
        desc: 'Réglage itératif avec perte idéal pour photos, portraits et démarches administratives.',
      },
      {
        href: '/compress-jpeg',
        title: 'Compresseur JPEG',
        desc: 'Même norme ISO JPEG pour les fichiers .jpeg avec suppression des données EXIF.',
      },
      {
        href: '/compress-png',
        title: 'Compresseur PNG',
        desc: 'Compression sans perte avec optimisation de palette et conservation de la transparence.',
      },
      {
        href: '/compress-webp',
        title: 'Compresseur WebP',
        desc: 'Format web moderne 25 à 35% plus léger que JPG avec gestion de la transparence.',
      },
    ],
    formatsNote:
      'Prise en charge étendue : l’optimisation XML SVG, l’encodage AVIF (avec repli WebP), la conversion BMP et le GIF statique (1 image) fonctionnent aussi localement. Les GIF animés, HEIC sur ordinateur et TIFF reçoivent un avis transparent.',
    batchTitle: 'Compression par Lot avec Export ZIP',
    batchDesc:
      'Besoin d’alléger 20 photos de boutique ou plusieurs justificatifs d’un coup ? Placez-les en file, réglez un poids commun ou individuel et exportez un seul ZIP.',
    batchCta: 'Ouvrir le compresseur par lot',
    resizerTitle: 'Outil Dédié de Redimensionnement',
    resizerDesc:
      'Modifiez largeur et hauteur en pixels ou par pourcentage en verrouillant les proportions et en combinant la compression.',
    resizerCta: 'Ouvrir le redimensionneur',
    referenceHeading: 'Guide Technique Comparatif des Formats',
    referenceSubheading:
      'Repères pratiques pour choisir entre JPG, PNG sans perte et WebP selon votre usage.',
    tableHeaders: ['Format', 'Compression', 'Transparence', 'Usage recommandé', 'Poids web courant'],
    tableRows: [
      ['JPG / JPEG', 'Avec perte (DCT)', 'Non', 'Photos, formulaires, portails, e-mail', '50 Ko – 250 Ko'],
      ['PNG', 'Sans perte (DEFLATE)', 'Oui', 'Logos, captures d’écran, schémas nets', '40 Ko – 300 Ko'],
      ['WebP', 'Avec et sans perte', 'Oui', 'Sites web, WordPress, Shopify, Core Web Vitals', '35 Ko – 180 Ko'],
    ],
    faqHeading: 'Questions Fréquentes',
    faqs: [
      {
        q: 'Qu’est-ce que la compression d’image ?',
        a: 'C’est la réduction du poids d’un fichier image en éliminant les motifs redondants (sans perte) ou les nuances imperceptibles à l’œil nu (avec perte) afin d’accélérer l’envoi et le chargement web.',
      },
      {
        q: 'Comment compresser une image à 50 Ko ou 100 Ko ?',
        a: 'Déposez votre image ci-dessus, choisissez 50 Ko ou 100 Ko (ou saisissez votre valeur) puis cliquez sur Compresser l’image.',
      },
      {
        q: 'Mes fichiers sont-ils envoyés sur un serveur ?',
        a: 'Non. 100% du traitement s’exécute localement dans votre navigateur via HTML5 Canvas et Web Workers.',
      },
      {
        q: 'La compression réduit-elle toujours la résolution ?',
        a: 'Non. Tant que le réglage de qualité suffit à atteindre vos Ko cibles, vos dimensions en pixels restent intactes.',
      },
      {
        q: 'Pourquoi un fichier PNG est-il plus lourd qu’un JPG ?',
        a: 'Le PNG enregistre chaque pixel sans aucune perte, alors que le JPG est conçu pour compresser efficacement les dégradés photographiques.',
      },
      {
        q: 'Comment compresser plusieurs images simultanément ?',
        a: 'Utilisez le Compresseur par lot ou glissez plusieurs images ensemble puis téléchargez le tout en une archive ZIP locale.',
      },
    ],
    workflowsHeading: 'Guides & Usages Spécialisés',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Pour Sites Web' },
      { href: '/compress-image-for-email', label: 'Pour E-mail' },
      { href: '/compress-product-images', label: 'Fiches Produits' },
      { href: '/compress-images-for-wordpress', label: 'Pour WordPress' },
      { href: '/compress-images-for-shopify', label: 'Pour Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'Pour WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'Réseaux Sociaux' },
      { href: '/compress-image-without-losing-quality', label: 'Garder la Qualité' },
      { href: '/compress-image-without-uploading', label: 'Confidentialité Locale' },
      { href: '/image-optimizer', label: 'Optimiseur Web' },
    ],
  },

  de: {
    title: 'ImageCompressPlus – Bilder Online auf exakte KB oder MB komprimieren',
    description:
      'Kostenloser Bildkompressor im Browser. Verkleinern Sie JPG, JPEG, PNG und WebP exakt auf gewünschte KB oder MB – ohne Server-Upload.',
    softwareName: 'ImageCompressPlus Online-Bildkompressor',
    eyebrow: 'Nur im Browser · Kein Server-Upload · Keine Wasserzeichen',
    h1: 'Bilder auf exakte KB oder MB komprimieren – ohne Upload',
    subtitle:
      'Verkleinern Sie JPG-, JPEG-, PNG- und WebP-Dateien direkt im Browser auf eine feste Zielgröße. Transparente Qualitätsprüfung, Stapel-ZIP-Export und Vorher-Nachher-Vergleich.',
    targetSizePagesLabel: 'Zielgrößen-Seiten:',
    benefits: [
      {
        title: 'Exakte Zielgrößen-Steuerung',
        desc: 'Wählen Sie 20 KB, 50 KB, 100 KB, 1 MB oder einen freien Wert – unsere Suche findet die beste Schärfe im Limit.',
      },
      {
        title: '100% Datenschutz im Browser',
        desc: 'Keine Upload-APIs. Ausweise, Unterschriften und Kundenbilder verlassen Ihren Arbeitsspeicher niemals.',
      },
      {
        title: 'Ehrliches Qualitätsfeedback',
        desc: 'Wir zeigen klar, ob das Ziel exakt erreicht wurde, angenähert ist oder eine Auflösungsskalierung erfordert.',
      },
      {
        title: 'Kostenlos & ohne Anmeldung',
        desc: 'Keine Konten, keine Tageslimits und keine Wasserzeichen – einzeln oder als lokales ZIP-Archiv.',
      },
    ],
    howToHeading: 'So komprimieren Sie Bilder auf eine exakte Dateigröße',
    howToIntro:
      'Statt Qualität prozentual zu raten, nähert sich die Browser-Engine automatisch Ihrem exakten Kilobyte-Budget.',
    howToCta: 'Manuelle Qualitätssteuerung öffnen',
    steps: [
      {
        tag: '01. Bilder wählen',
        title: 'JPG, PNG oder WebP ablegen',
        desc: 'Laden Sie ein Foto oder einen ganzen Stapel. Magic-Byte-Prüfung validiert echte Dateiköpfe sofort.',
      },
      {
        tag: '02. KB / MB festlegen',
        title: 'Preset oder Wunschgröße wählen',
        desc: 'Nutzen Sie ein gemeinsames Limit (z. B. 100 KB) oder individuelle Zielwerte pro Bild.',
      },
      {
        tag: '03. Iterative Suche',
        title: 'Smarte Qualität & Skalierung',
        desc: 'Web Worker suchen zuerst die beste Qualität und passen Pixelmaße nur bei echtem Bedarf an.',
      },
      {
        tag: '04. Prüfen & laden',
        title: 'Vergleichen & ZIP speichern',
        desc: 'Prüfen Sie den Vorher-Nachher-Regler und laden Sie einzelne Dateien oder ein ZIP herunter.',
      },
    ],
    formatsHeading: 'Unterstützte Formate & Spezifische Komprimierung',
    formatsSubheading:
      'Wir wandeln Formate niemals heimlich um. Jedes Format nutzt optimierte Browser-Kodierung.',
    supportedBadge: 'Unterstützt',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'JPG-Kompressor',
        desc: 'Iterative verlustbehaftete Optimierung für Fotos, Bewerbungen und Portale.',
      },
      {
        href: '/compress-jpeg',
        title: 'JPEG-Kompressor',
        desc: 'Identischer ISO-JPEG-Standard für .jpeg-Dateien inklusive EXIF-Entfernung.',
      },
      {
        href: '/compress-png',
        title: 'PNG-Kompressor',
        desc: 'Verlustfreie Verarbeitung mit optionaler Paletten-Optimierung und Transparenz-Erhalt.',
      },
      {
        href: '/compress-webp',
        title: 'WebP-Kompressor',
        desc: 'Modernes Webformat mit 25–35% kleineren Dateien als JPG samt Alpha-Transparenz.',
      },
    ],
    formatsNote:
      'Erweiterter Format-Support: SVG-XML-Optimierung, AVIF-Kodierung (mit WebP-Fallback), BMP-Konvertierung und statische Einzelbild-GIFs laufen ebenfalls lokal. Animierte GIFs, Desktop-HEIC und TIFF erhalten einen ehrlichen Konvertierungshinweis.',
    batchTitle: 'Stapel-Komprimierung mit ZIP-Export',
    batchDesc:
      'Sie möchten 20 Produktfotos oder mehrere Unterlagen auf einmal verkleinern? Verarbeiten Sie alle gemeinsam und speichern Sie ein lokales ZIP-Archiv.',
    batchCta: 'Stapel-Kompressor öffnen',
    resizerTitle: 'Bildgröße in Pixeln oder Prozent ändern',
    resizerDesc:
      'Skalieren Sie JPG, PNG und WebP exakt nach Breite, Höhe oder Prozent mit gesperrtem Seitenverhältnis und optionaler Kompression.',
    resizerCta: 'Bild-Skalierer öffnen',
    referenceHeading: 'Technischer Format-Vergleich',
    referenceSubheading:
      'Schneller Überblick zur Wahl zwischen JPG, verlustfreiem PNG und modernem WebP.',
    tableHeaders: ['Format', 'Komprimierung', 'Transparenz', 'Empfohlener Einsatz', 'Typische Webgröße'],
    tableRows: [
      ['JPG / JPEG', 'Verlustbehaftet (DCT)', 'Nein', 'Fotos, Bewerbungen, Formulare, E-Mail', '50 KB – 250 KB'],
      ['PNG', 'Verlustfrei (DEFLATE)', 'Ja', 'Logos, UI-Screenshots, scharfer Text', '40 KB – 300 KB'],
      ['WebP', 'Verlustbehaftet & -frei', 'Ja', 'Websites, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Was ist Bildkomprimierung?',
        a: 'Bildkomprimierung verringert die Dateigröße in Bytes durch Entfernen redundanter Muster (verlustfrei) oder kaum sichtbarer Farbnuancen (verlustbehaftet), sodass Seiten schneller laden.',
      },
      {
        q: 'Wie komprimiere ich ein Bild auf 50 KB oder 100 KB?',
        a: 'Ziehen Sie Ihr Bild oben in das Feld, wählen Sie 50 KB oder 100 KB und klicken Sie auf Bild komprimieren.',
      },
      {
        q: 'Werden meine Bilder auf einen Server hochgeladen?',
        a: 'Nein. Alles läuft zu 100% lokal im Browser über HTML5 Canvas und Web Worker. Keine Datei verlässt Ihr Gerät.',
      },
      {
        q: 'Verringert die Komprimierung automatisch die Auflösung?',
        a: 'Nur wenn nötig. Erreicht die reine Qualitätsanpassung das KB-Ziel, bleiben Breite und Höhe unverändert.',
      },
      {
        q: 'Warum ist eine PNG-Datei größer als eine JPG-Datei?',
        a: 'PNG speichert jedes Pixel exakt verlustfrei, während JPG feine Kameraübergänge verlustbehaftet stark verdichtet.',
      },
      {
        q: 'Kann ich mehrere Bilder gleichzeitig komprimieren?',
        a: 'Ja. Nutzen Sie den Stapel-Kompressor oder legen Sie mehrere Bilder ab und laden Sie alle gesammelt als ZIP herunter.',
      },
    ],
    workflowsHeading: 'Spezialisierte Optimierungs-Workflows',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Für Websites' },
      { href: '/compress-image-for-email', label: 'Für E-Mail' },
      { href: '/compress-product-images', label: 'Produktbilder' },
      { href: '/compress-images-for-wordpress', label: 'Für WordPress' },
      { href: '/compress-images-for-shopify', label: 'Für Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'Für WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'Social Media' },
      { href: '/compress-image-without-losing-quality', label: 'Qualität bewahren' },
      { href: '/compress-image-without-uploading', label: '100% Lokal & Privat' },
      { href: '/image-optimizer', label: 'Web-Optimierer' },
    ],
  },

  ja: {
    title: 'ImageCompressPlus – 画像を指定したKB・MBサイズにオンライン圧縮',
    description:
      'ブラウザ完結の無料画像圧縮ツール。JPG・JPEG・PNG・WebPをサーバー送信なしで指定KB/MBサイズへ正確に軽量化し、前後比較もできます。',
    softwareName: 'ImageCompressPlus オンライン画像圧縮ツール',
    eyebrow: 'ブラウザ完結 · サーバー送信なし · 透かしなし',
    h1: '画像をサーバーに送らず正確なKB・MBに圧縮',
    subtitle:
      'JPG・JPEG・PNG・WebPを指定したファイルサイズまでブラウザ内だけで安全に圧縮。明快な品質フィードバック、一括ZIP保存、前後比較スライダーに対応しています。',
    targetSizePagesLabel: '目標サイズ別ツール:',
    benefits: [
      {
        title: '正確なサイズ指定',
        desc: '20KB・50KB・100KB・1MBまたは自由な数値を指定すると、制限内で最も高画質なポイントを自動探索します。',
      },
      {
        title: '100%ローカルで安全',
        desc: '画像アップロードAPIを一切使いません。証明書、署名、機密画像も端末メモリ外に出ません。',
      },
      {
        title: '正直な品質レポート',
        desc: '目標達成・近似達成・画質維持限界を明確に表示し、無理な劣化や偽装表示を行いません。',
      },
      {
        title: '完全無料・登録不要',
        desc: 'アカウント登録・回数制限・透かしなし。単体圧縮から大量画像のZIP書き出しまで無料です。',
      },
    ],
    howToHeading: '画像を正確なファイルサイズへ圧縮する手順',
    howToIntro:
      '圧縮率を手探りで試して容量を確認し直す手間を省き、ブラウザエンジンが目標バイト数へ自動で収束させます。',
    howToCta: '画質手動調整モードを見る',
    steps: [
      {
        tag: '01. 画像を選択',
        title: 'JPG・PNG・WebPをドロップ',
        desc: '1枚でも複数枚でも投入可能。マジックバイト検証で正しい画像形式を即座に判定します。',
      },
      {
        tag: '02. KB / MBを設定',
        title: 'プリセットまたは任意サイズを指定',
        desc: '全体共通（例：100 KB）だけでなく、画像ごとに異なる目標KBも設定できます。',
      },
      {
        tag: '03. 反復探索処理',
        title: '最適な画質探索と自動縮小',
        desc: 'Web Workerが画質を二分探索し、極小サイズが必要な場合のみ段階的に解像度を調整します。',
      },
      {
        tag: '04. 比較して保存',
        title: '前後比較とZIP一括保存',
        desc: 'スライダーで劣化がないか確認し、1枚ずつまたはZIP形式でローカル保存します。',
      },
    ],
    formatsHeading: '対応フォーマットと形式別圧縮',
    formatsSubheading:
      'ユーザーに無断で画像形式を変換しません。各形式に最適化されたブラウザ処理を行います。',
    supportedBadge: '対応',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'JPG圧縮',
        desc: '写真や申請書類向けの反復非可逆最適化。容量制限のある提出フォームに最適です。',
      },
      {
        href: '/compress-jpeg',
        title: 'JPEG圧縮',
        desc: '.jpeg拡張子に完全対応し、撮影時のEXIF情報も自動で削除します。',
      },
      {
        href: '/compress-png',
        title: 'PNG圧縮',
        desc: '透過情報を保ったままパレット最適化と段階リサイズで容量を削減します。',
      },
      {
        href: '/compress-webp',
        title: 'WebP圧縮',
        desc: 'JPG比25%〜35%軽量な次世代Web形式。透過対応でサイト表示速度を改善します。',
      },
    ],
    formatsNote:
      '拡張フォーマット対応：SVG XMLの最適化、AVIFエンコード（非対応時はWebPフォールバック）、非圧縮BMP変換、静止1フレームGIF変換もブラウザ上でローカル処理できます。複数フレームのアニメGIFやPC版HEIC・TIFFには正直な変換案内を表示します。',
    batchTitle: '複数画像の一括圧縮・ZIPダウンロード',
    batchDesc:
      '商品写真20枚や複数の提出書類をまとめて軽量化したい場合も、キューに追加して一括処理し、ブラウザ内で生成したZIPで保存できます。',
    batchCta: '一括圧縮ツールを開く',
    resizerTitle: '画像リサイズ・ピクセル変更ツール',
    resizerDesc:
      '縦横比を固定したままピクセル単位または倍率（%）でリサイズし、JPG/WebP圧縮も同時に適用できます。',
    resizerCta: '画像リサイズを開く',
    referenceHeading: '画像フォーマット別・技術比較表',
    referenceSubheading:
      '圧縮前にJPG・可逆PNG・WebPの特性と推奨Web容量を比較できます。',
    tableHeaders: ['形式', '圧縮方式', '透過対応', '推奨用途', 'Web推奨サイズ目安'],
    tableRows: [
      ['JPG / JPEG', '非可逆 (DCT)', 'なし', '写真、証明写真、Web申請、メール添付', '50 KB – 250 KB'],
      ['PNG', '可逆 (DEFLATE)', 'あり', 'ロゴ、画面キャプチャ、文字入り図版', '40 KB – 300 KB'],
      ['WebP', '非可逆・可逆', 'あり', 'Webサイト、WordPress、Shopify、Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'よくある質問',
    faqs: [
      {
        q: '画像圧縮とは何ですか？',
        a: '画像圧縮とは、重複パターンの整理（可逆）や人の目に識別しにくい色情報の削減（非可逆）によって画像のバイト容量を減らし、アップロードやページ表示を高速化する処理です。',
      },
      {
        q: '画像を50KBや100KBに圧縮するには？',
        a: '上の圧縮エリアに画像をドロップして「50 KB」または「100 KB」を選択し、「画像を圧縮」をクリックするだけで自動調整されます。',
      },
      {
        q: 'サーバーへ画像は送信されますか？',
        a: 'いいえ。HTML5 CanvasとWeb Workerを使って100%お使いのブラウザ内だけで処理されるため、画像データが外部サーバーに送信されることはありません。',
      },
      {
        q: '圧縮すると必ず解像度（縦横ピクセル）も小さくなりますか？',
        a: 'いいえ。品質調整のみで目標KBに収まる場合は元のピクセル解像度をそのまま維持します。超大容量写真を20KBにする等、物理的に必要な場合のみ段階縮小します。',
      },
      {
        q: 'なぜPNGはJPGよりファイルサイズが大きいのですか？',
        a: 'PNGは全ピクセルを完全再現する可逆圧縮であるため、写真のような複雑なグラデーションでは容量が大きくなります。WebPやJPGに変換すると60%〜85%削減できることが一般的です。',
      },
      {
        q: '複数の画像をまとめて圧縮できますか？',
        a: 'はい。一括画像圧縮ページまたは上のドロップ欄に複数枚を入れると並列処理し、1つのZIPファイルとしてまとめて保存できます。',
      },
    ],
    workflowsHeading: '用途別画像最適化ワークフロー',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Webサイト高速化' },
      { href: '/compress-image-for-email', label: 'メール添付用' },
      { href: '/compress-product-images', label: 'EC商品画像' },
      { href: '/compress-images-for-wordpress', label: 'WordPress用' },
      { href: '/compress-images-for-shopify', label: 'Shopify用' },
      { href: '/compress-images-for-woocommerce', label: 'WooCommerce用' },
      { href: '/compress-images-for-social-media', label: 'SNS投稿用' },
      { href: '/compress-image-without-losing-quality', label: '高画質維持' },
      { href: '/compress-image-without-uploading', label: '完全ローカル処理' },
      { href: '/image-optimizer', label: 'Web最適化' },
    ],
  },

  'zh-cn': {
    title: 'ImageCompressPlus – 在线将图片精准压缩到指定 KB 或 MB',
    description:
      '免费本地浏览器图片压缩工具。无需上传服务器，直接将 JPG、JPEG、PNG 和 WebP 精准压缩到指定 KB 或 MB 大小，支持批量 ZIP 打包与画质对比。',
    softwareName: 'ImageCompressPlus 在线图片压缩器',
    eyebrow: '100% 浏览器本地处理 · 无需上传服务器 · 无水印',
    h1: '无需上传即可将图片压缩到指定 KB 或 MB',
    subtitle:
      '直接在浏览器中将 JPG、JPEG、PNG 和 WebP 图片缩小到准确的目标文件体积。支持画质透明反馈、批量 ZIP 下载与即时前后对比。',
    targetSizePagesLabel: '按目标体积压缩页面：',
    benefits: [
      {
        title: '精确控制目标大小',
        desc: '选择 20KB、50KB、100KB、1MB 或输入任意大小，迭代算法在预算内保留最高清晰度。',
      },
      {
        title: '100% 本地隐私安全',
        desc: '无任何后台上传接口。身份证件、签名照与商业素材全程只留在您的设备内存中。',
      },
      {
        title: '真实透明的结果反馈',
        desc: '清晰提示目标体积是否已达成、接近达成或需配合缩放尺寸，绝不虚标压缩结果。',
      },
      {
        title: '免费且免注册',
        desc: '无需登录账号、无每日次数限制、无水印，单张或批量打包压缩完全免费。',
      },
    ],
    howToHeading: '如何将图片精准压缩到指定大小',
    howToIntro:
      '无需反复猜测画质百分比并手动检查属性，让浏览器引擎自动逼近您的字节上限。',
    howToCta: '体验手动调节画质模式',
    steps: [
      {
        tag: '01. 选择图片',
        title: '拖入 JPG、PNG 或 WebP',
        desc: '支持单图或批量导入，通过文件头字节校验在本地实时识别真实格式。',
      },
      {
        tag: '02. 设定 KB / MB',
        title: '选择预设或自定义体积',
        desc: '可统一设置 100 KB 等限制，也可为队列中的每张图片单独设定不同大小。',
      },
      {
        tag: '03. 迭代搜索',
        title: '智能画质二分法与缩放',
        desc: 'Web Worker 后台线程优先通过画质逼近目标，仅在必要时渐进缩放像素尺寸。',
      },
      {
        tag: '04. 对比与保存',
        title: '预览画质并下载 ZIP',
        desc: '使用前后滑块对比清晰度，查看节省字节数，单张保存或一键打包下载 ZIP。',
      },
    ],
    formatsHeading: '支持的图片格式与专属压缩机制',
    formatsSubheading:
      '我们从不暗中静默转换格式，每种受支持的图片格式均遵循专属编码策略。',
    supportedBadge: '已支持',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'JPG 压缩器',
        desc: '迭代有损画质微调，适合数码照片、证件照及严格限制大小的报名表单。',
      },
      {
        href: '/compress-jpeg',
        title: 'JPEG 压缩器',
        desc: '完整兼容 .jpeg 文件编码并自动剥离相机 EXIF 位置与隐私元数据。',
      },
      {
        href: '/compress-png',
        title: 'PNG 压缩器',
        desc: '保留 Alpha 透明通道，支持调色板色彩优化与智能尺寸缩放。',
      },
      {
        href: '/compress-webp',
        title: 'WebP 压缩器',
        desc: '现代网页主力格式，体积通常比 JPG 小 25%–35%，同时支持透明背景。',
      },
    ],
    formatsNote:
      '更多格式支持：SVG XML 精简、AVIF 编码（不支持时回退 WebP）、未压缩 BMP 转换与静态单帧 GIF 转换同样在本地浏览器运行；多帧动态 GIF、桌面端 HEIC 与 TIFF 会给出明确转换提示。',
    batchTitle: '批量图片压缩与本地 ZIP 导出',
    batchDesc:
      '需要一次优化 20 张商品图或多份证件照片？批量加入队列，统一或分别设置 KB 目标后在浏览器中直接生成 ZIP 压缩包下载。',
    batchCta: '打开批量压缩工具',
    resizerTitle: '独立图片尺寸调整工具',
    resizerDesc:
      '按精确像素宽高、百分比或常见网页尺寸调整 JPG、PNG、WebP 图片，支持锁定宽高比与同步压缩。',
    resizerCta: '打开调整尺寸工具',
    referenceHeading: '图片格式与压缩参考对比',
    referenceSubheading:
      '快速了解有损 JPG、无损 PNG 与现代 WebP 的区别，为不同场景选择最优方案。',
    tableHeaders: ['格式', '压缩方式', '透明背景', '推荐用途', '网页推荐体积'],
    tableRows: [
      ['JPG / JPEG', '有损 (DCT)', '不支持', '相机照片、报名考试表单、邮件附件', '50 KB – 250 KB'],
      ['PNG', '无损 (DEFLATE)', '支持', 'Logo、界面截图、清晰文字图表', '40 KB – 300 KB'],
      ['WebP', '有损与无损', '支持', '网站建设、WordPress、Shopify、Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: '常见问题解答',
    faqs: [
      {
        q: '什么是图片压缩？',
        a: '图片压缩通过消除冗余像素规律（无损）或人眼难以察觉的细微色彩波动（有损）来缩小图像文件字节数，从而加快上传与网页加载速度。',
      },
      {
        q: '如何把图片压缩到 50KB 或 100KB？',
        a: '将图片拖入上方压缩框，点选 50 KB 或 100 KB（或输入任意 KB/MB 数值），点击开始压缩即可自动完成。',
      },
      {
        q: '图片会上传到你们的服务器吗？',
        a: '不会。ImageCompressPlus 基于 HTML5 Canvas、OffscreenCanvas 与 Web Workers 在您本地浏览器完成 100% 计算，文件绝不离开您的设备。',
      },
      {
        q: '压缩一定会降低图片分辨率吗？',
        a: '不一定。若仅调整压缩画质就能达到目标 KB，原始宽高像素将完全保留；只有极小体积限制（如将 4000px 大图压到 20KB）时才会启用智能缩放。',
      },
      {
        q: '为什么 PNG 图片往往比 JPG 大很多？',
        a: 'PNG 采用无损压缩以保留每个像素细节和透明通道，对照片而言体积较大。将照片类 PNG 转为 WebP 或 JPG 通常可缩小 60%–85%。',
      },
      {
        q: '可以同时批量压缩多张图片吗？',
        a: '可以。前往批量压缩页面或直接多选文件拖入，可为每张图片设置不同体积并打包成一个 ZIP 下载。',
      },
    ],
    workflowsHeading: '专项图片优化场景',
    workflowLinks: [
      { href: '/compress-image-for-website', label: '网站加载优化' },
      { href: '/compress-image-for-email', label: '邮件附件压缩' },
      { href: '/compress-product-images', label: '电商商品图' },
      { href: '/compress-images-for-wordpress', label: 'WordPress 专用' },
      { href: '/compress-images-for-shopify', label: 'Shopify 商店' },
      { href: '/compress-images-for-woocommerce', label: 'WooCommerce' },
      { href: '/compress-images-for-social-media', label: '社交媒体图片' },
      { href: '/compress-image-without-losing-quality', label: '保持高清晰度' },
      { href: '/compress-image-without-uploading', label: '100% 本地隐私' },
      { href: '/image-optimizer', label: '网页优化器' },
    ],
  },

  hi: {
    title: 'फ्री इमेज कंप्रेसर – फोटो KB में बदलें | ImageCompressPlus',
    description:
      'इस free image compressor से सीधे ब्राउज़र में ऑनलाइन इमेज कंप्रेस करें (image compress online)। बिना सर्वर अपलोड JPG, PNG और WebP को सही KB/MB में बदलें।',
    softwareName: 'ImageCompressPlus फ्री इमेज कंप्रेसर',
    eyebrow: 'फ्री इमेज कंप्रेसर · 100% ब्राउज़र प्रोसेसिंग · बिना वॉटरमार्क',
    h1: 'फ्री इमेज कंप्रेसर – बिना अपलोड इमेज KB में कम करें',
    subtitle:
      'इस free image compressor के ज़रिए सीधे अपने ब्राउज़र में JPG, JPEG, PNG और WebP को तय KB या MB लक्ष्य तक कंप्रेस करें। ऑनलाइन इमेज कंप्रेस करें और स्पष्ट Before/After प्रीव्यू, ईमानदार क्वालिटी स्टेटस तथा बैच ZIP डाउनलोड पाएं।',
    targetSizePagesLabel: 'टारगेट साइज पेज:',
    benefits: [
      {
        title: 'सटीक टारगेट साइज',
        desc: '20KB, 50KB, 100KB, 1MB या कोई भी कस्टम मान चुनें। हमारा बाइनरी इंजन सीमित साइज में सबसे साफ क्वालिटी ढूंढता है।',
      },
      {
        title: '100% प्राइवेट और सुरक्षित',
        desc: 'कोई बैकएंड अपलोड API नहीं। आपके दस्तावेज़, हस्ताक्षर, पासपोर्ट फोटो और निजी फाइलें कभी आपके डिवाइस से बाहर नहीं जातीं।',
      },
      {
        title: 'ईमानदार क्वालिटी फीडबैक',
        desc: 'हम साफ बताते हैं कि टारगेट पूरा हुआ, करीब पहुंचा या डाइमेंशन स्केलिंग की जरूरत पड़ी—कोई झूठे दावे नहीं।',
      },
      {
        title: 'मुफ़्त और बिना रजिस्ट्रेशन',
        desc: 'कोई अकाउंट नहीं, कोई दैनिक अपलोड सीमा नहीं और कोई वॉटरमार्क नहीं। एक या अनेक फाइलें मुफ़्त में प्रोसेस करें।',
      },
    ],
    targetGridHeading: 'अपना टारगेट साइज चुनें (KB या MB)',
    targetGridSubtitle:
      'सरकारी परीक्षा फॉर्म, वीज़ा अपलोड या तेज़ वेबसाइट पेजों के लिए सीधे प्री-सेट KB व MB टूल खोलें।',
    targetGridCta: 'फोटो का साइज KB में कम करने वाला पेज खोलें',
    targetSizeCards: [
      { kb: 10, label: '10 KB', note: 'छोटे हस्ताक्षर, मुहर और प्रोफ़ाइल आइकन' },
      { kb: 20, label: '20 KB', note: 'परीक्षा फॉर्म के पासपोर्ट फोटो व साइन' },
      { kb: 25, label: '25 KB', note: 'सख्त भर्ती व सदस्यता आईडी कार्ड' },
      { kb: 30, label: '30 KB', note: 'KYC सत्यापन और पोर्टल प्रोफ़ाइल फोटो' },
      { kb: 40, label: '40 KB', note: 'जॉब पोर्टल और वेब थंबनेल कार्ड' },
      { kb: 50, label: '50 KB', note: 'UPSC, SSC, वीज़ा, रिज्यूमे और पेन/आधार फोटो' },
      { kb: 75, label: '75 KB', note: 'ईमेल बैनर और प्रोडक्ट लिस्टिंग स्वैच' },
      { kb: 100, label: '100 KB', note: 'ब्लॉग हेडर, WordPress व 100 KB फॉर्म अपलोड' },
      { kb: 150, label: '150 KB', note: 'Open Graph बैनर व कैटलॉग डिटेल फोटो' },
      { kb: 200, label: '200 KB', note: 'ई-कॉमर्स ज़ूम फोटो व साफ A4 दस्तावेज़ स्कैन' },
      { kb: 300, label: '300 KB', note: 'वाइडस्क्रीन डेस्कटॉप बैनर व प्रॉपर्टी स्कैन' },
      { kb: 500, label: '500 KB', note: 'DSLR आर्काइव, पोर्टफोलियो और इंश्योरेंस प्रूफ' },
      { kb: 1024, label: '1 MB', note: '10 MB+ कैमरा फाइलें हाई रिज़ॉल्यूशन में 1 MB तक' },
    ],
    howToHeading: 'ऑनलाइन इमेज कंप्रेस करें: सटीक KB आकार पाने की विधि',
    howToIntro:
      'बार-बार क्वालिटी प्रतिशत का अंदाजा लगाने के बजाय, हमारे फ्री इमेज कंप्रेसर के ब्राउज़र इंजन को अपने आप सही KB सीमा तक पहुंचने दें।',
    howToCta: 'मैन्युअल क्वालिटी कंट्रोल देखें',
    steps: [
      {
        tag: '01. इमेज चुनें',
        title: 'JPG, PNG या WebP ड्रॉप करें',
        desc: 'एक फोटो या पूरा बैच डालें। मैजिक-बाइट जांच तुरंत असली फाइल फॉर्मेट की पुष्टि करती है।',
      },
      {
        tag: '02. KB / MB तय करें',
        title: 'प्रीसेट या कस्टम साइज चुनें',
        desc: 'सभी के लिए एक सीमा (जैसे 50 KB या 100 KB) रखें या कतार में हर फोटो के लिए अलग टारगेट सेट करें।',
      },
      {
        tag: '03. स्मार्ट खोज',
        title: 'सही क्वालिटी और स्केलिंग',
        desc: 'Web Workers पहले क्वालिटी को ऑप्टिमाइज़ करते हैं और जरूरत पड़ने पर ही पिक्सल आकार धीरे-धीरे घटाते हैं।',
      },
      {
        tag: '04. जांचें और सेव करें',
        title: 'तुलना करें व ZIP डाउनलोड करें',
        desc: 'Before/After स्लाइडर से शार्पनेस जांचें और अलग-अलग फाइल या लोकल ZIP डाउनलोड करें।',
      },
    ],
    formatsHeading: 'समर्थित फॉर्मेट और ब्राउज़र-आधारित आर्किटेक्चर',
    formatsSubheading:
      'हम आपकी जानकारी के बिना फॉर्मेट नहीं बदलते। वेब स्पीड, ट्रांसपेरेंसी या फॉर्म अपलोड के लिए सही फॉर्मेट चुनें।',
    supportedBadge: 'समर्थित',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'JPG कंप्रेसर',
        desc: 'कैमरा फोटो, पासपोर्ट और सरकारी फॉर्म पोर्टल्स के लिए सटीक लॉसी क्वालिटी ट्यूनिंग।',
      },
      {
        href: '/compress-jpeg',
        title: 'JPEG कंप्रेसर',
        desc: 'EXIF लोकेशन डेटा हटाने के साथ .jpeg फाइलों के लिए पूर्ण ISO JPEG सपोर्ट।',
      },
      {
        href: '/compress-png',
        title: 'PNG कंप्रेसर',
        desc: 'अल्फा ट्रांसपेरेंसी सुरक्षित रखते हुए कलर पैलेट ऑप्टिमाइज़ेशन और स्मार्ट स्केलिंग।',
      },
      {
        href: '/compress-webp',
        title: 'WebP कंप्रेसर',
        desc: 'JPG से 25%–35% छोटी फाइल और ट्रांसपेरेंसी सपोर्ट वाला आधुनिक वेब फॉर्मेट।',
      },
    ],
    formatsNote:
      'अतिरिक्त फॉर्मेट सपोर्ट: SVG XML ऑप्टिमाइज़ेशन, AVIF एन्कोडिंग (WebP फॉलबैक सहित), BMP कन्वर्ज़न और स्टैटिक सिंगल-फ्रेम GIF ब्राउज़र में लोकल चलते हैं। एनिमेटेड GIF, डेस्कटॉप HEIC और TIFF के लिए स्पष्ट गाइड दिखाया जाता है।',
    batchTitle: 'ZIP एक्सपोर्ट के साथ बल्क इमेज कम्प्रेशन',
    batchDesc:
      'एक साथ 20 प्रोडक्ट फोटो या परीक्षा फॉर्म दस्तावेज़ छोटे करने हैं? सभी को कतार में डालें, अलग-अलग KB लक्ष्य दें और एक ही ZIP फाइल डाउनलोड करें।',
    batchCta: 'बल्क कंप्रेसर खोलें',
    resizerTitle: 'समर्पित इमेज रीसाइज़र टूल',
    resizerDesc:
      'आस्पेक्ट रेशियो लॉक रखते हुए पिक्सल चौड़ाई-ऊंचाई या प्रतिशत से JPG, PNG और WebP का आकार बदलें और image compress online के साथ संयोजित करें।',
    resizerCta: 'इमेज रीसाइज़र खोलें',
    architectureHeading: 'ब्राउज़र कम्प्रेशन बनाम सर्वर टूल्स और गोपनीयता',
    architectureParagraphs: [
      'इंटरनेट पर अधिकांश इमेज टूल्स पहले आपकी तस्वीर को किसी दूरस्थ क्लाउड सर्वर पर अपलोड करते हैं। आधार कार्ड, पैन कार्ड, पासपोर्ट फोटो या कंपनी के दस्तावेज़ बाहर भेजना जोखिम भरा हो सकता है और धीमे नेटवर्क में समय भी बर्बाद होता है।',
      'ImageCompressPlus पूरी तरह आपके अपने ब्राउज़र की मेमोरी में HTML5 Canvas व Web Workers से काम करता है और आउटपुट से GPS लोकेशन व कैमरा EXIF मेटाडेटा भी अपने आप हटा देता है।',
    ],
    referenceHeading: 'इमेज कम्प्रेशन संदर्भ गाइड',
    referenceSubheading:
      'कंप्रेस करने से पहले JPG, लॉसलेस PNG और आधुनिक WebP में अंतर समझने के लिए त्वरित तुलना।',
    tableHeaders: ['फॉर्मेट', 'कम्प्रेशन', 'ट्रांसपेरेंसी', 'सर्वोत्तम उपयोग', 'सामान्य वेब साइज'],
    tableRows: [
      ['JPG / JPEG', 'लॉसी (DCT)', 'नहीं', 'फोटो, सरकारी पोर्टल, परीक्षा फॉर्म, ईमेल', '50 KB – 250 KB'],
      ['PNG', 'लॉसलेस (DEFLATE)', 'हाँ', 'लोगो, स्क्रीनशॉट, स्पष्ट टेक्स्ट ग्राफिक्स', '40 KB – 300 KB'],
      ['WebP', 'लॉसी व लॉसलेस', 'हाँ', 'वेबसाइट्स, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      {
        q: 'इमेज कम्प्रेशन क्या होता है?',
        a: 'इमेज कम्प्रेशन डिजिटल इमेज के अनावश्यक डेटा को हटाकर उसका फाइल साइज (KB/MB) कम करने की प्रक्रिया है, जिससे वेबसाइट तेज़ खुलती है और पोर्टल पर अपलोड आसान होता है।',
      },
      {
        q: 'image compress online करके किसी इमेज को 50KB या 100KB कैसे करें?',
        a: 'ऊपर दिए गए टूल में इमेज ड्रॉप करें, 50 KB या 100 KB चुनें (या कस्टम नंबर डालें) और कंप्रेस बटन दबाएं। हमारा ब्राउज़र इंजन अपने आप सही क्वालिटी ढूंढ लेगा।',
      },
      {
        q: 'क्या इस free image compressor में मेरी फोटो सर्वर पर अपलोड होती है?',
        a: 'नहीं। ImageCompressPlus आपके ब्राउज़र में HTML5 Canvas और Web Workers से 100% लोकल काम करता है। आपकी फोटो कभी डिवाइस से बाहर नहीं जाती।',
      },
      {
        q: 'क्या कम्प्रेशन से फोटो का रिज़ॉल्यूशन कम हो जाता है?',
        a: 'केवल जरूरत पड़ने पर। अगर केवल क्वालिटी कम करने से टारगेट KB मिल जाए तो असली पिक्सल आकार सुरक्षित रहता है।',
      },
      {
        q: 'PNG फाइल JPG से बड़ी क्यों होती है?',
        a: 'PNG लॉसलेस फॉर्मेट है जो हर पिक्सल को हूबहू सहेजता है। फोटो जैसी PNG को WebP या JPG में बदलने से साइज 60%–85% तक घट सकता है।',
      },
      {
        q: 'क्या मैं एक साथ कई फोटो कंप्रेस करके ZIP डाउनलोड कर सकता हूँ?',
        a: 'हाँ। बल्क इमेज कंप्रेसर में कई इमेज एक साथ डालें और परिणाम को एक ZIP फाइल में डाउनलोड करें।',
      },
      {
        q: 'क्या इसमें कोई वॉटरमार्क, साइन-अप या दैनिक सीमा है?',
        a: 'बिल्कुल नहीं। सभी डाउनलोड बिना वॉटरमार्क, बिना लॉगिन और बिना किसी दैनिक संख्या सीमा के बिल्कुल मुफ़्त हैं।',
      },
      {
        q: 'क्या यह कंप्यूटर, लैपटॉप और मोबाइल फ़ोन पर चलता है?',
        a: 'हाँ। यह Chrome, Safari, Edge और Firefox में बिना कोई ऐप इंस्टॉल किए आसानी से काम करता है।',
      },
    ],
    workflowsHeading: 'विशेष उपयोग वर्कफ़्लो',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'वेबसाइट के लिए' },
      { href: '/compress-image-for-email', label: 'ईमेल के लिए' },
      { href: '/compress-product-images', label: 'प्रोडक्ट इमेज' },
      { href: '/compress-images-for-wordpress', label: 'WordPress के लिए' },
      { href: '/compress-images-for-shopify', label: 'Shopify के लिए' },
      { href: '/compress-images-for-woocommerce', label: 'WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'सोशल मीडिया' },
      { href: '/compress-image-without-losing-quality', label: 'क्वालिटी बचाएं' },
      { href: '/compress-image-without-uploading', label: '100% लोकल प्राइवेसी' },
      { href: '/image-optimizer', label: 'वेब ऑप्टिमाइज़र' },
    ],
  },

  ar: {
    title: 'ImageCompressPlus – ضغط الصور إلى حجم محدد بالكيلوبايت أو الميجابايت أونلاين',
    description:
      'أداة مجانية لضغط الصور داخل المتصفح. قلّص حجم JPG وJPEG وPNG وWebP إلى حجم محدد بالكيلوبايت أو الميجابايت دون رفع أي ملفات للخوادم.',
    softwareName: 'ImageCompressPlus ضاغط الصور أونلاين',
    eyebrow: 'معالجة داخل المتصفح فقط · بدون رفع للخادم · بدون علامة مائية',
    h1: 'اضغط الصور إلى حجم دقيق بالكيلوبايت أو الميجابايت دون رفعها',
    subtitle:
      'قلّص ملفات JPG وJPEG وPNG وWebP إلى حجم محدد مباشرة داخل متصفحك. تقييم شفاف للجودة، تنزيل دفعة واحدة بصيغة ZIP، ومعاينة فورية قبل وبعد الضغط.',
    targetSizePagesLabel: 'صفحات الأحجام المستهدفة:',
    benefits: [
      {
        title: 'دقة الحجم المستهدف',
        desc: 'اختر 20KB أو 50KB أو 100KB أو 1MB أو أي حجم مخصص، وسيبحث المحرك عن أعلى وضوح ضمن الحد المطلوب.',
      },
      {
        title: 'خصوصية 100% محلية',
        desc: 'لا توجد واجهات رفع سحابية. صور الهوية والتوقيعات والمستندات تبقى داخل ذاكرة متصفحك فقط.',
      },
      {
        title: 'شفافية تامة في النتائج',
        desc: 'نوضح لك بدقة هل تحقق الحجم المستهدف أم تم تقريبه أو هل يحتاج تصغير الأبعاد للحفاظ على الوضوح.',
      },
      {
        title: 'مجاني وبدون تسجيل',
        desc: 'بدون إنشاء حساب أو قيود يومية أو علامات مائية. عالج صورة واحدة أو عشرات الصور في ملف ZIP مجانًا.',
      },
    ],
    howToHeading: 'كيفية ضغط الصور إلى حجم ملف محدد',
    howToIntro:
      'بدلًا من تخمين نسبة الجودة يدويًا وتجربتها مرارًا، دع محرك المتصفح يصل تلقائيًا إلى الميزانية الدقيقة بالكيلوبايت.',
    howToCta: 'استكشاف التحكم اليدوي بالجودة',
    steps: [
      {
        tag: '01. اختر الصور',
        title: 'أفلت ملفات JPG أو PNG أو WebP',
        desc: 'أضف صورة واحدة أو دفعة كاملة. يتحقق المتصفح فورًا من نوع الملف الحقيقي محليًا.',
      },
      {
        tag: '02. حدد KB أو MB',
        title: 'اختر حجمًا جاهزًا أو مخصصًا',
        desc: 'استخدم حدًا عامًا مثل 100 KB أو خصص حجمًا مختلفًا لكل صورة داخل القائمة.',
      },
      {
        tag: '03. بحث تكراري ذكي',
        title: 'توازن الجودة والأبعاد',
        desc: 'تختبر خيوط Web Workers مستويات الجودة أولًا ولا تصغّر الأبعاد إلا عند الضرورة القصوى.',
      },
      {
        tag: '04. قارن واحفظ',
        title: 'معاينة وتنزيل ZIP',
        desc: 'افحص منزلق المقارنة قبل وبعد الضغط، وتابع المساحة الموفرة، ثم نزّل الصور منفردة أو كملف ZIP.',
      },
    ],
    formatsHeading: 'الصيغ المدعومة وضغط كل صيغة باحترافية',
    formatsSubheading:
      'لا نحول صيغة ملفاتك خفيةً أبدًا. كل صيغة مدعومة تُعالج بقواعد ترميز مخصصة داخل المتصفح.',
    supportedBadge: 'مدعومة',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'ضاغط JPG',
        desc: 'ضبط تكراري ذكي مثالي لصور الكاميرا والصور الشخصية وبوابات التقديم الصارمة.',
      },
      {
        href: '/compress-jpeg',
        title: 'ضاغط JPEG',
        desc: 'دعم كامل لمعيار JPEG لملفات .jpeg مع إزالة بيانات EXIF تلقائيًا.',
      },
      {
        href: '/compress-png',
        title: 'ضاغط PNG',
        desc: 'ضغط يحافظ على الخلفية الشفافة مع تحسين لوحة الألوان وتغيير الأبعاد عند اللزوم.',
      },
      {
        href: '/compress-webp',
        title: 'ضاغط WebP',
        desc: 'صيغة ويب حديثة أصغر بنسبة 25%–35% من JPG مع دعم كامل للشفافية.',
      },
    ],
    formatsNote:
      'دعم إضافي للصيغ: تحسين SVG XML، وترميز AVIF (مع بديل WebP)، وتحويل BMP غير المضغوط وGIF الثابت بإطار واحد تعمل محليًا أيضًا. أما GIF المتحرك وHEIC على سطح المكتب وTIFF فتظهر لها إرشادات تحويل واضحة.',
    batchTitle: 'ضغط الصور الجماعي مع تصدير ZIP',
    batchDesc:
      'هل تحتاج لتجهيز 20 صورة منتج أو عدة مستندات دفعة واحدة؟ أضفها معًا وحدد حجمًا موحدًا أو فرديًا ثم نزّلها في ملف ZIP واحد محلي.',
    batchCta: 'فتح الضاغط الجماعي',
    resizerTitle: 'أداة تغيير أبعاد الصور بدقة',
    resizerDesc:
      'غيّر عرض الصور وارتفاعها بالبكسل أو النسبة المئوية مع قفل نسبة العرض إلى الارتفاع ودمج الضغط.',
    resizerCta: 'فتح أداة تغيير الأبعاد',
    referenceHeading: 'دليل المقارنة التقنية لصيغ الصور',
    referenceSubheading:
      'مقارنة سريعة تساعدك على الاختيار بين JPG وPNG وWebP قبل البدء بالضغط.',
    tableHeaders: ['الصيغة', 'نوع الضغط', 'الشفافية', 'الاستخدام الموصى به', 'الحجم المعتاد للويب'],
    tableRows: [
      ['JPG / JPEG', 'بفقدان طفيف (DCT)', 'لا', 'الصور الفوتوغرافية، النماذج الرسمية، البريد', '50 KB – 250 KB'],
      ['PNG', 'بدون فقدان (DEFLATE)', 'نعم', 'الشعارات، لقطات الشاشة، النصوص الدقيقة', '40 KB – 300 KB'],
      ['WebP', 'بفقدان أو بدونه', 'نعم', 'المواقع، WordPress، Shopify، Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'ما هو ضغط الصور؟',
        a: 'ضغط الصور هو تقليل حجم الملف بالبايت عبر إزالة الأنماط المتكررة أو الفروقات اللونية الدقيقة غير المرئية بالعين المجردة لتسريع المواقع وسهولة الرفع والمشاركة.',
      },
      {
        q: 'كيف أضغط صورة إلى 50KB أو 100KB؟',
        a: 'أفلت صورتك في الأداة أعلاه واختر 50 KB أو 100 KB (أو اكتب أي رقم مخصص) ثم اضغط على ضغط الصورة للوصول للحجم تلقائيًا.',
      },
      {
        q: 'هل تُرفع صوري إلى خادم خارجي؟',
        a: 'لا. يعالج ImageCompressPlus جميع الملفات 100% محليًا داخل متصفحك باستخدام HTML5 Canvas وWeb Workers دون إرسال أي بيانات.',
      },
      {
        q: 'هل يؤدي الضغط إلى تقليل الدقة بالبكسل دائمًا؟',
        a: 'ليس بالضرورة. إذا أمكن بلوغ الحجم المطلوب بتعديل الجودة فقط تبقى الأبعاد الأصلية كما هي، ولا يُفعّل التصغير إلا عند الأحجام الصغيرة جدًا.',
      },
      {
        q: 'لماذا يكون ملف PNG أكبر من JPG عادةً؟',
        a: 'لأن PNG يحفظ كل بكسل بدقة تامة دون فقدان مع دعم الشفافية، بينما صُمم JPG لضغط الصور الفوتوغرافية بكفاءة عالية.',
      },
      {
        q: 'هل يمكنني ضغط عدة صور دفعة واحدة؟',
        a: 'نعم. استخدم صفحة الضغط الجماعي أو أسقط عدة صور معًا ثم نزّل جميع النتائج في أرشيف ZIP واحد.',
      },
    ],
    workflowsHeading: 'مسارات تحسين متخصصة',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'لمواقع الويب' },
      { href: '/compress-image-for-email', label: 'للبريد الإلكتروني' },
      { href: '/compress-product-images', label: 'صور المنتجات' },
      { href: '/compress-images-for-wordpress', label: 'لووردبريس' },
      { href: '/compress-images-for-shopify', label: 'لشوبيفاي' },
      { href: '/compress-images-for-woocommerce', label: 'لووكومرس' },
      { href: '/compress-images-for-social-media', label: 'للتواصل الاجتماعي' },
      { href: '/compress-image-without-losing-quality', label: 'حفظ الجودة' },
      { href: '/compress-image-without-uploading', label: 'خصوصية محلية 100%' },
      { href: '/image-optimizer', label: 'محسّن الويب' },
    ],
  },

  id: {
    title: 'Kompres Gambar Gratis ke Ukuran KB – ImageCompressPlus',
    description:
      'Gunakan aplikasi kompres foto online gratis untuk kompres gambar online dan kompres foto online (JPG, PNG, WebP) ke KB tepat tanpa unggah server.',
    softwareName: 'ImageCompressPlus Kompres Gambar Gratis',
    eyebrow: 'Kompres gambar gratis di browser · Tanpa unggah server · Tanpa watermark',
    h1: 'Kompres Gambar Gratis Online – Perkecil ke Ukuran KB',
    subtitle:
      'Butuh aplikasi kompres foto online gratis untuk kompres gambar online (JPG, JPEG, PNG, dan WebP) ke batas KB tertentu? Proses murni di memori browser dengan pratinjau Sebelum/Sesudah, umpan balik kualitas transparan, dan unduhan ZIP.',
    targetSizePagesLabel: 'Halaman Ukuran Target:',
    benefits: [
      {
        title: 'Presisi Ukuran Target',
        desc: 'Pilih 20KB, 50KB, 100KB, 1MB, atau angka kustom—pencarian iteratif menemukan ketajaman terbaik dalam batas Anda.',
      },
      {
        title: '100% Privat di Perangkat',
        desc: 'Tanpa API unggah ke server. KTP, pasfoto CPNS, tanda tangan, dan aset kerja tidak pernah meninggalkan memori browser.',
      },
      {
        title: 'Informasi Kualitas Transparan',
        desc: 'Kami menampilkan dengan jelas apakah target tercapai, mendekati, atau memerlukan penyesuaian dimensi piksel.',
      },
      {
        title: 'Gratis & Tanpa Registrasi',
        desc: 'Tanpa login, tanpa kuota harian, dan tanpa watermark. Proses satu foto atau banyak file dalam satu arsip ZIP.',
      },
    ],
    targetGridHeading: 'Pilih Target Ukuran KB atau MB Anda',
    targetGridSubtitle:
      'Langsung buka alat siap pakai sesuai batas unggahan portal CPNS, beasiswa, lamaran kerja, atau optimasi website cepat.',
    targetGridCta: 'Buka pusat pengecilan ukuran KB',
    targetSizeCards: [
      { kb: 10, label: '10 KB', note: 'Tanda tangan kecil, stempel & avatar mikro' },
      { kb: 20, label: '20 KB', note: 'Pasfoto 3x4, portal ujian & beasiswa' },
      { kb: 25, label: '25 KB', note: 'Lencana anggota & kartu identitas ketat' },
      { kb: 30, label: '30 KB', note: 'Foto verifikasi KYC & kartu profil UI' },
      { kb: 40, label: '40 KB', note: 'Portal lowongan kerja & thumbnail bersih' },
      { kb: 50, label: '50 KB', note: 'Pasfoto visa, CV & portal pendaftaran resmi' },
      { kb: 75, label: '75 KB', note: 'Header buletin & foto varian produk' },
      { kb: 100, label: '100 KB', note: 'Artikel WordPress & batas 100 KB portalkerja' },
      { kb: 150, label: '150 KB', note: 'Gambar Open Graph & tampilan detail katalog' },
      { kb: 200, label: '200 KB', note: 'Zoom produk toko online & scan A4 penuh' },
      { kb: 300, label: '300 KB', note: 'Banner desktop layar lebar & berkas akta' },
      { kb: 500, label: '500 KB', note: 'Arsip DSLR, portofolio & lampiran klaim' },
      { kb: 1024, label: '1 MB', note: 'Foto kamera resolusi tinggi dipangkas dari 10 MB+' },
    ],
    howToHeading: 'Cara Kompres Foto Online ke Ukuran KB Tertentu',
    howToIntro:
      'Daripada menebak persentase kualitas berulang kali saat ingin kompres foto online, biarkan mesin browser menargetkan anggaran kilobyte Anda secara otomatis.',
    howToCta: 'Buka kontrol kualitas manual',
    steps: [
      {
        tag: '01. Pilih Gambar',
        title: 'Seret file JPG, PNG, atau WebP',
        desc: 'Masukkan satu foto atau banyak sekaligus. Validasi magic-byte memeriksa header file asli seketika.',
      },
      {
        tag: '02. Atur KB / MB',
        title: 'Pilih preset atau ukuran kustom',
        desc: 'Gunakan satu batas bersama (mis. 50 KB atau 100 KB) atau atur target berbeda untuk setiap gambar di antrean.',
      },
      {
        tag: '03. Pencarian Iteratif',
        title: 'Kualitas & skala pintar',
        desc: 'Web Worker mencari kualitas optimal lebih dulu dan hanya mengecilkan dimensi bila benar-benar perlu.',
      },
      {
        tag: '04. Cek & Simpan',
        title: 'Bandingkan & Unduh ZIP',
        desc: 'Periksa slider Sebelum/Sesudah, lihat penghematan byte, lalu unduh satuan atau sebagai arsip ZIP.',
      },
    ],
    formatsHeading: 'Format yang Didukung & Arsitektur Lokal Browser',
    formatsSubheading:
      'Kami tidak pernah mengubah format gambar secara diam-diam. Setiap format memakai aturan enkoding browser yang paling efisien.',
    supportedBadge: 'Didukung',
    formatCards: [
      {
        href: '/compress-jpg',
        title: 'Kompresor JPG',
        desc: 'Penyetelan kualitas lossy berulang yang ideal untuk foto kamera, pasfoto, dan portal pendaftaran.',
      },
      {
        href: '/compress-jpeg',
        title: 'Kompresor JPEG',
        desc: 'Dukungan standar ISO JPEG identik untuk file .jpeg sekaligus menghapus metadata EXIF tersembunyi.',
      },
      {
        href: '/compress-png',
        title: 'Kompresor PNG',
        desc: 'Menjaga transparansi alpha dengan opsi optimasi palet warna dan pengecilan dimensi.',
      },
      {
        href: '/compress-webp',
        title: 'Kompresor WebP',
        desc: 'Format web modern yang 25%–35% lebih ringan daripada JPG sekaligus mendukung transparansi untuk Core Web Vitals.',
      },
    ],
    formatsNote:
      'Dukungan format tambahan: optimasi XML SVG, enkoding AVIF (dengan fallback WebP), konversi BMP tanpa kompresi, serta GIF statis satu frame juga berjalan lokal di browser. GIF animasi, HEIC desktop, dan TIFF dideteksi dengan panduan konversi yang jujur.',
    batchTitle: 'Kompresi Gambar Massal dengan Ekspor ZIP',
    batchDesc:
      'Perlu mengoptimalkan 20 foto produk atau dokumen lamaran sekaligus? Masukkan ke antrean, tetapkan batas per gambar atau bersama, lalu unduh satu file ZIP lokal.',
    batchCta: 'Buka Kompresor Massal',
    resizerTitle: 'Pengubah Ukuran & Dimensi Gambar',
    resizerDesc:
      'Ubah lebar dan tinggi piksel atau skala persentase untuk JPG, PNG, dan WebP dengan kunci rasio aspek serta opsi kompresi.',
    resizerCta: 'Buka Pengubah Ukuran',
    architectureHeading: 'Kompresi Lokal di Browser vs. Layanan Unggah Cloud',
    architectureParagraphs: [
      'Saat mencari kompres gambar gratis yang cepat dan aman, banyak situs masih mewajibkan unggahan file ke server jarak jauh. Mengirimkan pindaian KTP, ijazah, atau tanda tangan digital ke server luar berisiko terhadap privasi dan melambat saat koneksi kurang stabil.',
      'Dengan memproses gambar langsung di RAM browser memakai HTML5 Canvas dan Web Workers, tidak ada satu byte pun yang dikirim ke jaringan—dan tag EXIF seperti lokasi GPS kamera otomatis terhapus demi keamanan Anda.',
    ],
    referenceHeading: 'Panduan Referensi Teknis Kompresi',
    referenceSubheading:
      'Perbandingan cepat untuk memilih antara JPG, PNG lossless, dan WebP modern sebelum mengompres.',
    tableHeaders: ['Format', 'Kompresi', 'Transparansi', 'Penggunaan Disarankan', 'Target Web Umum'],
    tableRows: [
      ['JPG / JPEG', 'Lossy (DCT)', 'Tidak', 'Foto kamera, formulir portal, lampiran email', '50 KB – 250 KB'],
      ['PNG', 'Lossless (DEFLATE)', 'Ya', 'Logo, tangkapan layar UI, teks tajam', '40 KB – 300 KB'],
      ['WebP', 'Lossy & Lossless', 'Ya', 'Website, WordPress, Shopify, Core Web Vitals', '35 KB – 180 KB'],
    ],
    faqHeading: 'Pertanyaan yang Sering Diajukan',
    faqs: [
      {
        q: 'Apa itu kompresi gambar?',
        a: 'Kompresi gambar adalah proses memperkecil ukuran byte file gambar dengan menghapus pola piksel berulang (lossless) atau detail warna halus yang tak tampak mata (lossy) agar lebih cepat diunggah dan dimuat di web.',
      },
      {
        q: 'Bagaimana cara kompres foto online ke 50KB atau 100KB?',
        a: 'Seret gambar Anda ke kotak di atas, pilih 50 KB atau 100 KB (atau isi angka sendiri), lalu klik Kompres Gambar.',
      },
      {
        q: 'Apakah aplikasi kompres foto online gratis ini mengunggah gambar ke server?',
        a: 'Tidak. ImageCompressPlus memproses 100% file secara lokal di browser Anda memakai HTML5 Canvas dan Web Workers. Tidak ada file yang keluar dari perangkat Anda.',
      },
      {
        q: 'Apakah kompresi selalu menurunkan resolusi piksel?',
        a: 'Tidak selalu. Jika pengaturan kualitas saja sudah mencapai target KB, lebar dan tinggi piksel asli tetap dipertahankan.',
      },
      {
        q: 'Mengapa ukuran file PNG lebih besar daripada JPG?',
        a: 'PNG menggunakan kompresi lossless yang menyimpan setiap nilai piksel secara presisi, sedangkan JPG membuang variasi halus pada foto sehingga jauh lebih ringkas.',
      },
      {
        q: 'Bisakah saya mengompres banyak gambar sekaligus ke ZIP?',
        a: 'Ya. Buka halaman Kompresor Massal atau seret beberapa gambar sekaligus, lalu unduh semua hasilnya dalam satu file ZIP lokal.',
      },
      {
        q: 'Apakah ada watermark, pendaftaran akun, atau batas harian?',
        a: 'Tidak ada. Setiap hasil bebas watermark, tanpa perlu daftar akun, dan tanpa batasan jumlah penggunaan harian.',
      },
      {
        q: 'Bisakah dijalankan di Windows, Mac, dan HP Android/iPhone?',
        a: 'Bisa. Cukup buka lewat browser modern seperti Chrome, Safari, Edge, atau Firefox langsung tanpa instal aplikasi.',
      },
    ],
    workflowsHeading: 'Alur Kerja Optimasi Khusus',
    workflowLinks: [
      { href: '/compress-image-for-website', label: 'Untuk Website' },
      { href: '/compress-image-for-email', label: 'Untuk Email' },
      { href: '/compress-product-images', label: 'Foto Produk' },
      { href: '/compress-images-for-wordpress', label: 'Untuk WordPress' },
      { href: '/compress-images-for-shopify', label: 'Untuk Shopify' },
      { href: '/compress-images-for-woocommerce', label: 'Untuk WooCommerce' },
      { href: '/compress-images-for-social-media', label: 'Media Sosial' },
      { href: '/compress-image-without-losing-quality', label: 'Jaga Kualitas' },
      { href: '/compress-image-without-uploading', label: 'Privasi 100% Lokal' },
      { href: '/image-optimizer', label: 'Pengoptimal Web' },
    ],
  },
};

export const TOOL_PAGES_CONTENT: Record<LocaleCode, ToolPagesContent> = {
  en: {
    compressImage: {
      breadcrumb: 'Compress Image',
      title: 'Compress Image Online — Quality & Target KB Control',
      description:
        'Compress JPG, JPEG, PNG, and WebP images online in your browser using either manual quality control or exact target KB/MB compression.',
      softwareName: 'ImageCompressPlus Image Compressor',
      h1: 'Online Image Compressor',
      intro:
        'Reduce image file size in your browser by choosing a compression quality level or setting an exact target file size in KB or MB. Zero server uploads.',
      sectionHeading: 'Target Size Mode vs. Quality Control Mode',
      sectionBody:
        'If an application portal or CMS requires a file under a strict limit like 50KB or 200KB, use Target Size mode so our iterative binary search calculates the highest possible visual quality that stays under your limit. If you simply want consistent visual fidelity across a photo gallery, switch to Quality Control at 78%–85%.',
      card1Title: 'Need under 50 KB?',
      card1Desc: 'Open the pre-configured 50 KB target compressor.',
      card2Title: 'Compressing many files?',
      card2Desc: 'Use Bulk Image Compressor with ZIP export.',
      faqs: [
        {
          q: 'Which mode should I pick: Target Size or Quality Control?',
          a: 'Use Target Size when a form or CMS requires a specific KB/MB limit; use Quality Control (78%–85%) when you want consistent visual quality across a gallery.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Bulk Image Compressor',
      title: 'Bulk Image Compressor — Compress Multiple Images & Download ZIP',
      description:
        'Batch-compress multiple JPG, PNG, and WebP images locally in your browser. Assign shared or per-image KB targets and export all results as a ZIP archive.',
      softwareName: 'ImageCompressPlus Bulk Image Compressor',
      h1: 'Bulk Image Compressor with Local ZIP Export',
      intro:
        'Drop multiple JPG, JPEG, PNG, or WebP images at once. Set one common target size or assign individual targets per image, then download everything in a single ZIP file generated inside your browser.',
      headingHint: 'Multi-file Web Worker queue',
      sectionHeading: 'How Browser-Based Batch Compression Stays Fast',
      sectionBody:
        'Processing dozens of megapixel photos sequentially on the main browser thread can freeze scrolling and buttons. ImageCompressPlus runs compression jobs inside background Web Workers with controlled concurrency (two images at a time) and releases temporary bitmap memory immediately after each file finishes.',
      bullets: [
        'Individual progress tracking and one-click cancellation mid-batch.',
        'Per-file target KB overrides when mixing thumbnails, portraits, and banners.',
        'Total original size, compressed size, and cumulative byte savings readout.',
        'Zero server uploads—large batches never wait on slow upload bandwidth.',
      ],
      faqs: [
        {
          q: 'Can I set different KB limits for each file in a batch?',
          a: 'Yes. Click "Set individual target" on any queued image row before compressing, then export every finished image in one ZIP.',
        },
      ],
    },
    imageResizer: {
      breadcrumb: 'Image Resizer',
      title: 'Online Image Resizer — Resize JPG, PNG & WebP by Pixels or %',
      description:
        'Resize JPG, JPEG, PNG, and WebP images by exact width and height, percentage, or web presets in your browser. Lock aspect ratio and combine with compression.',
      softwareName: 'ImageCompressPlus Image Resizer',
      h1: 'Online Image Resizer',
      intro:
        'Change pixel width and height, scale by percentage, lock aspect ratio, and optionally compress JPG, PNG, or WebP output—all inside your browser without uploading files.',
      sectionHeading: 'Resizing vs. Compressing: Honest Quality Trade-Offs',
      sectionBody:
        'Downscaling a 4000×3000px camera image to 1200×900px permanently discards surplus pixels, eliminating wasted payload and helping prevent Cumulative Layout Shift (CLS) when matched to explicit width and height attributes. Upscaling a small image beyond its original dimensions cannot invent new sharp detail and may look soft—always start from the highest-resolution original available.',
      card1Title: 'Target a File Size Instead?',
      card1Desc: 'Compress directly to 50KB, 100KB, or custom KB.',
      card2Title: 'Optimize for Websites',
      card2Desc: 'Strip EXIF metadata and export WebP for Core Web Vitals.',
      faqs: [
        {
          q: 'Does resizing keep the original aspect ratio?',
          a: 'Yes. With Aspect Ratio Locked enabled, entering a new width automatically updates height proportionally (and vice versa).',
        },
        {
          q: 'Why resize oversized photos before compressing to a tight KB limit?',
          a: 'Cutting excess camera pixels first lets the encoder retain much higher visual quality at 50KB–100KB instead of introducing heavy blocking artifacts across thousands of wasted pixels.',
        },
        {
          q: 'Are resized images uploaded to a server?',
          a: 'No. Canvas resampling and optional format re-encoding execute strictly inside your own browser memory.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Image Optimizer',
      title: 'Image Optimizer for Web — Reduce File Size & Keep Clarity',
      description:
        'Optimize JPG, PNG, and WebP images for websites in your browser. Strip hidden EXIF metadata, cap oversized widths, and preview Before/After clarity.',
      softwareName: 'ImageCompressPlus Web Image Optimizer',
      h1: 'Web Image Optimizer',
      intro:
        'Eliminate bloated camera metadata, downscale unnecessarily huge dimensions above 1920px, and encode at balanced 82% perceptual quality for faster page loads.',
      headingHint: 'Web Optimization Preset',
      sectionHeading: 'Lossy vs. Lossless Optimization Explained',
      sectionBody:
        'Lossless optimization strips redundant metadata headers and tightens color palettes without altering visible structure—ideal for logos and UI icons in PNG or SVG. Lossy optimization (JPG, lossy WebP, and AVIF) removes imperceptible high-frequency sensor noise, cutting hero banners and product photography by 60%–85% for measurably faster Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: 'How does Web Image Optimizer improve Core Web Vitals?',
          a: 'By capping oversized camera widths at 1920px, removing hidden EXIF tags, and encoding at balanced 82% quality or WebP, hero images load much faster for better LCP.',
        },
        {
          q: 'Should I choose WebP or AVIF for website optimization?',
          a: 'WebP works across practically every modern browser and CMS platform while saving 25%–35% over JPG. AVIF delivers even smaller photographic weights where supported, with WebP remaining the safest universal default.',
        },
        {
          q: 'Does web optimization keep transparent backgrounds?',
          a: 'Yes. Selecting WebP or keeping PNG preserves full alpha-channel transparency on product cutouts and logos.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Optimization Guides',
      title: 'Image Optimization Guides — Compression, Formats & Speed',
      description:
        'Practical technical guides covering lossy vs lossless compression, JPG vs PNG vs WebP, quality settings, batch workflows, and device compression tips.',
      h1: 'Image Optimization & Compression Guides',
      intro:
        'Clear, technically accurate explanations of how image compression works, how formats compare, and how to balance visual fidelity against strict file-size budgets.',
    },
  },

  es: {
    compressImage: {
      breadcrumb: 'Comprimir Imagen',
      title: 'Comprimir Imagen Online — Control de Calidad y Tamaño en KB',
      description:
        'Comprime imágenes JPG, JPEG, PNG y WebP online en tu navegador mediante control manual de calidad o tamaño exacto en KB/MB.',
      softwareName: 'ImageCompressPlus Compresor de Imágenes',
      h1: 'Compresor de Imágenes Online',
      intro:
        'Reduce el peso de tus imágenes en el navegador eligiendo el porcentaje de calidad o fijando un tamaño objetivo exacto en KB o MB. Cero cargas a servidores.',
      sectionHeading: 'Modo Tamaño Exacto vs. Control de Calidad',
      sectionBody:
        'Si un portal oficial o CMS exige un archivo por debajo de 50 KB o 200 KB, usa el modo Tamaño exacto para calcular automáticamente la mayor calidad posible dentro del límite. Para mantener coherencia visual en galerías, utiliza Control de calidad entre 78% y 85%.',
      card1Title: '¿Necesitas menos de 50 KB?',
      card1Desc: 'Abre el compresor preconfigurado para 50 KB.',
      card2Title: '¿Tienes muchos archivos?',
      card2Desc: 'Usa el Compresor por lotes con descarga ZIP.',
      faqs: [
        {
          q: '¿Qué modo conviene elegir: Tamaño exacto o Control de calidad?',
          a: 'Elige Tamaño exacto para formularios con límite estricto en KB/MB, y Control de calidad (78%–85%) para uniformidad visual en blogs o catálogos.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Compresor por Lotes',
      title: 'Compresor de Imágenes por Lotes ZIP – ImageCompressPlus',
      description:
        'Comprime varias imágenes JPG, PNG y WebP a la vez localmente para comprimir imágenes en masa, asignar límites en KB y descargar un ZIP privado.',
      softwareName: 'ImageCompressPlus Compresor de Imágenes por Lotes',
      h1: 'Compresor de Imágenes por Lotes con Exportación ZIP',
      intro:
        'Necesitas comprimir varias imágenes o comprimir imágenes en masa al instante sin depender de límites en la nube? Suelta carpetas completas o decenas de archivos JPG, PNG, WebP o SVG y exporta un único ZIP local.',
      headingHint: 'Cola multiarchivo en Web Workers',
      sectionHeading: 'Cómo funciona para comprimir varias fotos a la vez en el navegador',
      sectionBody:
        'Procesar decenas de fotos grandes en el hilo principal congela botones y desplazamientos. ImageCompressPlus actúa como un compresor de imágenes por lotes dedicado ejecutando dos trabajos simultáneos dentro de Web Workers en segundo plano y liberando mapas de bits temporales al concluir cada imagen.',
      extraBody:
        'Tanto si buscas comprimir varias imágenes para fichas de tienda online, entregas de clientes o copias ligeras por correo, obtienes seguimiento en vivo por archivo, comparador Antes/Después y un archivo ZIP que conserva la estructura original de subcarpetas.',
      bullets: [
        'Progreso individual por archivo y cancelación inmediata en cualquier momento.',
        'Objetivos en KB independientes al mezclar miniaturas, retratos y banners.',
        'Resumen en vivo del tamaño original, tamaño final y espacio ahorrado.',
        'Cero subidas a servidores: no dependes de la velocidad de subida de tu red.',
      ],
      formatCards: [
        {
          title: 'Reducción JPG por Lotes',
          desc: 'Comprime carpetas de cámara DSLR o móvil eliminando etiquetas EXIF pesadas para correo electrónico y portales.',
        },
        {
          title: 'Optimización PNG en Masa',
          desc: 'Reduce múltiples PNG conservando bordes nítidos UI y transparencias alfa con cuantización opcional de paleta.',
        },
        {
          title: 'Conversión WebP Masiva',
          desc: 'Transforma directorios enteros de productos en activos WebP ligeros (25%–35% menores) listos para WordPress y Shopify.',
        },
      ],
      howToHeading: 'Cómo comprimir varias imágenes paso a paso',
      howToIntro:
        'Sigue estos cuatro pasos rápidos siempre que necesites comprimir varias fotos a la vez en una descarga limpia sin instalar aplicaciones de escritorio:',
      steps: [
        {
          name: 'Suelta varias imágenes o selecciona una carpeta',
          text: 'Arrastra un lote de archivos JPG, JPEG, PNG, WebP o SVG—o pulsa Seleccionar carpeta—dentro del compresor de imágenes por lotes.',
        },
        {
          name: 'Elige un objetivo en KB común o nivel de calidad',
          text: 'Aplica un límite global (por ejemplo 100 KB o 200 KB), fija un porcentaje visual o asigna metas por imagen en la cola.',
        },
        {
          name: 'Ejecuta Web Workers en segundo plano',
          text: 'Pulsa Comprimir todo para procesar dos imágenes a la vez localmente en tu navegador sin subir archivos a servidores.',
        },
        {
          name: 'Revisa el ahorro y descarga un único ZIP',
          text: 'Comprueba el total de kilobytes ahorrados, verifica muestras en Antes/Después y descarga todo en un archivo ZIP local.',
        },
      ],
      tipText:
        'Consejo: utiliza Control de Calidad (80%–84%) cuando necesites comprimir imágenes en masa con nitidez uniforme en catálogos, o Modo Tamaño Exacto para trámites con límite estricto en KB.',
      faqHeading: 'Preguntas frecuentes sobre comprimir imágenes en masa',
      faqs: [
        {
          q: '¿Cómo comprimir varias imágenes sin subirlas a internet?',
          a: 'Suelta tus fotos o selecciona una carpeta en la zona superior. ImageCompressPlus procesa todo localmente con Web Workers y empaqueta un ZIP en tu navegador.',
        },
        {
          q: '¿Puedo asignar diferentes KB a cada imagen al comprimir varias fotos a la vez?',
          a: 'Sí. Aunque un objetivo compartido agiliza galerías uniformes, puedes pulsar "Ajustar objetivo individual" en cualquier fila antes de iniciar.',
        },
        {
          q: '¿Puedo mezclar archivos JPG, PNG y WebP en un mismo lote?',
          a: 'Sí. Deja "Mantener formato original" para preservar transparencias PNG y fotos JPG, o elige salida WebP para homogeneizar un sitio web.',
        },
        {
          q: '¿Existe algún límite diario de archivos o marcas de agua?',
          a: 'No hay cuentas, cupos diarios ni marcas de agua. La concurrencia controlada permite procesar decenas de fotos de hasta 50 MB sin saturar la memoria.',
        },
        {
          q: '¿El archivo ZIP conserva las subcarpetas originales?',
          a: 'Sí. Cuando arrastras un directorio entero desde Windows o Mac, el generador ZIP local mantiene intactas las rutas relativas.',
        },
        {
          q: '¿Cuándo conviene usar tamaño exacto frente a calidad manual por lotes?',
          a: 'Usa tamaño exacto si cada archivo debe pasar un tope de portal (como 100 KB), y calidad manual (78%–85%) cuando priorices estética uniforme.',
        },
      ],
      relatedHeading: 'Herramientas Relacionadas y Preajustes KB',
      relatedLinks: [
        { href: '/reduce-image-size-in-kb', label: 'Todos los Preajustes KB', highlight: true },
        { href: '/compress-jpg', label: 'Compresor JPG' },
        { href: '/compress-png', label: 'Compresor PNG' },
        { href: '/compress-webp', label: 'Compresor WebP' },
        { href: '/compress-image-to-50kb', label: 'Comprimir a 50 KB' },
        { href: '/compress-image-to-100kb', label: 'Comprimir a 100 KB' },
        { href: '/guides/how-to-compress-multiple-images-at-once', label: 'Guía de Flujo por Lotes' },
      ],
    },
    imageResizer: {
      breadcrumb: 'Redimensionar Imagen',
      title: 'Redimensionador de Imágenes Online — Cambiar Píxeles o %',
      description:
        'Cambia el tamaño de JPG, PNG y WebP por ancho y alto exacto, porcentaje o formatos predefinidos en tu navegador con bloqueo de proporción.',
      softwareName: 'ImageCompressPlus Redimensionador de Imágenes',
      h1: 'Redimensionador de Imágenes Online',
      intro:
        'Modifica dimensiones en píxeles, escala por porcentaje, bloquea la proporción y combina la compresión en JPG, PNG o WebP directamente en tu navegador.',
      sectionHeading: 'Redimensionar vs. Comprimir: equilibrio real de calidad',
      sectionBody:
        'Reducir una foto de 4000×3000 px a 1200×900 px descarta píxeles sobrantes, reduce drásticamente los KB y ayuda a evitar saltos de diseño (CLS) al coincidir con las medidas del HTML. Ampliar imágenes pequeñas más allá de su tamaño original no crea detalle nuevo; parte siempre del archivo de mayor resolución disponible.',
      card1Title: '¿Buscas un peso exacto en KB?',
      card1Desc: 'Comprime directamente a 50 KB, 100 KB o tu cifra.',
      card2Title: 'Optimizar para Sitios Web',
      card2Desc: 'Elimina metadatos EXIF y exporta WebP para Core Web Vitals.',
      faqs: [
        {
          q: '¿Se mantiene la proporción original al cambiar el ancho?',
          a: 'Sí, con "Proporción bloqueada" activa, al cambiar el ancho se ajusta automáticamente la altura.',
        },
        {
          q: '¿Por qué redimensionar antes de comprimir a un límite estricto en KB?',
          a: 'Eliminar píxeles innecesarios primero permite al codificador conservar mucha mayor nitidez dentro de 50 KB o 100 KB.',
        },
        {
          q: '¿Las imágenes redimensionadas se suben a un servidor?',
          a: 'No. Todo el remuestreo en Canvas y la recodificación ocurren íntegramente dentro de tu navegador.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Optimizador Web',
      title: 'Optimizador de Imágenes para Web — Menor Peso, Mayor Velocidad',
      description:
        'Optimiza imágenes JPG, PNG y WebP para sitios web en tu navegador. Elimina metadatos EXIF, limita anchos excesivos y compara Antes/Después.',
      softwareName: 'ImageCompressPlus Optimizador Web',
      h1: 'Optimizador de Imágenes para Web',
      intro:
        'Elimina metadatos pesados de cámara, limita resoluciones innecesarias por encima de 1920 px y codifica al 82% de calidad perceptual para acelerar tu web.',
      headingHint: 'Preajuste de optimización web',
      sectionHeading: 'Optimización con pérdida vs. sin pérdida',
      sectionBody:
        'La optimización sin pérdida limpia cabeceras y reduce paletas sin deformar trazos (ideal para logotipos PNG o SVG). La optimización con pérdida en JPG, WebP y AVIF elimina ruido invisible de alta frecuencia, reduciendo fotografías web entre un 60 % y un 85 % para mejorar el Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: '¿Cómo mejora Core Web Vitals este optimizador?',
          a: 'Al limitar anchos enormes a 1920 px, quitar etiquetas EXIF y exportar en WebP o JPEG al 82%, las imágenes principales cargan mucho más rápido.',
        },
        {
          q: '¿Conviene exportar en WebP o AVIF para la web?',
          a: 'WebP es universalmente compatible con navegadores y CMS con ahorros del 25 %–35 % frente a JPG; AVIF logra archivos aún menores donde la plataforma lo admite.',
        },
        {
          q: '¿La optimización web conserva los fondos transparentes?',
          a: 'Sí. Al elegir WebP o mantener formato PNG se conserva el canal alfa completo de transparencia.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Guías de Optimización',
      title: 'Guías de Optimización de Imágenes — Compresión, Formatos y Velocidad',
      description:
        'Guías técnicas claras sobre compresión con y sin pérdida, comparativa JPG vs PNG vs WebP, ajustes de calidad y flujo por lotes.',
      h1: 'Guías de Optimización y Compresión de Imágenes',
      intro:
        'Explicaciones técnicas claras y precisas sobre cómo funciona la compresión de imágenes y cómo equilibrar nitidez y peso en KB.',
    },
  },

  pt: {
    compressImage: {
      breadcrumb: 'Comprimir Imagem',
      title: 'Comprimir Imagem Online — Controle de Qualidade e Tamanho KB',
      description:
        'Comprima imagens JPG, JPEG, PNG e WebP online no navegador usando controle manual de qualidade ou tamanho exato em KB/MB.',
      softwareName: 'ImageCompressPlus Compressor de Imagens',
      h1: 'Compressor de Imagens Online',
      intro:
        'Reduza o tamanho da imagem no navegador escolhendo o nível de qualidade ou definindo um tamanho exato em KB ou MB. Zero envios ao servidor.',
      sectionHeading: 'Modo Tamanho Alvo vs. Controle de Qualidade',
      sectionBody:
        'Se um portal exigir arquivo abaixo de 50 KB ou 200 KB, use o modo Tamanho alvo para encontrar automaticamente a maior qualidade visual dentro do limite. Para consistência em galerias, use Controle de qualidade entre 78% e 85%.',
      card1Title: 'Precisa de menos de 50 KB?',
      card1Desc: 'Abra o compressor pré-configurado para 50 KB.',
      card2Title: 'Muitos arquivos de uma vez?',
      card2Desc: 'Use o Compressor em lote com exportação ZIP.',
      faqs: [
        {
          q: 'Qual modo devo escolher: Tamanho alvo ou Qualidade?',
          a: 'Use Tamanho alvo quando houver limite rígido em KB/MB; use Controle de qualidade (78%–85%) para manter padrão visual em álbuns.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Compressor em Lote',
      title: 'Compressor de Imagens em Lote ZIP – ImageCompressPlus',
      description:
        'Use nosso compressor de imagens em lote para comprimir imagens em massa e comprimir várias fotos de uma vez no navegador com exportação ZIP local.',
      softwareName: 'ImageCompressPlus Compressor de Imagens em Lote',
      h1: 'Compressor de Imagens em Lote com Exportação ZIP',
      intro:
        'Precisa comprimir várias imagens ou comprimir imagens em massa sem limites de nuvem? Solte pastas inteiras ou dezenas de arquivos JPG, PNG, WebP e SVG e gere um único ZIP no próprio navegador.',
      headingHint: 'Fila multiarquivo em Web Workers',
      sectionHeading: 'Como comprimir várias fotos de uma vez sem travar o navegador',
      sectionBody:
        'Processar dezenas de fotos grandes na thread principal pode travar a página. Nosso compressor de imagens em lote executa dois arquivos simultaneamente dentro de Web Workers em segundo plano e libera a memória temporária assim que cada imagem termina.',
      extraBody:
        'Quer você precise comprimir várias imagens para catálogos virtuais, entregas para clientes ou envios por e-mail, o painel mostra progresso por item, comparação Antes/Depois, economia total em megabytes e pacote ZIP com preservação das subpastas.',
      bullets: [
        'Progresso individual e cancelamento com um clique no meio do lote.',
        'Meta personalizada por arquivo ao misturar miniaturas, retratos e banners.',
        'Resumo instantâneo do tamanho original, final e economia acumulada.',
        'Sem envio ao servidor: lotes grandes não dependem da velocidade de upload.',
      ],
      formatCards: [
        {
          title: 'Redução JPG em Lote',
          desc: 'Comprima lotes direto da câmera DSLR ou celular removendo EXIF oculto para e-mails e portais.',
        },
        {
          title: 'Compressão PNG em Massa',
          desc: 'Reduza vários PNG mantendo contornos nítidos de interface e fundo transparente com otimização de paleta.',
        },
        {
          title: 'Otimização WebP em Lote',
          desc: 'Converta pastas inteiras para WebP leve (25%–35% menor que JPG) pronto para WordPress, Shopify e Core Web Vitals.',
        },
      ],
      howToHeading: 'Como comprimir várias imagens passo a passo',
      howToIntro:
        'Siga estas quatro etapas práticas para comprimir várias fotos de uma vez em um único download limpo sem instalar programas:',
      steps: [
        {
          name: 'Solte várias imagens ou escolha uma pasta',
          text: 'Arraste um lote de JPG, JPEG, PNG, WebP ou SVG—ou clique em Selecionar pasta—para dentro da área de upload local.',
        },
        {
          name: 'Defina uma meta compartilhada em KB ou qualidade',
          text: 'Escolha um teto único (como 100 KB ou 200 KB), uma porcentagem de qualidade ou metas individuais por item.',
        },
        {
          name: 'Processe em paralelo nos Web Workers',
          text: 'Clique em Comprimir tudo para processar duas fotos por vez em segundo plano sem enviar nada para fora do dispositivo.',
        },
        {
          name: 'Confira a economia e baixe um arquivo ZIP',
          text: 'Analise o total economizado em bytes, faça checagem visual Antes/Depois e baixe tudo em um único ZIP local.',
        },
      ],
      tipText:
        'Dica: escolha Controle de Qualidade (80%–84%) ao comprimir imagens em massa para vitrines visuais, ou Modo Tamanho Alvo para atender limites rígidos de portais em KB.',
      faqHeading: 'Perguntas frequentes sobre comprimir várias fotos de uma vez',
      faqs: [
        {
          q: 'Como comprimir várias imagens sem fazer upload para servidor?',
          a: 'Solte suas fotos ou pasta acima. O ImageCompressPlus processa cada item dentro de Web Workers no navegador e gera o ZIP localmente.',
        },
        {
          q: 'Posso definir KB diferentes para cada foto ao comprimir várias imagens?',
          a: 'Sim. Clique em "Definir alvo individual" em qualquer linha da fila antes de iniciar—por exemplo 20 KB na assinatura e 100 KB no documento.',
        },
        {
          q: 'Funciona misturando JPG, PNG e WebP no mesmo lote?',
          a: 'Sim. Deixe "Manter formato original" para preservar PNG transparente e fotos JPG, ou mude para WebP para otimizar todo o site.',
        },
        {
          q: 'Existe cota diária, limite de quantidade ou marca d’água?',
          a: 'Não. Sem login, sem limites diários e sem marcas d’água. A fila liberada por etapa processa dezenas de arquivos de até 50 MB com fluidez.',
        },
        {
          q: 'O arquivo ZIP preserva as subpastas originais?',
          a: 'Sim. Ao arrastar uma pasta do Windows ou macOS, nosso empacotador ZIP preserva os caminhos relativos das subpastas.',
        },
        {
          q: 'Qual modo escolher para lotes: meta em KB ou porcentagem de qualidade?',
          a: 'Use meta em KB se cada arquivo precisar respeitar um teto obrigatório (como 100 KB); use 78%–85% de qualidade para consistência visual em galerias.',
        },
      ],
      relatedHeading: 'Ferramentas Relacionadas e Metas em KB',
      relatedLinks: [
        { href: '/reduce-image-size-in-kb', label: 'Todas as Metas KB', highlight: true },
        { href: '/compress-jpg', label: 'Compressor JPG' },
        { href: '/compress-png', label: 'Compressor PNG' },
        { href: '/compress-webp', label: 'Compressor WebP' },
        { href: '/compress-image-to-50kb', label: 'Comprimir para 50 KB' },
        { href: '/compress-image-to-100kb', label: 'Comprimir para 100 KB' },
        { href: '/guides/how-to-compress-multiple-images-at-once', label: 'Guia de Lote' },
      ],
    },
    imageResizer: {
      breadcrumb: 'Redimensionar Imagem',
      title: 'Redimensionador de Imagens Online — Pixels ou Porcentagem',
      description:
        'Redimensione JPG, PNG e WebP por largura e altura exatas, porcentagem ou presets web no navegador com trava de proporção.',
      softwareName: 'ImageCompressPlus Redimensionador de Imagens',
      h1: 'Redimensionador de Imagens Online',
      intro:
        'Altere largura e altura em pixels, escale por porcentagem, bloqueie a proporção e combine com compressão JPG, PNG ou WebP localmente.',
      sectionHeading: 'Redimensionar vs. Comprimir: equilíbrio real',
      sectionBody:
        'Reduzir uma foto de 4000×3000 px para 1200×900 px descarta pixels excedentes, diminui drasticamente o peso e evita alterações de layout (CLS) quando combinada às dimensões corretas do HTML. Ampliar imagens pequenas não cria novos detalhes; comece sempre do original em maior resolução.',
      card1Title: 'Prefere mirar em um tamanho em KB?',
      card1Desc: 'Comprima diretamente para 50 KB, 100 KB ou valor livre.',
      card2Title: 'Otimizar para Sites',
      card2Desc: 'Remova metadados EXIF e exporte WebP para Core Web Vitals.',
      faqs: [
        {
          q: 'O redimensionador mantém a proporção original?',
          a: 'Sim. Com "Proporção bloqueada" ativa, alterar a largura recalcula a altura automaticamente.',
        },
        {
          q: 'Por que redimensionar antes de comprimir para um limite rígido em KB?',
          a: 'Remover pixels em excesso primeiro permite manter nitidez muito superior dentro de 50 KB ou 100 KB sem blocos de compressão.',
        },
        {
          q: 'As imagens redimensionadas são enviadas para algum servidor?',
          a: 'Não. Toda a reamostragem em Canvas e a recodificação acontecem apenas na memória do seu navegador.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Otimizador Web',
      title: 'Otimizador de Imagens para Web — Reduza Peso e Ganhe Velocidade',
      description:
        'Otimize imagens JPG, PNG e WebP para sites no navegador. Remova EXIF oculto, limite larguras acima de 1920 px e compare Antes/Depois.',
      softwareName: 'ImageCompressPlus Otimizador Web',
      h1: 'Otimizador de Imagens para Web',
      intro:
        'Elimine metadados pesados da câmera, limite dimensões excessivas acima de 1920 px e codifique com 82% de qualidade perceptual para páginas mais rápidas.',
      headingHint: 'Preset de otimização para web',
      sectionHeading: 'Otimização com perdas vs. sem perdas',
      sectionBody:
        'A otimização sem perdas remove cabeçalhos redundantes sem alterar os traços visíveis (ideal para logos PNG ou SVG). Já a otimização com perdas em JPG, WebP e AVIF reduz fotos da web em 60%–85% melhorando diretamente o Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: 'Como isso melhora o Core Web Vitals do meu site?',
          a: 'Ao limitar fotos enormes a 1920 px, remover tags EXIF e exportar em WebP ou JPG 82%, as imagens principais carregam muito mais rápido.',
        },
        {
          q: 'Devo escolher WebP ou AVIF para otimizar meu site?',
          a: 'WebP funciona em praticamente todos os navegadores e CMS modernos economizando 25%–35% sobre JPG; AVIF entrega arquivos ainda menores onde houver suporte.',
        },
        {
          q: 'A otimização web mantém fundos transparentes?',
          a: 'Sim. Exportar em WebP ou manter o formato PNG preserva o canal alfa completo de transparência.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Guias de Otimização',
      title: 'Guias de Otimização de Imagens — Compressão, Formatos e Velocidade',
      description:
        'Guias técnicos práticos sobre compressão com e sem perdas, JPG vs PNG vs WebP, configurações de qualidade e fluxos em lote.',
      h1: 'Guias de Otimização e Compressão de Imagens',
      intro:
        'Explicações técnicas diretas sobre como a compressão funciona, diferenças entre formatos e como equilibrar qualidade visual e tamanho em KB.',
    },
  },

  fr: {
    compressImage: {
      breadcrumb: 'Compresser une Image',
      title: 'Compresser une Image en Ligne — Qualité et Taille Exacte en Ko',
      description:
        'Compressez vos images JPG, JPEG, PNG et WebP dans votre navigateur par qualité manuelle ou poids cible exact en Ko/Mo.',
      softwareName: 'ImageCompressPlus Compresseur d’Images',
      h1: 'Compresseur d’Images en Ligne',
      intro:
        'Réduisez le poids de vos images dans votre navigateur en choisissant un niveau de qualité ou une taille cible exacte en Ko ou Mo. Aucun envoi sur serveur.',
      sectionHeading: 'Mode Taille Cible vs Contrôle Qualité',
      sectionBody:
        'Si un portail administratif ou un CMS impose un plafond strict de 50 Ko ou 200 Ko, utilisez le mode Taille cible pour calculer la meilleure qualité possible sous cette limite. Pour une galerie homogène, choisissez Contrôle qualité à 78%–85%.',
      card1Title: 'Besoin de moins de 50 Ko ?',
      card1Desc: 'Ouvrez le compresseur préconfiguré à 50 Ko.',
      card2Title: 'Plusieurs fichiers à traiter ?',
      card2Desc: 'Utilisez le Compresseur par lot avec export ZIP.',
      faqs: [
        {
          q: 'Quel mode choisir : Taille cible ou Contrôle qualité ?',
          a: 'Taille cible convient aux limites strictes en Ko/Mo ; Contrôle qualité (78%–85%) offre un rendu constant sur une série de photos.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Compression par Lot',
      title: 'Compresseur d’Images par Lot — Plusieurs Fichiers & Export ZIP',
      description:
        'Compressez plusieurs images JPG, PNG et WebP localement dans votre navigateur. Fixez des objectifs globaux ou individuels et téléchargez un ZIP.',
      softwareName: 'ImageCompressPlus Compresseur par Lot',
      h1: 'Compresseur par Lot avec Export ZIP Local',
      intro:
        'Déposez plusieurs images JPG, JPEG, PNG ou WebP simultanément. Fixez une limite commune ou individuelle par image puis téléchargez une seule archive ZIP.',
      headingHint: 'File multi-fichiers Web Worker',
      sectionHeading: 'Pourquoi le traitement par lot dans le navigateur reste fluide',
      sectionBody:
        'Traiter des dizaines de photos haute définition sur le thread principal peut figer l’interface. ImageCompressPlus exécute les tâches en arrière-plan (deux images à la fois) via Web Workers et libère la mémoire immédiatement.',
      bullets: [
        'Suivi individuel et annulation possible en un clic.',
        'Poids cible personnalisable par fichier dans une même file.',
        'Calcul en direct du total initial, compressé et de l’espace gagné.',
        'Zéro envoi réseau : aucune attente liée à votre bande passante montante.',
      ],
      faqs: [
        {
          q: 'Puis-je fixer un poids en Ko différent pour chaque image ?',
          a: 'Oui. Cliquez sur "Cible individuelle" sur la ligne souhaitée avant de lancer la compression.',
        },
      ],
    },
    imageResizer: {
      breadcrumb: 'Redimensionner',
      title: 'Redimensionneur d’Images en Ligne — Pixels ou Pourcentage',
      description:
        'Redimensionnez vos images JPG, PNG et WebP en pixels exacts, pourcentage ou préréglages web dans votre navigateur avec ratio verrouillé.',
      softwareName: 'ImageCompressPlus Redimensionneur d’Images',
      h1: 'Redimensionneur d’Images en Ligne',
      intro:
        'Modifiez la largeur et la hauteur en pixels, appliquez un pourcentage, verrouillez le ratio et combinez la compression localement sans téléversement.',
      sectionHeading: 'Redimensionner vs Compresser : compromis honnêtes',
      sectionBody:
        'Réduire une photo de 4000×3000 px à 1200×900 px supprime définitivement les pixels superflus, allège fortement le fichier et réduit le Cumulative Layout Shift (CLS) lorsque la taille correspond aux attributs HTML. Agrandir une petite image ne crée pas de nouveaux détails nets ; partez toujours du master le plus grand.',
      card1Title: 'Viser plutôt un poids en Ko ?',
      card1Desc: 'Compressez directement à 50 Ko, 100 Ko ou valeur libre.',
      card2Title: 'Optimiser pour le Web',
      card2Desc: 'Supprimez les métadonnées EXIF et exportez en WebP.',
      faqs: [
        {
          q: 'Les proportions d’origine sont-elles conservées ?',
          a: 'Oui. Avec "Ratio verrouillé" actif, la hauteur s’ajuste automatiquement lorsque vous modifiez la largeur.',
        },
        {
          q: 'Pourquoi redimensionner avant de viser un plafond strict en Ko ?',
          a: 'Retirer d’abord les pixels en surplus permet à l’encodeur de garder une nettement meilleure précision visuelle sous 50 Ko ou 100 Ko.',
        },
        {
          q: 'Les images redimensionnées sont-elles envoyées sur un serveur ?',
          a: 'Non. Le rééchantillonnage Canvas et le réencodage s’exécutent uniquement dans la mémoire de votre navigateur.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Optimiseur Web',
      title: 'Optimiseur d’Images Web — Réduire le Poids & Accélérer le Site',
      description:
        'Optimisez vos images JPG, PNG et WebP pour le web dans votre navigateur. Supprimez les données EXIF et comparez Avant/Après.',
      softwareName: 'ImageCompressPlus Optimiseur Web',
      h1: 'Optimiseur d’Images pour le Web',
      intro:
        'Supprimez les métadonnées inutiles des appareils photo, plafonnez les largeurs excessives à 1920 px et encodez à 82% de qualité perceptuelle.',
      headingHint: 'Préréglage d’optimisation web',
      sectionHeading: 'Optimisation avec perte vs sans perte',
      sectionBody:
        'L’optimisation sans perte supprime les en-têtes superflus sans modifier les tracés (idéal pour logos PNG ou SVG). L’optimisation avec perte (JPG, WebP et AVIF) allège les photos web de 60 % à 85 % pour accélérer nettement le Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: 'Comment cet outil améliore-t-il les Core Web Vitals ?',
          a: 'En limitant les photos géantes à 1920 px, en retirant les tags EXIF et en exportant en WebP ou JPG 82%, le chargement visuel est nettement plus rapide.',
        },
        {
          q: 'Faut-il choisir WebP ou AVIF pour optimiser un site ?',
          a: 'WebP est compatible avec la quasi-totalité des navigateurs et CMS tout en gagnant 25 %–35 % sur JPG ; AVIF réduit encore davantage les photos si votre plateforme le gère.',
        },
        {
          q: 'L’optimisation web préserve-t-elle la transparence ?',
          a: 'Oui. Choisir WebP ou conserver PNG préserve intégralement le canal alpha.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Guides d’Optimisation',
      title: 'Guides d’Optimisation d’Images — Compression, Formats & Vitesse',
      description:
        'Guides techniques pratiques sur la compression avec ou sans perte, JPG vs PNG vs WebP, réglages qualité et traitement par lot.',
      h1: 'Guides d’Optimisation et Compression d’Images',
      intro:
        'Explications techniques fiables pour comprendre la compression d’image, choisir le bon format et respecter vos limites de poids.',
    },
  },

  de: {
    compressImage: {
      breadcrumb: 'Bild komprimieren',
      title: 'Bild online komprimieren — Qualität & exakte KB-Steuerung',
      description:
        'Komprimieren Sie JPG-, JPEG-, PNG- und WebP-Bilder im Browser wahlweise per manuellem Qualitätsregler oder exakter KB/MB-Zielgröße.',
      softwareName: 'ImageCompressPlus Bildkompressor',
      h1: 'Online-Bildkompressor',
      intro:
        'Verkleinern Sie Bilder direkt im Browser über eine Qualitätsstufe oder eine exakte Zielgröße in KB oder MB – ohne Server-Upload.',
      sectionHeading: 'Zielgrößen-Modus vs. Qualitätssteuerung',
      sectionBody:
        'Wenn ein Bewerbungsportal oder CMS strikte Grenzen wie 50 KB oder 200 KB vorgibt, ermittelt der Zielgrößen-Modus automatisch die höchstmögliche Bildschärfe im Limit. Für gleichmäßige Fotogalerien eignet sich die Qualitätssteuerung bei 78%–85%.',
      card1Title: 'Unter 50 KB benötigt?',
      card1Desc: 'Vorkonfigurierten 50-KB-Kompressor öffnen.',
      card2Title: 'Viele Dateien gleichzeitig?',
      card2Desc: 'Stapel-Kompressor mit ZIP-Export nutzen.',
      faqs: [
        {
          q: 'Wann sollte ich Zielgröße und wann Qualitätssteuerung wählen?',
          a: 'Wählen Sie Zielgröße bei festen KB/MB-Vorgaben und Qualitätssteuerung (78%–85%) für konsistente Qualität in Bildserien.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Stapel-Kompressor',
      title: 'Stapel-Bildkompressor — Mehrere Bilder komprimieren & ZIP laden',
      description:
        'Komprimieren Sie mehrere JPG-, PNG- und WebP-Bilder lokal im Browser. Gemeinsame oder individuelle KB-Ziele festlegen und als ZIP laden.',
      softwareName: 'ImageCompressPlus Stapel-Bildkompressor',
      h1: 'Stapel-Bildkompressor mit lokalem ZIP-Export',
      intro:
        'Ziehen Sie mehrere JPG-, JPEG-, PNG- oder WebP-Bilder gleichzeitig hinein. Vergeben Sie ein gemeinsames oder individuelles KB-Ziel pro Bild und laden Sie ein lokales ZIP-Archiv herunter.',
      headingHint: 'Web-Worker-Warteschlange',
      sectionHeading: 'Warum Stapelverarbeitung im Browser schnell bleibt',
      sectionBody:
        'Viele Megapixel-Fotos im Haupt-Thread würden den Browser blockieren. ImageCompressPlus verarbeitet jeweils zwei Bilder parallel in Web Workern und gibt Zwischenspeicher sofort wieder frei.',
      bullets: [
        'Einzelner Fortschrittsbalken und jederzeitiges Abbrechen per Klick.',
        'Individuelle KB-Ziele pro Datei beim Mischen von Porträts und Bannern.',
        'Gesamtübersicht über Originalgröße, Zielgröße und Einsparung.',
        'Kein Server-Upload – kein Warten auf langsame Upload-Leitungen.',
      ],
      faqs: [
        {
          q: 'Kann ich pro Datei im Stapel ein eigenes KB-Limit setzen?',
          a: 'Ja. Klicken Sie in der Warteschlange bei der gewünschten Datei auf "Einzelziel setzen".',
        },
      ],
    },
    imageResizer: {
      breadcrumb: 'Bild skalieren',
      title: 'Online-Bildskalierer — JPG, PNG & WebP nach Pixeln oder % ändern',
      description:
        'Ändern Sie Bildmaße für JPG, PNG und WebP nach exakten Pixeln, Prozent oder Presets im Browser – mit Seitenverhältnis-Sperre und Kompression.',
      softwareName: 'ImageCompressPlus Bildskalierer',
      h1: 'Online-Bildskalierer',
      intro:
        'Ändern Sie Breite und Höhe in Pixeln oder Prozent, sperren Sie das Seitenverhältnis und kombinieren Sie auf Wunsch direkt die Komprimierung.',
      sectionHeading: 'Skalieren vs. Komprimieren: Ehrliche Qualitätsabwägung',
      sectionBody:
        'Das Herunterskalieren eines 4000×3000-px-Fotos auf 1200×900 px entfernt überschüssige Pixel dauerhaft, senkt die Dateigröße enorm und vermeidet Layout-Verschiebungen (CLS) bei passenden HTML-Attributen. Vergrößern über die Originalmaße hinaus kann keine fehlenden Details ergänzen.',
      card1Title: 'Lieber auf KB-Größe komprimieren?',
      card1Desc: 'Direkt auf 50 KB, 100 KB oder Wunschwert verkleinern.',
      card2Title: 'Für Websites optimieren',
      card2Desc: 'EXIF entfernen und als WebP für Core Web Vitals speichern.',
      faqs: [
        {
          q: 'Bleibt das Seitenverhältnis beim Skalieren erhalten?',
          a: 'Ja. Ist "Seitenverhältnis gesperrt" aktiv, passt sich die Höhe proportional zur neuen Breite an.',
        },
        {
          q: 'Warum vor einer strengen KB-Komprimierung erst skalieren?',
          a: 'Wer überdimensionierte Kamera-Pixel vorab reduziert, erhält bei 50 KB oder 100 KB deutlich schärfere Ergebnisse ohne grobe Blockartefakte.',
        },
        {
          q: 'Werden skalierte Bilder auf einen Server geladen?',
          a: 'Nein. Canvas-Skalierung und optionale Neukodierung laufen ausschließlich im Arbeitsspeicher Ihres Browsers.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Web-Optimierer',
      title: 'Web-Bildoptimierer — Dateigröße senken & Schärfe bewahren',
      description:
        'Optimieren Sie JPG, PNG und WebP für Websites im Browser. Entfernen Sie EXIF-Metadaten, deckeln Sie Übergrößen und prüfen Sie per Vergleich.',
      softwareName: 'ImageCompressPlus Web-Bildoptimierer',
      h1: 'Web-Bildoptimierer',
      intro:
        'Entfernen Sie unnötige Kamera-Metadaten, begrenzen Sie überbreite Fotos auf maximal 1920 px und kodieren Sie mit ausgewogenen 82% Qualität.',
      headingHint: 'Web-Optimierungs-Preset',
      sectionHeading: 'Verlustfreie vs. verlustbehaftete Optimierung',
      sectionBody:
        'Verlustfreie Optimierung entfernt unnötige Header und strafft Farbpaletten ohne Kantenverlust – ideal für PNG-Logos oder SVG. Verlustbehaftete Optimierung (JPG, WebP, AVIF) reduziert Webfotos um 60 %–85 % für spürbar schnelleren Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: 'Wie verbessert der Web-Optimierer die Core Web Vitals?',
          a: 'Durch 1920-px-Begrenzung, EXIF-Bereinigung und effiziente WebP/JPG-Kodierung laden große Hero-Bilder deutlich schneller (LCP).',
        },
        {
          q: 'Sollte ich WebP oder AVIF für Websites wählen?',
          a: 'WebP wird nahezu überall unterstützt und spart 25 %–35 % gegenüber JPG; AVIF erzeugt bei unterstützten Plattformen noch kompaktere Fotodateien.',
        },
        {
          q: 'Bleibt Transparenz bei der Web-Optimierung erhalten?',
          a: 'Ja. Mit WebP oder beibehaltenem PNG bleibt der vollständige Alphakanal für Freisteller und Logos intakt.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Ratgeber',
      title: 'Bildoptimierungs-Ratgeber — Komprimierung, Formate & Ladezeit',
      description:
        'Praxisnahe Fachartikel zu verlustbehafteter vs. verlustfreier Komprimierung, JPG vs. PNG vs. WebP, Qualitätswerten und Stapelverarbeitung.',
      h1: 'Ratgeber für Bildkomprimierung & Web-Optimierung',
      intro:
        'Klare, technisch fundierte Erklärungen zur Bildkomprimierung, Formatwahl und Balance zwischen Schärfe und Dateigröße.',
    },
  },

  ja: {
    compressImage: {
      breadcrumb: '画像圧縮',
      title: 'オンライン画像圧縮 — 画質調整・目標KB指定',
      description:
        'JPG・JPEG・PNG・WebP画像をブラウザ内で圧縮。手動の画質スライダーと正確なKB/MB目標サイズ指定の両方に対応しています。',
      softwareName: 'ImageCompressPlus 画像圧縮ツール',
      h1: 'オンライン画像圧縮ツール',
      intro:
        '圧縮品質のパーセンテージ指定、またはKB/MBの目標ファイルサイズ指定によりブラウザ上で画像を軽量化します。サーバー送信はありません。',
      sectionHeading: '目標サイズ指定モードと画質指定モードの違い',
      sectionBody:
        '申請フォーム等で50KBや200KB以下という厳密な上限がある場合は「目標サイズ」モードを使うと、制限内に収まる最高画質を自動計算します。ギャラリー全体で均等な見た目を保ちたい場合は「画質指定」78%〜85%が最適です。',
      card1Title: '50 KB以下にしたいですか？',
      card1Desc: '50 KB設定済みの専用圧縮ページを開く。',
      card2Title: '複数画像をまとめて圧縮？',
      card2Desc: 'ZIP保存対応の一括圧縮ツールを使う。',
      faqs: [
        {
          q: '「目標サイズ」と「画質指定」はどちらを使えばよいですか？',
          a: '厳格なKB制限がある場合は「目標サイズ」、画質基準でまとめて軽量化したい場合は「画質指定（78%〜85%）」をおすすめします。',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: '一括画像圧縮',
      title: '一括画像圧縮ツール — 複数画像を同時圧縮してZIP保存',
      description:
        '複数のJPG・PNG・WebP画像をブラウザ内で一括圧縮。共通サイズまたは画像ごとの目標KBを設定し、1つのZIPファイルで保存できます。',
      softwareName: 'ImageCompressPlus 一括画像圧縮',
      h1: 'ZIP保存対応の一括画像圧縮ツール',
      intro:
        '複数のJPG・JPEG・PNG・WebP画像を一度にドロップできます。共通の目標サイズ、または画像ごとに個別のKB目標を設定し、ブラウザ内で生成したZIPとして一括保存します。',
      headingHint: 'Web Worker 並列処理キュー',
      sectionHeading: 'ブラウザ一括圧縮が高速かつ軽快な理由',
      sectionBody:
        '高画素写真数十枚をメインスレッドで順番に処理すると画面が固まります。ImageCompressPlusはバックグラウンドのWeb Workerで2枚ずつ並行処理し、終了ごとに一時メモリを即座に解放します。',
      bullets: [
        '各画像の進捗表示と処理中のワンクリック中止に対応。',
        'サムネイル・顔写真・バナーが混在してもファイル別に目標KBを変更可能。',
        '元の合計容量・圧縮後合計・削減バイト数をリアルタイム集計。',
        'サーバーアップロード不要のため回線速度に左右されません。',
      ],
      faqs: [
        {
          q: 'バッチ内で画像ごとに異なるKB目標を設定できますか？',
          a: 'はい。圧縮実行前にキュー内の各画像で「個別サイズ設定」をクリックして個別のKBを指定できます。',
        },
      ],
    },
    imageResizer: {
      breadcrumb: '画像リサイズ',
      title: 'オンライン画像リサイズ — ピクセル幅高さ・倍率変更',
      description:
        'JPG・JPEG・PNG・WebP画像の幅・高さピクセルや倍率をブラウザ内で変更。縦横比の固定や圧縮との同時実行にも対応しています。',
      softwareName: 'ImageCompressPlus 画像リサイズ',
      h1: 'オンライン画像リサイズツール',
      intro:
        '縦横比を維持したままピクセル幅・高さや拡大縮小率を変更し、必要に応じてJPG・PNG・WebP圧縮も同時に実行できます。',
      sectionHeading: 'リサイズと圧縮の画質トレードオフ',
      sectionBody:
        '4000×3000pxの写真を1200×900pxに縮小すると余剰ピクセルが削減されて容量が大きく減り、HTMLのwidth/height属性と合わせることでCLS（レイアウトシフト）の防止にも役立ちます。逆に小さい画像を拡大しても元の精細さは増えないため、常に最大解像度の元画像から縮小してください。',
      card1Title: '特定のKBサイズに合わせたい場合',
      card1Desc: '50KB・100KB・任意KBへの直接圧縮へ。',
      card2Title: 'Webページ向けに最適化',
      card2Desc: 'EXIF削除とWebP出力でCore Web Vitalsを改善。',
      faqs: [
        {
          q: 'リサイズ時に元の縦横比を保てますか？',
          a: 'はい。「縦横比を固定」が有効な状態で幅を入力すると、高さが自動的に比例計算されます。',
        },
        {
          q: '厳しいKB上限の前にリサイズするメリットは？',
          a: '余分なピクセルを先に減らすことで、50KBや100KBでもブロックノイズを抑えて高い鮮明さを維持できます。',
        },
        {
          q: 'リサイズした画像はサーバーへ送信されますか？',
          a: 'いいえ。Canvasによる再サンプリングと再エンコードはお使いのブラウザメモリ内のみで完結します。',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Web最適化',
      title: 'Web画像最適化ツール — 容量削減と表示高速化',
      description:
        'Webサイト向けにJPG・PNG・WebPを最適化。不要なEXIF情報の削除、1920px上限リサイズ、前後画質比較が可能です。',
      softwareName: 'ImageCompressPlus Web画像最適化',
      h1: 'Web画像最適化ツール',
      intro:
        '肥大化したカメラEXIF情報を削除し、1920px超の不要な巨大解像度を自動抑制しつつ視覚品質82%でバランス良くエンコードします。',
      headingHint: 'Web最適化プリセット',
      sectionHeading: '非可逆最適化と可逆最適化の違い',
      sectionBody:
        '可逆最適化は輪郭を変えずにメタデータ削除やパレット整理を行うためPNGロゴやSVGに適しています。非可逆最適化（JPG・非可逆WebP・AVIF）は視覚上目立たないノイズを省き、Web写真の容量を60%〜85%削減してLCP（最大コンテンツ描画）を改善します。',
      faqs: [
        {
          q: 'Core Web Vitalsにどのような効果がありますか？',
          a: '過大な解像度を1920pxに抑え、EXIF除去とWebP/82%品質変換を組み合わせることでLCP（最大コンテンツ描画）を大幅に短縮します。',
        },
        {
          q: 'Web最適化ではWebPとAVIFのどちらを選ぶべきですか？',
          a: 'WebPはほぼすべての主要ブラウザ・CMSで表示できJPGより25%〜35%軽量です。AVIFは対応環境でさらなる容量削減を実現します。',
        },
        {
          q: 'Web最適化で透過背景は維持されますか？',
          a: 'はい。WebP出力またはPNG形式維持を選択すれば透過アルファチャンネルがそのまま保持されます。',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: '最適化ガイド',
      title: '画像最適化ガイド — 圧縮技術・形式選び・高速化',
      description:
        '可逆・非可逆圧縮の仕組み、JPG/PNG/WebP比較、品質設定、一括圧縮や端末別の圧縮方法を詳しく解説した技術ガイド一覧。',
      h1: '画像最適化・圧縮テクニカルガイド',
      intro:
        '画像圧縮の原理、フォーマット比較、厳しいファイルサイズ制限と高画質を両立するための実践知識をわかりやすく解説します。',
    },
  },

  'zh-cn': {
    compressImage: {
      breadcrumb: '图片压缩',
      title: '在线图片压缩 — 手动画质调节与指定 KB 大小',
      description:
        '在浏览器本地压缩 JPG、JPEG、PNG 和 WebP 图片，支持手动调节画质比例或精确指定目标 KB/MB 大小。',
      softwareName: 'ImageCompressPlus 图片压缩器',
      h1: '在线图片压缩器',
      intro:
        '通过调节压缩画质百分比或输入准确的 KB/MB 目标大小，直接在浏览器本地缩减图片体积，全程不上传服务器。',
      sectionHeading: '目标大小模式 vs 画质调节模式',
      sectionBody:
        '当报名系统或网站后台要求文件严格小于 50KB 或 200KB 时，请使用“指定大小”模式，由二分法自动计算上限内的最佳画质；若希望相册图片保持统一清晰度，可切换“画质调节”并设为 78%–85%。',
      card1Title: '需要压缩到 50 KB 以下？',
      card1Desc: '前往预设好的 50 KB 目标压缩工具。',
      card2Title: '需要一次处理大量图片？',
      card2Desc: '使用支持 ZIP 打包的批量压缩工具。',
      faqs: [
        {
          q: '应该选“指定大小”还是“画质调节”？',
          a: '有严格 KB/MB 上传限制时选指定大小；日常图库统一轻量化建议选择画质调节（78%–85%）。',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: '批量压缩',
      title: '批量图片压缩工具 — 多图并行压缩与 ZIP 打包下载',
      description:
        '在浏览器本地同时压缩多张 JPG、PNG 和 WebP 图片。支持统一或逐张设置目标 KB 体积，并打包导出为一个 ZIP 文件。',
      softwareName: 'ImageCompressPlus 批量图片压缩器',
      h1: '本地 ZIP 导出的批量图片压缩工具',
      intro:
        '一次拖入多张 JPG、JPEG、PNG 或 WebP 图片。既可设置统一目标体积，也可单独调整每张图片的大小限制，全部在本地打包下载为 ZIP。',
      headingHint: 'Web Worker 多文件后台队列',
      sectionHeading: '浏览器本地批量压缩为何依然流畅',
      sectionBody:
        '在主线程连续处理数十张高像素照片容易卡顿。ImageCompressPlus 通过后台 Web Workers 控制双并发处理，并在每张图片完成后立即释放临时位图内存。',
      bullets: [
        '逐张实时显示压缩进度，支持随时一键中止批处理。',
        '混排缩略图、证件照与横幅时可为单张照片覆写目标 KB。',
        '直观汇总原始总大小、压缩后总大小与共节省空间。',
        '零网络上传延迟，大批量照片无需苦等上行带宽。',
      ],
      faqs: [
        {
          q: '批量压缩时能给每张图设置不同的目标 KB 吗？',
          a: '可以。在压缩前点击任意文件行的“单独设置大小”即可分别设定目标 KB。',
        },
      ],
    },
    imageResizer: {
      breadcrumb: '调整尺寸',
      title: '在线图片尺寸调整工具 — 按像素宽高或百分比缩放',
      description:
        '在浏览器本地按准确像素、百分比或网页常用预设修改 JPG、PNG 和 WebP 图片尺寸，支持锁定宽高比与同步压缩。',
      softwareName: 'ImageCompressPlus 图片尺寸调整器',
      h1: '在线图片尺寸调整器',
      intro:
        '按像素宽度与高度或百分比缩放图片，锁定长宽比例，并可选配合 JPG、PNG 或 WebP 压缩，全部本地完成。',
      sectionHeading: '调整尺寸与压缩画质的真实取舍',
      sectionBody:
        '将 4000×3000px 的原图缩小到 1200×900px 会永久舍弃多余像素从而大幅减重，配合精确 HTML 宽高属性还能避免累积布局偏移（CLS）。但将小图硬性放大不会凭空增加清晰细节，请始终以最高分辨率原图为起点。',
      card1Title: '想按 KB 目标压缩？',
      card1Desc: '直接压缩到 50KB、100KB 或自定义大小。',
      card2Title: '面向网站性能优化',
      card2Desc: '去除 EXIF 并导出 WebP 提升 Core Web Vitals。',
      faqs: [
        {
          q: '修改宽度时会自动保持原图比例吗？',
          a: '是的，开启“锁定宽高比”后修改宽度会自动按比例换算高度。',
        },
        {
          q: '为什么在严苛 KB 压缩前先调整像素尺寸？',
          a: '先削减冗余高像素可让编码器在 50KB–100KB 范围内保持更高的清晰度，显著减少压缩块状噪点。',
        },
        {
          q: '调整尺寸后的图片会上传服务器吗？',
          a: '不会。Canvas 重采样与格式编码完全在您的本地浏览器内存中运行。',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: '网站优化',
      title: '网站图片优化工具 — 减小体积并保持清晰度',
      description:
        '在浏览器中为网站优化 JPG、PNG 和 WebP 图片。自动清除隐藏 EXIF 信息，限制超大宽度并支持前后画质对比。',
      softwareName: 'ImageCompressPlus 网站图片优化器',
      h1: '网站图片优化器',
      intro:
        '自动剔除臃肿的相机元数据，将超过 1920px 的过宽图片适度收口，并以均衡的 82% 视觉画质编码提升网页加载速度。',
      headingHint: '网页优化预设',
      sectionHeading: '有损优化与无损优化的区别',
      sectionBody:
        '无损优化在不损伤图形边缘的前提下清理冗余文件头与调色板，适合 PNG 标志或 SVG；有损优化（JPG、有损 WebP 与 AVIF）去除人眼极难分辨的高频噪点，可将网页摄影图体积减少 60%–85%，显著加速 LCP 首屏绘制。',
      faqs: [
        {
          q: '网站图片优化器如何改善 Core Web Vitals？',
          a: '通过限制首屏大图宽度在 1920px 以内、去除 EXIF 并采用 WebP 或 82% 画质编码，显著缩短 LCP 加载耗时。',
        },
        {
          q: '网页优化应该选择 WebP 还是 AVIF？',
          a: 'WebP 几乎兼容所有主流浏览器与建站系统且比 JPG 小 25%–35%；在支持环境中 AVIF 可提供更小的摄影体积。',
        },
        {
          q: '网页优化会保留透明背景吗？',
          a: '会的。选择输出 WebP 或保留 PNG 格式均可完整保留 Alpha 透明通道。',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: '教程指南',
      title: '图片优化与压缩指南 — 格式对比、参数技巧与批处理',
      description:
        '深入浅出讲解有损与无损压缩原理、JPG vs PNG vs WebP 格式选择、画质设定以及跨设备批量处理技巧。',
      h1: '图片优化与压缩技术指南',
      intro:
        '清晰、严谨的技术说明，帮助您理解图片压缩原理、格式差异以及如何在严苛体积限制下保持最佳画质。',
    },
  },

  hi: {
    compressImage: {
      breadcrumb: 'इमेज कंप्रेस करें',
      title: 'ऑनलाइन इमेज कंप्रेसर — क्वालिटी और सटीक KB कंट्रोल',
      description:
        'मैन्युअल क्वालिटी कंट्रोल या सटीक KB/MB टारगेट साइज के साथ सीधे अपने ब्राउज़र में JPG, JPEG, PNG और WebP इमेज कंप्रेस करें।',
      softwareName: 'ImageCompressPlus इमेज कंप्रेसर',
      h1: 'ऑनलाइन इमेज कंप्रेसर',
      intro:
        'बिना सर्वर अपलोड किए अपने ब्राउज़र में क्वालिटी लेवल या सटीक KB/MB टारगेट साइज चुनकर इमेज का वजन घटाएं।',
      sectionHeading: 'टारगेट साइज मोड बनाम क्वालिटी कंट्रोल मोड',
      sectionBody:
        'यदि किसी सरकारी पोर्टल या CMS में 50KB या 200KB की सख्त सीमा है, तो Target Size मोड चुनें ताकि हमारा बाइनरी सर्च सीमा के अंदर अधिकतम क्वालिटी ढूंढ सके। फोटो गैलरी के लिए 78%–85% क्वालिटी कंट्रोल उपयुक्त है।',
      card1Title: '50 KB से कम साइज चाहिए?',
      card1Desc: 'प्री-सेट 50 KB टारगेट कंप्रेसर खोलें।',
      card2Title: 'कई इमेज एक साथ कंप्रेस करनी हैं?',
      card2Desc: 'ZIP डाउनलोड के साथ बल्क कंप्रेसर उपयोग करें।',
      faqs: [
        {
          q: 'टारगेट साइज और क्वालिटी कंट्रोल में किसे चुनें?',
          a: 'सख्त KB/MB सीमा वाले फॉर्म के लिए टारगेट साइज और समान विजुअल क्वालिटी के लिए क्वालिटी कंट्रोल (78%–85%) चुनें।',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'बल्क इमेज कंप्रेसर',
      title: 'एक साथ कई इमेज कंप्रेस करें (ZIP) – ImageCompressPlus',
      description:
        'इस bulk image compressor से सीधे ब्राउज़र में कई फोटो एक साथ कंप्रेस करें (multiple photos compress), बिना सर्वर अपलोड तुरंत लोकल ZIP डाउनलोड पाएं।',
      softwareName: 'ImageCompressPlus बल्क इमेज कंप्रेसर',
      h1: 'एक साथ कई इमेज कंप्रेस करें व लोकल ZIP डाउनलोड पाएं',
      intro:
        'क्या आपको एक साथ कई फोटो या पूरा फोल्डर हल्का करना है? यह bulk image compressor सीधे ब्राउज़र में multiple photos compress करता है—बिना सर्वर अपलोड JPG, PNG, WebP या SVG डालें और एक क्लिक में ZIP सेव करें।',
      headingHint: 'मल्टी-फाइल Web Worker कतार',
      sectionHeading: 'ब्राउज़र में कई फोटो एक साथ कंप्रेस करें तेज़ी से (बिना सर्वर अपलोड)',
      sectionBody:
        'मुख्य ब्राउज़र थ्रेड पर दर्जनों बड़े फोटो एक साथ चलाने से स्क्रीन अटक सकती है। ImageCompressPlus बैकग्राउंड Web Workers में एक बार में दो फाइलें प्रोसेस करता है और प्रत्येक चरण के बाद अस्थायी मेमोरी तुरंत मुक्त कर देता है ताकि एक साथ कई इमेज कंप्रेस करें बिल्कुल स्मूद रहे।',
      extraBody:
        'ई-कॉमर्स कैटलॉग, क्लाइंट दस्तावेज़, या परीक्षा पोर्टल के लिए अलग-अलग साइज तैयार करते समय आपको हर फाइल का लाइव स्टेटस, Before/After तुलना, कुल KB बचत और मूल सब-फ़ोल्डर संरचना वाली ZIP फाइल मिलती है।',
      bullets: [
        'हर फाइल की लाइव प्रगति और बीच में एक-क्लिक से रद्द करने की सुविधा।',
        'थंबनेल, पासपोर्ट फोटो और बैनर मिलाते समय प्रति-फाइल अलग KB लक्ष्य।',
        'कुल मूल साइज, नया साइज और कुल बचत का तुरंत हिसाब।',
        'कोई सर्वर अपलोड नहीं—धीमे इंटरनेट अपलोड स्पीड का इंतज़ार नहीं।',
      ],
      formatCards: [
        {
          title: 'बल्क JPG साइज कम्प्रेशन',
          desc: 'कैमरा या मोबाइल फोटो से भारी EXIF डेटा हटाकर ईमेल व सरकारी पोर्टल के लिए कई JPG एक साथ कम करें।',
        },
        {
          title: 'बैच PNG ऑप्टिमाइज़ेशन',
          desc: 'लोगो, स्क्रीनशॉट और पारदर्शी बैकग्राउंड को सुरक्षित रखते हुए एक साथ कई PNG फाइलें हल्की करें।',
        },
        {
          title: 'थोक WebP रूपांतरण',
          desc: 'WordPress और Shopify वेबसाइट्स की गति बढ़ाने के लिए भारी JPG/PNG फोल्डरों को तुरंत हल्के WebP में बदलें।',
        },
      ],
      howToHeading: 'स्टेप-बाय-स्टेप: कई फोटो एक साथ कैसे कंप्रेस करें',
      howToIntro:
        'कोई सॉफ्टवेयर इंस्टॉल किए बिना कई फोटो एक साथ कंप्रेस करें और एक साफ ZIP में सेव करने के लिए ये चार आसान कदम अपनाएं:',
      steps: [
        {
          name: 'कई इमेज ड्रॉप करें या फ़ोल्डर चुनें',
          text: 'JPG, JPEG, PNG, WebP या SVG फाइलों का बैच खींचकर डालें—या "फ़ोल्डर चुनें" पर क्लिक करें।',
        },
        {
          name: 'समान टारगेट KB या क्वालिटी स्तर चुनें',
          text: 'सबके लिए एक KB सीमा (जैसे 100 KB या 200 KB) चुनें या कतार में हर फाइल के लिए अलग लक्ष्य तय करें।',
        },
        {
          name: 'बैकग्राउंड Web Workers में कम्प्रेशन चलाएं',
          text: '"सभी कंप्रेस करें" दबाएं ताकि आपका ब्राउज़र बिना सर्वर भेजे दो-दो फाइलें स्थानीय मेमोरी में प्रोसेस करे।',
        },
        {
          name: 'बचत जांचें और एक ZIP फाइल डाउनलोड करें',
          text: 'Before/After प्रीव्यू में शार्पनेस देखें और सभी तैयार तस्वीरों को एक ही ZIP फाइल में सेव करें।',
        },
      ],
      tipText:
        'सुझाव: जब फोटो गैलरी के लिए समान स्पष्टता चाहिए तब क्वालिटी कंट्रोल (80%–84%) चुनें, और सख्त KB पोर्टल सीमा के लिए Target Size मोड अपनाएं।',
      faqHeading: 'बल्क इमेज कम्प्रेशन से जुड़े अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'बिना सर्वर अपलोड किए multiple photos compress कैसे करें?',
          a: 'ऊपर दिए गए bulk image compressor में अपनी तस्वीरें या पूरा फ़ोल्डर डालें। सारा काम ब्राउज़र में Web Workers से होता है और परिणाम लोकल ZIP में मिलते हैं।',
        },
        {
          q: 'क्या एक बैच में हर इमेज का अलग KB टारगेट सेट कर सकता हूँ?',
          a: 'हाँ। किसी भी कतार आइटम पर "अलग टारगेट सेट करें" क्लिक करें—जैसे साइन के लिए 20 KB और फोटो के लिए 100 KB।',
        },
        {
          q: 'क्या JPG, PNG और WebP फाइलों को एक साथ एक बैच में कंप्रेस कर सकते हैं?',
          a: 'जी हाँ। पारदर्शिता बचाने हेतु "मूल फ़ॉर्मेट रखें" चुनें या पूरी वेबसाइट के लिए WebP आउटपुट चुनें।',
        },
        {
          q: 'क्या इस बल्क कंप्रेसर में कोई दैनिक सीमा या वॉटरमार्क है?',
          a: 'नहीं। न कोई अकाउंट ज़रूरी है, न कोई अपलोड सीमा और न कोई वॉटरमार्क। आप आसानी से दर्जनों इमेज प्रोसेस कर सकते हैं।',
        },
        {
          q: 'क्या ZIP डाउनलोड करने पर असली सब-फ़ोल्डर संरचना बनी रहती है?',
          a: 'हाँ। जब आप कंप्यूटर से पूरा फ़ोल्डर जोड़ते हैं, तो ZIP आर्काइव अंदर के सब-फ़ोल्डर क्रम को सुरक्षित रखता है।',
        },
        {
          q: 'बैच के लिए टारगेट KB और क्वालिटी % में से क्या चुनना बेहतर है?',
          a: 'जब पोर्टल पर तय KB सीमा (जैसे 100 KB) पार करनी हो तो टारगेट KB चुनें, और फोटो एल्बम में एक जैसी क्वालिटी के लिए 78%–85% क्वालिटी कंट्रोल चुनें।',
        },
      ],
      relatedHeading: 'संबंधित टूल्स और KB प्रीसेट',
      relatedLinks: [
        { href: '/reduce-image-size-in-kb', label: 'सभी KB टारगेट पेज', highlight: true },
        { href: '/compress-jpg', label: 'JPG कंप्रेसर' },
        { href: '/compress-png', label: 'PNG कंप्रेसर' },
        { href: '/compress-webp', label: 'WebP कंप्रेसर' },
        { href: '/compress-image-to-50kb', label: '50 KB में कंप्रेस करें' },
        { href: '/compress-image-to-100kb', label: '100 KB में कंप्रेस करें' },
        { href: '/guides/how-to-compress-multiple-images-at-once', label: 'बल्क वर्कफ़्लो गाइड' },
      ],
    },
    imageResizer: {
      breadcrumb: 'इमेज रीसाइज़र',
      title: 'ऑनलाइन इमेज रीसाइज़र — पिक्सल या प्रतिशत से साइज बदलें',
      description:
        'ब्राउज़र में सटीक चौड़ाई-ऊंचाई, प्रतिशत या वेब प्रीसेट से JPG, PNG और WebP का आकार बदलें। आस्पेक्ट रेशियो लॉक और कम्प्रेशन के साथ।',
      softwareName: 'ImageCompressPlus इमेज रीसाइज़र',
      h1: 'ऑनलाइन इमेज रीसाइज़र',
      intro:
        'पिक्सल चौड़ाई व ऊंचाई बदलें, प्रतिशत से स्केल करें, आस्पेक्ट रेशियो लॉक रखें और बिना सर्वर अपलोड किए JPG, PNG या WebP आउटपुट कंप्रेस करें।',
      sectionHeading: 'रीसाइज़िंग बनाम कम्प्रेशन: क्वालिटी का सही संतुलन',
      sectionBody:
        '4000×3000px फोटो को 1200×900px पर छोटा करने से अतिरिक्त पिक्सल हट जाते हैं, साइज काफी कम होता है और सही HTML डाइमेंशन से CLS (लेआउट शिफ्ट) भी रुकता है। छोटी इमेज को बड़ा करने पर नया शार्प विवरण नहीं बनता—हमेशा उच्चतम उपलब्ध मूल फाइल से शुरू करें।',
      card1Title: 'क्या सटीक KB साइज चाहिए?',
      card1Desc: 'सीधे 50KB, 100KB या मनचाहे KB में कंप्रेस करें।',
      card2Title: 'वेबसाइट के लिए ऑप्टिमाइज़ करें',
      card2Desc: 'EXIF हटाएं और Core Web Vitals के लिए WebP सेव करें।',
      faqs: [
        {
          q: 'क्या रीसाइज़ करने पर असली आस्पेक्ट रेशियो सुरक्षित रहता है?',
          a: 'हाँ। "अनुपात लॉक है" चालू रहने पर चौड़ाई बदलने से ऊंचाई अपने आप अनुपात में बदल जाती है।',
        },
        {
          q: 'सख्त KB सीमा के लिए कम्प्रेस करने से पहले रीसाइज़ क्यों करें?',
          a: 'अतिरिक्त पिक्सल पहले कम कर देने से 50KB या 100KB के भीतर भी ब्लॉक आर्टिफैक्ट्स के बिना कहीं ज़्यादा स्पष्टता मिलती है।',
        },
        {
          q: 'क्या रीसाइज़ की गई इमेज किसी सर्वर पर भेजी जाती हैं?',
          a: 'नहीं। Canvas रीसैंपलिंग और फॉर्मेट एनकोडिंग पूरी तरह आपके ब्राउज़र की मेमोरी में होती है।',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'इमेज ऑप्टिमाइज़र',
      title: 'वेब इमेज ऑप्टिमाइज़र — साइज घटाएं और स्पष्टता बचाएं',
      description:
        'वेबसाइट के लिए ब्राउज़र में JPG, PNG और WebP इमेज ऑप्टिमाइज़ करें। छिपा हुआ EXIF डेटा हटाएं और Before/After तुलना देखें।',
      softwareName: 'ImageCompressPlus वेब इमेज ऑप्टिमाइज़र',
      h1: 'वेब इमेज ऑप्टिमाइज़र',
      intro:
        'भारी कैमरा मेटाडेटा हटाएं, 1920px से बड़ी अनावश्यक चौड़ाई सीमित करें और तेज़ पेज लोड के लिए संतुलित 82% क्वालिटी पर एनकोड करें।',
      headingHint: 'वेब ऑप्टिमाइज़ेशन प्रीसेट',
      sectionHeading: 'लॉसी बनाम लॉसलेस ऑप्टिमाइज़ेशन',
      sectionBody:
        'लॉसलेस ऑप्टिमाइज़ेशन किनारों को खराब किए बिना अतिरिक्त हेडर हटाता है (PNG लोगो व SVG के लिए उत्तम)। लॉसी ऑप्टिमाइज़ेशन (JPG, WebP और AVIF) वेब तस्वीरों को 60%–85% छोटा करके Largest Contentful Paint (LCP) को तेज़ बनाता है।',
      faqs: [
        {
          q: 'वेब ऑप्टिमाइज़र Core Web Vitals को कैसे सुधारता है?',
          a: '1920px अधिकतम चौड़ाई, EXIF हटाने और WebP/82% एन्कोडिंग से मुख्य तस्वीरें तेजी से लोड होती हैं और LCP सुधरता है।',
        },
        {
          q: 'वेबसाइट के लिए WebP या AVIF में किसे चुनें?',
          a: 'WebP लगभग हर आधुनिक ब्राउज़र और CMS पर चलता है और JPG से 25%–35% बचत देता है; समर्थित प्लेटफ़ॉर्म पर AVIF और भी छोटी फ़ाइल बनाता है।',
        },
        {
          q: 'क्या वेब ऑप्टिमाइज़ेशन पारदर्शी बैकग्राउंड बनाए रखता है?',
          a: 'हाँ। WebP चुनने या PNG फ़ॉर्मेट रखने पर पूर्ण अल्फा पारदर्शिता सुरक्षित रहती है।',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'ऑप्टिमाइज़ेशन गाइड्स',
      title: 'इमेज ऑप्टिमाइज़ेशन गाइड्स — कम्प्रेशन, फॉर्मेट व स्पीड',
      description:
        'लॉसी बनाम लॉसलेस कम्प्रेशन, JPG vs PNG vs WebP, क्वालिटी सेटिंग्स और बैच वर्कफ़्लो पर व्यावहारिक तकनीकी गाइड।',
      h1: 'इमेज ऑप्टिमाइज़ेशन व कम्प्रेशन गाइड्स',
      intro:
        'इमेज कम्प्रेशन कैसे काम करता है, फॉर्मेट कैसे चुनें और सख्त KB सीमाओं में अच्छी क्वालिटी कैसे बचाएं—इसकी सटीक तकनीकी जानकारी।',
    },
  },

  ar: {
    compressImage: {
      breadcrumb: 'ضغط الصور',
      title: 'ضغط الصور أونلاين — التحكم بالجودة والحجم بالكيلوبايت',
      description:
        'اضغط صور JPG وJPEG وPNG وWebP أونلاين داخل المتصفح عبر التحكم اليدوي بالجودة أو تحديد الحجم الدقيق بالكيلوبايت والميجابايت.',
      softwareName: 'ImageCompressPlus ضاغط الصور',
      h1: 'ضاغط الصور أونلاين',
      intro:
        'قلّص حجم الصورة داخل متصفحك باختيار مستوى الجودة أو تحديد حجم هدف دقيق بالكيلوبايت أو الميجابايت دون أي رفع للخادم.',
      sectionHeading: 'وضع الحجم المستهدف مقابل التحكم بالجودة',
      sectionBody:
        'إذا تطلب نموذج تقديم أو موقع إلكتروني حدًا صارمًا مثل 50KB أو 200KB، استخدم وضع الحجم المستهدف لحساب أعلى جودة ممكنة ضمن الحد. أما للمعارض والصور المتناسقة فاختر التحكم بالجودة عند 78%–85%.',
      card1Title: 'هل تحتاج أقل من 50 كيلوبايت؟',
      card1Desc: 'افتح الأداة المضبوطة مسبقًا لهدف 50 KB.',
      card2Title: 'تضغط عدة ملفات معًا؟',
      card2Desc: 'استخدم الضغط الجماعي مع تنزيل ZIP.',
      faqs: [
        {
          q: 'أي وضع أختار: الحجم المستهدف أم التحكم بالجودة؟',
          a: 'اختر الحجم المستهدف عند وجود حد صارم بالكيلوبايت، والتحكم بالجودة (78%–85%) للحصول على جودة موحدة للصور.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'ضغط جماعي',
      title: 'ضاغط الصور الجماعي — ضغط صور متعددة وتنزيل ZIP',
      description:
        'اضغط عدة صور JPG وPNG وWebP محليًا داخل المتصفح. عيّن أهدافًا مشتركة أو فردية بالكيلوبايت وحمّل النتائج في ملف ZIP واحد.',
      softwareName: 'ImageCompressPlus الضاغط الجماعي',
      h1: 'ضاغط الصور الجماعي مع تصدير ZIP محلي',
      intro:
        'أفلت عدة صور JPG أو JPEG أو PNG أو WebP دفعة واحدة. حدد حجمًا مشتركًا أو هدفًا مخصصًا لكل صورة ثم نزّلها في ملف ZIP واحد من متصفحك.',
      headingHint: 'طابور معالجة Web Worker',
      sectionHeading: 'كيف يحافظ الضغط الجماعي على سرعة المتصفح',
      sectionBody:
        'معالجة عشرات الصور الكبيرة على الخيط الرئيسي قد تجمّد الصفحة. يعالج ImageCompressPlus صورتين بالتوازي في الخلفية عبر Web Workers ويحرر الذاكرة فور انتهاء كل ملف.',
      bullets: [
        'تتبع التقدم لكل صورة مع إمكانية الإلغاء بنقرة واحدة.',
        'تحديد هدف KB مخصص لكل صورة عند الجمع بين الصور الشخصية واللافتات.',
        'عرض إجمالي الحجم الأصلي والحجم المضغوط ونسبة التوفير.',
        'بدون رفع للخادم—لا انتظار لسرعة الإنترنت البطيئة.',
      ],
      faqs: [
        {
          q: 'هل يمكنني تحديد حجم KB مختلف لكل صورة في المجموعة؟',
          a: 'نعم. انقر على "تحديد هدف فردي" بجانب أي صورة في القائمة قبل الضغط.',
        },
      ],
    },
    imageResizer: {
      breadcrumb: 'تغيير أبعاد الصور',
      title: 'تغيير حجم الصور أونلاين — بالبكسل أو النسبة المئوية',
      description:
        'غيّر أبعاد صور JPG وPNG وWebP بالعرض والارتفاع أو النسبة المئوية داخل المتصفح مع تثبيت النسبة ودمج الضغط.',
      softwareName: 'ImageCompressPlus مغير أبعاد الصور',
      h1: 'أداة تغيير أبعاد الصور أونلاين',
      intro:
        'عدّل العرض والارتفاع بالبكسل أو النسبة المئوية مع قفل التناسب ودمج ضغط JPG أو PNG أو WebP محليًا دون رفع الملفات.',
      sectionHeading: 'تغيير الأبعاد مقابل الضغط: المفاضلة الواقعية للجودة',
      sectionBody:
        'تصغير صورة 4000×3000 بكسل إلى 1200×900 بكسل يزيل البكسلات الفائضة ويخفض الحجم كثيرًا، كما يمنع إزاحة التخطيط (CLS) عند مطابقة أبعاد HTML، بينما تكبير صورة صغيرة لا يضيف تفاصيل حقيقية حادة—ابدأ دائمًا بأعلى دقة أصلية.',
      card1Title: 'تستهدف حجمًا معينًا بالكيلوبايت؟',
      card1Desc: 'اضغط مباشرة إلى 50KB أو 100KB أو أي حجم.',
      card2Title: 'تحسين صور المواقع',
      card2Desc: 'أزل بيانات EXIF وصدّر بصيغة WebP لتسريع الموقع.',
      faqs: [
        {
          q: 'هل يحافظ تغيير الحجم على نسبة العرض إلى الارتفاع؟',
          a: 'نعم. عند تفعيل "تثبيت النسبة"، يتغير الارتفاع تلقائيًا بشكل متناسب مع العرض.',
        },
        {
          q: 'لماذا أصغّر الأبعاد قبل الضغط إلى حد كيلوبايت صارم؟',
          a: 'إزالة البكسلات الزائدة أولاً تتيح للمُرمّز الحفاظ على وضوح أعلى بكثير ضمن 50KB أو 100KB دون مربعات تشوه واضحة.',
        },
        {
          q: 'هل تُرفع الصور بعد تغيير الأبعاد إلى الخادم؟',
          a: 'لا، جميع عمليات إعادة التحجيم والترميز عبر Canvas تتم محليًا داخل ذاكرة متصفحك فقط.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'محسّن الويب',
      title: 'محسّن صور الويب — تقليل الحجم والحفاظ على الوضوح',
      description:
        'حسّن صور JPG وPNG وWebP لمواقع الويب داخل متصفحك. أزل بيانات EXIF، حدّد العرض الأقصى عند 1920 بكسل وقارن النتيجة.',
      softwareName: 'ImageCompressPlus محسّن صور الويب',
      h1: 'محسّن صور الويب',
      intro:
        'تخلص من بيانات الكاميرا الزائدة، وحدد الأبعاد الكبيرة عند 1920 بكسل كحد أقصى، واضغط بجودة متوازنة 82% لتحميل صفحات أسرع.',
      headingHint: 'إعداد مسبق لتحسين الويب',
      sectionHeading: 'الفرق بين التحسين بفقدان وبدون فقدان',
      sectionBody:
        'التحسين بدون فقدان يزيل الترويسات الزائدة دون إتلاف الحواف وهو مثالي لشعارات PNG وSVG. أما التحسين بفقدان طفيف في JPG وWebP وAVIF فيقلّص صور الويب بنسبة 60%–85% لتسريع مؤشر LCP.',
      faqs: [
        {
          q: 'كيف يحسّن هذا الأداء مؤشرات Core Web Vitals؟',
          a: 'عبر حصر العرض عند 1920 بكسل وحذف EXIF والترميز بصيغة WebP أو جودة 82%، تتحمل الصور الرئيسية أسرع بكثير.',
        },
        {
          q: 'هل أختار WebP أم AVIF لتحسين صور الموقع؟',
          a: 'تعمل WebP عبر كل المتصفحات ومنصات إدارة المحتوى تقريبًا مع توفير 25%–35% مقارنة بـ JPG، بينما توفر AVIF ملفات أصغر عند توفر الدعم.',
        },
        {
          q: 'هل يحافظ تحسين الويب على الخلفية الشفافة؟',
          a: 'نعم، اختيار WebP أو إبقاء PNG يحفظ قناة الشفافية الكاملة دون تغيير.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'أدلة التحسين',
      title: 'أدلة تحسين وضغط الصور — الصيغ والجودة والسرعة',
      description:
        'أدلة تقنية عملية حول الضغط بفقدان وبدون فقدان، مقارنة JPG وPNG وWebP، وضبط الجودة وسير العمل الجماعي.',
      h1: 'أدلة ضغط وتحسين الصور',
      intro:
        'شروحات تقنية دقيقة وواضحة حول آلية عمل ضغط الصور، ومقارنة الصيغ، وتحقيق التوازن بين النقاء وحجم الملف.',
    },
  },

  id: {
    compressImage: {
      breadcrumb: 'Kompres Gambar',
      title: 'Kompres Gambar Online — Kontrol Kualitas & Target KB Tepat',
      description:
        'Kompres gambar JPG, JPEG, PNG, dan WebP online di browser dengan pengaturan kualitas manual atau ukuran target KB/MB yang presisi.',
      softwareName: 'ImageCompressPlus Kompresor Gambar',
      h1: 'Kompresor Gambar Online',
      intro:
        'Perkecil ukuran file gambar di browser dengan memilih persentase kualitas atau target ukuran tepat dalam KB/MB. Tanpa unggah server.',
      sectionHeading: 'Mode Ukuran Target vs. Kontrol Kualitas',
      sectionBody:
        'Jika portal pendaftaran atau CMS mewajibkan batas ketat seperti 50KB atau 200KB, gunakan mode Ukuran Target agar pencarian biner mencari kualitas visual tertinggi di bawah batas tersebut. Untuk galeri foto, gunakan Kontrol Kualitas 78%–85%.',
      card1Title: 'Butuh di bawah 50 KB?',
      card1Desc: 'Buka kompresor preset 50 KB sekarang.',
      card2Title: 'Banyak file sekaligus?',
      card2Desc: 'Gunakan Kompresor Massal dengan ekspor ZIP.',
      faqs: [
        {
          q: 'Mode mana yang sebaiknya dipilih: Ukuran Target atau Kualitas?',
          a: 'Gunakan Ukuran Target untuk batas KB/MB ketat; gunakan Kontrol Kualitas (78%–85%) untuk tampilan seragam pada koleksi foto.',
        },
      ],
    },
    bulkCompressor: {
      breadcrumb: 'Kompresor Massal',
      title: 'Kompres Banyak Gambar Sekaligus ZIP – ImageCompressPlus',
      description:
        'Gunakan alat kompres gambar massal untuk kompres banyak gambar sekaligus atau kompres beberapa foto sekaligus langsung di browser dan unduh arsip ZIP.',
      softwareName: 'ImageCompressPlus Kompres Banyak Gambar Sekaligus',
      h1: 'Kompres Banyak Gambar Sekaligus & Unduh Arsip ZIP',
      intro:
        'Perlu kompres gambar massal atau kompres beberapa foto sekaligus tanpa batas unggah cloud? Seret satu folder foto atau puluhan file JPG, PNG, WebP, dan SVG untuk diproses lokal menjadi satu file ZIP.',
      headingHint: 'Antrean Web Worker multi-file',
      sectionHeading: 'Cara Kompres Foto Banyak di Browser Tanpa Mengunggah ke Server',
      sectionBody:
        'Memproses puluhan foto resolusi tinggi sekaligus di thread utama dapat membekukan halaman web. ImageCompressPlus menjalankan tugas di latar belakang lewat Web Workers dua gambar bersamaan dan langsung melepas memori sementara agar proses kompres banyak gambar sekaligus tetap mulus.',
      extraBody:
        'Baik Anda perlu kompres foto banyak untuk katalog toko online, lampiran berkas, atau cadangan ringan, tersedia pemantauan status per item, pratinjau Sebelum/Sesudah, ringkasan penghematan megabyte, serta ZIP yang mempertahankan struktur subfolder.',
      bullets: [
        'Progres per file dan pembatalan satu klik di tengah proses.',
        'Target KB individual per file saat mencampur thumbnail, pasfoto, dan banner.',
        'Ringkasan ukuran asli, hasil kompresi, dan total ruang yang dihemat.',
        'Tanpa unggah server—tidak menunggu kecepatan upload internet.',
      ],
      formatCards: [
        {
          title: 'Kompresi Massal JPG',
          desc: 'Perkecil folder foto kamera DSLR atau ponsel sambil menghapus metadata EXIF demi email dan portal cepat.',
        },
        {
          title: 'Pengecilan Batch PNG',
          desc: 'Kompres banyak screenshot dan logo PNG tanpa merusak ketajaman tepi maupun latar belakang transparan.',
        },
        {
          title: 'Optimasi WebP Massal',
          desc: 'Ubah folder produk JPG/PNG menjadi aset WebP ringan (25%–35% lebih kecil) untuk WordPress, Shopify, dan SEO.',
        },
      ],
      howToHeading: 'Langkah Kompres Beberapa Foto Sekaligus Secara Batch',
      howToIntro:
        'Ikuti empat langkah cepat berikut setiap kali ingin kompres foto banyak menjadi satu unduhan ZIP rapi tanpa memasang aplikasi tambahan:',
      steps: [
        {
          name: 'Seret banyak gambar atau pilih satu folder',
          text: 'Masukkan kumpulan file JPG, JPEG, PNG, WebP, atau SVG—atau klik Pilih Folder—ke area kompresor massal di atas.',
        },
        {
          name: 'Pilih target ukuran bersama atau persentase kualitas',
          text: 'Terapkan batas umum (mis. 100 KB atau 200 KB), pilih level kualitas, atau atur batas masing-masing file.',
        },
        {
          name: 'Jalankan antrean Web Worker di latar belakang',
          text: 'Klik Kompres Semua agar browser memproses dua foto sekaligus secara lokal di RAM perangkat tanpa keluar jaringan.',
        },
        {
          name: 'Tinjau hasil penghematan dan unduh satu file ZIP',
          text: 'Cek perbandingan Sebelum/Sesudah pada beberapa sampel lalu simpan seluruh aset dalam satu arsip ZIP lokal.',
        },
      ],
      tipText:
        'Tips: gunakan Kontrol Kualitas (80%–84%) jika mengutamakan kejernihan seragam pada galeri produk, atau Mode Ukuran Target bila setiap file harus patuh batas portal KB.',
      faqHeading: 'Pertanyaan Seputar Kompres Banyak Gambar Sekaligus',
      faqs: [
        {
          q: 'Bagaimana cara kompres beberapa foto sekaligus tanpa diunggah ke server?',
          a: 'Masukkan foto atau folder ke kotak kompresor massal di atas. Seluruh proses berlangsung lokal di browser via Web Workers lalu dikemas ke satu ZIP.',
        },
        {
          q: 'Bisakah saya mengatur target KB berbeda untuk tiap gambar dalam satu batch?',
          a: 'Ya. Klik "Atur target per gambar" pada baris file di antrean sebelum memulai kompresi—misal 20 KB untuk tanda tangan dan 100 KB untuk KTP.',
        },
        {
          q: 'Apakah bisa mencampur JPG, PNG, dan WebP dalam antrean yang sama?',
          a: 'Bisa. Biarkan Format Output pada "Pertahankan format asli" untuk menjaga PNG transparan dan JPG, atau pilih WebP untuk satu website.',
        },
        {
          q: 'Apakah ada batas kuota harian atau watermark pada kompres gambar massal?',
          a: 'Tidak ada akun, batas harian, maupun watermark. Pemrosesan berurutan dua-demi-dua menjaga memori tetap aman untuk puluhan foto hingga 50 MB.',
        },
        {
          q: 'Apakah unduhan ZIP mempertahankan urutan subfolder?',
          a: 'Ya. Saat Anda menjatuhkan folder dari Windows Explorer atau macOS Finder, pembuat ZIP menjaga jalur relatif subfoldernya.',
        },
        {
          q: 'Kapan memakai mode Target KB vs Kualitas % untuk kompres foto banyak?',
          a: 'Gunakan Target KB bila situs mengharuskan batas ketat (mis. 100 KB); pilih Kualitas (78%–85%) untuk tampilan fotografi yang konsisten.',
        },
      ],
      relatedHeading: 'Alat Terkait & Preset Ukuran KB',
      relatedLinks: [
        { href: '/reduce-image-size-in-kb', label: 'Semua Preset Ukuran KB', highlight: true },
        { href: '/compress-jpg', label: 'Kompresor JPG' },
        { href: '/compress-png', label: 'Kompresor PNG' },
        { href: '/compress-webp', label: 'Kompresor WebP' },
        { href: '/compress-image-to-50kb', label: 'Kompres ke 50 KB' },
        { href: '/compress-image-to-100kb', label: 'Kompres ke 100 KB' },
        { href: '/guides/how-to-compress-multiple-images-at-once', label: 'Panduan Alur Massal' },
      ],
    },
    imageResizer: {
      breadcrumb: 'Ubah Ukuran Gambar',
      title: 'Pengubah Ukuran Gambar Online — Ubah Piksel atau %',
      description:
        'Ubah ukuran JPG, PNG, dan WebP berdasarkan lebar & tinggi piksel, persentase, atau preset web di browser dengan kunci rasio aspek.',
      softwareName: 'ImageCompressPlus Pengubah Ukuran Gambar',
      h1: 'Pengubah Ukuran Gambar Online',
      intro:
        'Ubah lebar dan tinggi piksel, skalakan menurut persentase, kunci rasio aspek, dan gabungkan kompresi JPG, PNG, atau WebP langsung di browser.',
      sectionHeading: 'Mengubah Ukuran vs. Mengompresi: Keseimbangan Kualitas',
      sectionBody:
        'Mengecilkan foto 4000×3000px ke 1200×900px membuang piksel berlebih sehingga ukuran file menyusut drastis serta membantu mencegah pergeseran tata letak (CLS) saat cocok dengan atribut HTML. Memperbesar gambar kecil melebihi dimensi aslinya tidak menambah ketajaman baru—selalu mulai dari file beresolusi tertinggi.',
      card1Title: 'Ingin Menargetkan Ukuran KB?',
      card1Desc: 'Kompres langsung ke 50KB, 100KB, atau target kustom.',
      card2Title: 'Optimalkan untuk Website',
      card2Desc: 'Hapus metadata EXIF dan ekspor WebP untuk Core Web Vitals.',
      faqs: [
        {
          q: 'Apakah rasio aspek asli tetap terjaga?',
          a: 'Ya. Saat "Rasio Terkunci" aktif, mengubah lebar akan otomatis menghitung tinggi secara proporsional.',
        },
        {
          q: 'Mengapa mengubah ukuran dulu sebelum mengompres ke batas KB ketat?',
          a: 'Mengurangi piksel kamera berlebih lebih dulu memberi ruang bagi encoder mempertahankan detail jauh lebih tajam pada 50KB–100KB tanpa bercak kotak.',
        },
        {
          q: 'Apakah gambar yang diubah ukurannya diunggah ke server?',
          a: 'Tidak. Resampling Canvas dan pengodean ulang format berjalan sepenuhnya di dalam memori browser Anda.',
        },
      ],
    },
    imageOptimizer: {
      breadcrumb: 'Pengoptimal Gambar Web',
      title: 'Pengoptimal Gambar untuk Web — Perkecil Ukuran & Jaga Ketajaman',
      description:
        'Optimalkan gambar JPG, PNG, dan WebP untuk website di browser Anda. Hapus EXIF tersembunyi, batasi lebar berlebih, dan bandingkan hasilnya.',
      softwareName: 'ImageCompressPlus Pengoptimal Gambar Web',
      h1: 'Pengoptimal Gambar Web',
      intro:
        'Hilangkan metadata kamera yang membengkakkan file, batasi lebar di atas 1920px, dan enkode pada kualitas perseptual 82% untuk loading halaman lebih cepat.',
      headingHint: 'Preset Optimasi Web',
      sectionHeading: 'Optimasi Lossy vs. Lossless',
      sectionBody:
        'Optimasi lossless menghapus header berlebih tanpa merusak ketajaman tepi (ideal untuk logo PNG atau SVG). Optimasi lossy (JPG, WebP, dan AVIF) memangkas derau halus hingga 60%–85% demi percepatan Largest Contentful Paint (LCP).',
      faqs: [
        {
          q: 'Bagaimana ini meningkatkan skor Core Web Vitals?',
          a: 'Dengan membatasi lebar maksimal 1920px, menghapus tag EXIF, dan memakai WebP atau kualitas 82%, gambar hero dimuat jauh lebih cepat untuk LCP.',
        },
        {
          q: 'Sebaiknya pilih WebP atau AVIF untuk optimasi web?',
          a: 'WebP kompatibel di hampir semua browser dan CMS dengan penghematan 25%–35% dibanding JPG, sementara AVIF menghasilkan bobot foto lebih kecil lagi bila didukung.',
        },
        {
          q: 'Apakah optimasi web mempertahankan latar belakang transparan?',
          a: 'Ya. Memilih WebP atau mempertahankan PNG akan menjaga kanal alfa transparansi tetap utuh.',
        },
      ],
    },
    guidesIndex: {
      breadcrumb: 'Panduan Optimasi',
      title: 'Panduan Optimasi Gambar — Kompresi, Format & Kecepatan Web',
      description:
        'Panduan teknis praktis mengenai kompresi lossy vs lossless, perbandingan JPG vs PNG vs WebP, pengaturan kualitas, dan alur batch.',
      h1: 'Panduan Optimasi & Kompresi Gambar',
      intro:
        'Penjelasan teknis yang jelas tentang cara kerja kompresi gambar, pemilihan format, serta menjaga ketajaman di bawah batas ukuran KB.',
    },
  },
};
