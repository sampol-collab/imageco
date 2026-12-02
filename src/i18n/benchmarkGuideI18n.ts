import type { FaqGuidePatch } from './faqGuideI18n';
import type { LocaleCode } from './locales';

type NonEnglishLocale = Exclude<LocaleCode, 'en'>;

export const BENCHMARK_GUIDE_TRANSLATIONS: Record<NonEnglishLocale, FaqGuidePatch> = {
  es: {
    title: 'Pruebas Reales de Compresión de Imágenes: JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      'Resultados medidos de compresión en 5 tipos de imagen: fotografía con grano, retrato suave, captura UI, insignia transparente y logo SVG con tamaños reales en bytes.',
    category: 'Benchmarks',
    readTime: '6 min de lectura',
    directAnswer:
      'En nuestras pruebas deterministas sobre 5 activos de referencia, WebP redujo la fotografía compleja un 82,5 % frente a un 74,6 % en JPG (calidad 80 %), AVIF redujo un 97,4 % los retratos con degradado suave, WebP sin pérdida superó incluso a PNG8 en capturas UI (83,2 % frente a 79,6 %) y la optimización SVG XML redujo un 57,0 % el tamaño manteniendo trazado vectorial exacto.',
    sections: [
      {
        heading: 'Metodología de prueba y transparencia del entorno',
        paragraphs: [
          'Todas las cifras de esta guía proceden de pruebas reproducibles ejecutadas directamente sobre 5 activos sintéticos deterministas con ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) y el optimizador cliente optimizeSvgMarkup de ImageCompressPlus.',
          'Las proporciones reales varían según el nivel de ruido del sensor, la textura y el codificador nativo del navegador; por eso mostramos exactamente el origen, dimensiones, pesos de entrada/salida y ajustes empleados.',
        ],
      },
      {
        heading: 'Hallazgos clave por tipo de contenido',
        paragraphs: [
          'Ningún formato gana en todos los casos. Los datos medidos muestran cómo cambia la compresión entre fotografías ruidosas, retratos suaves, interfaces de texto y gráficos transparentes:',
        ],
        bullets: [
          'Fotografía compleja (1600×1066 px, grano gaussiano, master JPG q95 de 1.349,1 KB): WebP q80 alcanzó 236,1 KB (5,71:1, 82,5 % menos), superando a JPG q80 (343,3 KB, 74,6 % menos). AVIF q72 conservó textura de ruido y pesó 404,5 KB (70,0 % menos). Escalando a 800×533 px a JPG q68 cumplió el límite ≤ 50 KB con 48,0 KB (28,09:1).',
          'Retrato con degradado suave (1200×1200 px, master JPG q95 de 551,5 KB): AVIF q72 bajó a 14,5 KB (38,08:1, 97,4 % menos) y WebP q80 a 23,9 KB (23,07:1, 95,7 % menos), frente a 103,1 KB en JPG q80 (81,3 % menos). Escalando a 600×600 px a JPG q72 bajó de 30 KB con 10,9 KB.',
          'Captura de interfaz UI (1440×900 px, PNG-24 sin pérdida de 41,8 KB): WebP sin pérdida alcanzó 7,0 KB (5,95:1, 83,2 % menos), superando a PNG8 cuantizado de 256 colores (8,5 KB, 79,6 % menos) y a WebP con pérdida q85 (10,8 KB, 74,1 % menos).',
          'Insignia PNG transparente (800×800 px RGBA, 26,9 KB) y logo SVG (256×256, 921 B): AVIF q75 con alfa pesó 9,4 KB (65,2 % menos), PNG8 10,5 KB (60,7 % menos) y optimizeSvgMarkup redujo el SVG a 396 B (2,33:1, 57,0 % menos) eliminando metadatos y decimales excesivos.',
        ],
      },
    ],
    table: {
      caption: 'Resultados reales medidos en 5 activos de prueba (compresión verificada)',
      headers: ['Activo de prueba (entrada)', 'Configuración probada', 'Tamaño final', 'Ahorro %', 'Ratio'],
      rows: [
        ['Paisaje 1600×1066 (1.349,1 KB JPG q95)', 'JPG q80 (sin EXIF)', '343,3 KB', '74,6 %', '3,93:1'],
        ['Paisaje 1600×1066 (1.349,1 KB JPG q95)', 'WebP q80', '236,1 KB', '82,5 %', '5,71:1'],
        ['Paisaje 1600×1066 (1.349,1 KB JPG q95)', 'Meta ≤ 50 KB (800×533 JPG q68)', '48,0 KB', '96,4 %', '28,09:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'JPG q80 (sin EXIF)', '103,1 KB', '81,3 %', '5,35:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'WebP q80', '23,9 KB', '95,7 %', '23,07:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'AVIF q72', '14,5 KB', '97,4 %', '38,08:1'],
        ['Captura UI 1440×900 (41,8 KB PNG-24)', 'PNG8 (256 colores)', '8,5 KB', '79,6 %', '4,91:1'],
        ['Captura UI 1440×900 (41,8 KB PNG-24)', 'WebP sin pérdida', '7,0 KB', '83,2 %', '5,95:1'],
        ['Insignia RGBA 800×800 (26,9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9,4 KB / 10,5 KB', '65,2 % / 60,7 %', '2,87:1 / 2,55:1'],
        ['Logo SVG 256×256 (921 B XML)', 'optimizeSvgMarkup (precisión 2)', '396 B', '57,0 %', '2,33:1'],
      ],
    },
    faqsHeading: 'Preguntas sobre estas pruebas de compresión',
    faqs: [
      {
        q: '¿Por qué WebP sin pérdida fue más ligero que WebP con pérdida en la captura de UI?',
        a: 'Las interfaces tienen grandes bloques de color plano y texto nítido; la codificación sin pérdida VP8L comprime exactamente esos bloques en 7,0 KB sin el sobrecoste DCT del modo con pérdida (10,8 KB).',
      },
      {
        q: '¿Por qué AVIF pesó más que WebP en la prueba de paisaje con mucho ruido?',
        a: 'A calidad 72, el codificador AVIF dedicó bits a conservar el ruido gaussiano fino de la imagen sintética, mientras WebP q80 suavizó mejor la crominancia de alta frecuencia.',
      },
      {
        q: '¿Cómo ayuda escalar resolución en límites estrictos como 50 KB?',
        a: 'Bajar el paisaje de 1600×1066 px a 800×533 px redujo el recuento de píxeles un 75 %, permitiendo comprimir a JPG q68 con bordes nítidos en 48,0 KB sin bloques extremos.',
      },
    ],
    relatedLabels: [
      'Abrir compresor de imágenes',
      'Calculadora de ratio',
      'Leer: JPG vs PNG vs WebP',
      'Comprimir a 50 KB',
    ],
  },
  pt: {
    title: 'Testes Reais de Compressão de Imagens: JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      'Benchmarks medidos em 5 tipos de imagem: foto detalhada, retrato suave, captura de UI, selo transparente e logotipo SVG com tamanhos reais em bytes.',
    category: 'Benchmarks',
    readTime: '6 min de leitura',
    directAnswer:
      'Em testes determinísticos com 5 arquivos de referência, WebP reduziu uma foto complexa em 82,5% contra 74,6% do JPG (q80), AVIF encolheu 97,4% um retrato de gradiente suave, WebP sem perdas superou até PNG8 em capturas de UI (83,2% vs 79,6%) e optimizeSvgMarkup reduziu um SVG em 57,0%.',
    sections: [
      {
        heading: 'Metodologia e transparência do ambiente de teste',
        paragraphs: [
          'Todos os números desta página vêm de execuções reproduzíveis em 5 ativos sintéticos determinísticos usando ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) e o otimizador cliente optimizeSvgMarkup do ImageCompressPlus.',
          'Resultados reais variam conforme o ruído do sensor, textura e codificador do navegador; por isso publicamos dimensões exatas, bytes de entrada/saída e configurações aplicadas.',
        ],
      },
      {
        heading: 'Principais descobertas por tipo de imagem',
        paragraphs: [
          'Nenhum codec vence em todos os cenários. Os dados reais mostram onde cada formato se destaca:',
        ],
        bullets: [
          'Foto detalhada (1600×1066 px, ruído gaussiano, master JPG q95 de 1.349,1 KB): WebP q80 atingiu 236,1 KB (5,71:1, 82,5% menor), superando JPG q80 (343,3 KB, 74,6%). AVIF q72 preservou ruído e ficou em 404,5 KB (70,0%). Escalar para 800×533 px a JPG q68 atingiu a meta ≤ 50 KB com 48,0 KB (28,09:1).',
          'Retrato suave (1200×1200 px, master JPG q95 de 551,5 KB): AVIF q72 caiu para 14,5 KB (38,08:1, 97,4%) e WebP q80 para 23,9 KB (23,07:1, 95,7%), contra 103,1 KB no JPG q80 (81,3%). A 600×600 px JPG q72 ficou em 10,9 KB (abaixo de 30 KB).',
          'Captura de UI (1440×900 px, PNG-24 de 41,8 KB): WebP sem perdas gerou 7,0 KB (5,95:1, 83,2% menor), batendo PNG8 de 256 cores (8,5 KB, 79,6%) e WebP com perdas q85 (10,8 KB, 74,1%).',
          'Selo RGBA transparente (800×800 px, 26,9 KB) e logotipo SVG (256×256, 921 B): AVIF q75 com alfa pesou 9,4 KB (65,2%), PNG8 10,5 KB (60,7%) e optimizeSvgMarkup reduziu o SVG para 396 B (2,33:1, 57,0%).',
        ],
      },
    ],
    table: {
      caption: 'Resultados medidos nos 5 arquivos de teste',
      headers: ['Arquivo de origem', 'Configuração testada', 'Saída', 'Economia', 'Proporção'],
      rows: [
        ['Paisagem 1600×1066 (1.349,1 KB JPG q95)', 'JPG q80 (sem EXIF)', '343,3 KB', '74,6%', '3,93:1'],
        ['Paisagem 1600×1066 (1.349,1 KB JPG q95)', 'WebP q80', '236,1 KB', '82,5%', '5,71:1'],
        ['Paisagem 1600×1066 (1.349,1 KB JPG q95)', 'Meta ≤ 50 KB (800×533 JPG q68)', '48,0 KB', '96,4%', '28,09:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'JPG q80 (sem EXIF)', '103,1 KB', '81,3%', '5,35:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'WebP q80', '23,9 KB', '95,7%', '23,07:1'],
        ['Retrato 1200×1200 (551,5 KB JPG q95)', 'AVIF q72', '14,5 KB', '97,4%', '38,08:1'],
        ['Captura UI 1440×900 (41,8 KB PNG-24)', 'PNG8 (256 cores)', '8,5 KB', '79,6%', '4,91:1'],
        ['Captura UI 1440×900 (41,8 KB PNG-24)', 'WebP sem perdas', '7,0 KB', '83,2%', '5,95:1'],
        ['Selo RGBA 800×800 (26,9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9,4 KB / 10,5 KB', '65,2% / 60,7%', '2,87:1 / 2,55:1'],
        ['Logo SVG 256×256 (921 B XML)', 'optimizeSvgMarkup (precisão 2)', '396 B', '57,0%', '2,33:1'],
      ],
    },
    faqsHeading: 'Perguntas sobre o benchmark',
    faqs: [
      {
        q: 'Por que WebP sem perdas venceu o WebP com perdas em capturas de interface?',
        a: 'Capturas de UI têm grandes áreas planas e texto nítido; a codificação sem perdas VP8L comprime áreas repetitivas em 7,0 KB sem artefatos ou custo extra do modo com perdas (10,8 KB).',
      },
      {
        q: 'Por que o AVIF ficou maior que o WebP na foto com ruído sintético?',
        a: 'Na qualidade 72, o AVIF preservou mais ruído gaussiano fino na paisagem sintética, enquanto WebP q80 suavizou detalhes cromáticos imperceptíveis.',
      },
      {
        q: 'Como reduzir uma foto grande para menos de 50 KB sem borrões?',
        a: 'Redimensionar de 1600×1066 px para 800×533 px reduziu os pixels em 75%, permitindo salvar em JPG q68 com 48,0 KB nítidos.',
      },
    ],
    relatedLabels: [
      'Abrir Compressor de Imagens',
      'Calculadora de Proporção',
      'Ler: JPG vs PNG vs WebP',
      'Comprimir para 50 KB',
    ],
  },
  fr: {
    title: 'Banc d’Essai Réel : Compression JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      'Résultats mesurés sur 5 types d’images : photo détaillée, portrait dégradé, capture UI, badge transparent et logo SVG avec tailles exactes en octets.',
    category: 'Benchmarks',
    readTime: '6 min de lecture',
    directAnswer:
      'Sur 5 fichiers de test déterministes, WebP a réduit une photo détaillée de 82,5 % contre 74,6 % pour JPG (q80), AVIF a compressé un portrait dégradé de 97,4 %, WebP sans perte a battu PNG8 sur une capture d’interface (83,2 % vs 79,6 %), et optimizeSvgMarkup a allégé un SVG de 57,0 %.',
    sections: [
      {
        heading: 'Méthodologie et transparence du protocole',
        paragraphs: [
          'Toutes les mesures ci-dessous proviennent de commandes reproductibles exécutées sur 5 images synthétiques déterministes via ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) et l’optimiseur client optimizeSvgMarkup d’ImageCompressPlus.',
          'En pratique, les gains varient selon le bruit du capteur, la texture et le moteur Canvas de votre navigateur ; nous documentons donc chaque dimension, poids exact et réglage utilisé.',
        ],
      },
      {
        heading: 'Enseignements mesurés selon le type d’image',
        paragraphs: [
          'Aucun format n’est optimal dans tous les cas. Voici ce que révèlent nos mesures :',
        ],
        bullets: [
          'Photo détaillée (1600×1066 px, grain gaussien, master JPG q95 de 1 349,1 Ko) : WebP q80 descend à 236,1 Ko (5,71:1, −82,5 %), devant JPG q80 (343,3 Ko, −74,6 %). AVIF q72 conserve le grain à 404,5 Ko (−70,0 %). Le passage en 800×533 px JPG q68 atteint l’objectif ≤ 50 Ko à 48,0 Ko (28,09:1).',
          'Portrait à dégradé doux (1200×1200 px, master JPG q95 de 551,5 Ko) : AVIF q72 tombe à 14,5 Ko (38,08:1, −97,4 %) et WebP q80 à 23,9 Ko (23,07:1, −95,7 %), contre 103,1 Ko en JPG q80 (−81,3 %). En 600×600 px JPG q72, on obtient 10,9 Ko (sous les 30 Ko).',
          'Capture d’interface UI (1440×900 px, PNG-24 de 41,8 Ko) : WebP sans perte atteint 7,0 Ko (5,95:1, −83,2 %), devant PNG8 256 couleurs (8,5 Ko, −79,6 %) et WebP avec perte q85 (10,8 Ko, −74,1 %).',
          'Badge RGBA transparent (800×800 px, 26,9 Ko) et logo SVG (256×256, 921 o) : AVIF q75 avec transparence pèse 9,4 Ko (−65,2 %), PNG8 10,5 Ko (−60,7 %) et optimizeSvgMarkup compresse le SVG à 396 o (2,33:1, −57,0 %).',
        ],
      },
    ],
    table: {
      caption: 'Résultats réels mesurés sur les 5 fichiers de référence',
      headers: ['Image source', 'Réglage testé', 'Taille obtenue', 'Réduction', 'Ratio'],
      rows: [
        ['Paysage 1600×1066 (1 349,1 Ko JPG q95)', 'JPG q80 (sans EXIF)', '343,3 Ko', '74,6 %', '3,93:1'],
        ['Paysage 1600×1066 (1 349,1 Ko JPG q95)', 'WebP q80', '236,1 Ko', '82,5 %', '5,71:1'],
        ['Paysage 1600×1066 (1 349,1 Ko JPG q95)', 'Cible ≤ 50 Ko (800×533 JPG q68)', '48,0 Ko', '96,4 %', '28,09:1'],
        ['Portrait 1200×1200 (551,5 Ko JPG q95)', 'JPG q80 (sans EXIF)', '103,1 Ko', '81,3 %', '5,35:1'],
        ['Portrait 1200×1200 (551,5 Ko JPG q95)', 'WebP q80', '23,9 Ko', '95,7 %', '23,07:1'],
        ['Portrait 1200×1200 (551,5 Ko JPG q95)', 'AVIF q72', '14,5 Ko', '97,4 %', '38,08:1'],
        ['Capture UI 1440×900 (41,8 Ko PNG-24)', 'PNG8 (256 couleurs)', '8,5 Ko', '79,6 %', '4,91:1'],
        ['Capture UI 1440×900 (41,8 Ko PNG-24)', 'WebP sans perte', '7,0 Ko', '83,2 %', '5,95:1'],
        ['Badge RGBA 800×800 (26,9 Ko PNG-32)', 'AVIF q75 / PNG8 256c', '9,4 Ko / 10,5 Ko', '65,2 % / 60,7 %', '2,87:1 / 2,55:1'],
        ['Logo SVG 256×256 (921 o XML)', 'optimizeSvgMarkup (précision 2)', '396 o', '57,0 %', '2,33:1'],
      ],
    },
    faqsHeading: 'Questions sur ces mesures de compression',
    faqs: [
      {
        q: 'Pourquoi WebP sans perte est-il plus léger que WebP avec perte sur une capture UI ?',
        a: 'Les captures d’écran comportent des aplats unis et des textes nets ; l’algorithme sans perte VP8L les encode en 7,0 Ko sans les pertes ni le surcoût DCT du mode avec perte (10,8 Ko).',
      },
      {
        q: 'Pourquoi AVIF dépasse-t-il WebP sur la photo avec bruit gaussien ?',
        a: 'À qualité 72, AVIF a consacré des octets à préserver le grain fin du test synthétique, tandis que WebP q80 l’a filtré plus efficacement.',
      },
      {
        q: 'Comment rester sous 50 Ko tout en gardant une image nette ?',
        a: 'Réduire la résolution de 1600×1066 px à 800×533 px diminue le nombre de pixels de 75 %, ce qui permet d’utiliser JPG q68 à 48,0 Ko sans flou excessif.',
      },
    ],
    relatedLabels: [
      'Ouvrir le compresseur d’images',
      'Calculateur de ratio',
      'Lire : JPG vs PNG vs WebP',
      'Compresser à 50 Ko',
    ],
  },
  de: {
    title: 'Reale Bildkomprimierungs-Benchmarks: JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      'Gemessene Dateigrößen über 5 Bildtypen: Detailfoto, sanftes Porträt, UI-Screenshot, transparentes PNG-Badge und SVG-Logo mit realen Byte-Werten.',
    category: 'Benchmarks',
    readTime: '6 Min. Lesezeit',
    directAnswer:
      'In reproduzierbaren Tests über 5 Referenzbilder schrumpfte WebP ein detailreiches Foto um 82,5 % gegenüber 74,6 % bei JPG (q80), AVIF reduzierte ein sanftes Porträt um 97,4 %, verlustfreies WebP schlug PNG8 beim UI-Screenshot (83,2 % vs. 79,6 %) und optimizeSvgMarkup verringerte eine SVG-Datei um 57,0 %.',
    sections: [
      {
        heading: 'Testmethodik & transparente Umgebung',
        paragraphs: [
          'Alle Zahlen stammen aus deterministischen Testläufen über 5 synthetische Referenzgrafiken mit ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) sowie dem clientseitigen Optimizer optimizeSvgMarkup von ImageCompressPlus.',
          'Abweichungen im Browser hängen von Motivrauschen, Texturdichte und dem jeweiligen System-Codec ab; daher dokumentieren wir Auflösung, Ausgangs-Bytes und exakte Parameter vollständig.',
        ],
      },
      {
        heading: 'Wichtige Erkenntnisse je Bildkategorie',
        paragraphs: [
          'Kein Format dominiert jedes Motiv. Die Messwerte zeigen klare Stärken je Einsatzbereich:',
        ],
        bullets: [
          'Detailfoto (1600×1066 px, Gaußsches Rauschen, 1.349,1 KB JPG q95): WebP q80 erreichte 236,1 KB (5,71:1, 82,5 % kleiner) vor JPG q80 (343,3 KB, 74,6 %). AVIF q72 behielt Rauschdetails bei 404,5 KB (70,0 %). Skalierung auf 800×533 px bei JPG q68 traf ≤ 50 KB exakt mit 48,0 KB (28,09:1).',
          'Sanftes Porträt (1200×1200 px, 551,5 KB JPG q95): AVIF q72 sank auf 14,5 KB (38,08:1, 97,4 %) und WebP q80 auf 23,9 KB (23,07:1, 95,7 %), gegenüber 103,1 KB bei JPG q80 (81,3 %). Bei 600×600 px JPG q72 ergaben sich 10,9 KB (unter 30 KB).',
          'UI-Screenshot (1440×900 px, 41,8 KB PNG-24): Verlustfreies WebP erzielte 7,0 KB (5,95:1, 83,2 %) vor 256-Farben-PNG8 (8,5 KB, 79,6 %) und verlustbehaftetem WebP q85 (10,8 KB, 74,1 %).',
          'Transparentes RGBA-Badge (800×800 px, 26,9 KB) & SVG-Logo (256×256, 921 B): AVIF q75 mit Alpha kam auf 9,4 KB (65,2 %), PNG8 auf 10,5 KB (60,7 %) und optimizeSvgMarkup kürzte das SVG auf 396 B (2,33:1, 57,0 %).',
        ],
      },
    ],
    table: {
      caption: 'Gemessene Komprimierungsergebnisse über 5 Referenzmotive',
      headers: ['Testdatei (Eingang)', 'Codierung / Ziel', 'Ausgabe', 'Ersparnis', 'Verhältnis'],
      rows: [
        ['Landschaft 1600×1066 (1.349,1 KB JPG q95)', 'JPG q80 (ohne EXIF)', '343,3 KB', '74,6 %', '3,93:1'],
        ['Landschaft 1600×1066 (1.349,1 KB JPG q95)', 'WebP q80', '236,1 KB', '82,5 %', '5,71:1'],
        ['Landschaft 1600×1066 (1.349,1 KB JPG q95)', 'Ziel ≤ 50 KB (800×533 JPG q68)', '48,0 KB', '96,4 %', '28,09:1'],
        ['Porträt 1200×1200 (551,5 KB JPG q95)', 'JPG q80 (ohne EXIF)', '103,1 KB', '81,3 %', '5,35:1'],
        ['Porträt 1200×1200 (551,5 KB JPG q95)', 'WebP q80', '23,9 KB', '95,7 %', '23,07:1'],
        ['Porträt 1200×1200 (551,5 KB JPG q95)', 'AVIF q72', '14,5 KB', '97,4 %', '38,08:1'],
        ['UI-Screenshot 1440×900 (41,8 KB PNG-24)', 'PNG8 (256 Farben)', '8,5 KB', '79,6 %', '4,91:1'],
        ['UI-Screenshot 1440×900 (41,8 KB PNG-24)', 'Verlustfreies WebP', '7,0 KB', '83,2 %', '5,95:1'],
        ['RGBA-Badge 800×800 (26,9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9,4 KB / 10,5 KB', '65,2 % / 60,7 %', '2,87:1 / 2,55:1'],
        ['SVG-Logo 256×256 (921 B XML)', 'optimizeSvgMarkup (Präzision 2)', '396 B', '57,0 %', '2,33:1'],
      ],
    },
    faqsHeading: 'Häufige Fragen zu den Benchmark-Daten',
    faqs: [
      {
        q: 'Warum war verlustfreies WebP beim UI-Screenshot kleiner als verlustbehaftetes WebP?',
        a: 'UI-Oberflächen bestehen aus einfarbigen Flächen und scharfen Kanten; VP8L speichert diese verlustfrei in 7,0 KB, während verlustbehaftetes VP8 bei q85 für scharfe Kanten 10,8 KB benötigt.',
      },
      {
        q: 'Warum schnitt WebP beim verrauschten Landschaftsfoto besser ab als AVIF q72?',
        a: 'AVIF q72 investierte Bitrate in feines synthetisches Rauschen, während WebP q80 hochfrequente Farbabweichungen effizienter glättete.',
      },
      {
        q: 'Wie erreicht man unter 50 KB ohne starke Blockbildung?',
        a: 'Das Herunterskalieren von 1600×1066 px auf 800×533 px senkt die Pixelzahl um 75 %, sodass JPG q68 saubere 48,0 KB erreicht.',
      },
    ],
    relatedLabels: [
      'Bildkompressor öffnen',
      'Kompressions-Rechner',
      'Lesen: JPG vs PNG vs WebP',
      'Auf 50 KB komprimieren',
    ],
  },
  ja: {
    title: '実測画像圧縮ベンチマーク：JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      '高精細写真・人物グラデーション・UIスクリーンショット・透過バッジ・SVGロゴの5素材で実測した正確なバイト削減率と圧縮比データ。',
    category: 'ベンチマーク',
    readTime: '6分で読めます',
    directAnswer:
      '5種類の検証画像を用いた実測ベンチマークでは、高精細写真（品質80%）でWebPが82.5%削減（JPGは74.6%）、滑らかな人物グラデーションではAVIFが97.4%削減、UI画面ではロスレスWebPがPNG8を上回る83.2%削減（PNG8は79.6%）、SVGではoptimizeSvgMarkupが57.0%削減を達成しました。',
    sections: [
      {
        heading: '計測条件と透明性の開示',
        paragraphs: [
          '掲載する数値はすべて、ImageMagick 6.9.11（libjpeg-turbo 2.1.2、libpng 1.6.37/1.6.39、libwebp 1.2.2、AVIF libheif 1.12.0）および ImageCompressPlus 内蔵のクライアント側 SVG 最適化関数 optimizeSvgMarkup を用いて、再現可能な5種類の合成テスト画像で実測した値です。',
          'ブラウザ実環境（HTML5 Canvas）の圧縮率はカメラノイズやOS側エンコーダによって上下するため、元解像度・入出力バイト数・使用設定を明記しています。',
        ],
      },
      {
        heading: '画像タイプ別の圧縮傾向',
        paragraphs: [
          '1つの形式がすべての場面で最小になるわけではありません。実測から以下の明確な違いが確認できました。',
        ],
        bullets: [
          '高精細風景（1600×1066px・ガウスノイズ入り JPG q95 1,349.1 KB）：WebP q80 は 236.1 KB（5.71:1、82.5%減）で JPG q80（343.3 KB、74.6%減）を上回りました。AVIF q72 はノイズ保持のため 404.5 KB（70.0%減）。800×533px・JPG q68 で 48.0 KB（28.09:1）となり 50 KB 未満を達成しました。',
          '滑らかなポートレート（1200×1200px JPG q95 551.5 KB）：AVIF q72 は 14.5 KB（38.08:1、97.4%減）、WebP q80 は 23.9 KB（23.07:1、95.7%減）と、JPG q80（103.1 KB、81.3%減）を大きく引き離しました。600×600px JPG q72 で 10.9 KB（30 KB 未満）を実現。',
          'UI スクリーンショット（1440×900px PNG-24 41.8 KB）：ロスレス WebP が 7.0 KB（5.95:1、83.2%減）で最小となり、256色 PNG8（8.5 KB、79.6%減）や非可逆 WebP q85（10.8 KB、74.1%減）を上回りました。',
          '透過 PNG バッジ（800×800px RGBA 26.9 KB）と SVG ロゴ（256×256 921 B）：透過 AVIF q75 が 9.4 KB（65.2%減）、PNG8 が 10.5 KB（60.7%減）、SVG 最適化は 396 B（2.33:1、57.0%減）になりました。',
        ],
      },
    ],
    table: {
      caption: '5つの基準画像における実測ベンチマーク結果',
      headers: ['テスト素材（入力）', '検証設定', '出力サイズ', '削減率', '圧縮比'],
      rows: [
        ['風景 1600×1066 (1,349.1 KB JPG q95)', 'JPG q80 (EXIF削除)', '343.3 KB', '74.6%', '3.93:1'],
        ['風景 1600×1066 (1,349.1 KB JPG q95)', 'WebP q80', '236.1 KB', '82.5%', '5.71:1'],
        ['風景 1600×1066 (1,349.1 KB JPG q95)', '目標 ≤ 50 KB (800×533 JPG q68)', '48.0 KB', '96.4%', '28.09:1'],
        ['ポートレート 1200×1200 (551.5 KB JPG q95)', 'JPG q80 (EXIF削除)', '103.1 KB', '81.3%', '5.35:1'],
        ['ポートレート 1200×1200 (551.5 KB JPG q95)', 'WebP q80', '23.9 KB', '95.7%', '23.07:1'],
        ['ポートレート 1200×1200 (551.5 KB JPG q95)', 'AVIF q72', '14.5 KB', '97.4%', '38.08:1'],
        ['UI画面 1440×900 (41.8 KB PNG-24)', 'PNG8 (256色減色)', '8.5 KB', '79.6%', '4.91:1'],
        ['UI画面 1440×900 (41.8 KB PNG-24)', 'ロスレス WebP', '7.0 KB', '83.2%', '5.95:1'],
        ['透過バッジ 800×800 (26.9 KB PNG-32)', 'AVIF q75 / PNG8 256色', '9.4 KB / 10.5 KB', '65.2% / 60.7%', '2.87:1 / 2.55:1'],
        ['SVG ロゴ 256×256 (921 B XML)', 'optimizeSvgMarkup (精度2)', '396 B', '57.0%', '2.33:1'],
      ],
    },
    faqsHeading: 'ベンチマークに関するよくある質問',
    faqs: [
      {
        q: 'UIスクリーンショットで非可逆WebPよりロスレスWebPの方が小さかったのはなぜですか？',
        a: '単色背景とシャープな文字が多い画面は VP8L ロスレス圧縮との相性が非常に良く 7.0 KB に収まりますが、非可逆 q85 では高周波エッジ保持により 10.8 KB に増えるためです。',
      },
      {
        q: 'ノイズの多い風景テストでAVIFがWebPより大きくなった理由は？',
        a: '品質72の AVIF エンコーダが細かいガウスノイズを忠実に残そうとしたためで、WebP q80 の方が高周波色差を効率よく間引きました。',
      },
      {
        q: '50 KB 以下の厳しい上限で画質劣化を防ぐコツは？',
        a: '1600×1066px から 800×533px へ縮小すると総画素数が75%減り、JPG 品質68%でも輪郭を保ったまま 48.0 KB に収まります。',
      },
    ],
    relatedLabels: ['画像圧縮ツールを開く', '圧縮率計算ツール', 'JPG vs PNG vs WebP', '50 KBに圧縮'],
  },
  'zh-cn': {
    title: '实测图像压缩基准测试：JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      '针对5类真实测试素材的实测压缩数据：高细节照片、柔和人像、UI截图、透明PNG徽章与SVG矢量图标的字节对比与压缩比。',
    category: '基准测试',
    readTime: '6 分钟阅读',
    directAnswer:
      '在 5 组可复现测试素材中，80% 质量下 WebP 将高细节照片压缩 82.5%（JPG 为 74.6%）；平滑渐变人像中 AVIF 压缩率达 97.4%；UI 截图场景无损 WebP 以 83.2% 击败 256 色 PNG8（79.6%）；SVG 经客户端 optimizeSvgMarkup 处理后体积减少 57.0%。',
    sections: [
      {
        heading: '测试环境与透明披露',
        paragraphs: [
          '下表全部数值均基于 5 个确定性合成测试图，通过 ImageMagick 6.9.11（libjpeg-turbo 2.1.2、libpng 1.6.37/1.6.39、libwebp 1.2.2、AVIF libheif 1.12.0）以及 ImageCompressPlus 内置客户端 SVG 优化器 optimizeSvgMarkup 实测得出。',
          '实际照片因传感器噪点、纹理复杂度及浏览器 Canvas 编码器差异而不同，因此我们完整记录了分辨率、输入/输出字节数和具体编码参数。',
        ],
      },
      {
        heading: '不同图像类型的实测表现对比',
        paragraphs: [
          '没有任何单一格式能在所有场景下体积最小。实测结果清晰展示了各类图像的最佳策略：',
        ],
        bullets: [
          '高细节风景图（1600×1066 px，含高斯噪点，95% JPG 原图 1,349.1 KB）：WebP q80 降至 236.1 KB（5.71:1，减少 82.5%），优于 JPG q80（343.3 KB，74.6%）。AVIF q72 因保留噪点纹理为 404.5 KB（70.0%）。缩放至 800×533 px 搭配 JPG q68 实测为 48.0 KB（28.09:1），稳定低于 50 KB。',
          '柔和渐变人像（1200×1200 px，95% JPG 551.5 KB）：AVIF q72 降至 14.5 KB（38.08:1，减少 97.4%），WebP q80 为 23.9 KB（23.07:1，减少 95.7%），大幅领先 JPG q80（103.1 KB，81.3%）。600×600 px JPG q72 达 10.9 KB（低于 30 KB）。',
          'Web UI 截图（1440×900 px，24 位无损 PNG 41.8 KB）：无损 WebP 仅需 7.0 KB（5.95:1，减少 83.2%），超越 256 色量化 PNG8（8.5 KB，79.6%）和有损 WebP q85（10.8 KB，74.1%）。',
          '透明 RGBA 徽章（800×800 px，26.9 KB）与 SVG 标志（256×256，921 B）：透明 AVIF q75 为 9.4 KB（65.2%），PNG8 为 10.5 KB（60.7%）；optimizeSvgMarkup 将 SVG 缩减至 396 B（2.33:1，减少 57.0%）。',
        ],
      },
    ],
    table: {
      caption: '5 类基准测试素材的实测压缩数据汇总',
      headers: ['输入素材', '编码与目标设置', '输出体积', '节省比例', '压缩比'],
      rows: [
        ['风景图 1600×1066 (1,349.1 KB JPG q95)', 'JPG q80（清除 EXIF）', '343.3 KB', '74.6%', '3.93:1'],
        ['风景图 1600×1066 (1,349.1 KB JPG q95)', 'WebP q80', '236.1 KB', '82.5%', '5.71:1'],
        ['风景图 1600×1066 (1,349.1 KB JPG q95)', '目标 ≤ 50 KB (800×533 JPG q68)', '48.0 KB', '96.4%', '28.09:1'],
        ['人像图 1200×1200 (551.5 KB JPG q95)', 'JPG q80（清除 EXIF）', '103.1 KB', '81.3%', '5.35:1'],
        ['人像图 1200×1200 (551.5 KB JPG q95)', 'WebP q80', '23.9 KB', '95.7%', '23.07:1'],
        ['人像图 1200×1200 (551.5 KB JPG q95)', 'AVIF q72', '14.5 KB', '97.4%', '38.08:1'],
        ['UI 截图 1440×900 (41.8 KB PNG-24)', 'PNG8（256 色调色板）', '8.5 KB', '79.6%', '4.91:1'],
        ['UI 截图 1440×900 (41.8 KB PNG-24)', '无损 WebP', '7.0 KB', '83.2%', '5.95:1'],
        ['透明徽章 800×800 (26.9 KB PNG-32)', 'AVIF q75 / PNG8 256色', '9.4 KB / 10.5 KB', '65.2% / 60.7%', '2.87:1 / 2.55:1'],
        ['SVG 图标 256×256 (921 B XML)', 'optimizeSvgMarkup（精度 2）', '396 B', '57.0%', '2.33:1'],
      ],
    },
    faqsHeading: '关于本基准测试的常见问题',
    faqs: [
      {
        q: '为什么在 UI 截图中无损 WebP 比有损 WebP 体积更小？',
        a: '界面截图包含大量纯色区块与清晰字体边缘，VP8L 无损模式可将其高效编码为 7.0 KB，而有损模式在 q85 为保持边缘锐度需占用 10.8 KB。',
      },
      {
        q: '为什么高噪点风景图中 AVIF q72 的体积反而大于 WebP q80？',
        a: 'AVIF 在 q72 保留了较多高频合成噪点细节，而 WebP q80 对高频色度噪点做了更积极的平滑压缩。',
      },
      {
        q: '如何把大图压到 50 KB 以下同时避免严重马赛克？',
        a: '先将分辨率从 1600×1066 px 缩小到 800×533 px 可减少 75% 像素量，再使用 JPG q68 即可稳定输出清晰可用的 48.0 KB。',
      },
    ],
    relatedLabels: ['打开图片压缩器', '压缩比计算器', '阅读：JPG vs PNG vs WebP', '压缩到 50 KB'],
  },
  hi: {
    title: 'वास्तविक इमेज कम्प्रेशन बेंचमार्क: JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      '5 प्रकार की इमेज पर मापे गए वास्तविक परिणाम: हाई-डिटेल फोटो, स्मूथ पोर्ट्रेट, UI स्क्रीनशॉट, पारदर्शी PNG बैज और SVG लोगो का सटीक बाइट डेटा।',
    category: 'बेंचमार्क',
    readTime: '6 मिनट पठन',
    directAnswer:
      '5 मानक टेस्ट इमेज पर किए गए मापन में 80% क्वालिटी पर WebP ने जटिल फोटो को 82.5% कम किया (JPG: 74.6%), स्मूथ पोर्ट्रेट में AVIF ने 97.4% बचत की, UI स्क्रीनशॉट में Lossless WebP ने 83.2% के साथ PNG8 (79.6%) को पीछे छोड़ा, और optimizeSvgMarkup ने SVG को 57.0% छोटा किया।',
    sections: [
      {
        heading: 'टेस्ट पद्धति और पारदर्शिता',
        paragraphs: [
          'नीचे दिए गए सभी आँकड़े ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) और ImageCompressPlus के क्लाइंट-साइड optimizeSvgMarkup ऑप्टिमाइज़र द्वारा 5 मानक टेस्ट फाइलों पर चलाए गए वास्तविक मापन से प्राप्त हुए हैं।',
          'असली ब्राउज़र परिणाम फोटो के नॉइज़, टेक्सचर और डिवाइस कोडेक के अनुसार बदल सकते हैं—इसलिए यहाँ पिक्सेल आकार, इनपुट/आउटपुट बाइट्स और सेटिंग्स स्पष्ट दी गई हैं।',
        ],
      },
      {
        heading: 'हर इमेज श्रेणी के मुख्य निष्कर्ष',
        paragraphs: [
          'हर स्थिति के लिए एक ही फॉर्मेट सर्वश्रेष्ठ नहीं होता। वास्तविक मापन स्पष्ट अंतर दिखाता है:',
        ],
        bullets: [
          'डिटेल्ड लैंडस्केप (1600×1066 px, गॉसियन ग्रेन, 1,349.1 KB JPG q95): WebP q80 236.1 KB (5.71:1, 82.5% कम) रहा, जो JPG q80 (343.3 KB, 74.6%) से बेहतर था। AVIF q72 ने 404.5 KB लिया। 800×533 px व JPG q68 से ≤ 50 KB लक्ष्य 48.0 KB (28.09:1) पर पूरा हुआ।',
          'स्मूथ पोर्ट्रेट (1200×1200 px, 551.5 KB JPG q95): AVIF q72 केवल 14.5 KB (38.08:1, 97.4% कम) और WebP q80 23.9 KB (23.07:1, 95.7% कम) पर आ गया, जबकि JPG q80 103.1 KB रहा। 600×600 px JPG q72 10.9 KB (< 30 KB) रहा।',
          'UI स्क्रीनशॉट (1440×900 px PNG-24, 41.8 KB): Lossless WebP ने 7.0 KB (5.95:1, 83.2% कम) दिया, जो 256-रंग PNG8 (8.5 KB, 79.6%) और Lossy WebP q85 (10.8 KB) से छोटा रहा।',
          'पारदर्शी RGBA बैज (800×800 px, 26.9 KB) व SVG लोगो (256×256, 921 B): AVIF q75 9.4 KB (65.2%), PNG8 10.5 KB (60.7%) और optimizeSvgMarkup ने SVG को 396 B (2.33:1, 57.0% कम) किया।',
        ],
      },
    ],
    table: {
      caption: '5 परीक्षण इमेज पर मापे गए वास्तविक बेंचमार्क परिणाम',
      headers: ['टेस्ट इनपुट फाइल', 'टेस्ट की गई सेटिंग', 'आउटपुट साइज', 'बचत %', 'अनुपात'],
      rows: [
        ['लैंडस्केप 1600×1066 (1,349.1 KB JPG q95)', 'JPG q80 (EXIF रहित)', '343.3 KB', '74.6%', '3.93:1'],
        ['लैंडस्केप 1600×1066 (1,349.1 KB JPG q95)', 'WebP q80', '236.1 KB', '82.5%', '5.71:1'],
        ['लैंडस्केप 1600×1066 (1,349.1 KB JPG q95)', 'लक्ष्य ≤ 50 KB (800×533 JPG q68)', '48.0 KB', '96.4%', '28.09:1'],
        ['पोर्ट्रेट 1200×1200 (551.5 KB JPG q95)', 'JPG q80 (EXIF रहित)', '103.1 KB', '81.3%', '5.35:1'],
        ['पोर्ट्रेट 1200×1200 (551.5 KB JPG q95)', 'WebP q80', '23.9 KB', '95.7%', '23.07:1'],
        ['पोर्ट्रेट 1200×1200 (551.5 KB JPG q95)', 'AVIF q72', '14.5 KB', '97.4%', '38.08:1'],
        ['UI स्क्रीनशॉट 1440×900 (41.8 KB PNG-24)', 'PNG8 (256 रंग)', '8.5 KB', '79.6%', '4.91:1'],
        ['UI स्क्रीनशॉट 1440×900 (41.8 KB PNG-24)', 'Lossless WebP', '7.0 KB', '83.2%', '5.95:1'],
        ['RGBA बैज 800×800 (26.9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9.4 KB / 10.5 KB', '65.2% / 60.7%', '2.87:1 / 2.55:1'],
        ['SVG लोगो 256×256 (921 B XML)', 'optimizeSvgMarkup (precision 2)', '396 B', '57.0%', '2.33:1'],
      ],
    },
    faqsHeading: 'बेंचमार्क से जुड़े सामान्य प्रश्न',
    faqs: [
      {
        q: 'UI स्क्रीनशॉट में Lossless WebP, Lossy WebP से छोटा क्यों रहा?',
        a: 'इंटरफ़ेस इमेज में सपाट रंग और तीखे अक्षर होते हैं जिन्हें VP8L लॉसलेस कोडिंग केवल 7.0 KB में सहेज लेती है, जबकि लॉसी q85 में 10.8 KB लगते हैं।',
      },
      {
        q: 'ज्यादा ग्रेन वाली फोटो में AVIF q72, WebP q80 से बड़ा क्यों आया?',
        a: 'q72 पर AVIF ने सिंथेटिक नॉइज़ के सूक्ष्म कणों को सुरक्षित रखने में अधिक बिट्स खर्च किए, जबकि WebP ने उन्हें कुशलता से स्मूथ किया।',
      },
      {
        q: '50 KB सीमा के भीतर साफ इमेज कैसे प्राप्त करें?',
        a: '1600×1066 px से 800×533 px तक रिसाइज़ करने से पिक्सेल 75% घटते हैं, जिससे JPG q68 पर 48.0 KB में साफ नतीजा मिलता है।',
      },
    ],
    relatedLabels: [
      'इमेज कम्प्रेसर खोलें',
      'कम्प्रेशन अनुपात कैलकुलेटर',
      'पढ़ें: JPG vs PNG vs WebP',
      '50 KB में कम्प्रेस करें',
    ],
  },
  ar: {
    title: 'اختبارات قياس ضغط الصور الفعلية: JPG وPNG وWebP وAVIF وSVG',
    metaDescription:
      'نتائج فعلية مقاسة على 5 أنواع من الصور: صورة طبيعية غنية بالتفاصيل، صورة بورتريه ناعمة، لقطة شاشة واجهة، شارة شفافة وشعار SVG بأحجام بايت حقيقية.',
    category: 'اختبارات الأداء',
    readTime: '6 دقائق للقراءة',
    directAnswer:
      'في اختبارات قابلة لإعادة الإنتاج عبر 5 ملفات مرجعية، خفّض WebP صورة غنية بالتفاصيل بنسبة 82.5% مقارنة بـ 74.6% لـ JPG (جودة 80%)، وخفض AVIF صورة البورتريه الناعمة بنسبة 97.4%، وتفوّق WebP غير الفاقد على PNG8 في لقطات الشاشة (83.2% مقابل 79.6%)، بينما قلّص optimizeSvgMarkup ملف SVG بنسبة 57.0%.',
    sections: [
      {
        heading: 'منهجية الاختبار والشفافية الكاملة',
        paragraphs: [
          'جميع الأرقام الواردة في هذه الصفحة مقاسة فعلياً عبر 5 صور اختبار قياسية باستخدام ImageMagick 6.9.11 (libjpeg-turbo 2.1.2 وlibpng 1.6.37/1.6.39 وlibwebp 1.2.2 وAVIF libheif 1.12.0) ومحسّن المتصفح optimizeSvgMarkup داخل ImageCompressPlus.',
          'تختلف النتائج الفعلية على المتصفح حسب ضوضاء الحساس وكثافة التفاصيل ومُرمّز النظام، لذا نعرض الأبعاد الدقيقة وأحجام الإدخال والإخراج والإعدادات المستخدمة بكل وضوح.',
        ],
      },
      {
        heading: 'الاستنتاجات الرئيسية حسب نوع الصورة',
        paragraphs: [
          'لا يتفوق تنسيق واحد في جميع السيناريوهات. توضح الأرقام الفارق العملي لكل فئة:',
        ],
        bullets: [
          'صورة طبيعية مفصلة (1600×1066 بكسل، JPG q95 بحجم 1,349.1 KB): وصل WebP q80 إلى 236.1 KB (نسبة 5.71:1، توفير 82.5%) متفوقاً على JPG q80 (343.3 KB، 74.6%). وحافظ AVIF q72 على الضوضاء بحجم 404.5 KB. التصغير إلى 800×533 مع JPG q68 حقق حد ≤ 50 KB بحجم 48.0 KB (28.09:1).',
          'بورتريه بتدرج ناعم (1200×1200 بكسل، 551.5 KB): هبط AVIF q72 إلى 14.5 KB (38.08:1، توفير 97.4%) وWebP q80 إلى 23.9 KB (23.07:1، 95.7%) مقابل 103.1 KB في JPG q80. ومع 600×600 JPG q72 وصل إلى 10.9 KB (أقل من 30 KB).',
          'لقطة واجهة UI (1440×900 بكسل PNG-24، 41.8 KB): حقق WebP غير الفاقد 7.0 KB (5.95:1، توفير 83.2%) متفوقاً على PNG8 بـ 256 لوناً (8.5 KB، 79.6%) وWebP الفاقد q85 (10.8 KB).',
          'شارة RGBA شفافة (800×800، 26.9 KB) وشعار SVG (256×256، 921 B): سجل AVIF q75 مع الشفافية 9.4 KB (65.2%) وPNG8 10.5 KB (60.7%)، وقلّص optimizeSvgMarkup ملف SVG إلى 396 B (2.33:1، 57.0%).',
        ],
      },
    ],
    table: {
      caption: 'النتائج المقاسة عبر ملفات الاختبار الخمسة',
      headers: ['ملف الاختبار (الإدخال)', 'إعداد الضغط', 'الحجم الناتج', 'نسبة التوفير', 'نسبة الضغط'],
      rows: [
        ['منظر 1600×1066 (1,349.1 KB JPG q95)', 'JPG q80 (دون EXIF)', '343.3 KB', '74.6%', '3.93:1'],
        ['منظر 1600×1066 (1,349.1 KB JPG q95)', 'WebP q80', '236.1 KB', '82.5%', '5.71:1'],
        ['منظر 1600×1066 (1,349.1 KB JPG q95)', 'هدف ≤ 50 KB (800×533 JPG q68)', '48.0 KB', '96.4%', '28.09:1'],
        ['بورتريه 1200×1200 (551.5 KB JPG q95)', 'JPG q80 (دون EXIF)', '103.1 KB', '81.3%', '5.35:1'],
        ['بورتريه 1200×1200 (551.5 KB JPG q95)', 'WebP q80', '23.9 KB', '95.7%', '23.07:1'],
        ['بورتريه 1200×1200 (551.5 KB JPG q95)', 'AVIF q72', '14.5 KB', '97.4%', '38.08:1'],
        ['لقطة واجهة 1440×900 (41.8 KB PNG-24)', 'PNG8 (256 لوناً)', '8.5 KB', '79.6%', '4.91:1'],
        ['لقطة واجهة 1440×900 (41.8 KB PNG-24)', 'WebP غير فاقد', '7.0 KB', '83.2%', '5.95:1'],
        ['شارة RGBA 800×800 (26.9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9.4 KB / 10.5 KB', '65.2% / 60.7%', '2.87:1 / 2.55:1'],
        ['شعار SVG 256×256 (921 B XML)', 'optimizeSvgMarkup (دقة 2)', '396 B', '57.0%', '2.33:1'],
      ],
    },
    faqsHeading: 'أسئلة حول قياسات الضغط',
    faqs: [
      {
        q: 'لماذا كان WebP غير الفاقد أصغر من WebP الفاقد في لقطات الشاشة؟',
        a: 'تحتوي لقطات الواجهة على مساحات لونية متجانسة ونصوص حادة يضغطها ترميز VP8L غير الفاقد بكفاءة إلى 7.0 KB، بينما يستهلك الترميز الفاقد q85 نحو 10.8 KB للحفاظ على الحواف.',
      },
      {
        q: 'لماذا أنتج AVIF ملفاً أكبر من WebP في صورة المنظر الغنية بالتحبب؟',
        a: 'عند جودة 72 خصص AVIF وحدات بت إضافية للحفاظ على الضوضاء الغاوسية الدقيقة، بينما نعّمها WebP q80 بكفاءة أكبر.',
      },
      {
        q: 'كيف أصل إلى أقل من 50 KB دون تشويه حاد؟',
        a: 'تصغير الأبعاد من 1600×1066 إلى 800×533 بكسل يقلل عدد البكسلات بنسبة 75%، ما يسمح بترميز JPG عند جودة 68% بحجم 48.0 KB ووضوح ممتاز.',
      },
    ],
    relatedLabels: ['فتح ضاغط الصور', 'حاسبة نسبة الضغط', 'اقرأ: JPG مقابل PNG مقابل WebP', 'ضغط إلى 50 KB'],
  },
  id: {
    title: 'Benchmark Kompresi Gambar Nyata: JPG vs PNG vs WebP vs AVIF vs SVG',
    metaDescription:
      'Hasil uji terukur pada 5 jenis gambar: foto lanskap detail, potret gradien halus, tangkapan UI, lencana transparan, dan logo SVG dengan ukuran byte asli.',
    category: 'Benchmark',
    readTime: '6 menit baca',
    directAnswer:
      'Dalam pengujian deterministik pada 5 aset referensi, WebP mengecilkan foto detail sebesar 82,5% dibanding 74,6% pada JPG (q80), AVIF memangkas potret halus sebesar 97,4%, WebP lossless mengalahkan PNG8 pada tangkapan UI (83,2% vs 79,6%), dan optimizeSvgMarkup mengecilkan SVG 57,0%.',
    sections: [
      {
        heading: 'Metodologi Pengujian & Transparansi Lingkungan',
        paragraphs: [
          'Seluruh angka di halaman ini diukur secara langsung pada 5 gambar uji sintetis menggunakan ImageMagick 6.9.11 (libjpeg-turbo 2.1.2, libpng 1.6.37/1.6.39, libwebp 1.2.2, AVIF libheif 1.12.0) serta pengoptimal SVG sisi klien optimizeSvgMarkup milik ImageCompressPlus.',
          'Hasil nyata di browser bergantung pada noise sensor, kompleksitas tekstur, dan encoder perangkat; karena itu dimensi piksel, ukuran byte masuk/keluar, dan parameter dicatat apa adanya.',
        ],
      },
      {
        heading: 'Temuan Utama per Kategori Gambar',
        paragraphs: [
          'Tidak ada satu format yang menang di setiap kondisi. Data terukur menunjukkan kekuatan masing-masing codec:',
        ],
        bullets: [
          'Foto Lanskap Detail (1600×1066 px, grain Gaussian, master JPG q95 1.349,1 KB): WebP q80 turun ke 236,1 KB (5,71:1, hemat 82,5%), mengungguli JPG q80 (343,3 KB, 74,6%). AVIF q72 mempertahankan grain di 404,5 KB (70,0%). Mengubah dimensi ke 800×533 px JPG q68 mencapai batas ≤ 50 KB di 48,0 KB (28,09:1).',
          'Potret Gradien Halus (1200×1200 px, 551,5 KB JPG q95): AVIF q72 menyusut hingga 14,5 KB (38,08:1, hemat 97,4%) dan WebP q80 menjadi 23,9 KB (23,07:1, 95,7%), dibanding JPG q80 103,1 KB (81,3%). Pada 600×600 px JPG q72 menjadi 10,9 KB (< 30 KB).',
          'Tangkapan Layar UI (1440×900 px PNG-24, 41,8 KB): WebP lossless mencapai 7,0 KB (5,95:1, hemat 83,2%), mengalahkan PNG8 256 warna (8,5 KB, 79,6%) dan WebP lossy q85 (10,8 KB, 74,1%).',
          'Lencana RGBA Transparan (800×800 px, 26,9 KB) & Logo SVG (256×256, 921 B): AVIF q75 alfa berukuran 9,4 KB (65,2%), PNG8 10,5 KB (60,7%), dan optimizeSvgMarkup menyusutkan SVG ke 396 B (2,33:1, 57,0%).',
        ],
      },
    ],
    table: {
      caption: 'Hasil Pengukuran Nyata pada 5 Aset Uji',
      headers: ['File Uji (Input)', 'Pengaturan Uji', 'Ukuran Output', 'Hemat %', 'Rasio'],
      rows: [
        ['Lanskap 1600×1066 (1.349,1 KB JPG q95)', 'JPG q80 (tanpa EXIF)', '343,3 KB', '74,6%', '3,93:1'],
        ['Lanskap 1600×1066 (1.349,1 KB JPG q95)', 'WebP q80', '236,1 KB', '82,5%', '5,71:1'],
        ['Lanskap 1600×1066 (1.349,1 KB JPG q95)', 'Target ≤ 50 KB (800×533 JPG q68)', '48,0 KB', '96,4%', '28,09:1'],
        ['Potret 1200×1200 (551,5 KB JPG q95)', 'JPG q80 (tanpa EXIF)', '103,1 KB', '81,3%', '5,35:1'],
        ['Potret 1200×1200 (551,5 KB JPG q95)', 'WebP q80', '23,9 KB', '95,7%', '23,07:1'],
        ['Potret 1200×1200 (551,5 KB JPG q95)', 'AVIF q72', '14,5 KB', '97,4%', '38,08:1'],
        ['Tangkapan UI 1440×900 (41,8 KB PNG-24)', 'PNG8 (256 warna)', '8,5 KB', '79,6%', '4,91:1'],
        ['Tangkapan UI 1440×900 (41,8 KB PNG-24)', 'WebP lossless', '7,0 KB', '83,2%', '5,95:1'],
        ['Lencana RGBA 800×800 (26,9 KB PNG-32)', 'AVIF q75 / PNG8 256c', '9,4 KB / 10,5 KB', '65,2% / 60,7%', '2,87:1 / 2,55:1'],
        ['Logo SVG 256×256 (921 B XML)', 'optimizeSvgMarkup (presisi 2)', '396 B', '57,0%', '2,33:1'],
      ],
    },
    faqsHeading: 'Pertanyaan Seputar Benchmark Kompresi',
    faqs: [
      {
        q: 'Mengapa WebP lossless lebih kecil daripada WebP lossy pada tangkapan layar UI?',
        a: 'Antarmuka web dipenuhi bidang warna solid dan teks tajam yang dikompresi sangat efisien oleh mode lossless VP8L menjadi 7,0 KB tanpa overhead blok lossy q85 (10,8 KB).',
      },
      {
        q: 'Mengapa AVIF q72 lebih besar dari WebP q80 pada foto lanskap penuh noise?',
        a: 'Pada kualitas 72, AVIF mengalokasikan bit ekstra untuk menjaga butiran grain sintetis halus, sementara WebP q80 meratakan variasi frekuensi tinggi tersebut lebih agresif.',
      },
      {
        q: 'Bagaimana mencapai batas di bawah 50 KB tanpa terlihat buram?',
        a: 'Mengubah ukuran dari 1600×1066 px ke 800×533 px memangkas jumlah piksel 75%, sehingga JPG q68 menghasilkan 48,0 KB yang tetap tajam.',
      },
    ],
    relatedLabels: [
      'Buka Kompresor Gambar',
      'Kalkulator Rasio Kompresi',
      'Baca: JPG vs PNG vs WebP',
      'Kompres ke 50 KB',
    ],
  },
};
