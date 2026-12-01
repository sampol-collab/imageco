import type { LocaleCode } from './locales';

type NonEnglishLocale = Exclude<LocaleCode, 'en'>;

export interface FaqGuidePatch {
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  table: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  faqsHeading: string;
  faqs: { q: string; a: string }[];
  relatedLabels: string[];
}

export const FAQ_GUIDE_TRANSLATIONS: Record<NonEnglishLocale, FaqGuidePatch> = {
  es: {
    title: '20 Preguntas Clave Sobre Compresión de Imágenes (Calidad, Ratio y Espacio)',
    metaDescription:
      'Respuestas claras a las 20 dudas más frecuentes: cuánto se puede comprimir una foto, qué ocurre al comprimir, ahorro de espacio y calidad óptima.',
    category: 'Guía AEO',
    readTime: '7 min de lectura',
    directAnswer:
      'La mayoría de fotografías de cámara se reducen un 70%–90% (ratio 4:1 a 10:1) sin pérdida visual perceptible usando calidad 78%–85% en JPG o WebP junto con dimensiones adecuadas a la pantalla.',
    sections: [
      {
        heading: '¿Cuánto se puede comprimir una imagen y qué ocurre con los píxeles?',
        paragraphs: [
          'Al comprimir una foto se eliminan metadatos EXIF pesados (30–120 KB), se separa el brillo del color y se simplifican microvariaciones que el ojo apenas percibe.',
          'Las fotos de cámara suelen reducirse entre 75% y 90% sin perder nitidez visible; PNG ahorra 15%–55% y SVG XML entre 15% y 55%.',
        ],
      },
      {
        heading: 'Ahorrar espacio en disco frente a conservar resolución',
        paragraphs: [
          'Comprimir no cambia los píxeles de ancho y alto salvo que escales o fuerces límites extremos como 20 KB en fotos 4K. Comprimir al 82%–85% ahorra gigabytes sin perder nitidez.',
        ],
      },
    ],
    table: {
      caption: 'Resumen rápido por escenario',
      headers: ['Escenario', 'Mejor formato', 'Objetivo recomendado', 'Calidad ideal'],
      rows: [
        ['Portales de empleo y visados', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['Adjuntos de correo', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['Blogs y Core Web Vitals', 'WebP o AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['Logos transparentes', 'PNG o SVG', '15 KB – 120 KB', 'Sin pérdida / Paleta'],
        ['Limpieza de álbum cámara', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Preguntas Frecuentes de Compresión de Imágenes',
    faqs: [
      { q: '¿Cómo puedo hacer un archivo de imagen más pequeño rápido?', a: 'Suelta la imagen en ImageCompressPlus, elige un límite como 100 KB o calidad 80% y descárgala al instante sin subirla a ningún servidor.' },
      { q: '¿Cómo reducir el tamaño de una foto sin recortar?', a: 'Baja la calidad JPG/WebP del 98% al ~80% para ahorrar 60%–80% del peso manteniendo el encuadre completo.' },
      { q: '¿Cómo ahorrar espacio de almacenamiento en mis fotos?', a: 'Selecciona una carpeta en el Compresor por Lotes a calidad 84% o límite 500 KB y reemplaza los originales de 8 MB.' },
      { q: '¿Cuánto se puede comprimir una imagen sin que se vea borrosa?', a: 'Hasta ~70%–75% de calidad (ratio 5:1 a 8:1) la mayoría de fotos se ven limpias y nítidas.' },
      { q: '¿Qué pasa cuando comprimes una fotografía?', a: 'Se borran datos EXIF ocultos y variaciones sutiles de color de alta frecuencia para empaquetar menos bytes.' },
      { q: '¿Se pueden comprimir imágenes sin perder calidad?', a: 'PNG y SVG logran ahorro sin pérdida real (15%–55%); en JPG al 82%–90% no se nota diferencia a simple vista.' },
      { q: '¿Comprimir una imagen reduce la resolución?', a: 'No por defecto: solo reduce píxeles si el escalado inteligente es imprescindible para un límite muy pequeño.' },
      { q: '¿La compresión afecta la calidad visual?', a: 'Solo en valores extremos (<50%); entre 78% y 86% conserva gran detalle.' },
      { q: '¿Cuál es el mejor formato para imágenes comprimidas?', a: 'WebP o AVIF para web, JPG para trámites y correo, PNG para capturas y SVG para logotipos.' },
      { q: '¿Qué formato produce archivos más ligeros?', a: 'AVIF y WebP en fotografía; SVG minificado en iconos vectoriales.' },
      { q: '¿Por qué un PNG pesa más que un JPG?', a: 'PNG guarda cada píxel de forma exacta sin pérdida; JPG aprovecha pérdida perceptual eficiente.' },
      { q: '¿Cómo reducir el peso de un PNG con fondo transparente?', a: 'Activa "Optimizar paleta de color PNG" o cambia la salida a WebP para ahorrar 60%–85% manteniendo transparencia.' },
      { q: '¿Cómo hacer que mis JPG ocupen menos espacio?', a: 'Recodifica entre 78% y 84% y limita el ancho a 1920 px para uso digital.' },
      { q: '¿Cómo optimizar imágenes para que la web cargue más rápido?', a: 'Usa WebP o AVIF bajo 100 KB–180 KB ajustado al ancho real del diseño.' },
      { q: '¿Cómo comprimir imágenes para formularios y trámites?', a: 'Elige modo Tamaño Objetivo en JPG y "Por debajo del límite (≤)" con 50 KB o 100 KB.' },
      { q: '¿Cómo comprimir fotos por lotes?', a: 'Usa el Compresor Masivo o selecciona una carpeta completa y descarga todo en un ZIP.' },
      { q: '¿Cómo elegir el porcentaje de calidad?', a: '82%–86% para portafolios, 75%–80% para blogs y Tamaño Objetivo para formularios estrictos.' },
      { q: '¿Cómo calcular el ratio de compresión?', a: 'Divide tamaño original entre comprimido (ej. 2000 KB ÷ 200 KB = 10:1) o usa nuestra Calculadora de Ratio.' },
    ],
    relatedLabels: ['Calculadora de Ratio', 'Abrir Compresor', 'Compresor por Carpetas'],
  },
  pt: {
    title: '20 Perguntas Essenciais Sobre Compressão de Imagens (Qualidade e Taxa)',
    metaDescription:
      'Respostas diretas às 20 dúvidas principais: quanto uma imagem pode reduzir, o que acontece ao comprimir, economia de espaço e ajustes ideais.',
    category: 'Guia AEO',
    readTime: '7 min de leitura',
    directAnswer:
      'A maioria das fotos de câmera reduz 70%–90% (taxa de 4:1 a 10:1) sem perda visível usando qualidade 78%–85% em JPG ou WebP e dimensões compatíveis com a tela.',
    sections: [
      {
        heading: 'Quanto uma imagem pode ser comprimida e o que acontece?',
        paragraphs: [
          'A compressão remove metadados EXIF pesados (30–120 KB), separa brilho de cor e elimina ruído imperceptível, reduzindo fotos em 75%–90% mantendo nitidez.',
        ],
      },
    ],
    table: {
      caption: 'Resumo rápido por cenário',
      headers: ['Cenário', 'Melhor formato', 'Meta recomendada', 'Qualidade ideal'],
      rows: [
        ['Concursos e vistos', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['Anexos de e-mail', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['Blogs e Core Web Vitals', 'WebP ou AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['Logos transparentes', 'PNG ou SVG', '15 KB – 120 KB', 'Sem perda / Paleta'],
        ['Limpeza de galeria', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Perguntas Frequentes Sobre Compressão',
    faqs: [
      { q: 'Como deixar um arquivo de imagem menor rapidamente?', a: 'Solte a imagem no ImageCompressPlus, escolha 100 KB ou 80% de qualidade e baixe direto do navegador.' },
      { q: 'Como diminuir o tamanho da foto sem cortar?', a: 'Reduza a qualidade JPG/WebP de 98% para ~80% economizando até 80% sem cortar a imagem.' },
      { q: 'Como liberar espaço de armazenamento das fotos?', a: 'Selecione a pasta inteira no Compressor em Lote em 84% ou 500 KB e baixe um único ZIP leve.' },
      { q: 'Quanto posso comprimir sem perder nitidez?', a: 'Até 70%–75% de qualidade (taxa 5:1 a 8:1) mantém aparência limpa na maioria das fotos.' },
      { q: 'O que acontece quando comprimo uma foto?', a: 'Tags EXIF são removidas e microvariações imperceptíveis de cor são compactadas em blocos menores.' },
      { q: 'Posso comprimir sem perder nenhuma qualidade?', a: 'PNG e SVG oferecem otimização sem perdas (15%–55%); em JPG 82%–90% o olho não percebe diferença.' },
      { q: 'Comprimir diminui a resolução?', a: 'Não por padrão: a resolução só é ajustada se um limite muito rígido como 20 KB exigir.' },
      { q: 'Qual é o melhor formato para imagens comprimidas?', a: 'WebP/AVIF para sites, JPG para formulários e e-mails, PNG para capturas e SVG para logotipos.' },
      { q: 'Qual formato gera o menor arquivo?', a: 'AVIF e WebP para fotografias; SVG otimizado para ícones vetoriais.' },
      { q: 'Por que PNG é maior que JPG?', a: 'PNG armazena cada pixel exato sem perdas, enquanto JPG descarta ruído invisível.' },
      { q: 'Como reduzir PNG com fundo transparente?', a: 'Ative otimização de paleta PNG ou escolha saída WebP para economizar 60%–85% mantendo transparência.' },
      { q: 'Como calcular a taxa de compressão?', a: 'Divida o tamanho original pelo comprimido (ex.: 2000 ÷ 200 = 10:1) ou use nossa Calculadora de Taxa.' },
    ],
    relatedLabels: ['Calculadora de Taxa', 'Abrir Compressor', 'Compressor por Pastas'],
  },
  fr: {
    title: '20 Questions Essentielles sur la Compression d’Images (Qualité, Ratio, Espace)',
    metaDescription:
      'Réponses directes aux 20 questions les plus posées : taux de réduction, impact sur la qualité et la résolution, choix du format et calcul de ratio.',
    category: 'Guide AEO',
    readTime: '7 min de lecture',
    directAnswer:
      'La plupart des photos peuvent être réduites de 70% à 90% (ratio 4:1 à 10:1) sans dégradation visible grâce à une qualité JPG/WebP de 78%–85% et des dimensions adaptées.',
    sections: [
      {
        heading: 'Jusqu’où compresser une image et que se passe-t-il ?',
        paragraphs: [
          'La compression supprime les métadonnées EXIF superflues et les micro-variations chromatiques invisibles, divisant le poids par 4 à 10 sur les photos.',
        ],
      },
    ],
    table: {
      caption: 'Repères rapides selon l’usage',
      headers: ['Scénario', 'Meilleur format', 'Cible recommandée', 'Qualité conseillée'],
      rows: [
        ['Démarches et visas', 'JPG / JPEG', '20 Ko – 100 Ko', '70% – 82%'],
        ['Pièces jointes e-mail', 'JPG / JPEG', '250 Ko – 500 Ko', '80% – 85%'],
        ['Blogs & Core Web Vitals', 'WebP ou AVIF', '50 Ko – 180 Ko', '78% – 84%'],
        ['Logos transparents', 'PNG ou SVG', '15 Ko – 120 Ko', 'Sans perte / Palette'],
        ['Tri de photos caméra', 'JPG / WebP', '400 Ko – 1 Mo', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Questions Fréquentes sur la Compression',
    faqs: [
      { q: 'Comment alléger rapidement un fichier image ?', a: 'Déposez votre image, réglez 100 Ko ou 80% de qualité et téléchargez localement sans téléversement.' },
      { q: 'Comment réduire le poids d’une photo sans la rogner ?', a: 'Baissez la qualité JPG/WebP de 98% à ~80% pour gagner 60%–80% en conservant toute la scène.' },
      { q: 'Comment économiser l’espace de stockage des photos ?', a: 'Compressez tout un dossier à 84% de qualité ou 500 Ko et exportez en un ZIP.' },
      { q: 'Que se passe-t-il quand on compresse une photo ?', a: 'Les tags EXIF cachés sont retirés et les détails chromatiques imperceptibles sont condensés.' },
      { q: 'La compression réduit-elle toujours la résolution ?', a: 'Non : vos pixels restent intacts sauf si une limite stricte (ex. 20 Ko) rend l’échelle nécessaire.' },
      { q: 'Pourquoi un PNG est-il plus lourd qu’un JPG ?', a: 'PNG enregistre chaque pixel sans aucune perte contrairement au JPG optimisé pour les photos.' },
      { q: 'Comment alléger un PNG à fond transparent ?', a: 'Activez l’optimisation de palette PNG ou convertissez en WebP pour gagner 60%–85% avec transparence.' },
      { q: 'Comment calculer le ratio de compression ?', a: 'Divisez la taille initiale par la taille finale ou utilisez notre Calculateur de Ratio.' },
    ],
    relatedLabels: ['Calculateur de Ratio', 'Ouvrir le Compresseur', 'Compresseur de Dossiers'],
  },
  de: {
    title: '20 Wichtige Fragen zur Bildkomprimierung (Qualität, Rate & Speicher)',
    metaDescription:
      'Direkte Antworten auf die 20 wichtigsten Fragen: wie stark sich Bilder verkleinern lassen, Auswirkungen auf Qualität/Auflösung und beste Formate.',
    category: 'AEO-Ratgeber',
    readTime: '7 Min. Lesezeit',
    directAnswer:
      'Kamerafotos lassen sich meist um 70%–90% (Faktor 4:1 bis 10:1) ohne sichtbaren Qualitätsverlust bei 78%–85% JPG/WebP-Qualität komprimieren.',
    sections: [
      {
        heading: 'Wie stark lässt sich ein Bild komprimieren?',
        paragraphs: [
          'Komprimierung entfernt überflüssige EXIF-Daten und für das Auge unsichtbare Farbnuancen, wodurch Fotos meist 75%–90% kleiner werden.',
        ],
      },
    ],
    table: {
      caption: 'Schnellübersicht nach Anwendungsfall',
      headers: ['Szenario', 'Bestes Format', 'Empfohlene Größe', 'Qualität'],
      rows: [
        ['Bewerbungen & Portale', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['E-Mail-Anhänge', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['Blogs & Core Web Vitals', 'WebP oder AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['Transparente Logos', 'PNG oder SVG', '15 KB – 120 KB', 'Verlustfrei / Palette'],
        ['Kamerafoto-Archiv', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Häufige Fragen zur Bildkomprimierung',
    faqs: [
      { q: 'Wie verkleinere ich eine Bilddatei am schnellsten?', a: 'Datei ablegen, 100 KB oder 80% Qualität wählen und direkt lokal herunterladen.' },
      { q: 'Wie spare ich Speicherplatz bei vielen Fotos?', a: 'Ganzen Ordner auswählen, 84% Qualität oder 500 KB einstellen und als ZIP sichern.' },
      { q: 'Reduziert Komprimierung automatisch die Auflösung?', a: 'Nein, Pixelmaße bleiben erhalten, solange reine Qualitätsanpassung für das KB-Limit ausreicht.' },
      { q: 'Warum ist PNG größer als JPG?', a: 'PNG speichert verlustfrei jedes Pixel exakt ab; JPG verdichtet Fotos deutlich stärker.' },
      { q: 'Wie verkleinere ich ein transparentes PNG?', a: 'Palettenoptimierung nutzen oder auf WebP wechseln (60%–85% kleiner bei voller Transparenz).' },
      { q: 'Wie berechnet man die Kompressionsrate?', a: 'Originalgröße geteilt durch komprimierte Größe – oder direkt mit unserem Kompressionsrechner.' },
    ],
    relatedLabels: ['Kompressionsrechner', 'Bildkompressor öffnen', 'Ordner-Kompressor'],
  },
  ja: {
    title: '画像圧縮のよくある20の疑問に回答（画質・圧縮率・容量節約）',
    metaDescription:
      '画像はどこまで圧縮できるか、解像度や画質への影響、透明PNGの軽量化、圧縮倍率の計算方法まで20問をわかりやすく解説します。',
    category: 'AEOガイド',
    readTime: '約7分',
    directAnswer:
      'カメラやスマホ写真の多くは、適切な表示サイズとJPG/WebP品質78%〜85%の組み合わせで見た目を変えずに70%〜90%（4:1〜10:1）圧縮できます。',
    sections: [
      {
        heading: '画像はどこまで小さくでき、内部で何が起きているのか',
        paragraphs: [
          '圧縮時はEXIF位置情報の削除と視覚的に気づきにくい高周波色差の整理が行われ、元データの75%〜90%を削減できます。',
        ],
      },
    ],
    table: {
      caption: '用途別おすすめ容量・形式早見表',
      headers: ['用途', '推奨形式', '目標容量目安', '推奨品質'],
      rows: [
        ['採用応募・行政書類', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['メール写真添付', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['ブログ・Web高速化', 'WebP / AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['透過ロゴ・アイコン', 'PNG / SVG', '15 KB – 120 KB', '可逆 / 減色最適化'],
        ['カメラ写真整理', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '画像圧縮の質問20選',
    faqs: [
      { q: '画像ファイルを素早く小さくするには？', a: '画像をドロップして100KBまたは品質80%を選ぶだけでブラウザ内で完了します。' },
      { q: '大量の写真の保存容量を節約するには？', a: '「フォルダを選択」で一括追加し、品質84%または500KBでZIP保存してください。' },
      { q: '圧縮すると解像度も必ず下がりますか？', a: 'いいえ。品質調整のみで目標KBに届く場合は元のピクセル解像度をそのまま保持します。' },
      { q: 'なぜPNGはJPGより大きくなりやすいのですか？', a: 'PNGが全画素を完全可逆で保存する一方、JPGは写真の微細な変化を効率よく丸めるためです。' },
      { q: '背景透過PNGを小さくする方法は？', a: 'PNGパレット最適化を有効にするか、透過対応のWebP出力に切り替えると大幅に軽量化できます。' },
      { q: '画像圧縮率（倍率）の計算方法は？', a: '元サイズ ÷ 圧縮後サイズで算出できます。圧縮率計算ツールでも自動計算可能です。' },
    ],
    relatedLabels: ['圧縮率計算ツール', '圧縮ツールを開く', 'フォルダ一括圧縮'],
  },
  'zh-cn': {
    title: '图片压缩 20 个核心问题解答（画质、压缩比与存储省空间）',
    metaDescription:
      '全面解答图片最高可压多少、压缩原理、是否影响分辨率与画质、透明 PNG 如何瘦身及如何选质量档位等 20 个关键问题。',
    category: 'AEO 指南',
    readTime: '约 7 分钟',
    directAnswer:
      '大多数相机与手机照片采用 JPG/WebP 78%–85% 画质并匹配展示尺寸后，可在无明显画质损失的情况下缩小 70%–90%（4:1 至 10:1 压缩比）。',
    sections: [
      {
        heading: '图片最多能压缩多少？压缩时发生了什么？',
        paragraphs: [
          '编码器会移除冗余 EXIF 信息并舍弃人眼难辨的细微高频色差，使相机照片普遍缩减 75%–90%。',
        ],
      },
    ],
    table: {
      caption: '各场景推荐体积与格式速查表',
      headers: ['使用场景', '推荐格式', '建议目标大小', '推荐画质'],
      rows: [
        ['网申报名与证件照', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['电子邮件附件', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['网站博客与提速', 'WebP 或 AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['透明背景 Logo', 'PNG 或 SVG', '15 KB – 120 KB', '无损 / 调色板'],
        ['相机相册瘦身', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '图片压缩 20 问详解',
    faqs: [
      { q: '怎样快速把图片文件变小？', a: '将图片拖入本站选择 100 KB 或 80% 画质即可本地完成，无需上传。' },
      { q: '如何大幅节省手机或电脑里的照片存储空间？', a: '点击“选择文件夹”批量导入，使用 84% 画质或 500 KB 目标打包成 ZIP 替换原图。' },
      { q: '压缩一定会降低图片分辨率吗？', a: '不会。仅调整压缩质量即可达标时，原始像素宽高保持不变。' },
      { q: '为什么同张图 PNG 比 JPG 大很多？', a: 'PNG 采用无损记录每个像素细节，而 JPG 针对自然照片做了高效有损精简。' },
      { q: '带透明背景的 PNG 怎么缩小？', a: '开启 PNG 调色板优化，或在网页使用时转为同样支持透明通道的 WebP（可再省 60%–85%）。' },
      { q: '图片压缩比怎么计算？', a: '压缩比 = 原始大小 ÷ 压缩后大小，您也可以直接使用我们的在线压缩比计算器。' },
    ],
    relatedLabels: ['压缩比计算器', '打开图片压缩器', '批量文件夹压缩'],
  },
  hi: {
    title: 'इमेज कम्प्रेशन से जुड़े 20 प्रमुख प्रश्न और उत्तर (क्वालिटी, रेशियो व स्टोरेज)',
    metaDescription:
      'फोटो कितनी छोटी हो सकती है, कम्प्रेशन से रेज़ोल्यूशन पर क्या असर पड़ता है, पारदर्शी PNG कैसे घटाएं—सभी 20 सवालों के स्पष्ट जवाब।',
    category: 'AEO गाइड',
    readTime: '7 मिनट',
    directAnswer:
      'ज़्यादातर कैमरा फोटो को 78%–85% JPG/WebP क्वालिटी और सही डाइमेंशन के साथ बिना किसी स्पष्ट नुकसान के 70%–90% (4:1 से 10:1 अनुपात) तक कम किया जा सकता है।',
    sections: [
      {
        heading: 'फोटो कितनी कंप्रेस हो सकती है और इसमें क्या बदलता है?',
        paragraphs: [
          'कम्प्रेशन अनावश्यक EXIF टैग हटाता है और आँखों को न दिखने वाले रंग विवरण को पैक करके फाइल का वजन 75%–90% कम कर देता है।',
        ],
      },
    ],
    table: {
      caption: 'उपयोग के अनुसार सही फॉर्मेट और साइज',
      headers: ['उपयोग', 'सर्वोत्तम फॉर्मेट', 'सुझाया गया साइज', 'उचित क्वालिटी'],
      rows: [
        ['नौकरी व परीक्षा फॉर्म', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['ईमेल अटैचमेंट', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['ब्लॉग व वेबसाइट स्पीड', 'WebP या AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['ट्रांसपेरेंट लोगो', 'PNG या SVG', '15 KB – 120 KB', 'लॉसलेस / पैलेट'],
        ['कैमरा स्टोरेज बचत', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 महत्वपूर्ण इमेज कम्प्रेशन प्रश्न',
    faqs: [
      { q: 'इमेज फाइल को जल्दी छोटा कैसे करें?', a: 'फोटो यहाँ ड्रॉप करें, 100 KB या 80% क्वालिटी चुनें और बिना सर्वर अपलोड डाउनलोड करें।' },
      { q: 'फोटो की स्टोरेज जगह कैसे बचाएं?', a: 'पूरा फ़ोल्डर चुनकर 84% क्वालिटी या 500 KB पर एक ZIP में कंप्रेस करें।' },
      { q: 'क्या कम्प्रेशन से हमेशा रेज़ोल्यूशन घटता है?', a: 'नहीं, अगर क्वालिटी कम करने से टारगेट पूरा हो जाए तो पिक्सल आकार वही रहता है।' },
      { q: 'PNG फाइल JPG से बड़ी क्यों होती है?', a: 'PNG हर पिक्सल को बिना बदलाव सहेजता है, जबकि JPG फोटो डेटा को कुशलता से छोटा करता है।' },
      { q: 'पारदर्शी बैकग्राउंड वाली PNG को कैसे घटाएं?', a: 'PNG पैलेट ऑप्टिमाइज़ेशन चालू रखें या वेबसाइट के लिए WebP चुनें।' },
      { q: 'कम्प्रेशन रेशियो कैसे निकालें?', a: 'ओरिजिनल साइज ÷ कम्प्रेस्ड साइज, या हमारे कम्प्रेशन रेशियो कैलकुलेटर का उपयोग करें।' },
    ],
    relatedLabels: ['रेशियो कैलकुलेटर', 'इमेज कंप्रेसर खोलें', 'बल्क फ़ोल्डर कंप्रेसर'],
  },
  ar: {
    title: 'إجابات 20 سؤالًا أساسيًا حول ضغط الصور (الجودة، النسبة، وتوفير المساحة)',
    metaDescription:
      'إجابات مباشرة لأكثر 20 سؤالًا شيوعًا: كم يمكن تقليص حجم الصورة، ماذا يحدث عند الضغط، هل تتأثر الدقة، وكيف نضغط PNG الشفاف.',
    category: 'دليل AEO',
    readTime: '7 دقائق',
    directAnswer:
      'يمكن ضغط معظم صور الكاميرا بنسبة 70%–90% (نسبة ضغط 4:1 إلى 10:1) دون فقدان ملحوظ باستخدام جودة 78%–85% بصيغة JPG أو WebP مع أبعاد متناسبة.',
    sections: [
      {
        heading: 'كم يمكن ضغط الصورة وما الذي يتغير داخلها؟',
        paragraphs: [
          'يزيل الضغط بيانات EXIF الزائدة ويدمج التدرجات اللونية الدقيقة غير المرئية للعين، مما يقلص صور الكاميرا بنسبة 75%–90%.',
        ],
      },
    ],
    table: {
      caption: 'ملخص سريع حسب الاستخدام',
      headers: ['الاستخدام', 'أفضل صيغة', 'الحجم المقترح', 'الجودة المثالية'],
      rows: [
        ['طلبات التوظيف والتأشيرات', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['مرفقات البريد الإلكتروني', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['المدونات وسرعة المواقع', 'WebP أو AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['الشعارات الشفافة', 'PNG أو SVG', '15 KB – 120 KB', 'بدون فقدان / باليت'],
        ['توفير مساحة الكاميرا', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 سؤالًا شائعًا حول ضغط الصور',
    faqs: [
      { q: 'كيف أصغّر حجم ملف صورة بسرعة؟', a: 'أسقط الصورة هنا واختر 100 KB أو جودة 80% ثم نزّلها محليًا دون رفعها.' },
      { q: 'كيف أوفر مساحة تخزين ألبومات الصور؟', a: 'اختر مجلد الصور واضغطه دفعة واحدة بجودة 84% أو حد 500 KB في ملف ZIP.' },
      { q: 'هل يؤدي الضغط إلى تقليل الدقة دائمًا؟', a: 'لا؛ تبقى الأبعاد بالبكسل ثابتة ما دام خفض الجودة وحده يكفي للوصول للحجم المستهدف.' },
      { q: 'لماذا حجم PNG أكبر من JPG؟', a: 'لأن PNG يحفظ كل بكسل بدقة تامة بدون فقدان، بينما صُمم JPG لتقليص الصور الفوتوغرافية.' },
      { q: 'كيف أقلص ملف PNG بخلفية شفافة؟', a: 'فعّل تحسين لوحة ألوان PNG أو حوّله إلى WebP لتوفير 60%–85% مع بقاء الشفافية.' },
      { q: 'كيف أحسب نسبة ضغط الصورة؟', a: 'اقسم الحجم الأصلي على الحجم المضغوط أو استخدم حاسبة نسبة الضغط التفاعلية لدينا.' },
    ],
    relatedLabels: ['حاسبة نسبة الضغط', 'فتح الضاغط', 'ضغط المجلدات الجماعي'],
  },
  id: {
    title: '20 Pertanyaan Penting Seputar Kompresi Gambar (Kualitas, Rasio & Memori)',
    metaDescription:
      'Jawaban langsung atas 20 pertanyaan paling sering dicari: seberapa kecil gambar bisa dikompres, dampak ke resolusi, hingga cara mengecilkan PNG transparan.',
    category: 'Panduan AEO',
    readTime: '7 menit baca',
    directAnswer:
      'Sebagian besar foto kamera dapat dikompres hingga 70%–90% (rasio 4:1 hingga 10:1) tanpa penurunan visual yang kentara memakai kualitas JPG/WebP 78%–85% dengan dimensi yang sesuai layar.',
    sections: [
      {
        heading: 'Seberapa Kecil Foto Bisa Dikompres & Apa yang Terjadi?',
        paragraphs: [
          'Kompresi menghapus metadata EXIF berlebih serta variasi warna halus yang tidak ditangkap mata, memangkas ukuran foto kamera sebesar 75%–90%.',
        ],
      },
    ],
    table: {
      caption: 'Ringkasan Cepat Target & Format',
      headers: ['Skenario', 'Format Terbaik', 'Target Disarankan', 'Kualitas Ideal'],
      rows: [
        ['Lamaran kerja & CPNS', 'JPG / JPEG', '20 KB – 100 KB', '70% – 82%'],
        ['Lampiran Email', 'JPG / JPEG', '250 KB – 500 KB', '80% – 85%'],
        ['Blog & Core Web Vitals', 'WebP atau AVIF', '50 KB – 180 KB', '78% – 84%'],
        ['Logo Transparan', 'PNG atau SVG', '15 KB – 120 KB', 'Lossless / Palet'],
        ['Hemat Penyimpanan Kamera', 'JPG / WebP', '400 KB – 1 MB', '82% – 86%'],
      ],
    },
    faqsHeading: '20 Pertanyaan yang Sering Diajukan tentang Kompresi Gambar',
    faqs: [
      { q: 'Bagaimana cara cepat memperkecil ukuran file gambar?', a: 'Tarik gambar ke alat ini, pilih 100 KB atau kualitas 80%, lalu unduh langsung dari browser.' },
      { q: 'Bagaimana cara menghemat ruang penyimpanan foto?', a: 'Pilih satu folder di Kompresor Massal pada kualitas 84% atau target 500 KB lalu unduh sebagai ZIP.' },
      { q: 'Apakah kompresi selalu mengurangi resolusi piksel?', a: 'Tidak; ukuran piksel tetap utuh apabila penyesuaian kualitas saja sudah mencapai batas KB.' },
      { q: 'Mengapa file PNG jauh lebih besar daripada JPG?', a: 'PNG menyimpan setiap piksel secara presisi (lossless), sedangkan JPG memadatkan detail foto secara efisien.' },
      { q: 'Bagaimana mengecilkan PNG berlatar belakang transparan?', a: 'Aktifkan optimasi palet warna PNG atau pilih output WebP untuk penghematan 60%–85% sambil menjaga transparansi.' },
      { q: 'Bagaimana cara menghitung rasio kompresi gambar?', a: 'Bagi ukuran asli dengan ukuran setelah kompresi, atau gunakan Kalkulator Rasio Kompresi interaktif kami.' },
    ],
    relatedLabels: ['Kalkulator Rasio Kompresi', 'Buka Kompresor', 'Kompresor Folder Massal'],
  },
};
