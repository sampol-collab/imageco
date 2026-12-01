import type { LocaleCode } from './locales';

export interface ExtensionsUiDictionary {
  selectFolder: string;
  convertAvif: string;
  compressionRatio: string;
  supportedFormatsBadge: string;
  navRatioCalculator: string;
  navSvgOptimizer: string;
  navAvifCompressor: string;
  navOnlineApplications: string;
  navCameraPhotos: string;
  calculator: {
    tabRatioCalc: string;
    tabSizeEstimator: string;
    originalSizeLabel: string;
    compressedSizeLabel: string;
    unitKb: string;
    unitMb: string;
    ratioMetric: string;
    reductionMetric: string;
    savedMetric: string;
    bandwidthMetric: string;
    per10kViews: string;
    widthLabel: string;
    heightLabel: string;
    formatLabel: string;
    qualityTierLabel: string;
    tierLight: string;
    tierBalanced: string;
    tierHigh: string;
    rawBitmapLabel: string;
    estimatedOutputLabel: string;
    recommendedTargetLabel: string;
    bppLabel: string;
    openInCompressor: string;
    noteText: string;
  };
  calculatorPage: {
    breadcrumb: string;
    title: string;
    description: string;
    softwareName: string;
    h1: string;
    intro: string;
    formulaHeading: string;
    formulaBody: string;
    benchmarksHeading: string;
    tableHeaders: [string, string, string, string];
    tableRows: [string, string, string, string][];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}

export const EXTENSIONS_UI: Record<LocaleCode, ExtensionsUiDictionary> = {
  en: {
    selectFolder: 'Select Folder',
    convertAvif: 'Convert to AVIF (modern / WebP fallback)',
    compressionRatio: 'Compression Ratio',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Compression Ratio Calculator',
    navSvgOptimizer: 'SVG Optimizer',
    navAvifCompressor: 'AVIF Compressor',
    navOnlineApplications: 'For Job & Document Portals',
    navCameraPhotos: 'Camera & DSLR Photos',
    calculator: {
      tabRatioCalc: 'Compression Ratio Calculator',
      tabSizeEstimator: 'File Size & Resolution Estimator',
      originalSizeLabel: 'Original File Size',
      compressedSizeLabel: 'Compressed File Size',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'Compression Ratio',
      reductionMetric: 'Size Reduction (%)',
      savedMetric: 'Space Saved',
      bandwidthMetric: 'Bandwidth Saved',
      per10kViews: 'per 10,000 image loads',
      widthLabel: 'Width (px)',
      heightLabel: 'Height (px)',
      formatLabel: 'Output Format',
      qualityTierLabel: 'Quality Setting',
      tierLight: 'High Compression (65%–72%)',
      tierBalanced: 'Balanced Web (78%–85%)',
      tierHigh: 'High Detail (88%–93%)',
      rawBitmapLabel: 'Uncompressed RGB Bitmap',
      estimatedOutputLabel: 'Estimated Compressed Range',
      recommendedTargetLabel: 'Recommended Target Preset',
      bppLabel: 'Bits Per Pixel (approx.)',
      openInCompressor: 'Compress Images at This Target',
      noteText: 'Estimates vary with photo noise, texture density, and transparency complexity.',
    },
    calculatorPage: {
      breadcrumb: 'Compression Ratio Calculator',
      title: 'Image Compression Ratio & File Size Calculator | ImageCompressPlus',
      description:
        'Calculate exact image compression ratio (X:1), percentage reduction, space saved, and estimate compressed file size from pixel resolution and format.',
      softwareName: 'ImageCompressPlus Compression Ratio & File Size Calculator',
      h1: 'Image Compression Ratio & Quality Calculator',
      intro:
        'Measure your exact compression ratio (e.g., 5.2:1), percentage saved, and bandwidth impact—or estimate the ideal target KB file size from image dimensions and format before compressing.',
      formulaHeading: 'How Image Compression Ratio & Percentage Are Calculated',
      formulaBody:
        'Compression Ratio divides Original File Size by Compressed File Size (Original ÷ Compressed : 1). A 2 MB photo compressed to 200 KB achieves a 10.24:1 compression ratio, representing a 90.2% file size reduction.',
      benchmarksHeading: 'Typical Image Compression Ratio Benchmarks by Format',
      tableHeaders: ['Format / Mode', 'Typical Ratio', 'Size Reduction', 'Best Use Case'],
      tableRows: [
        ['JPG (78%–85% quality)', '4:1 to 10:1', '75% – 90%', 'Camera photos, portals, email'],
        ['WebP (balanced web)', '6:1 to 14:1', '83% – 93%', 'Websites, Core Web Vitals, WordPress'],
        ['AVIF (next-gen)', '8:1 to 18:1', '88% – 94%', 'Modern web graphics & high-density screens'],
        ['PNG (lossless + palette)', '1.2:1 to 3.5:1', '15% – 70%', 'Logos, screenshots, crisp text'],
        ['SVG (XML minification)', '1.1:1 to 2.2:1', '10% – 55%', 'Vector icons, UI illustrations'],
      ],
      faqHeading: 'Compression Ratio, Quality & Resolution Questions',
      faqs: [
        {
          q: 'What is a good image compression ratio for websites?',
          a: 'A compression ratio between 4:1 and 10:1 (75%–90% size reduction) is typical when converting unoptimized camera exports into web-ready JPG or WebP without noticeable quality loss.',
        },
        {
          q: 'How does resolution affect compressed file size?',
          a: 'Doubling pixel width and height multiplies pixel count by 4×. Scaling a 4000×3000px image down to 1600×1200px cuts raw pixel data by 84% before compression even begins.',
        },
        {
          q: 'Does higher compression percentage always hurt visual quality?',
          a: 'No. Much of the initial 60%–75% reduction comes from stripping EXIF metadata and imperceptible color precision. Visible artifacts mainly appear if you push quality below ~60% or keep dimensions too small.',
        },
      ],
    },
  },
  es: {
    selectFolder: 'Seleccionar carpeta',
    convertAvif: 'Convertir a AVIF (moderno / respaldo WebP)',
    compressionRatio: 'Ratio de compresión',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Calculadora de ratio',
    navSvgOptimizer: 'Optimizador SVG',
    navAvifCompressor: 'Compresor AVIF',
    navOnlineApplications: 'Para trámites y CV',
    navCameraPhotos: 'Fotos de cámara y móvil',
    calculator: {
      tabRatioCalc: 'Calculadora de ratio de compresión',
      tabSizeEstimator: 'Estimador de peso y resolución',
      originalSizeLabel: 'Tamaño original',
      compressedSizeLabel: 'Tamaño comprimido',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'Ratio de compresión',
      reductionMetric: 'Reducción (%)',
      savedMetric: 'Espacio ahorrado',
      bandwidthMetric: 'Ancho de banda ahorrado',
      per10kViews: 'por cada 10 000 cargas',
      widthLabel: 'Ancho (px)',
      heightLabel: 'Alto (px)',
      formatLabel: 'Formato de salida',
      qualityTierLabel: 'Nivel de calidad',
      tierLight: 'Alta compresión (65%–72%)',
      tierBalanced: 'Web equilibrado (78%–85%)',
      tierHigh: 'Alta nitidez (88%–93%)',
      rawBitmapLabel: 'Mapa de bits RGB sin comprimir',
      estimatedOutputLabel: 'Peso comprimido estimado',
      recommendedTargetLabel: 'Objetivo recomendado',
      bppLabel: 'Bits por píxel (aprox.)',
      openInCompressor: 'Comprimir con este objetivo',
      noteText: 'Las estimaciones varían según el ruido fotográfico y nivel de detalle.',
    },
    calculatorPage: {
      breadcrumb: 'Calculadora de ratio',
      title: 'Calculadora de Ratio de Compresión y Peso de Imagen | ImageCompressPlus',
      description:
        'Calcula el ratio exacto de compresión (X:1), el porcentaje de ahorro y estima el tamaño en KB según resolución y formato.',
      softwareName: 'Calculadora de Ratio de Compresión ImageCompressPlus',
      h1: 'Calculadora de Ratio de Compresión y Peso',
      intro:
        'Calcula el ratio de compresión exacto (ej. 5.2:1), porcentaje reducido y ahorro de ancho de banda, o estima el objetivo en KB ideal según tus píxeles.',
      formulaHeading: 'Cómo se calcula el ratio y porcentaje de compresión',
      formulaBody:
        'El ratio de compresión divide el tamaño original entre el tamaño comprimido (Original ÷ Comprimido : 1). Bajar de 2 MB a 200 KB equivale a 10.24:1 (90,2% de reducción).',
      benchmarksHeading: 'Ratios típicos de compresión por formato',
      tableHeaders: ['Formato / Modo', 'Ratio típico', 'Reducción', 'Uso ideal'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 a 10:1', '75% – 90%', 'Fotos de cámara, trámites, correo'],
        ['WebP (web)', '6:1 a 14:1', '83% – 93%', 'Sitios web, Core Web Vitals, WordPress'],
        ['AVIF', '8:1 a 18:1', '88% – 94%', 'Web moderna y pantallas retina'],
        ['PNG (paleta)', '1.2:1 a 3.5:1', '15% – 70%', 'Logotipos, capturas, texto nítido'],
        ['SVG (XML)', '1.1:1 a 2.2:1', '10% – 55%', 'Iconos vectoriales e ilustraciones'],
      ],
      faqHeading: 'Preguntas sobre ratio y calidad de imagen',
      faqs: [
        {
          q: '¿Qué ratio de compresión es bueno para una página web?',
          a: 'Un ratio entre 4:1 y 10:1 (75%–90% menos peso) es habitual al pasar fotos sin optimizar a WebP o JPG sin pérdida visible.',
        },
        {
          q: '¿Cómo influye la resolución en el tamaño final?',
          a: 'Duplicar ancho y alto cuadruplica los píxeles. Reducir 4000×3000px a 1600×1200px elimina el 84% de los píxeles antes de comprimir.',
        },
      ],
    },
  },
  pt: {
    selectFolder: 'Selecionar pasta',
    convertAvif: 'Converter para AVIF (moderno / fallback WebP)',
    compressionRatio: 'Taxa de compressão',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Calculadora de taxa',
    navSvgOptimizer: 'Otimizador SVG',
    navAvifCompressor: 'Compressor AVIF',
    navOnlineApplications: 'Para editais e vagas',
    navCameraPhotos: 'Fotos de câmera e celular',
    calculator: {
      tabRatioCalc: 'Calculadora de taxa de compressão',
      tabSizeEstimator: 'Estimador de tamanho e resolução',
      originalSizeLabel: 'Tamanho original',
      compressedSizeLabel: 'Tamanho comprimido',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'Taxa de compressão',
      reductionMetric: 'Redução (%)',
      savedMetric: 'Espaço economizado',
      bandwidthMetric: 'Tráfego economizado',
      per10kViews: 'a cada 10.000 visualizações',
      widthLabel: 'Largura (px)',
      heightLabel: 'Altura (px)',
      formatLabel: 'Formato de saída',
      qualityTierLabel: 'Nível de qualidade',
      tierLight: 'Alta compressão (65%–72%)',
      tierBalanced: 'Equilibrado Web (78%–85%)',
      tierHigh: 'Alta nitidez (88%–93%)',
      rawBitmapLabel: 'Bitmap RGB sem compressão',
      estimatedOutputLabel: 'Faixa estimada',
      recommendedTargetLabel: 'Meta recomendada',
      bppLabel: 'Bits por pixel (aprox.)',
      openInCompressor: 'Comprimir com esta meta',
      noteText: 'As estimativas variam conforme textura e transparência da imagem.',
    },
    calculatorPage: {
      breadcrumb: 'Calculadora de taxa',
      title: 'Calculadora de Taxa de Compressão de Imagem | ImageCompressPlus',
      description:
        'Calcule a taxa de compressão exata (X:1), percentual reduzido e estime o peso em KB a partir da resolução e formato.',
      softwareName: 'Calculadora de Taxa ImageCompressPlus',
      h1: 'Calculadora de Taxa de Compressão e Tamanho',
      intro:
        'Calcule a taxa exata de compressão (ex.: 5.2:1), economia percentual e consumo de banda, ou estime o alvo em KB ideal pela resolução.',
      formulaHeading: 'Como a taxa de compressão é calculada',
      formulaBody:
        'Divide-se o tamanho original pelo comprimido (Original ÷ Comprimido : 1). Reduzir 2 MB para 200 KB resulta em taxa de 10.24:1 (90,2% menor).',
      benchmarksHeading: 'Taxas típicas de compressão por formato',
      tableHeaders: ['Formato', 'Taxa típica', 'Redução', 'Uso ideal'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 a 10:1', '75% – 90%', 'Fotos de câmera, editais, e-mail'],
        ['WebP (web)', '6:1 a 14:1', '83% – 93%', 'Sites, Core Web Vitals, WordPress'],
        ['AVIF', '8:1 a 18:1', '88% – 94%', 'Web moderna e alta densidade'],
        ['PNG (paleta)', '1.2:1 a 3.5:1', '15% – 70%', 'Logotipos, capturas, texto nítido'],
        ['SVG (XML)', '1.1:1 a 2.2:1', '10% – 55%', 'Ícones vetoriais e ilustrações'],
      ],
      faqHeading: 'Perguntas sobre taxa e resolução',
      faqs: [
        {
          q: 'Qual é uma boa taxa de compressão para sites?',
          a: 'Entre 4:1 e 10:1 (75%–90% de economia) é o padrão ao otimizar fotos brutas para WebP ou JPG mantendo ótima nitidez.',
        },
      ],
    },
  },
  fr: {
    selectFolder: 'Choisir un dossier',
    convertAvif: 'Convertir en AVIF (moderne / repli WebP)',
    compressionRatio: 'Ratio de compression',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Calculateur de ratio',
    navSvgOptimizer: 'Optimiseur SVG',
    navAvifCompressor: 'Compresseur AVIF',
    navOnlineApplications: 'Dossiers et candidatures',
    navCameraPhotos: 'Photos appareil & mobile',
    calculator: {
      tabRatioCalc: 'Calculateur de ratio de compression',
      tabSizeEstimator: 'Estimateur poids & résolution',
      originalSizeLabel: 'Taille d’origine',
      compressedSizeLabel: 'Taille compressée',
      unitKb: 'Ko',
      unitMb: 'Mo',
      ratioMetric: 'Ratio de compression',
      reductionMetric: 'Réduction (%)',
      savedMetric: 'Espace économisé',
      bandwidthMetric: 'Bande passante économisée',
      per10kViews: 'pour 10 000 affichages',
      widthLabel: 'Largeur (px)',
      heightLabel: 'Hauteur (px)',
      formatLabel: 'Format de sortie',
      qualityTierLabel: 'Réglage qualité',
      tierLight: 'Forte compression (65%–72%)',
      tierBalanced: 'Web équilibré (78%–85%)',
      tierHigh: 'Haute netteté (88%–93%)',
      rawBitmapLabel: 'Bitmap RGB non compressé',
      estimatedOutputLabel: 'Plage estimée',
      recommendedTargetLabel: 'Cible recommandée',
      bppLabel: 'Bits par pixel (env.)',
      openInCompressor: 'Compresser vers cette cible',
      noteText: 'Les estimations varient selon le bruit photo et la complexité.',
    },
    calculatorPage: {
      breadcrumb: 'Calculateur de ratio',
      title: 'Calculateur de Ratio de Compression d’Image | ImageCompressPlus',
      description:
        'Calculez le ratio exact de compression (X:1), le pourcentage gagné et estimez le poids en Ko selon la résolution.',
      softwareName: 'Calculateur de Ratio ImageCompressPlus',
      h1: 'Calculateur de Ratio de Compression & Poids',
      intro:
        'Mesurez votre ratio de compression exact (ex. 5.2:1), l’économie en pourcentage et estimez le poids cible idéal selon les dimensions.',
      formulaHeading: 'Comment est calculé le ratio de compression',
      formulaBody:
        'Le ratio divise le poids initial par le poids final (Original ÷ Compressé : 1). Réduire 2 Mo à 200 Ko donne un ratio de 10.24:1 (90,2% de gain).',
      benchmarksHeading: 'Ratios moyens par format d’image',
      tableHeaders: ['Format', 'Ratio courant', 'Gain de poids', 'Meilleur usage'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 à 10:1', '75% – 90%', 'Photos, formulaires, e-mails'],
        ['WebP (web)', '6:1 à 14:1', '83% – 93%', 'Sites web, Core Web Vitals, WordPress'],
        ['AVIF', '8:1 à 18:1', '88% – 94%', 'Web moderne haute densité'],
        ['PNG (palette)', '1.2:1 à 3.5:1', '15% – 70%', 'Logos, captures d’écran'],
        ['SVG (XML)', '1.1:1 à 2.2:1', '10% – 55%', 'Icônes et graphiques vectoriels'],
      ],
      faqHeading: 'Questions sur le ratio et la qualité',
      faqs: [
        {
          q: 'Quel ratio de compression viser pour le web ?',
          a: 'Un ratio de 4:1 à 10:1 (75%–90% de réduction) est courant lors de la conversion de photos lourdes vers WebP ou JPG.',
        },
      ],
    },
  },
  de: {
    selectFolder: 'Ordner auswählen',
    convertAvif: 'In AVIF konvertieren (modern / WebP-Fallback)',
    compressionRatio: 'Kompressionsrate',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Kompressionsrechner',
    navSvgOptimizer: 'SVG-Optimierer',
    navAvifCompressor: 'AVIF-Kompressor',
    navOnlineApplications: 'Bewerbungen & Portale',
    navCameraPhotos: 'Kamera- & DSLR-Fotos',
    calculator: {
      tabRatioCalc: 'Kompressionsrate-Rechner',
      tabSizeEstimator: 'Dateigröße & Auflösung Schätzer',
      originalSizeLabel: 'Originalgröße',
      compressedSizeLabel: 'Komprimierte Größe',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'Kompressionsfaktor',
      reductionMetric: 'Reduktion (%)',
      savedMetric: 'Eingesparter Speicher',
      bandwidthMetric: 'Eingesparter Traffic',
      per10kViews: 'pro 10.000 Aufrufe',
      widthLabel: 'Breite (px)',
      heightLabel: 'Höhe (px)',
      formatLabel: 'Ausgabeformat',
      qualityTierLabel: 'Qualitätsstufe',
      tierLight: 'Starke Kompression (65%–72%)',
      tierBalanced: 'Ausgewogen Web (78%–85%)',
      tierHigh: 'Hohe Detailschärfe (88%–93%)',
      rawBitmapLabel: 'Unkomprimiertes RGB-Bitmap',
      estimatedOutputLabel: 'Geschätzte Dateigröße',
      recommendedTargetLabel: 'Empfohlenes Ziel-Preset',
      bppLabel: 'Bits pro Pixel (ca.)',
      openInCompressor: 'Mit diesem Ziel komprimieren',
      noteText: 'Schätzwerte hängen von Bildrauschen, Texturen und Transparenz ab.',
    },
    calculatorPage: {
      breadcrumb: 'Kompressionsrechner',
      title: 'Bildkompressionsrate- & Dateigrößen-Rechner | ImageCompressPlus',
      description:
        'Berechnen Sie die genaue Kompressionsrate (X:1), prozentuale Ersparnis und schätzen Sie Zielgrößen anhand von Pixelmaßen.',
      softwareName: 'ImageCompressPlus Kompressionsrechner',
      h1: 'Bildkompressionsrate- & Qualitätsrechner',
      intro:
        'Ermitteln Sie Ihren exakten Kompressionsfaktor (z. B. 5.2:1), die Ersparnis in Prozent sowie den Bandbreitenvorteil – oder schätzen Sie KB-Ziele vorab.',
      formulaHeading: 'So werden Kompressionsfaktor und Prozent berechnet',
      formulaBody:
        'Der Kompressionsfaktor teilt die Originalgröße durch die komprimierte Größe (Original ÷ Komprimiert : 1). 2 MB auf 200 KB entsprechen 10.24:1 (90,2% Ersparnis).',
      benchmarksHeading: 'Typische Kompressionsraten nach Format',
      tableHeaders: ['Format', 'Typische Rate', 'Reduktion', 'Einsatzbereich'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 bis 10:1', '75% – 90%', 'Kamerafotos, Portale, E-Mail'],
        ['WebP (Web)', '6:1 bis 14:1', '83% – 93%', 'Websites, Core Web Vitals, WordPress'],
        ['AVIF', '8:1 bis 18:1', '88% – 94%', 'Moderne Webgrafiken'],
        ['PNG (Palette)', '1.2:1 bis 3.5:1', '15% – 70%', 'Logos, Screenshots, scharfe Texte'],
        ['SVG (XML)', '1.1:1 bis 2.2:1', '10% – 55%', 'Vektoricons und Illustrationen'],
      ],
      faqHeading: 'Fragen zu Kompressionsrate & Auflösung',
      faqs: [
        {
          q: 'Welche Kompressionsrate ist für Websites ideal?',
          a: 'Ein Faktor von 4:1 bis 10:1 (75%–90% kleiner) ist beim Umwandeln großer Originalfotos in WebP oder JPG üblich.',
        },
      ],
    },
  },
  ja: {
    selectFolder: 'フォルダを選択',
    convertAvif: 'AVIFに変換（最新 / 非対応時はWebP）',
    compressionRatio: '圧縮率（倍率）',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: '圧縮率計算ツール',
    navSvgOptimizer: 'SVG最適化',
    navAvifCompressor: 'AVIF圧縮',
    navOnlineApplications: '履歴書・応募書類用',
    navCameraPhotos: 'カメラ・スマホ写真',
    calculator: {
      tabRatioCalc: '画像圧縮率計算機',
      tabSizeEstimator: '解像度・容量シミュレーター',
      originalSizeLabel: '元のファイルサイズ',
      compressedSizeLabel: '圧縮後のサイズ',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: '圧縮倍率',
      reductionMetric: '削減率 (%)',
      savedMetric: '削減容量',
      bandwidthMetric: '通信量削減',
      per10kViews: '1万回表示あたり',
      widthLabel: '幅 (px)',
      heightLabel: '高さ (px)',
      formatLabel: '出力形式',
      qualityTierLabel: '画質設定',
      tierLight: '高圧縮 (65%–72%)',
      tierBalanced: 'Web標準 (78%–85%)',
      tierHigh: '高精細 (88%–93%)',
      rawBitmapLabel: '非圧縮RGBサイズ',
      estimatedOutputLabel: '推定圧縮サイズ範囲',
      recommendedTargetLabel: '推奨ターゲット容量',
      bppLabel: 'ピクセルあたりビット数',
      openInCompressor: 'この目標値で圧縮する',
      noteText: '画像の細かさやノイズ量により実際のサイズは前後します。',
    },
    calculatorPage: {
      breadcrumb: '圧縮率計算ツール',
      title: '画像圧縮率・ファイルサイズ計算ツール | ImageCompressPlus',
      description:
        '元の容量と圧縮後の容量から正確な圧縮倍率（X:1）や削減率％を計算し、ピクセル数と形式から理想的な目標KBを算出します。',
      softwareName: 'ImageCompressPlus 圧縮率計算ツール',
      h1: '画像圧縮率・ファイルサイズ計算ツール',
      intro:
        '圧縮倍率（例：5.2:1）や削減率％、帯域節約量を正確に算出します。解像度と出力形式から推奨KB目標を見積もることも可能です。',
      formulaHeading: '圧縮倍率と削減率の計算式',
      formulaBody:
        '圧縮倍率は「元サイズ ÷ 圧縮後サイズ」で算出されます。たとえば2MBの画像を200KBへ圧縮すると10.24:1（90.2%削減）になります。',
      benchmarksHeading: '形式別の一般的な圧縮率目安',
      tableHeaders: ['形式', '圧縮倍率目安', '削減率', '主な用途'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 〜 10:1', '75% – 90%', '写真、申請フォーム、メール添付'],
        ['WebP (Web)', '6:1 〜 14:1', '83% – 93%', 'Webサイト高速化、Core Web Vitals'],
        ['AVIF', '8:1 〜 18:1', '88% – 94%', '次世代高圧縮Web画像'],
        ['PNG (パレット最適化)', '1.2:1 〜 3.5:1', '15% – 70%', 'ロゴ、スクリーンショット'],
        ['SVG (XML最適化)', '1.1:1 〜 2.2:1', '10% – 55%', 'ベクターアイコン・図解'],
      ],
      faqHeading: '圧縮率・解像度に関するよくある質問',
      faqs: [
        {
          q: 'Webサイトに最適な画像圧縮率はどれくらいですか？',
          a: '元のカメラ写真からWebPまたはJPGへ変換する場合、画質劣化を抑えつつ4:1〜10:1（75%〜90%削減）程度が一般的です。',
        },
      ],
    },
  },
  'zh-cn': {
    selectFolder: '选择文件夹',
    convertAvif: '转为 AVIF（现代格式 / 自动回退 WebP）',
    compressionRatio: '压缩比率',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: '压缩率计算器',
    navSvgOptimizer: 'SVG 矢量优化',
    navAvifCompressor: 'AVIF 压缩器',
    navOnlineApplications: '网申与证件上传',
    navCameraPhotos: '相机与手机大图',
    calculator: {
      tabRatioCalc: '图片压缩比计算器',
      tabSizeEstimator: '分辨率与大小估算器',
      originalSizeLabel: '原始文件大小',
      compressedSizeLabel: '压缩后大小',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: '压缩比',
      reductionMetric: '体积减少 (%)',
      savedMetric: '节省空间',
      bandwidthMetric: '节省流量',
      per10kViews: '每 10,000 次加载',
      widthLabel: '宽度 (px)',
      heightLabel: '高度 (px)',
      formatLabel: '输出格式',
      qualityTierLabel: '画质档位',
      tierLight: '高压缩比 (65%–72%)',
      tierBalanced: '网页均衡 (78%–85%)',
      tierHigh: '高画质 (88%–93%)',
      rawBitmapLabel: '未压缩 RGB 位图体积',
      estimatedOutputLabel: '预计压缩大小范围',
      recommendedTargetLabel: '推荐目标预设',
      bppLabel: '每像素比特数 (估算)',
      openInCompressor: '按此目标体积开始压缩',
      noteText: '实际结果会随画面噪点、纹理复杂度与透明通道变化。',
    },
    calculatorPage: {
      breadcrumb: '压缩率计算器',
      title: '图片压缩比与文件大小计算器 | ImageCompressPlus',
      description:
        '精准计算图片压缩比例（X:1）、缩减百分比与带宽节省，也可根据像素尺寸和格式预估目标 KB 大小。',
      softwareName: 'ImageCompressPlus 图片压缩比计算器',
      h1: '图片压缩比与文件体积计算器',
      intro:
        '快速计算准确压缩比（如 5.2:1）、体积缩减百分比和流量节省；也可输入宽高像素与目标格式，预估理想的目标 KB 数值。',
      formulaHeading: '压缩比与减少百分比计算方法',
      formulaBody:
        '压缩比 = 原始大小 ÷ 压缩后大小。例如将 2 MB 照片压缩至 200 KB，压缩比约为 10.24:1，体积缩减 90.2%。',
      benchmarksHeading: '常见格式压缩比参考基准',
      tableHeaders: ['图片格式', '常见压缩比', '体积缩减', '最佳适用场景'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 至 10:1', '75% – 90%', '相机照片、网申报名、邮件附件'],
        ['WebP (网页推荐)', '6:1 至 14:1', '83% – 93%', '网站加速、Core Web Vitals、博客'],
        ['AVIF (新一代)', '8:1 至 18:1', '88% – 94%', '现代超小体积网页图片'],
        ['PNG (调色板优化)', '1.2:1 至 3.5:1', '15% – 70%', 'Logo 图标、清晰软件截图'],
        ['SVG (XML 精简)', '1.1:1 至 2.2:1', '10% – 55%', '矢量图标与 UI 插画'],
      ],
      faqHeading: '关于压缩比与画质的常见问题',
      faqs: [
        {
          q: '网页图片达到多少压缩比比较理想？',
          a: '将未优化相机原图转为 WebP 或 JPG 时，4:1 至 10:1（减小 75%–90%）通常能在肉眼无明显失真的前提下大幅提速。',
        },
      ],
    },
  },
  hi: {
    selectFolder: 'फ़ोल्डर चुनें',
    convertAvif: 'AVIF में बदलें (आधुनिक / WebP विकल्प)',
    compressionRatio: 'कम्प्रेशन अनुपात',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'रेशियो कैलकुलेटर',
    navSvgOptimizer: 'SVG ऑप्टिमाइज़र',
    navAvifCompressor: 'AVIF कंप्रेसर',
    navOnlineApplications: 'ऑनलाइन फॉर्म और नौकरी पोर्टल',
    navCameraPhotos: 'कैमरा और मोबाइल फोटो',
    calculator: {
      tabRatioCalc: 'इमेज कम्प्रेशन रेशियो कैलकुलेटर',
      tabSizeEstimator: 'साइज और रेज़ोल्यूशन अनुमानक',
      originalSizeLabel: 'ओरिजिनल फाइल साइज',
      compressedSizeLabel: 'कम्प्रेस्ड साइज',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'कम्प्रेशन रेशियो',
      reductionMetric: 'साइज में कमी (%)',
      savedMetric: 'बचा हुआ स्टोरेज',
      bandwidthMetric: 'डेटा की बचत',
      per10kViews: 'प्रति 10,000 व्यूज़',
      widthLabel: 'चौड़ाई (px)',
      heightLabel: 'ऊंचाई (px)',
      formatLabel: 'आउटपुट फॉर्मेट',
      qualityTierLabel: 'क्वालिटी स्तर',
      tierLight: 'अधिक कम्प्रेशन (65%–72%)',
      tierBalanced: 'संतुलित वेब (78%–85%)',
      tierHigh: 'हाई डिटेल (88%–93%)',
      rawBitmapLabel: 'अनकम्प्रेस्ड RGB बिटमैप',
      estimatedOutputLabel: 'अनुमानित आउटपुट रेंज',
      recommendedTargetLabel: 'सुझाया गया टारगेट',
      bppLabel: 'बिट्स प्रति पिक्सेल',
      openInCompressor: 'इस टारगेट पर कंप्रेस करें',
      noteText: 'फोटो के विवरण और पारदर्शिता के अनुसार वास्तविक साइज बदल सकता है।',
    },
    calculatorPage: {
      breadcrumb: 'रेशियो कैलकुलेटर',
      title: 'इमेज कम्प्रेशन रेशियो और साइज कैलकुलेटर | ImageCompressPlus',
      description:
        'सटीक कम्प्रेशन रेशियो (X:1), प्रतिशत बचत और इमेज डाइमेंशन के आधार पर टारगेट KB का अनुमान लगाएं।',
      softwareName: 'ImageCompressPlus कम्प्रेशन रेशियो कैलकुलेटर',
      h1: 'इमेज कम्प्रेशन रेशियो और क्वालिटी कैलकुलेटर',
      intro:
        'इमेज का सटीक कम्प्रेशन अनुपात (जैसे 5.2:1), प्रतिशत कमी और बैंडविड्थ बचत की गणना करें या पिक्सल आकार से सही KB टारगेट जानें।',
      formulaHeading: 'कम्प्रेशन अनुपात कैसे गिना जाता है',
      formulaBody:
        'ओरिजिनल साइज को कम्प्रेस्ड साइज से भाग दिया जाता है। जैसे 2 MB से 200 KB करने पर 10.24:1 अनुपात और 90.2% बचत मिलती है।',
      benchmarksHeading: 'फॉर्मेट के अनुसार सामान्य कम्प्रेशन रेशियो',
      tableHeaders: ['फॉर्मेट', 'सामान्य रेशियो', 'साइज बचत', 'मुख्य उपयोग'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 से 10:1', '75% – 90%', 'कैमरा फोटो, फॉर्म, ईमेल'],
        ['WebP (वेब)', '6:1 से 14:1', '83% – 93%', 'वेबसाइट, Core Web Vitals'],
        ['AVIF', '8:1 से 18:1', '88% – 94%', 'आधुनिक वेब और हाई-DPI'],
        ['PNG (पैलेट)', '1.2:1 से 3.5:1', '15% – 70%', 'लोगो, स्क्रीनशॉट'],
        ['SVG (XML)', '1.1:1 से 2.2:1', '10% – 55%', 'वेक्टर आइकन और ग्राफिक्स'],
      ],
      faqHeading: 'कम्प्रेशन रेशियो से जुड़े प्रश्न',
      faqs: [
        {
          q: 'वेबसाइट के लिए अच्छा कम्प्रेशन रेशियो क्या है?',
          a: 'कैमरा फोटो को WebP या JPG में बदलते समय 4:1 से 10:1 (75%–90% कमी) बिना खराब हुए तेज लोडिंग देता है।',
        },
      ],
    },
  },
  ar: {
    selectFolder: 'اختيار مجلد',
    convertAvif: 'تحويل إلى AVIF (حديث / بديل WebP)',
    compressionRatio: 'نسبة الضغط',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'حاسبة نسبة الضغط',
    navSvgOptimizer: 'محسّن SVG',
    navAvifCompressor: 'ضاغط AVIF',
    navOnlineApplications: 'لبوابات التوظيف والوثائق',
    navCameraPhotos: 'صور الكاميرا والهاتف',
    calculator: {
      tabRatioCalc: 'حاسبة نسبة ضغط الصور',
      tabSizeEstimator: 'مُقدّر الحجم والأبعاد',
      originalSizeLabel: 'الحجم الأصلي',
      compressedSizeLabel: 'الحجم بعد الضغط',
      unitKb: 'ك.ب',
      unitMb: 'م.ب',
      ratioMetric: 'نسبة الضغط',
      reductionMetric: 'نسبة التوفير (%)',
      savedMetric: 'المساحة الموفرة',
      bandwidthMetric: 'البيانات الموفرة',
      per10kViews: 'لكل 10,000 تحميل',
      widthLabel: 'العرض (بكسل)',
      heightLabel: 'الارتفاع (بكسل)',
      formatLabel: 'صيغة الإخراج',
      qualityTierLabel: 'مستوى الجودة',
      tierLight: 'ضغط قوي (65%–72%)',
      tierBalanced: 'متوازن للويب (78%–85%)',
      tierHigh: 'دقة عالية (88%–93%)',
      rawBitmapLabel: 'حجم RGB غير مضغوط',
      estimatedOutputLabel: 'الحجم المتوقع بعد الضغط',
      recommendedTargetLabel: 'الهدف الموصى به',
      bppLabel: 'بت لكل بكسل (تقريباً)',
      openInCompressor: 'اضغط الصور بهذا الهدف',
      noteText: 'تختلف التقديرات حسب تفاصيل الصورة والشفافية.',
    },
    calculatorPage: {
      breadcrumb: 'حاسبة نسبة الضغط',
      title: 'حاسبة نسبة ضغط الصور وحجم الملف | ImageCompressPlus',
      description:
        'احسب نسبة الضغط الدقيقة (X:1) ونسبة التوفير المئوية وقدّر حجم الملف المناسب بالكيلوبايت حسب الأبعاد والصيغة.',
      softwareName: 'حاسبة نسبة الضغط ImageCompressPlus',
      h1: 'حاسبة نسبة الضغط والجودة للصور',
      intro:
        'احسب نسبة الضغط الفعلية (مثل 5.2:1) والنسبة المئوية للتقليص وتوفير البيانات، أو قدّر الهدف المثالي بالكيلوبايت قبل البدء.',
      formulaHeading: 'كيف تُحسب نسبة الضغط',
      formulaBody:
        'تُقسم المساحة الأصلية على المساحة المضغوطة. تقليص صورة 2 ميجابايت إلى 200 كيلوبايت يحقق نسبة ضغط 10.24:1 أي توفير 90.2%.',
      benchmarksHeading: 'معدلات الضغط المعتادة حسب الصيغة',
      tableHeaders: ['الصيغة', 'نسبة الضغط', 'نسبة التوفير', 'الاستخدام الأفضل'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 إلى 10:1', '75% – 90%', 'صور الكاميرا، الطلبات، البريد'],
        ['WebP (للويب)', '6:1 إلى 14:1', '83% – 93%', 'المواقع، Core Web Vitals، ووردبريس'],
        ['AVIF', '8:1 إلى 18:1', '88% – 94%', 'صور الويب الحديثة'],
        ['PNG (باليت)', '1.2:1 إلى 3.5:1', '15% – 70%', 'الشعارات ولقطات الشاشة'],
        ['SVG (XML)', '1.1:1 إلى 2.2:1', '10% – 55%', 'الأيقونات والرسوم المتجهة'],
      ],
      faqHeading: 'أسئلة حول نسبة الضغط والدقة',
      faqs: [
        {
          q: 'ما هي نسبة الضغط الجيدة لصور المواقع؟',
          a: 'تحقيق نسبة بين 4:1 و10:1 (توفير 75%–90%) أمر شائع عند تحويل صور الكاميرا إلى WebP أو JPG مع جودة ممتازة.',
        },
      ],
    },
  },
  id: {
    selectFolder: 'Pilih Folder',
    convertAvif: 'Konversi ke AVIF (modern / cadangan WebP)',
    compressionRatio: 'Rasio Kompresi',
    supportedFormatsBadge: 'JPG · PNG · WebP · SVG · AVIF · BMP',
    navRatioCalculator: 'Kalkulator Rasio Kompresi',
    navSvgOptimizer: 'Pengoptimal SVG',
    navAvifCompressor: 'Kompresor AVIF',
    navOnlineApplications: 'Untuk Lamaran & Dokumen',
    navCameraPhotos: 'Foto Kamera & HP',
    calculator: {
      tabRatioCalc: 'Kalkulator Rasio Kompresi',
      tabSizeEstimator: 'Estimator Ukuran & Resolusi',
      originalSizeLabel: 'Ukuran File Asli',
      compressedSizeLabel: 'Ukuran Setelah Kompresi',
      unitKb: 'KB',
      unitMb: 'MB',
      ratioMetric: 'Rasio Kompresi',
      reductionMetric: 'Pengurangan Ukuran (%)',
      savedMetric: 'Ruang Dihemat',
      bandwidthMetric: 'Bandwidth Dihemat',
      per10kViews: 'per 10.000 tayangan',
      widthLabel: 'Lebar (px)',
      heightLabel: 'Tinggi (px)',
      formatLabel: 'Format Output',
      qualityTierLabel: 'Tingkat Kualitas',
      tierLight: 'Kompresi Tinggi (65%–72%)',
      tierBalanced: 'Seimbang Web (78%–85%)',
      tierHigh: 'Detail Tinggi (88%–93%)',
      rawBitmapLabel: 'Bitmap RGB Tanpa Kompresi',
      estimatedOutputLabel: 'Perkiraan Ukuran Output',
      recommendedTargetLabel: 'Target Preset Disarankan',
      bppLabel: 'Bit Per Piksel (perkiraan)',
      openInCompressor: 'Kompres di Target Ini',
      noteText: 'Perkiraan bergantung pada detail tekstur foto dan transparansi.',
    },
    calculatorPage: {
      breadcrumb: 'Kalkulator Rasio',
      title: 'Kalkulator Rasio Kompresi & Ukuran Gambar | ImageCompressPlus',
      description:
        'Hitung rasio kompresi gambar (X:1), persentase penghematan ruang, dan perkiraan ukuran KB berdasarkan resolusi serta format.',
      softwareName: 'Kalkulator Rasio ImageCompressPlus',
      h1: 'Kalkulator Rasio Kompresi & Kualitas Gambar',
      intro:
        'Hitung rasio kompresi secara tepat (misal 5.2:1), persentase pengurangan ukuran, dan penghematan bandwidth, atau perkirakan target KB ideal dari dimensi gambar.',
      formulaHeading: 'Cara Menghitung Rasio Kompresi Gambar',
      formulaBody:
        'Rasio kompresi membagi ukuran file asli dengan ukuran setelah kompresi. Mengurangi file 2 MB menjadi 200 KB menghasilkan rasio 10.24:1 (hemat 90,2%).',
      benchmarksHeading: 'Acuan Rasio Kompresi per Format',
      tableHeaders: ['Format', 'Rasio Umum', 'Penghematan', 'Penggunaan Terbaik'],
      tableRows: [
        ['JPG (78%–85%)', '4:1 hingga 10:1', '75% – 90%', 'Foto kamera, formulir, email'],
        ['WebP (web)', '6:1 hingga 14:1', '83% – 93%', 'Website, Core Web Vitals, WordPress'],
        ['AVIF', '8:1 hingga 18:1', '88% – 94%', 'Aset web modern'],
        ['PNG (palet)', '1.2:1 hingga 3.5:1', '15% – 70%', 'Logo, tangkapan layar, teks tajam'],
        ['SVG (XML)', '1.1:1 hingga 2.2:1', '10% – 55%', 'Ikon vektor dan ilustrasi UI'],
      ],
      faqHeading: 'Pertanyaan tentang Rasio & Resolusi',
      faqs: [
        {
          q: 'Berapa rasio kompresi yang ideal untuk website?',
          a: 'Rasio antara 4:1 hingga 10:1 (penghematan 75%–90%) umum tercapai saat mengonversi foto kamera mentah ke WebP atau JPG tanpa mengurangi ketajaman.',
        },
      ],
    },
  },
};

export function getExtensionsUi(locale: LocaleCode = 'en'): ExtensionsUiDictionary {
  return EXTENSIONS_UI[locale] ?? EXTENSIONS_UI.en;
}
