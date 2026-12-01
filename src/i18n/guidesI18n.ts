import { GUIDE_ARTICLES, type GuideArticle } from '../data/guides';
import { localizePath, type LocaleCode } from './locales';
import { FAQ_GUIDE_TRANSLATIONS } from './faqGuideI18n';

type NonEnglishLocale = Exclude<LocaleCode, 'en'>;

type GuideTranslationPatch = {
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
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  faqsHeading?: string;
  faqs?: { q: string; a: string }[];
  relatedLabels: string[];
};

const GUIDE_TRANSLATIONS: Record<NonEnglishLocale, Record<string, GuideTranslationPatch>> = {
  es: {
    'what-is-image-compression': {
      title: '¿Qué es la compresión de imágenes y cómo funciona?',
      metaDescription:
        'Comprende qué es la compresión de imágenes, cómo reducen el peso los algoritmos con pérdida y sin pérdida, y cómo equilibrar tamaño y nitidez.',
      category: 'Fundamentos',
      readTime: '5 min de lectura',
      directAnswer:
        'La compresión de imágenes codifica los datos visuales usando menos bytes al eliminar patrones de píxeles redundantes (sin pérdida) o detalles imperceptibles para el ojo humano (con pérdida), reduciendo el almacenamiento y acelerando la carga web.',
      sections: [
        {
          heading: 'Cómo reduce el tamaño de archivo la compresión',
          paragraphs: [
            'Una imagen bitmap sin comprimir almacena valores exactos de rojo, verde y azul por cada píxel. Una fotografía de 12 megapíxeles contiene unos 36 MB de datos sin procesar.',
            'Los codificadores agrupan colores repetitivos, separan luminancia de variaciones sutiles de color y eliminan metadatos EXIF pesados como coordenadas GPS o miniaturas incrustadas.',
          ],
        },
        {
          heading: 'Compresión con pérdida vs. sin pérdida',
          paragraphs: ['Todo flujo de optimización elige entre dos enfoques principales:'],
          bullets: [
            'Sin pérdida (PNG, WebP sin pérdida): reorganiza secuencias de píxeles matemáticamente para restaurar cada píxel exacto. Ideal para logotipos, capturas de UI y diagramas.',
            'Con pérdida (JPG/JPEG, WebP con pérdida): descarta detalles de alta frecuencia poco perceptibles y logra reducciones del 60 % al 90 % en fotografías.',
          ],
        },
        {
          heading: 'Compresión vs. Redimensionamiento vs. Conversión',
          paragraphs: [
            'La compresión mejora la eficiencia de codificación manteniendo el ancho y alto en píxeles. El redimensionamiento cambia los píxeles totales (por ejemplo, de 4000×3000 px a 1200×900 px). La conversión cambia de códec (por ejemplo, PNG a WebP).',
            'Para límites estrictos como 50 KB o 100 KB, combinar redimensionamiento moderado con ajuste inteligente de calidad conserva mucha mejor nitidez.',
          ],
        },
      ],
      table: {
        caption: 'Comparativa entre compresión con pérdida y sin pérdida',
        headers: ['Atributo', 'Con pérdida (JPG, WebP)', 'Sin pérdida (PNG, WebP sin pérdida)'],
        rows: [
          ['Reducción típica', '60 % – 90 % en fotos', '10 % – 40 % (mayor con cuantización)'],
          ['Fidelidad de píxeles', 'Coincidencia perceptual cercana', '100 % exacta por píxel'],
          ['Mejor uso', 'Fotografías, retratos, degradados', 'Logotipos, texto nítido, capturas'],
          ['Transparencia', 'Sí en WebP · No en JPG', 'Sí (canal alfa completo)'],
        ],
      },
      relatedLabels: ['Abrir compresor de imágenes', 'Leer: JPG vs PNG vs WebP', 'Mantener calidad visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: ¿qué formato de imagen elegir?',
      metaDescription:
        'Compara JPG, PNG y WebP en peso, transparencia, comportamiento de calidad y mejores usos para sitios web y trámites.',
      category: 'Formatos',
      readTime: '6 min de lectura',
      directAnswer:
        'Usa WebP para máxima velocidad web y transparencias ligeras, JPG para fotografías universales y formularios estrictos, y PNG cuando necesites nitidez sin pérdida en logotipos o capturas de texto.',
      sections: [
        {
          heading: '¿Por qué un PNG pesa más que un JPG?',
          paragraphs: [
            'Las fotografías tienen grano y degradados continuos donde casi ningún píxel contiguo es idéntico. Al ser sin pérdida, PNG debe guardar toda esa variación y genera archivos de 4× a 10× más grandes que un JPG limpio.',
            'En cambio, un logotipo de pocos colores se comprime muy bien en PNG y mantiene bordes perfectos sin artefactos alrededor del texto.',
          ],
        },
        {
          heading: '¿Qué formato produce el archivo más ligero?',
          paragraphs: [
            'Entre los formatos universales del navegador, WebP produce de forma consistente el menor tamaño: entre un 25 % y un 35 % menos que JPG a calidad visual equivalente, y entre un 60 % y un 80 % menos que un PNG fotográfico.',
          ],
        },
        {
          heading: 'Otros formatos (GIF, HEIC, SVG, AVIF)',
          paragraphs: [
            'ImageCompressPlus se enfoca con transparencia en JPG, JPEG, PNG y WebP, donde la precisión de tamaño objetivo y la decodificación directa en navegador son totalmente fiables.',
          ],
        },
      ],
      table: {
        caption: 'Matriz de decisión de formatos',
        headers: ['Formato', 'Compresión', 'Transparencia', 'Uso recomendado'],
        rows: [
          ['JPG / JPEG', 'Con pérdida', 'No', 'Fotos, portales de trámites, correo electrónico'],
          ['PNG', 'Sin pérdida', 'Sí', 'Logotipos, capturas con texto pequeño, recortes'],
          ['WebP', 'Con pérdida y sin pérdida', 'Sí', 'Sitios web, Core Web Vitals, tiendas online'],
        ],
      },
      relatedLabels: ['Compresor JPG', 'Compresor PNG', 'Compresor WebP'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Cómo elegir la calidad de imagen sin dañar la nitidez visual',
      metaDescription:
        'Guía práctica para elegir porcentajes de calidad en JPG y WebP, evitar artefactos y cumplir límites en KB con buen aspecto.',
      category: 'Optimización',
      readTime: '5 min de lectura',
      directAnswer:
        'Empieza entre 78 % y 85 % de calidad en JPG o WebP, reduce fotos de más de 4000 px al ancho real de diseño y verifica texturas finas con el comparador Antes/Después.',
      sections: [
        {
          heading: 'Rendimientos decrecientes del 95 %–100 %',
          paragraphs: [
            'Exportar un JPG al 95 %–100 % suele duplicar o triplicar el peso respecto al 82 % sin aportar mejoras visibles a distancia normal de lectura.',
          ],
        },
        {
          heading: 'Por qué escalar dimensiones supera la sobrecompresión',
          paragraphs: [
            'Para bajar una foto 4000×3000 px a 50 KB, forzar calidad al 10 % genera bloques visibles. Reducir primero a ~800×600 px permite usar ~75 % de calidad y mantener una imagen limpia.',
          ],
        },
      ],
      relatedLabels: ['Comprimir a 50 KB', 'Comprimir a 100 KB', 'Redimensionador de imágenes'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Cómo comprimir imágenes en Windows, Mac, iPhone y Android',
      metaDescription:
        'Métodos paso a paso para reducir peso de imágenes en escritorio y móvil, y cuándo conviene un compresor web por tamaño objetivo.',
      category: 'Dispositivos',
      readTime: '6 min de lectura',
      directAnswer:
        'Las apps nativas permiten exportar o redimensionar, pero casi nunca apuntan a un límite exacto como 50 KB o 100 KB. Un compresor en navegador funciona igual en cualquier sistema sin instalar nada.',
      sections: [
        {
          heading: 'En Windows 10/11 y macOS',
          paragraphs: [
            'Fotos en Windows y Vista Previa en Mac estiman el peso de forma aproximada. En Edge, Chrome o Safari puedes indicar 50 KB exactos directamente en ImageCompressPlus.',
          ],
        },
        {
          heading: 'En iPhone (iOS) y Android',
          paragraphs: [
            'Al seleccionar fotos desde Safari en iPhone o Chrome en Android, el navegador entrega el flujo compatible y ejecuta toda la compresión localmente en el teléfono.',
          ],
        },
      ],
      relatedLabels: ['Compresor masivo', 'Privacidad local en navegador'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Cómo comprimir varias imágenes a la vez (flujo por lotes)',
      metaDescription:
        'Aprende a comprimir decenas de imágenes JPG, PNG y WebP localmente con metas individuales por archivo y descarga en ZIP.',
      category: 'Flujos de trabajo',
      readTime: '4 min de lectura',
      directAnswer:
        'Suelta múltiples archivos en ImageCompressPlus, define una meta compartida o individual por imagen, procesa en paralelo con Web Workers y descarga un único archivo ZIP local.',
      sections: [
        {
          heading: 'Meta común vs. límites por archivo',
          paragraphs: [
            'Puedes unificar una galería completa a 120 KB o asignar 20 KB a una firma y 200 KB a un documento escaneado dentro de la misma cola.',
          ],
        },
        {
          heading: 'Concurrencia en Web Workers',
          paragraphs: [
            'El motor procesa dos imágenes a la vez en segundo plano y libera la memoria temporal al terminar cada archivo para que el navegador siga fluido.',
          ],
        },
      ],
      relatedLabels: ['Abrir compresor masivo', 'Optimizar fotos de producto'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Cómo reducir eficazmente el tamaño de archivos PNG y WebP',
      metaDescription:
        'Por qué pesan tanto algunos archivos PNG y métodos prácticos para aligerar recursos PNG y WebP para la web.',
      category: 'Técnica',
      readTime: '5 min de lectura',
      directAnswer:
        'Para reducir un PNG manteniendo transparencia, aplica cuantización de paleta y ajusta dimensiones sobrantes. Para fotografías con transparencia, convertir PNG a WebP suele ahorrar entre 60 % y 85 %.',
      sections: [
        {
          heading: 'Optimización de PNG sin pérdida',
          paragraphs: [
            'Reducir la profundidad de color redundante con tramado controlado disminuye la entropía DEFLATE manteniendo bordes limpios.',
          ],
        },
        {
          heading: 'Cuándo conservar PNG y cuándo usar WebP',
          paragraphs: [
            'Conserva PNG para portales antiguos que rechazan WebP o diagramas exactos por píxel. Usa WebP en sitios web modernos y tiendas online.',
          ],
        },
      ],
      relatedLabels: ['Abrir compresor PNG', 'Abrir compresor WebP'],
    },
  },
  pt: {
    'what-is-image-compression': {
      title: 'O que é compressão de imagens e como funciona?',
      metaDescription:
        'Entenda o que é compressão de imagens, como funcionam algoritmos com perda e sem perda e como equilibrar peso e nitidez.',
      category: 'Fundamentos',
      readTime: '5 min de leitura',
      directAnswer:
        'A compressão de imagens codifica dados visuais usando menos bytes ao remover padrões redundantes de pixels (sem perda) ou detalhes imperceptíveis ao olho humano (com perda), economizando espaço e acelerando sites.',
      sections: [
        {
          heading: 'Como a compressão reduz o tamanho do arquivo',
          paragraphs: [
            'Um bitmap sem compressão guarda valores RGB exatos para cada pixel; uma foto de 12 MP equivale a cerca de 36 MB brutos.',
            'Os codificadores agrupam cores repetidas, separam brilho de variações sutis de cor e removem cabeçalhos EXIF pesados como GPS e miniaturas.',
          ],
        },
        {
          heading: 'Compressão com perda vs. sem perda',
          paragraphs: ['Todo fluxo escolhe entre duas abordagens fundamentais:'],
          bullets: [
            'Sem perda (PNG, WebP sem perda): reorganiza sequências de pixels mantendo 100% da fidelidade original. Ideal para logotipos e capturas de tela.',
            'Com perda (JPG/JPEG, WebP com perda): descarta detalhes de alta frequência pouco visíveis, reduzindo fotografias em 60% a 90%.',
          ],
        },
        {
          heading: 'Compressão vs. Redimensionamento vs. Conversão',
          paragraphs: [
            'Comprimir otimiza a codificação mantendo largura e altura. Redimensionar altera os pixels totais. Converter troca o codec (ex.: PNG para WebP).',
          ],
        },
      ],
      table: {
        caption: 'Comparação entre compressão com perda e sem perda',
        headers: ['Atributo', 'Com perda (JPG, WebP)', 'Sem perda (PNG, WebP sem perda)'],
        rows: [
          ['Redução típica', '60% – 90% em fotos', '10% – 40% (maior com quantização)'],
          ['Preservação de pixels', 'Equivalência perceptual', '100% exata'],
          ['Melhor uso', 'Fotografias e gradientes', 'Logotipos, ícones e texto nítido'],
          ['Transparência', 'Sim no WebP · Não no JPG', 'Sim (canal alfa completo)'],
        ],
      },
      relatedLabels: ['Testar compressor de imagens', 'Ler: JPG vs PNG vs WebP', 'Manter qualidade visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: qual formato de imagem escolher?',
      metaDescription:
        'Compare JPG, PNG e WebP em tamanho de arquivo, transparência, qualidade e casos de uso ideais para web e formulários.',
      category: 'Formatos',
      readTime: '6 min de leitura',
      directAnswer:
        'Use WebP para máxima velocidade na web e transparência leve, JPG para fotografias e portais rígidos, e PNG quando precisar de nitidez sem perda em logotipos e interfaces.',
      sections: [
        {
          heading: 'Por que um PNG é maior que um JPG?',
          paragraphs: [
            'Fotografias têm ruído natural e gradientes contínuos; por ser sem perda, o PNG grava cada variação, gerando arquivos 4× a 10× maiores.',
          ],
        },
        {
          heading: 'Qual formato gera o menor arquivo?',
          paragraphs: [
            'Entre formatos amplamente suportados, o WebP entrega arquivos 25% a 35% menores que o JPG com qualidade equivalente e até 80% menores que PNGs fotográficos.',
          ],
        },
      ],
      table: {
        caption: 'Matriz de decisão de formatos',
        headers: ['Formato', 'Compressão', 'Transparência', 'Melhor caso de uso'],
        rows: [
          ['JPG / JPEG', 'Com perda', 'Não', 'Fotos, cadastros e anexos de e-mail'],
          ['PNG', 'Sem perda', 'Sim', 'Logotipos, capturas com texto e recortes'],
          ['WebP', 'Com e sem perda', 'Sim', 'Sites, Core Web Vitals e e-commerce'],
        ],
      },
      relatedLabels: ['Compressor JPG', 'Compressor PNG', 'Compressor WebP'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Como escolher a qualidade da imagem sem perder nitidez',
      metaDescription:
        'Guia prático para definir qualidade JPG e WebP, evitar degradação visual e atingir tamanhos em KB com nitidez.',
      category: 'Otimização',
      readTime: '5 min de leitura',
      directAnswer:
        'Comece entre 78% e 85% de qualidade para JPG ou WebP, redimensione fotos acima de 4000 px para a largura real de exibição e confira texturas no comparador Antes/Depois.',
      sections: [
        {
          heading: 'Retorno decrescente entre 95% e 100%',
          paragraphs: [
            'Exportar em 95%–100% costuma dobrar ou triplicar o tamanho em comparação a 82% sem ganho visual perceptível na tela.',
          ],
        },
        {
          heading: 'Redimensionar vence a qualidade extrema',
          paragraphs: [
            'Para colocar uma foto 4000×3000 px abaixo de 50 KB, ajustar para ~800×600 px permite manter ~75% de qualidade sem blocos visíveis.',
          ],
        },
      ],
      relatedLabels: ['Comprimir para 50 KB', 'Comprimir para 100 KB', 'Redimensionador de imagens'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Como comprimir imagens no Windows, Mac, iPhone e Android',
      metaDescription:
        'Passos práticos para reduzir imagens no computador e celular e quando um compressor por meta em KB no navegador é mais rápido.',
      category: 'Dispositivos',
      readTime: '6 min de leitura',
      directAnswer:
        'Apps nativos redimensionam ou ajustam qualidade de modo aproximado, mas não miram um limite exato como 50 KB ou 100 KB. O ImageCompressPlus roda igual no navegador de qualquer aparelho.',
      sections: [
        {
          heading: 'No Windows e macOS',
          paragraphs: [
            'Em vez de estimar manualmente no Fotos ou Preview, digite o limite exato em KB no navegador e obtenha o arquivo pronto na hora.',
          ],
        },
        {
          heading: 'No iPhone e Android',
          paragraphs: [
            'Selecione fotos direto do Safari ou Chrome sem instalar aplicativos; todo o processamento acontece na memória local do dispositivo.',
          ],
        },
      ],
      relatedLabels: ['Compressor em massa', 'Privacidade no navegador'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Como comprimir várias imagens de uma vez (fluxo em lote)',
      metaDescription:
        'Aprenda a comprimir dezenas de arquivos JPG, PNG e WebP no navegador com metas individuais por imagem e exportação ZIP.',
      category: 'Fluxos',
      readTime: '4 min de leitura',
      directAnswer:
        'Arraste várias imagens para o ImageCompressPlus, escolha um limite global ou por arquivo, execute via Web Workers e baixe tudo em um único ZIP local.',
      sections: [
        {
          heading: 'Meta única vs. metas individuais',
          paragraphs: [
            'Combine documentos diferentes na mesma fila — por exemplo, 20 KB para assinatura e 200 KB para comprovante — antes de iniciar o lote.',
          ],
        },
      ],
      relatedLabels: ['Abrir compressor em massa', 'Otimizar fotos de produtos'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Como reduzir o tamanho de arquivos PNG e WebP com eficiência',
      metaDescription:
        'Entenda por que arquivos PNG ficam pesados e como reduzir assets PNG e WebP para sites e aplicativos.',
      category: 'Técnico',
      readTime: '5 min de leitura',
      directAnswer:
        'Para diminuir PNG mantendo transparência, aplique quantização de paleta e ajuste dimensões excedentes. Para fotos com transparência, converter PNG em WebP reduz 60%–85% do peso.',
      sections: [
        {
          heading: 'Otimização de PNG sem perda',
          paragraphs: [
            'Reduzir cores redundantes com dithering sutil diminui o tamanho DEFLATE preservando bordas nítidas em ícones e interfaces.',
          ],
        },
      ],
      relatedLabels: ['Abrir compressor PNG', 'Abrir compressor WebP'],
    },
  },
  fr: {
    'what-is-image-compression': {
      title: "Qu'est-ce que la compression d'image et comment fonctionne-t-elle ?",
      metaDescription:
        'Comprenez la compression avec ou sans perte, la réduction du poids en Ko/Mo et comment préserver la netteté visuelle.',
      category: 'Fondamentaux',
      readTime: '5 min de lecture',
      directAnswer:
        "La compression d'image encode les données visuelles avec moins d'octets en supprimant les motifs de pixels redondants (sans perte) ou les micro-détails imperceptibles (avec perte), accélérant l'affichage web.",
      sections: [
        {
          heading: 'Comment la compression réduit le poids',
          paragraphs: [
            'Un bitmap brut stocke les canaux RVB de chaque pixel : 12 millions de pixels représentent environ 36 Mo non compressés.',
            "Les encodeurs regroupent les couleurs répétitives et suppriment les métadonnées EXIF lourdes comme les coordonnées GPS.",
          ],
        },
        {
          heading: 'Compression avec perte vs sans perte',
          paragraphs: ['Chaque méthode répond à un besoin précis :'],
          bullets: [
            'Sans perte (PNG, WebP sans perte) : restitue chaque pixel à l’identique. Idéal pour logos, captures et schémas.',
            'Avec perte (JPG/JPEG, WebP) : réduit le poids des photos de 60 % à 90 % en écartant les hautes fréquences peu visibles.',
          ],
        },
      ],
      table: {
        caption: 'Comparatif avec perte vs sans perte',
        headers: ['Critère', 'Avec perte (JPG, WebP)', 'Sans perte (PNG, WebP sans perte)'],
        rows: [
          ['Réduction typique', '60 % – 90 % sur photos', '10 % – 40 % (plus avec palette)'],
          ['Fidélité des pixels', 'Proximité perceptuelle', '100 % exacte'],
          ['Sujet idéal', 'Photos, portraits, dégradés', 'Logos, captures avec texte net'],
          ['Transparence', 'Oui (WebP) · Non (JPG)', 'Oui (canal alpha complet)'],
        ],
      },
      relatedLabels: ['Ouvrir le compresseur', 'Lire : JPG vs PNG vs WebP', 'Préserver la qualité'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP : quel format image choisir ?',
      metaDescription:
        'Comparez JPG, PNG et WebP : poids, transparence, qualité et usages recommandés pour sites web et démarches.',
      category: 'Formats',
      readTime: '6 min de lecture',
      directAnswer:
        'Choisissez WebP pour la performance web et la transparence légère, JPG pour les photos et formulaires stricts, et PNG pour les logos ou captures sans perte.',
      sections: [
        {
          heading: 'Pourquoi un PNG est-il plus lourd qu’un JPG ?',
          paragraphs: [
            'Une photo contient du bruit capteur continu qu’un encodage sans perte comme le PNG doit mémoriser intégralement, produisant des fichiers 4× à 10× plus volumineux.',
          ],
        },
        {
          heading: 'Quel format génère le fichier le plus léger ?',
          paragraphs: [
            'WebP produit des fichiers 25 % à 35 % plus légers que JPG à qualité équivalente, tout en gérant la transparence.',
          ],
        },
      ],
      table: {
        caption: 'Matrice de choix de format',
        headers: ['Format', 'Compression', 'Transparence', 'Meilleur usage'],
        rows: [
          ['JPG / JPEG', 'Avec perte', 'Non', 'Photos, portails administratifs, e-mails'],
          ['PNG', 'Sans perte', 'Oui', 'Logos, captures UI, détourages nets'],
          ['WebP', 'Avec et sans perte', 'Oui', 'Sites web, Core Web Vitals, e-commerce'],
        ],
      },
      relatedLabels: ['Compresseur JPG', 'Compresseur PNG', 'Compresseur WebP'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Comment régler la qualité sans dégrader le rendu visuel',
      metaDescription:
        'Méthode pratique pour choisir le bon pourcentage JPG/WebP et atteindre une taille cible en Ko proprement.',
      category: 'Optimisation',
      readTime: '5 min de lecture',
      directAnswer:
        'Démarrez entre 78 % et 85 % en JPG ou WebP, redimensionnez les photos de plus de 4000 px à la largeur affichée et contrôlez les détails au curseur Avant/Après.',
      sections: [
        {
          heading: 'Le coût inutile du 95 %–100 %',
          paragraphs: [
            'Exporter à 95 %–100 % double ou triple souvent le poids par rapport à 82 % sans gain visible à l’écran.',
          ],
        },
        {
          heading: 'Pourquoi le redimensionnement évite les blocs',
          paragraphs: [
            'Passer une photo 4000×3000 px vers ~800×600 px avant encodage à 75 % permet d’atteindre 50 Ko avec une excellente netteté.',
          ],
        },
      ],
      relatedLabels: ['Compresser à 50 Ko', 'Compresser à 100 Ko', 'Redimensionneur d’image'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Comment compresser des images sur Windows, Mac, iPhone et Android',
      metaDescription:
        'Méthodes simples sur ordinateur et smartphone pour réduire la taille des images sans installer de logiciel.',
      category: 'Appareils',
      readTime: '6 min de lecture',
      directAnswer:
        'Les outils natifs (Aperçu, Photos) estiment le poids sans cibler un plafond exact comme 50 Ko ou 100 Ko. Un compresseur local dans le navigateur fonctionne à l’identique sur tout appareil.',
      sections: [
        {
          heading: 'Sur Windows, Mac, iOS et Android',
          paragraphs: [
            'Ouvrez ImageCompressPlus dans Chrome, Edge ou Safari, saisissez votre limite en Ko et téléchargez le résultat traité localement.',
          ],
        },
      ],
      relatedLabels: ['Compresseur en masse', 'Confidentialité locale'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Comment compresser plusieurs images en une fois (lot ZIP)',
      metaDescription:
        'Traitez des dizaines de photos JPG, PNG et WebP localement avec cibles en Ko individuelles et export ZIP.',
      category: 'Productivité',
      readTime: '4 min de lecture',
      directAnswer:
        'Déposez plusieurs images dans la file, choisissez une cible globale ou par fichier, lancez les Web Workers puis téléchargez une archive ZIP générée localement.',
      sections: [
        {
          heading: 'Cible commune ou limites par document',
          paragraphs: [
            'Attribuez 20 Ko à une signature et 200 Ko à une pièce justificative au sein du même lot avant compression.',
          ],
        },
      ],
      relatedLabels: ['Compresseur en masse', 'Optimiser fiches produits'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Comment réduire efficacement le poids des fichiers PNG et WebP',
      metaDescription:
        'Pourquoi certains PNG restent volumineux et comment alléger vos ressources PNG et WebP pour le web.',
      category: 'Technique',
      readTime: '5 min de lecture',
      directAnswer:
        'Pour alléger un PNG transparent, appliquez une quantification de palette et réduisez les pixels superflus. Pour une photo avec transparence, WebP économise 60 % à 85 %.',
      sections: [
        {
          heading: 'Optimisation PNG sans perte et bascule WebP',
          paragraphs: [
            'Conservez le PNG pour les portails anciens ou captures très fines ; privilégiez WebP sur tout site web moderne.',
          ],
        },
      ],
      relatedLabels: ['Compresseur PNG', 'Compresseur WebP'],
    },
  },
  de: {
    'what-is-image-compression': {
      title: 'Was ist Bildkomprimierung und wie funktioniert sie?',
      metaDescription:
        'Verstehen Sie verlustbehaftete vs. verlustfreie Bildkomprimierung und wie Sie Dateigröße und Bildschärfe optimal ausbalancieren.',
      category: 'Grundlagen',
      readTime: '5 Min. Lesezeit',
      directAnswer:
        'Bildkomprimierung speichert Bilddaten mit weniger Bytes, indem redundante Pixelmuster (verlustfrei) oder für das Auge kaum sichtbare Details (verlustbehaftet) entfernt werden.',
      sections: [
        {
          heading: 'Wie Komprimierung Dateigröße spart',
          paragraphs: [
            'Unkomprimierte 12-Megapixel-Bilder belegen rund 36 MB Rohdaten. Encoder fassen ähnliche Bereiche zusammen und entfernen unnötige EXIF-Metadaten.',
          ],
        },
        {
          heading: 'Verlustbehaftet vs. verlustfrei',
          paragraphs: ['Beide Verfahren haben klare Stärken:'],
          bullets: [
            'Verlustfrei (PNG, WebP Lossless): stellt jedes Pixel exakt wieder her – ideal für Logos, UI-Screenshots und Grafiken.',
            'Verlustbehaftet (JPG/JPEG, WebP Lossy): reduziert Fotos um 60 %–90 % bei nahezu identischer Wahrnehmung.',
          ],
        },
      ],
      table: {
        caption: 'Vergleich: Verlustbehaftete vs. verlustfreie Komprimierung',
        headers: ['Merkmal', 'Verlustbehaftet (JPG, WebP)', 'Verlustfrei (PNG, WebP Lossless)'],
        rows: [
          ['Typische Einsparung', '60 % – 90 % bei Fotos', '10 % – 40 % (höher mit Palette)'],
          ['Pixeltreue', 'Visuell nahezu identisch', '100 % exakt'],
          ['Ideal für', 'Fotos, Porträts, Verläufe', 'Logos, Text-Screenshots, Grafiken'],
          ['Transparenz', 'WebP ja · JPG nein', 'Ja (voller Alphakanal)'],
        ],
      },
      relatedLabels: ['Bildkompressor öffnen', 'JPG vs PNG vs WebP lesen', 'Qualität erhalten'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs. PNG vs. WebP: Welches Bildformat ist das richtige?',
      metaDescription:
        'Vergleich von JPG, PNG und WebP bei Dateigröße, Transparenz, Qualität und Einsatzbereichen im Web.',
      category: 'Formate',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'Nutzen Sie WebP für schnelle Websites und leichte Transparenz, JPG für Fotos und Bewerbungsportale sowie PNG für verlustfreie Logos und Textgrafiken.',
      sections: [
        {
          heading: 'Warum ist PNG größer als JPG?',
          paragraphs: [
            'Fotos enthalten kontinuierliche Farbverläufe und Sensorrauschen, die PNG verlustfrei exakt speichern muss – oft 4× bis 10× größer als JPG.',
          ],
        },
      ],
      table: {
        caption: 'Format-Entscheidungsmatrix',
        headers: ['Format', 'Komprimierung', 'Transparenz', 'Empfohlener Einsatz'],
        rows: [
          ['JPG / JPEG', 'Verlustbehaftet', 'Nein', 'Fotos, Online-Portale, E-Mail-Anhänge'],
          ['PNG', 'Verlustfrei', 'Ja', 'Logos, Screenshots mit Text, Freisteller'],
          ['WebP', 'Beides', 'Ja', 'Websites, Core Web Vitals, Online-Shops'],
        ],
      },
      relatedLabels: ['JPG-Kompressor', 'PNG-Kompressor', 'WebP-Kompressor'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Bildqualität richtig wählen ohne Schärfeverlust',
      metaDescription:
        'Praxisleitfaden für JPG- und WebP-Qualitätsstufen sowie sauberes Erreichen exakter KB-Grenzen.',
      category: 'Optimierung',
      readTime: '5 Min. Lesezeit',
      directAnswer:
        'Starten Sie bei 78 %–85 % Qualität für JPG oder WebP, skalieren Sie riesige 4000-px-Fotos vorab herunter und prüfen Sie Details im Vorher/Nachher-Vergleich.',
      sections: [
        {
          heading: 'Warum Dimensionen wichtiger sind als Extremkomprimierung',
          paragraphs: [
            'Ein 4000×3000-px-Foto auf 50 KB zu zwingen erzeugt Artefakte. Bei ~800×600 px bleibt die Datei bei ~75 % Qualität gestochen scharf.',
          ],
        },
      ],
      relatedLabels: ['Auf 50 KB komprimieren', 'Auf 100 KB komprimieren', 'Bildgröße ändern'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Bilder auf Windows, Mac, iPhone und Android komprimieren',
      metaDescription:
        'So verkleinern Sie Bilder auf Desktop und Smartphone – und wann ein Browser-Tool mit KB-Ziel schneller ist.',
      category: 'Geräte',
      readTime: '6 Min. Lesezeit',
      directAnswer:
        'System-Apps bieten selten exakte KB-Limits wie 50 KB oder 100 KB. Im Browser arbeitet ImageCompressPlus auf jedem Betriebssystem ohne Installation.',
      sections: [
        {
          heading: 'Desktop und Smartphone ohne Upload',
          paragraphs: [
            'Wählen Sie Fotos direkt in Chrome, Edge oder Safari aus; die gesamte Berechnung bleibt lokal auf Ihrem Gerät.',
          ],
        },
      ],
      relatedLabels: ['Stapel-Kompressor', 'Lokaler Datenschutz'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Mehrere Bilder gleichzeitig komprimieren (Stapelverarbeitung)',
      metaDescription:
        'Dutzende JPG-, PNG- und WebP-Dateien lokal mit individuellen KB-Zielen komprimieren und als ZIP laden.',
      category: 'Workflows',
      readTime: '4 Min. Lesezeit',
      directAnswer:
        'Ziehen Sie mehrere Dateien in die Warteschlange, legen Sie ein globales oder individuelles KB-Limit fest und laden Sie alles gesammelt als lokales ZIP herunter.',
      sections: [
        {
          heading: 'Web Worker für flüssige Stapelverarbeitung',
          paragraphs: [
            'Zwei Dateien laufen parallel im Hintergrund-Worker; temporärer Speicher wird nach jedem Bild sofort freigegeben.',
          ],
        },
      ],
      relatedLabels: ['Stapel-Kompressor öffnen', 'Produktbilder optimieren'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG- und WebP-Dateigrößen effektiv reduzieren',
      metaDescription:
        'Warum PNG-Dateien oft groß sind und wie Sie PNG- und WebP-Assets für Websites schlank halten.',
      category: 'Technik',
      readTime: '5 Min. Lesezeit',
      directAnswer:
        'Reduzieren Sie PNGs über Palettenoptimierung und maßvolle Abmessungen; bei Fotos mit Transparenz spart ein Wechsel zu WebP meist 60 %–85 %.',
      sections: [
        {
          heading: 'Wann PNG behalten, wann WebP wählen?',
          paragraphs: [
            'Behalten Sie PNG für ältere Upload-Portale; setzen Sie für moderne Websites konsequent auf WebP.',
          ],
        },
      ],
      relatedLabels: ['PNG-Kompressor öffnen', 'WebP-Kompressor öffnen'],
    },
  },
  ja: {
    'what-is-image-compression': {
      title: '画像圧縮とは？仕組みと画質・容量のバランスを解説',
      metaDescription:
        '画像圧縮の基本原理、非可逆圧縮と可逆圧縮の違い、リサイズや形式変換との使い分けをわかりやすく解説します。',
      category: '基礎知識',
      readTime: '約5分',
      directAnswer:
        '画像圧縮とは、重複したピクセル表現の整理（可逆）や視覚的に気づきにくい高周波成分の削減（非可逆）によってバイト数を減らし、Web表示や送信を高速化する技術です。',
      sections: [
        {
          heading: '画像圧縮がファイルサイズを小さくする仕組み',
          paragraphs: [
            '1200万画素の未圧縮ビットマップは約36MBに達します。エンコーダーは隣接ピクセルの規則性をまとめ、GPS等の重いEXIF情報を省いて大幅に軽量化します。',
          ],
        },
        {
          heading: '非可逆圧縮（Lossy）と可逆圧縮（Lossless）の違い',
          paragraphs: ['用途に応じて2つの方式を使い分けます。'],
          bullets: [
            '可逆圧縮（PNG / 可逆WebP）：ピクセルを100%復元可能。ロゴや文字入りスクリーンショットに最適。',
            '非可逆圧縮（JPG / 非可逆WebP）：写真データを60%〜90%削減でき、実務で最も汎用性が高い方式です。',
          ],
        },
      ],
      table: {
        caption: '非可逆圧縮と可逆圧縮の比較',
        headers: ['項目', '非可逆（JPG / WebP）', '可逆（PNG / 可逆WebP）'],
        rows: [
          ['一般的な削減率', '写真で 60% – 90%', '10% – 40%（減色でさらに削減）'],
          ['画素の再現性', '視覚的近似', '100%完全一致'],
          ['適した画像', '風景・人物写真・グラデーション', 'ロゴ・UI画面・図表'],
          ['透過対応', 'WebPは可 · JPGは不可', '対応（アルファチャンネル）'],
        ],
      },
      relatedLabels: ['画像圧縮ツールを試す', 'JPG・PNG・WebP比較を読む', '高画質のまま圧縮'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG・PNG・WebPの違いと最適な画像形式の選び方',
      metaDescription:
        'JPG、PNG、WebPのファイルサイズ・透過対応・画質特性を比較し、サイト制作や提出書類での最適な使い分けを解説します。',
      category: 'フォーマット',
      readTime: '約6分',
      directAnswer:
        'Web表示の高速化と軽量透過にはWebP、写真や各種申請フォーム提出にはJPG、ロゴや文字くっきり画像にはPNGを選ぶのが最適です。',
      sections: [
        {
          heading: 'なぜPNGはJPGより大きくなりやすいのか',
          paragraphs: [
            '写真には細かな階調やセンサーノイズが含まれるため、完全一致を保つPNGではJPGの4〜10倍のサイズになることが一般的です。',
          ],
        },
      ],
      table: {
        caption: '形式選定マトリクス',
        headers: ['形式', '圧縮方式', '透過', '主な推奨用途'],
        rows: [
          ['JPG / JPEG', '非可逆', '非対応', '写真、オンライン申請、メール添付'],
          ['PNG', '可逆', '対応', 'ロゴ、細かな文字入りスクショ、切り抜き'],
          ['WebP', '非可逆・可逆', '対応', 'Webサイト、Core Web Vitals、EC'],
        ],
      },
      relatedLabels: ['JPG圧縮ツール', 'PNG圧縮ツール', 'WebP圧縮ツール'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: '画質を損なわない圧縮品質（%）の決め方',
      metaDescription:
        'JPG・WebPの品質スライダー目安と、ブロックノイズを避けて目標KBへ収める実践テクニックを解説します。',
      category: '最適化',
      readTime: '約5分',
      directAnswer:
        'JPGやWebPはまず品質78%〜85%を目安にし、4000px超の写真は表示サイズへ縮小したうえで比較スライダーで細部を確認するのが効果的です。',
      sections: [
        {
          heading: '極端な品質低下より解像度調整が有効な理由',
          paragraphs: [
            '4000×3000pxのまま品質10%で50KBにすると粗が目立ちますが、~800×600pxへ縮小すれば品質75%前後できれいに収まります。',
          ],
        },
      ],
      relatedLabels: ['50KBに圧縮', '100KBに圧縮', '画像リサイズツール'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Windows・Mac・iPhone・Androidで画像を圧縮する方法',
      metaDescription:
        'PCやスマホ標準機能での縮小方法と、正確なKB指定ができるブラウザ圧縮ツールの活用法をまとめました。',
      category: 'デバイス別',
      readTime: '約6分',
      directAnswer:
        'OS標準のプレビュー等では50KBや100KBなどの正確な上限指定が困難です。ブラウザ完結のImageCompressPlusなら全OSで同じ操作・ローカル処理が可能です。',
      sections: [
        {
          heading: 'インストール不要で端末内処理',
          paragraphs: [
            'Windows、Mac、iPhone（Safari）、Android（Chrome）からそのまま開いてKB値を指定できます。',
          ],
        },
      ],
      relatedLabels: ['一括画像圧縮', 'アップロード不要のプライバシー'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: '複数画像を一括圧縮してZIP保存する効率的ワークフロー',
      metaDescription:
        'JPG・PNG・WebPをまとめてブラウザ上で軽量化し、画像ごとのKB上限指定やZIP一括保存を行う手順。',
      category: 'ワークフロー',
      readTime: '約4分',
      directAnswer:
        '複数ファイルをドロップし、共通目標または個別KBを設定してWeb Workerで並列圧縮し、1つのZIPでローカル保存できます。',
      sections: [
        {
          heading: 'メモリ管理と並列処理',
          paragraphs: [
            'バックグラウンドWeb Workerで2枚ずつ安全に処理し、完了ごとに一時メモリを解放するため大量ファイルでも軽快です。',
          ],
        },
      ],
      relatedLabels: ['一括圧縮ツールを開く', '商品画像の最適化'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG・WebPのファイルサイズを効果的に減らすコツ',
      metaDescription:
        'PNGが重くなる原因と、パレット最適化やWebP変換による大幅削減の判断基準を解説します。',
      category: '技術解説',
      readTime: '約5分',
      directAnswer:
        '透過PNGのまま削減するにはパレット減色とサイズ調整が有効です。透過付き写真の場合はWebP変換で60%〜85%軽量化できます。',
      sections: [
        {
          heading: 'PNG維持とWebP変換の使い分け',
          paragraphs: [
            'PNG必須の提出先ではPNGを維持し、自社WebサイトやブログではWebPを積極採用してください。',
          ],
        },
      ],
      relatedLabels: ['PNG圧縮を開く', 'WebP圧縮を開く'],
    },
  },
  'zh-cn': {
    'what-is-image-compression': {
      title: '什么是图片压缩？原理与常见压缩方式详解',
      metaDescription:
        '了解无损压缩与有损压缩如何减小图片体积，以及压缩、调整尺寸和格式转换的区别。',
      category: '基础知识',
      readTime: '约 5 分钟',
      directAnswer:
        '图片压缩通过消除冗余像素规律（无损）或舍弃人眼不易察觉的高频色彩细节（有损），用更少字节编码图像，从而节省空间并加快网页加载。',
      sections: [
        {
          heading: '为什么压缩能大幅减小体积',
          paragraphs: [
            '一张 1200 万像素未压缩位图约占 36 MB。编码器会合并连续色块并移除 GPS 等冗余 EXIF 元数据。',
          ],
        },
        {
          heading: '有损压缩与无损压缩的区别',
          paragraphs: ['常见流程在两种方案中权衡：'],
          bullets: [
            '无损压缩（PNG、无损 WebP）：像素 100% 精确还原，适合 Logo、界面截图和文字图表。',
            '有损压缩（JPG/JPEG、有损 WebP）：照片通常可缩减 60%–90%，清晰度依然出色。',
          ],
        },
      ],
      table: {
        caption: '有损与无损图片压缩对比',
        headers: ['特性', '有损（JPG / WebP）', '无损（PNG / 无损 WebP）'],
        rows: [
          ['常见体积缩减', '照片约 60% – 90%', '10% – 40%（配合调色板更高）'],
          ['像素保真度', '视觉感知接近', '100% 像素一致'],
          ['适用场景', '摄影照片、人像、渐变背景', 'Logo、清晰文字截图、线条图'],
          ['透明背景', 'WebP 支持 · JPG 不支持', '支持完整透明通道'],
        ],
      },
      relatedLabels: ['使用图片压缩器', '阅读：JPG vs PNG vs WebP', '无损画质技巧'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG、PNG 与 WebP 格式对比：应该如何选择？',
      metaDescription:
        '全面对比 JPG、PNG 和 WebP 的文件体积、透明通道、压缩表现与适用场景。',
      category: '格式对比',
      readTime: '约 6 分钟',
      directAnswer:
        '现代网站速度与轻量透明图优先选 WebP；照片及严格报名上传表单首选 JPG；需要无损清晰 Logo 或文字截图时用 PNG。',
      sections: [
        {
          heading: '为什么同一张照片 PNG 比 JPG 大得多？',
          paragraphs: [
            '相机照片带有连续光影变化和微噪点，无损 PNG 必须完整记录每个变化，体积常达同图 JPG 的 4–10 倍。',
          ],
        },
      ],
      table: {
        caption: '图片格式选择参考表',
        headers: ['格式', '压缩类型', '透明支持', '最佳用途'],
        rows: [
          ['JPG / JPEG', '有损', '不支持', '日常摄影、考试报名上传、邮件附件'],
          ['PNG', '无损', '支持', 'Logo、小字截图、透明抠图'],
          ['WebP', '有损与无损', '支持', '网站加速、Core Web Vitals、电商商品图'],
        ],
      },
      relatedLabels: ['JPG 压缩器', 'PNG 压缩器', 'WebP 压缩器'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: '如何在不破坏清晰度的前提下设置压缩画质',
      metaDescription:
        '掌握 JPG 与 WebP 最佳画质区间，并结合适度尺寸缩放达成 50KB/100KB 目标。',
      category: '画质优化',
      readTime: '约 5 分钟',
      directAnswer:
        '建议 JPG/WebP 优先从 78%–85% 起步，将超过 4000px 的大图按展示宽度缩放，并使用前后对比滑块检查细节。',
      sections: [
        {
          heading: '适度缩尺比极端降画质更清晰',
          paragraphs: [
            '把 4000×3000px 照片直接降到 10% 画质换取 50KB 会严重马赛克；先缩至 ~800×600px 可保留 ~75% 画质。',
          ],
        },
      ],
      relatedLabels: ['压缩到 50KB', '压缩到 100KB', '图片尺寸调整器'],
    },
    'how-to-compress-images-on-devices': {
      title: '如何在 Windows、Mac、iPhone 与 Android 上压缩图片',
      metaDescription:
        '对比各系统自带方法与浏览器目标 KB 压缩器，无需安装软件即可快速达标。',
      category: '设备指南',
      readTime: '约 6 分钟',
      directAnswer:
        '系统自带工具通常无法精确控制 50KB 或 100KB 上限；通过浏览器打开 ImageCompressPlus 即可在全平台实现精确本地压缩。',
      sections: [
        {
          heading: '跨平台本地处理',
          paragraphs: [
            '无论是桌面端 Chrome/Edge 还是手机 Safari/Android 浏览器，所有运算均在本机完成。',
          ],
        },
      ],
      relatedLabels: ['批量图片压缩器', '纯本地零上传隐私'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: '如何一次性批量压缩多张图片并打包 ZIP',
      metaDescription:
        '介绍在浏览器内使用 Web Worker 批量压缩 JPG、PNG 与 WebP 并单独设定目标 KB 的流程。',
      category: '批量工作流',
      readTime: '约 4 分钟',
      directAnswer:
        '将多张图片拖入工作台，设定统一目标或每张单独目标 KB，后台 Web Worker 并发处理后一键下载本地 ZIP。',
      sections: [
        {
          heading: '后台并发与内存释放',
          paragraphs: [
            '每次并发处理 2 张并及时释放临时位图内存，确保几十张高像素照片也能流畅完成。',
          ],
        },
      ],
      relatedLabels: ['打开批量压缩器', '优化商品图片'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: '如何高效减小 PNG 与 WebP 图片体积',
      metaDescription:
        '解析 PNG 文件体积偏大的原因，以及调色板量化和 WebP 转换的最佳实践。',
      category: '技术进阶',
      readTime: '约 5 分钟',
      directAnswer:
        '需保留 PNG 透明背景时可启用受控调色板量化并缩小多余分辨率；若无格式限制，转成 WebP 可额外缩减 60%–85%。',
      sections: [
        {
          heading: '保留 PNG 还是切换 WebP？',
          paragraphs: [
            '仅在老旧上传门户拒收 WebP 时保留 PNG；网站发布统一推荐使用 WebP。',
          ],
        },
      ],
      relatedLabels: ['打开 PNG 压缩器', '打开 WebP 压缩器'],
    },
  },
  hi: {
    'what-is-image-compression': {
      title: 'इमेज कम्प्रेशन क्या है और यह कैसे काम करता है?',
      metaDescription:
        'जानें कि इमेज कम्प्रेशन कैसे फ़ाइल साइज कम करता है, लॉसी और लॉसलेस में क्या अंतर है और विज़ुअल स्पष्टता कैसे बनी रहती है।',
      category: 'बुनियादी बातें',
      readTime: '5 मिनट पठन',
      directAnswer:
        'इमेज कम्प्रेशन अतिरिक्त पिक्सल पैटर्न (लॉसलैस) या आँखों को कम दिखने वाले सूक्ष्म रंग विवरण (लॉसी) हटाकर कम बाइट्स में इमेज सेव करने की प्रक्रिया है।',
      sections: [
        {
          heading: 'कम्प्रेशन से फ़ाइल साइज कैसे घटता है',
          paragraphs: [
            'एक बिना कम्प्रेस 12MP फोटो लगभग 36MB की होती है। एनकोडर दोहराए जाने वाले रंगों को समेटता है और भारी EXIF मेटाडेटा हटा देता है।',
          ],
        },
        {
          heading: 'लॉसी बनाम लॉसलेस कम्प्रेशन',
          paragraphs: ['हर वर्कफ़्लो इन दो तरीकों में से चुनता है:'],
          bullets: [
            'लॉसलैस (PNG, Lossless WebP): हर पिक्सल 100% सटीक रहता है—लोगो और टेक्स्ट स्क्रीनशॉट के लिए उत्तम।',
            'लॉसी (JPG/JPEG, Lossy WebP): फ़ोटो का साइज 60%–90% तक कम कर देता है।',
          ],
        },
      ],
      table: {
        caption: 'लॉसी और लॉसलैस कम्प्रेशन की तुलना',
        headers: ['विशेषता', 'लॉसी (JPG, WebP)', 'लॉसलैस (PNG, Lossless WebP)'],
        rows: [
          ['सामान्य बचत', 'फ़ोटो पर 60% – 90%', '10% – 40% (पैलेट से अधिक)'],
          ['पिक्सल सटीकता', 'दृश्य के करीब', '100% सटीक'],
          ['उत्तम उपयोग', 'फ़ोटो, पोर्ट्रेट, ग्रेडिएंट', 'लोगो, स्पष्ट टेक्स्ट, आइकन'],
          ['पारदर्शिता', 'WebP हाँ · JPG नहीं', 'हाँ (पूर्ण अल्फा)'],
        ],
      },
      relatedLabels: ['इमेज कम्प्रेसर खोलें', 'JPG vs PNG vs WebP पढ़ें', 'क्वालिटी बनाए रखें'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG बनाम PNG बनाम WebP: कौन-सा फ़ॉर्मेट चुनें?',
      metaDescription:
        'वेबसाइट, सरकारी पोर्टल और लोगो के लिए JPG, PNG और WebP के आकार, पारदर्शिता और क्वालिटी की तुलना करें।',
      category: 'फ़ॉर्मेट गाइड',
      readTime: '6 मिनट पठन',
      directAnswer:
        'तेज़ वेबसाइट और हल्के पारदर्शी ग्राफिक्स के लिए WebP, फ़ोटो और फॉर्म पोर्टल के लिए JPG, तथा लॉसलैस लोगो व टेक्स्ट के लिए PNG चुनें।',
      sections: [
        {
          heading: 'PNG फ़ाइल JPG से बड़ी क्यों होती है?',
          paragraphs: [
            'फ़ोटो में सूक्ष्म ग्रेडिएंट और सेंसर नॉइज़ होता है जिसे लॉसलैस PNG को पूरा सहेजना पड़ता है—इसलिए आकार 4× से 10× बड़ा हो जाता है।',
          ],
        },
      ],
      table: {
        caption: 'फ़ॉर्मेट चयन तालिका',
        headers: ['फ़ॉर्मेट', 'कम्प्रेशन', 'पारदर्शिता', 'सर्वोत्तम उपयोग'],
        rows: [
          ['JPG / JPEG', 'लॉसी', 'नहीं', 'फ़ोटो, आवेदन फॉर्म, ईमेल'],
          ['PNG', 'लॉसलैस', 'हाँ', 'लोगो, टेक्स्ट स्क्रीनशॉट, कटआउट'],
          ['WebP', 'दोनों', 'हाँ', 'वेबसाइट, Core Web Vitals, ई-कॉमर्स'],
        ],
      },
      relatedLabels: ['JPG कम्प्रेसर', 'PNG कम्प्रेसर', 'WebP कम्प्रेसर'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'बिना क्वालिटी खराब किए सही इमेज क्वालिटी कैसे चुनें',
      metaDescription:
        'JPG और WebP क्वालिटी प्रतिशत चुनने और 50KB/100KB लक्ष्य साफ-सुथरे ढंग से पाने की गाइड।',
      category: 'ऑप्टिमाइज़ेशन',
      readTime: '5 मिनट पठन',
      directAnswer:
        'JPG या WebP के लिए 78%–85% से शुरुआत करें, बड़ी 4000px फ़ोटो को ज़रूरत के अनुसार रीसाइज़ करें और Before/After स्लाइडर से जांचें।',
      sections: [
        {
          heading: 'बहुत कम क्वालिटी की बजाय डाइमेंशन स्केलिंग क्यों बेहतर है',
          paragraphs: [
            '4000×3000px को 10% पर 50KB करने से ब्लॉक दिखते हैं; ~800×600px पर 75% क्वालिटी साफ़ दिखती है।',
          ],
        },
      ],
      relatedLabels: ['50 KB में बदलें', '100 KB में बदलें', 'इमेज रीसाइज़र'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Windows, Mac, iPhone और Android पर इमेज कैसे कम्प्रेस करें',
      metaDescription:
        'डेस्कटॉप और मोबाइल पर इमेज साइज कम करने के तरीके—और ब्राउज़र-आधारित सटीक KB टूल कब तेज़ है।',
      category: 'डिवाइस',
      readTime: '6 मिनट पठन',
      directAnswer:
        'इन-बिल्ट ऐप्स सटीक 50KB या 100KB सीमा सेट नहीं करने देते। ब्राउज़र में ImageCompressPlus बिना ऐप इंस्टॉल किए हर डिवाइस पर समान काम करता है।',
      sections: [
        {
          heading: 'सभी डिवाइस पर बिना अपलोड के',
          paragraphs: [
            'Chrome, Edge या Safari में फाइल चुनें—सारी प्रोसेसिंग आपके डिवाइस के अंदर ही होती है।',
          ],
        },
      ],
      relatedLabels: ['बल्क इमेज कम्प्रेसर', 'ब्राउज़र प्राइवेसी आर्किटेक्चर'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'एक साथ कई इमेज कैसे कम्प्रेस करें (बैच वर्कफ़्लो)',
      metaDescription:
        'एक ही समय में कई JPG, PNG और WebP फ़ाइलें स्थानीय रूप से कम्प्रेस कर एक ZIP में डाउनलोड करें।',
      category: 'वर्कफ़्लो',
      readTime: '4 मिनट पठन',
      directAnswer:
        'एक साथ कई फ़ाइलें ड्रॉप करें, एक साझा या अलग-अलग KB लक्ष्य चुनें और बैकग्राउंड Web Workers से प्रोसेस कर लोकल ZIP डाउनलोड करें।',
      sections: [
        {
          heading: 'मिश्रित दस्तावेज़ों के लिए अलग KB लक्ष्य',
          paragraphs: [
            'एक ही बैच में हस्ताक्षर के लिए 20KB और फ़ोटो के लिए 50KB तय करके समय बचाएँ।',
          ],
        },
      ],
      relatedLabels: ['बल्क कम्प्रेसर खोलें', 'प्रोडक्ट फ़ोटो ऑप्टिमाइज़ करें'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'PNG और WebP फ़ाइल साइज को प्रभावी ढंग से कैसे कम करें',
      metaDescription:
        'PNG फ़ाइलें बड़ी क्यों रहती हैं और वेब के लिए PNG व WebP को हल्का करने के व्यावहारिक तरीके।',
      category: 'तकनीकी',
      readTime: '5 मिनट पठन',
      directAnswer:
        'पारदर्शी PNG को हल्का करने के लिए पैलेट ऑप्टिमाइज़ेशन और डाइमेंशन नियंत्रण उपयोग करें; फ़ोटो ग्राफिक्स के लिए WebP 60%–85% जगह बचाता है।',
      sections: [
        {
          heading: 'PNG रखें या WebP अपनाएं?',
          paragraphs: [
            'यदि कोई पोर्टल केवल PNG स्वीकार करता है तो PNG रखें; आधुनिक वेबसाइट्स के लिए WebP चुनें।',
          ],
        },
      ],
      relatedLabels: ['PNG कम्प्रेसर खोलें', 'WebP कम्प्रेसर खोलें'],
    },
  },
  ar: {
    'what-is-image-compression': {
      title: 'ما هو ضغط الصور وكيف يعمل؟',
      metaDescription:
        'افهم آلية ضغط الصور، والفرق بين الضغط بفقدان وبدون فقدان، وكيفية الموازنة بين صغر الحجم ووضوح التفاصيل.',
      category: 'أساسيات',
      readTime: '5 دقائق للقراءة',
      directAnswer:
        'ضغط الصور هو ترميز البيانات البصرية بعدد أقل من البايتات عبر إزالة أنماط البكسل المكررة (بدون فقدان) أو التفاصيل الدقيقة التي لا تلاحظها العين (بفقدان)، مما يسرّع تحميل الصفحات.',
      sections: [
        {
          heading: 'كيف يقلل الضغط حجم الملف؟',
          paragraphs: [
            'تخزن الصورة غير المضغوطة بدقة 12 ميجابكسل نحو 36 ميجابايت من البيانات الخام. تقوم أدوات الترميز بتجميع الألوان المتقاربة وحذف بيانات EXIF الثقيلة مثل إحداثيات GPS.',
          ],
        },
        {
          heading: 'الضغط بفقدان مقابل الضغط بدون فقدان',
          paragraphs: ['تختار كل عملية بين منهجين أساسيين:'],
          bullets: [
            'بدون فقدان (PNG وWebP بدون فقدان): يستعيد كل بكسل بدقة 100%؛ مثالي للشعارات ولقطات النصوص.',
            'بفقدان (JPG/JPEG وWebP): يقلص الصور الفوتوغرافية بنسبة 60%–90% مع مظهر شديد الوضوح.',
          ],
        },
      ],
      table: {
        caption: 'مقارنة بين الضغط بفقدان والضغط بدون فقدان',
        headers: ['المعيار', 'بفقدان (JPG، WebP)', 'بدون فقدان (PNG، WebP)'],
        rows: [
          ['التقليص المعتاد', '60% – 90% للصور', '10% – 40% (أكثر مع تقليل الألوان)'],
          ['دقة البكسل', 'تطابق بصري تقريبي', 'مطابقة 100% للبكسل'],
          ['أفضل استخدام', 'الصور الشخصية والمشاهد الطبيعية', 'الشعارات ولقطات الشاشة والنصوص'],
          ['الشفافية', 'نعم في WebP · لا في JPG', 'نعم (قناة ألفا كاملة)'],
        ],
      },
      relatedLabels: ['جرّب ضاغط الصور', 'اقرأ: JPG مقابل PNG وWebP', 'الحفاظ على الجودة'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'مقارنة JPG وPNG وWebP: أي صيغة صور يجب أن تختار؟',
      metaDescription:
        'قارن بين JPG وPNG وWebP من حيث الحجم ودعم الشفافية وسلوك الجودة وأفضل الاستخدامات للويب والنماذج.',
      category: 'الصيغ',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'استخدم WebP لسرعة المواقع والشفافية الخفيفة، وJPG للصور الفوتوغرافية وبوابات التقديم الصارمة، وPNG عند الحاجة لنقاء بدون فقدان للشعارات والنصوص.',
      sections: [
        {
          heading: 'لماذا يكون ملف PNG أكبر من JPG؟',
          paragraphs: [
            'تحتوي الصور الفوتوغرافية على تدرجات مستمرة يضطر PNG لحفظها بدون فقدان، مما يجعل حجمه أكبر بـ 4 إلى 10 مرات مقارنة بـ JPG.',
          ],
        },
      ],
      table: {
        caption: 'جدول اختيار الصيغة الأنسب',
        headers: ['الصيغة', 'نوع الضغط', 'الشفافية', 'أفضل استخدام'],
        rows: [
          ['JPG / JPEG', 'بفقدان', 'لا', 'الصور، بوابات التقديم، مرفقات البريد'],
          ['PNG', 'بدون فقدان', 'نعم', 'الشعارات، اللقطات النصية، الخلفيات الشفافة'],
          ['WebP', 'بفقدان وبدون فقدان', 'نعم', 'المواقع، Core Web Vitals، المتاجر'],
        ],
      },
      relatedLabels: ['ضاغط JPG', 'ضاغط PNG', 'ضاغط WebP'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'كيف تختار نسبة الجودة دون تشويه تفاصيل الصورة',
      metaDescription:
        'دليل عملي لاختيار نسب جودة JPG وWebP والوصول إلى أحجام محددة بالكيلوبايت بوضوح ممتاز.',
      category: 'التحسين',
      readTime: '5 دقائق للقراءة',
      directAnswer:
        'ابدأ بجودة 78% إلى 85% لملفات JPG أو WebP، وقلّص الصور الكبيرة فوق 4000 بكسل إلى عرض التصميم الفعلي ثم تحقق عبر شريط المقارنة.',
      sections: [
        {
          heading: 'لماذا يتفوق تقليص الأبعاد على خفض الجودة المفرط',
          paragraphs: [
            'ضغط صورة 4000×3000 بكسل إلى 50 كيلوبايت عند جودة 10% يسبب مربعات واضحة؛ بينما تصغيرها إلى ~800×600 يحافظ على جودة 75% بنقاء ممتاز.',
          ],
        },
      ],
      relatedLabels: ['ضغط إلى 50 كيلوبايت', 'ضغط إلى 100 كيلوبايت', 'أداة تغيير الأبعاد'],
    },
    'how-to-compress-images-on-devices': {
      title: 'كيفية ضغط الصور على Windows وMac وiPhone وAndroid',
      metaDescription:
        'خطوات تقليص الصور عبر أنظمة التشغيل المختلفة ولماذا أداة المتصفح المستهدفة بالحجم أسرع وأدق.',
      category: 'الأجهزة',
      readTime: '6 دقائق للقراءة',
      directAnswer:
        'تطبيقات النظام المدمجة لا تتيح استهداف حد دقيق مثل 50 أو 100 كيلوبايت؛ بينما يعمل ImageCompressPlus محلياً في متصفح أي جهاز دون تثبيت.',
      sections: [
        {
          heading: 'عمل موحد دون رفع ملفات',
          paragraphs: [
            'افتح الأداة في Chrome أو Edge أو Safari وأدخل الحجم المطلوب بالكيلوبايت مباشرة.',
          ],
        },
      ],
      relatedLabels: ['الضغط الجماعي', 'خصوصية المعالجة المحلية'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'كيفية ضغط عدة صور دفعة واحدة وتنزيلها في ملف ZIP',
      metaDescription:
        'تعلّم ضغط عشرات صور JPG وPNG وWebP محلياً في المتصفح مع أهداف مستقلة لكل ملف.',
      category: 'سير العمل',
      readTime: '4 دقائق للقراءة',
      directAnswer:
        'أسقط عدة صور في قائمة الانتظار، وحدد هدفاً موحداً أو مخصصاً لكل ملف، ثم نزّل جميع النتائج في أرشيف ZIP محلي.',
      sections: [
        {
          heading: 'استقرار الذاكرة مع Web Workers',
          paragraphs: [
            'تعالج الأداة صورتين بالتوازي في الخلفية وتُفرغ الذاكرة المؤقتة فور انتهاء كل ملف.',
          ],
        },
      ],
      relatedLabels: ['فتح الضغط الجماعي', 'تحسين صور المنتجات'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'كيفية تقليل حجم ملفات PNG وWebP بفعالية',
      metaDescription:
        'لماذا تبقى ملفات PNG كبيرة وكيف تقلص ملفات PNG وWebP للمواقع والتطبيقات.',
      category: 'تقني',
      readTime: '5 دقائق للقراءة',
      directAnswer:
        'لتقليص PNG مع إبقاء الشفافية، فعّل تحسين لوحة الألوان وقلص الأبعاد الزائدة. أما للصور الفوتوغرافية الشفافة، فيوفر التحويل إلى WebP نحو 60%–85%.',
      sections: [
        {
          heading: 'متى تبقي PNG ومتى تختار WebP',
          paragraphs: [
            'أبقِ PNG للبوابات القديمة التي ترفض WebP، واستخدم WebP في جميع المواقع الحديثة.',
          ],
        },
      ],
      relatedLabels: ['فتح ضاغط PNG', 'فتح ضاغط WebP'],
    },
  },
  id: {
    'what-is-image-compression': {
      title: 'Apa Itu Kompresi Gambar dan Bagaimana Cara Kerjanya?',
      metaDescription:
        'Pahami cara kerja kompresi lossy dan lossless, pengurangan ukuran file KB/MB, serta keseimbangan antara ukuran dan ketajaman.',
      category: 'Dasar',
      readTime: '5 menit baca',
      directAnswer:
        'Kompresi gambar menyandikan data visual memakai byte lebih sedikit dengan menghapus pola piksel berulang (lossless) atau detail warna halus yang sulit terlihat mata (lossy) sehingga pemuatan web lebih cepat.',
      sections: [
        {
          heading: 'Bagaimana Kompresi Mengecilkan Ukuran File',
          paragraphs: [
            'Foto 12 MP mentah memakan sekitar 36 MB data piksel. Encoder mengelompokkan warna serupa dan menghapus metadata EXIF berat seperti GPS dan thumbnail kamera.',
          ],
        },
        {
          heading: 'Kompresi Lossy vs Lossless',
          paragraphs: ['Setiap alur memilih antara dua metode utama:'],
          bullets: [
            'Lossless (PNG, Lossless WebP): memulihkan setiap piksel secara identik—cocok untuk logo, tangkapan layar UI, dan diagram.',
            'Lossy (JPG/JPEG, Lossy WebP): memangkas ukuran foto hingga 60%–90% sambil menjaga tampilan visual tetap jernih.',
          ],
        },
      ],
      table: {
        caption: 'Perbandingan Kompresi Lossy vs Lossless',
        headers: ['Atribut', 'Lossy (JPG, WebP)', 'Lossless (PNG, Lossless WebP)'],
        rows: [
          ['Pengurangan Umum', '60% – 90% pada foto', '10% – 40% (lebih besar dengan palet)'],
          ['Presisi Piksel', 'Pendekatan perseptual', '100% identik'],
          ['Cocok Untuk', 'Foto, potret, gradien', 'Logo, teks tajam, ilustrasi'],
          ['Transparansi', 'WebP ya · JPG tidak', 'Ya (alpha channel penuh)'],
        ],
      },
      relatedLabels: ['Coba Kompresor Gambar', 'Baca: JPG vs PNG vs WebP', 'Jaga Kualitas Visual'],
    },
    'jpg-vs-png-vs-webp': {
      title: 'JPG vs PNG vs WebP: Format Gambar Mana yang Sebaiknya Dipilih?',
      metaDescription:
        'Bandingkan ukuran file, transparansi, kualitas, dan skenario terbaik antara JPG, PNG, dan WebP.',
      category: 'Format',
      readTime: '6 menit baca',
      directAnswer:
        'Pilih WebP untuk kecepatan website dan transparansi ringan, JPG untuk foto dan formulir portal ketat, serta PNG untuk logo atau screenshot berteks tajam tanpa kehilangan piksel.',
      sections: [
        {
          heading: 'Mengapa File PNG Lebih Besar dari JPG?',
          paragraphs: [
            'Foto kamera memiliki gradasi dan noise kontinu yang harus disimpan utuh oleh PNG lossless, sehingga ukurannya sering 4× hingga 10× lebih besar dari JPG.',
          ],
        },
      ],
      table: {
        caption: 'Matriks Pemilihan Format',
        headers: ['Format', 'Kompresi', 'Transparansi', 'Kegunaan Terbaik'],
        rows: [
          ['JPG / JPEG', 'Lossy', 'Tidak', 'Foto, portal pendaftaran, lampiran email'],
          ['PNG', 'Lossless', 'Ya', 'Logo, tangkapan layar teks kecil, stiker transparan'],
          ['WebP', 'Lossy & Lossless', 'Ya', 'Website, Core Web Vitals, toko online'],
        ],
      },
      relatedLabels: ['Kompresor JPG', 'Kompresor PNG', 'Kompresor WebP'],
    },
    'how-to-compress-images-without-losing-quality': {
      title: 'Cara Memilih Pengaturan Kualitas Tanpa Merusak Ketajaman Visual',
      metaDescription:
        'Panduan praktis memilih persentase kualitas JPG dan WebP agar target KB tercapai dengan hasil tetap jernih.',
      category: 'Optimasi',
      readTime: '5 menit baca',
      directAnswer:
        'Mulailah di kisaran kualitas 78%–85% untuk JPG atau WebP, perkecil foto 4000px+ ke lebar tampilan nyata, lalu cek detail memakai slider Sebelum/Sesudah.',
      sections: [
        {
          heading: 'Penyesuaian Dimensi Lebih Baik daripada Kualitas Ekstrem',
          paragraphs: [
            'Memaksa foto 4000×3000px ke 50KB pada kualitas 10% menimbulkan kotak pecah; menurunkan ke ~800×600px menjaga kualitas ~75% tetap bersih.',
          ],
        },
      ],
      relatedLabels: ['Kompres ke 50 KB', 'Kompres ke 100 KB', 'Pengubah Ukuran Gambar'],
    },
    'how-to-compress-images-on-devices': {
      title: 'Cara Kompres Gambar di Windows, Mac, iPhone, dan Android',
      metaDescription:
        'Langkah cepat mengecilkan ukuran gambar di berbagai perangkat tanpa menginstal aplikasi tambahan.',
      category: 'Perangkat',
      readTime: '6 menit baca',
      directAnswer:
        'Aplikasi bawaan perangkat jarang bisa menetapkan batas tepat seperti 50KB atau 100KB. Kompresor browser kami bekerja seragam di semua perangkat.',
      sections: [
        {
          heading: 'Langsung di Browser Mana Saja',
          paragraphs: [
            'Buka lewat Chrome, Edge, atau Safari di laptop maupun HP—semua pemrosesan berlangsung lokal tanpa mengunggah foto.',
          ],
        },
      ],
      relatedLabels: ['Kompresor Massal', 'Privasi Tanpa Unggah'],
    },
    'how-to-compress-multiple-images-at-once': {
      title: 'Cara Mengompres Banyak Gambar Sekaligus (Alur Batch)',
      metaDescription:
        'Pelajari cara mengompres puluhan gambar JPG, PNG, dan WebP secara lokal dengan target KB masing-masing dan unduhan ZIP.',
      category: 'Alur Kerja',
      readTime: '4 menit baca',
      directAnswer:
        'Tarik banyak gambar sekaligus, pilih target global atau target berbeda per gambar, jalankan kompresi Web Worker, lalu unduh satu file ZIP lokal.',
      sections: [
        {
          heading: 'Target Seragam vs Target per Berkas',
          paragraphs: [
            'Atur 20KB untuk tanda tangan dan 200KB untuk dokumen dalam satu antrean yang sama.',
          ],
        },
      ],
      relatedLabels: ['Buka Kompresor Massal', 'Optimalkan Foto Produk'],
    },
    'how-to-reduce-png-and-webp-file-size': {
      title: 'Cara Efektif Mengecilkan Ukuran File PNG dan WebP',
      metaDescription:
        'Mengapa file PNG berukuran besar dan metode praktis memperkecil aset PNG serta WebP untuk web.',
      category: 'Teknis',
      readTime: '5 menit baca',
      directAnswer:
        'Untuk mengecilkan PNG transparan tanpa mengubah format, aktifkan optimasi palet warna dan perkecil dimensi berlebih. Untuk gambar web, beralih ke WebP menghemat 60%–85%.',
      sections: [
        {
          heading: 'Kapan Tetap PNG dan Kapan Beralih ke WebP',
          paragraphs: [
            'Pertahankan PNG untuk portal lama yang menolak WebP; gunakan WebP untuk semua website modern.',
          ],
        },
      ],
      relatedLabels: ['Buka Kompresor PNG', 'Buka Kompresor WebP'],
    },
  },
};

export function getLocalizedGuideArticles(locale: LocaleCode = 'en'): GuideArticle[] {
  if (locale === 'en') {
    return GUIDE_ARTICLES;
  }

  const localePatches = GUIDE_TRANSLATIONS[locale];
  return GUIDE_ARTICLES.map((base) => {
    const patch =
      localePatches?.[base.slug] ??
      (base.slug === 'image-compression-faq-and-ratio-guide'
        ? FAQ_GUIDE_TRANSLATIONS[locale]
        : undefined);
    if (!patch) {
      return {
        ...base,
        relatedLinks: base.relatedLinks.map((l) => ({
          href: localizePath(l.href, locale),
          label: l.label,
        })),
      };
    }

    return {
      ...base,
      title: patch.title,
      metaDescription: patch.metaDescription,
      category: patch.category,
      readTime: patch.readTime,
      directAnswer: patch.directAnswer,
      sections: patch.sections,
      table: patch.table,
      faqsHeading: patch.faqsHeading ?? base.faqsHeading,
      faqs: patch.faqs ?? base.faqs,
      relatedLinks: base.relatedLinks.map((link, idx) => ({
        href: localizePath(link.href, locale),
        label: patch.relatedLabels[idx] || link.label,
      })),
    };
  });
}

export function getLocalizedGuideBySlug(
  slug: string,
  locale: LocaleCode = 'en',
): GuideArticle | undefined {
  return getLocalizedGuideArticles(locale).find((a) => a.slug === slug);
}
