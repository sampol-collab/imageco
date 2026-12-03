import type { LocaleCode } from './locales';
import type { KbHubContent } from '../data/kbHubPage';

export const KB_HUB_WAVE_L1: Partial<Record<LocaleCode, KbHubContent>> = {
  es: {
    title: 'Reducir Tamaño de Imagen en KB – Gratis | ImageCompressPlus',
    metaDescription:
      'Usa nuestra herramienta para reducir peso de imagen y reducir imagen a kb o MB en tu navegador sin subir archivos. Vista Antes/Después y ZIP.',
    h1: 'Reducir Tamaño de Imagen en KB Online',
    breadcrumb: 'Reducir Tamaño en KB',
    directAnswer:
      'Utiliza este compresor local para reducir tamaño de imagen a cualquier límite en KB o MB dentro de tu navegador: la búsqueda binaria de calidad y el escalado inteligente ajustan JPG, PNG y WebP con cero envíos a servidores.',
    softwareName: 'ImageCompressPlus Reductor de Imágenes en KB',
    introHeading: 'Cómo reducir tamaño de foto en KB sin adivinar porcentajes',
    introParagraphs: [
      'Cuando un formulario oficial rechaza una fotografía móvil de 4 MB, probar controles deslizantes al azar te hace exportar diez borradores distintos. Nuestra herramienta dedicada para reducir imagen a kb resuelve ese problema de forma directa: escribe el peso exacto que necesitas y deja que el motor local ajuste la codificación dentro de la memoria de tu navegador.',
      'Tanto si buscas comprimir imagen a un tamaño específico para becas, visados y oposiciones, como si necesitas reducir peso de imagen en artículos web, catálogos de tienda online o adjuntos de correo, cada pasada evalúa la máxima nitidez posible debajo de tu presupuesto en kilobytes con comparación visual Antes/Después.',
    ],
    presetsHeading: 'Todos los Preajustes Populares en KB y MB',
    presetsSubtitle:
      'Elige un límite preconfigurado para abrir la herramienta lista con ese peso exacto o introduce cualquier valor personalizado arriba.',
    howItWorksHeading: 'Cómo funciona para comprimir imagen a tamaño exacto',
    howItWorksParagraphs: [
      'Cada formato gestiona el equilibrio entre detalle visual y tamaño de archivo de manera diferente. Para comprimir imagen a tamaño exacto sin aplastar bordes ni texto escaneado, nuestro codificador prueba primero pasos binarios de calidad en JPG o WebP manteniendo intacta la resolución original siempre que baste.',
      'Si intentas bajar una foto de 12 megapíxeles hasta 20 KB o 50 KB, mantener el escalado inteligente activado permite ajustar ligeramente el ancho y el alto para conservar un rostro limpio y firmas legibles. Al mismo tiempo eliminamos metadatos ocultos GPS EXIF antes de descargar.',
      '¿Necesitas optimizar una carpeta completa con límites uniformes o individuales? Cambia en cualquier momento al Compresor por Lotes para procesar decenas de imágenes y empaquetarlas en un único archivo ZIP generado en tu propio equipo.',
    ],
    comparisonHeading: 'Elección de Formato, Dimensiones y Límites por Trámite',
    comparisonParagraphs: [
      'La pregunta más repetida al preparar documentos es qué formato logra reducir tamaño de photo o ilustración con menor degradación visible. Para páginas web modernas y blogs, WebP suele ofrecer entre un 25 % y un 35 % menos de peso que JPG manteniendo nitidez y fondo transparente.',
      'En cambio, cuando debes entregar archivos en portales universitarios, trámites consulares, bancos o administraciones públicas, JPG continúa siendo el estándar universal requerido para reducir tamaño de imagen sin errores de compatibilidad.',
    ],
    tableCaption: 'Guía rápida por límite en KB: escenarios, ancho recomendado y formato ideal',
    tableHeaders: ['Tamaño Objetivo', 'Escenario Habitual', 'Ancho Sugerido', 'Mejor Formato'],
    tableRows: [
      ['10 KB – 25 KB', 'Firmas escaneadas, microavatares y sellos de formulario', '150 px – 400 px', 'JPG / WebP'],
      ['30 KB – 50 KB', 'Fotos carné, pasaportes, KYC, visados y becas', '320 px – 850 px', 'JPG / WebP'],
      ['75 KB – 150 KB', 'Cabeceras de blog, WordPress y fichas de producto', '700 px – 1400 px', 'WebP / JPG'],
      ['200 KB – 300 KB', 'Zoom e-commerce, documentos A4 y banners web', '1280 px – 2200 px', 'WebP / JPG'],
      ['500 KB – 1 MB', 'Archivos DSLR, portafolios y pruebas de impresión', '1920 px – 4000 px', 'JPG / WebP'],
    ],
    toolsHeading: 'Flujos de Compresión y Redimensión Relacionados',
    faqHeading: 'Preguntas frecuentes sobre reducir tamaño de foto en KB',
    faqs: [
      {
        q: '¿Cuál es la forma más rápida para reducir imagen a kb exactos?',
        a: 'Suelta tu JPG, PNG o WebP en el compresor superior, elige un preajuste (o escribe un límite personalizado como 45 KB o 150 KB) y deja que la búsqueda iterativa alcance tu objetivo en segundos dentro del navegador.',
      },
      {
        q: '¿Qué formato permite comprimir imagen a un tamaño específico con mejor nitidez?',
        a: 'WebP logra el menor peso para sitios web y tiendas online, mientras JPG garantiza compatibilidad universal para portales oficiales, trámites de visado y convocatorias académicas.',
      },
      {
        q: '¿Cómo lograr comprimir imagen a tamaño exacto por debajo de 100 KB sin borrosidad?',
        a: 'Recorta los márgenes vacíos sobrantes antes de comprimir y mantén activado el escalado gradual para que la calidad se concentre en el sujeto principal y no en miles de píxeles de fondo.',
      },
      {
        q: '¿Puedo cambiar dimensiones y comprimir varias imágenes en un solo paso?',
        a: 'Sí. Activa el escalado inteligente aquí para ajustes automáticos o abre el Redimensionador de Imágenes para definir ancho, alto o porcentaje exacto.',
      },
      {
        q: '¿Mis fotos privadas o documentos salen de mi ordenador al comprimir?',
        a: 'Nunca. Todo el proceso mediante Canvas, Web Workers y creación de ZIP se ejecuta exclusivamente en la memoria local de tu navegador sin subir archivos a servidores.',
      },
      {
        q: '¿Qué ocurre si mi archivo ya pesa menos que el objetivo elegido?',
        a: 'Con el modo "Por debajo del límite (≤)" devolvemos tu imagen original sin recomprimirla ni añadir degradación innecesaria.',
      },
    ],
    relatedLabels: {
      bulk: 'Compresor por Lotes (ZIP)',
      resizer: 'Redimensionador de Imágenes',
      jpg: 'Compresor JPG',
      png: 'Compresor PNG',
      guide: 'Cómo comprimir una imagen paso a paso',
      calculator: 'Calculadora de Ratio de Compresión',
    },
  },

  pt: {
    title: 'Reduzir Tamanho de Imagem em KB Online – ImageCompressPlus',
    metaDescription:
      'Ferramenta gratuita para diminuir tamanho da imagem e reduzir imagem em kb ou MB no navegador sem enviar arquivos. Comparação Antes/Depois e ZIP.',
    h1: 'Reduzir Tamanho de Imagem em KB Online',
    breadcrumb: 'Reduzir Tamanho em KB',
    directAnswer:
      'Use este compressor gratuito para reduzir tamanho de imagem para qualquer meta em KB ou MB localmente no navegador—busca binária de qualidade e escala inteligente otimizam JPG, PNG e WebP sem upload para servidor.',
    softwareName: 'ImageCompressPlus Redutor de Imagem em KB',
    introHeading: 'Como diminuir tamanho da foto em KB sem tentativas manuais',
    introParagraphs: [
      'Quando um portal de concurso ou visto recusa uma foto de 4 MB do celular, testar porcentagens aleatórias obriga você a exportar dez cópias seguidas. Nosso utilitário para reduzir imagem em kb resolve isso na hora: informe o limite desejado e o motor local encontra a maior nitidez possível dentro da memória do navegador.',
      'Seja para comprimir imagem para tamanho específico em inscrições acadêmicas e passaportes ou para diminuir tamanho da imagem em lojas virtuais, blogs e anexos de e-mail, você acompanha cada resultado com feedback transparente de qualidade e visualização Antes/Depois.',
    ],
    presetsHeading: 'Principais Páginas de Metas em KB e MB',
    presetsSubtitle:
      'Escolha um botão abaixo para abrir a ferramenta já configurada para o limite exato ou digite qualquer valor acima.',
    howItWorksHeading: 'Como funciona para comprimir imagem para tamanho exato',
    howItWorksParagraphs: [
      'Cada formato lida de forma distinta com a relação entre nitidez visual e tamanho em bytes. Para comprimir imagem para tamanho exato sem esmagar letras nem detalhes faciais, nosso codificador testa primeiro níveis binários de qualidade em JPG ou WebP preservando as dimensões originais sempre que possível.',
      'Quando você precisa levar uma foto de 12 megapixels para 20 KB ou 50 KB, manter a escala inteligente ligada ajusta largura e altura gradualmente para que rostos e assinaturas continuem nítidos, além de remover tags GPS EXIF ocultas automaticamente.',
      'Precisa processar dezenas de arquivos de catálogo ou documentos de uma vez? Acesse o Compressor em Lote para otimizar pastas inteiras e baixar tudo em um único arquivo ZIP local.',
    ],
    comparisonHeading: 'Escolha do Formato, Dimensões e Uso em Portais',
    comparisonParagraphs: [
      'Uma dúvida comum ao preparar imagens é saber qual formato entrega menor peso mantendo leitura confortável. Para sites modernos e Core Web Vitals, o WebP costuma gerar arquivos 25% a 35% menores que JPG mantendo alta nitidez e fundo transparente.',
      'Já em portais públicos, processos seletivos, vestibulares e formulários de RH, o JPG continua sendo o padrão universal aceito sem restrições para diminuir tamanho da foto em KB com máxima compatibilidade.',
    ],
    tableCaption: 'Tabela prática de metas em KB: cenários comuns, largura e formato',
    tableHeaders: ['Tamanho Alvo', 'Cenário Típico', 'Largura Sugerida', 'Melhor Formato'],
    tableRows: [
      ['10 KB – 25 KB', 'Assinaturas digitalizadas, microavatares e carimbos', '150 px – 400 px', 'JPG / WebP'],
      ['30 KB – 50 KB', 'Fotos 3x4, passaportes, KYC, vistos e concursos', '320 px – 850 px', 'JPG / WebP'],
      ['75 KB – 150 KB', 'Cabeçalhos de blog, WordPress e anúncios online', '700 px – 1400 px', 'WebP / JPG'],
      ['200 KB – 300 KB', 'Zoom de produto e-commerce, folhas A4 e banners', '1280 px – 2200 px', 'WebP / JPG'],
      ['500 KB – 1 MB', 'Arquivos DSLR, portfólios e provas de impressão', '1920 px – 4000 px', 'JPG / WebP'],
    ],
    toolsHeading: 'Ferramentas Complementares de Compressão e Escala',
    faqHeading: 'Perguntas frequentes sobre reduzir imagem em KB',
    faqs: [
      {
        q: 'Qual a forma mais rápida de reduzir imagem em KB exatamente?',
        a: 'Solte sua imagem JPG, PNG ou WebP acima, selecione um preset (ou digite um valor livre como 45 KB ou 150 KB) e deixe a busca binária convergir automaticamente em segundos no navegador.',
      },
      {
        q: 'Qual formato escolher para comprimir imagem para tamanho específico?',
        a: 'Prefira WebP para sites rápidos e lojas virtuais; escolha JPG para concursos, editais, vistos e formulários governamentais.',
      },
      {
        q: 'Como diminuir tamanho da foto em KB abaixo de 100 KB sem borrar textos?',
        a: 'Recorte bordas vazias ao redor da assinatura ou documento antes de comprimir e deixe a escala gradual ativada para preservar traços nítidos.',
      },
      {
        q: 'Posso redimensionar e comprimir em um único passo?',
        a: 'Sim. A escala inteligente redimensiona automaticamente quando necessário, ou use nosso Redimensionador Dedicado para definir largura e altura exatas.',
      },
      {
        q: 'Meus documentos confidenciais são enviados para algum servidor?',
        a: 'Nunca. Todo o processamento via Canvas, Web Workers e geração de ZIP acontece localmente na memória do seu próprio aparelho.',
      },
      {
        q: 'O que acontece se minha foto já estiver abaixo do limite escolhido?',
        a: 'No modo "Abaixo do limite (≤)", preservamos sua imagem intacta para evitar recompressão desnecessária.',
      },
    ],
    relatedLabels: {
      bulk: 'Compressor em Lote (ZIP)',
      resizer: 'Redimensionador de Imagens',
      jpg: 'Compressor JPG',
      png: 'Compressor PNG',
      guide: 'Como comprimir uma imagem passo a passo',
      calculator: 'Calculadora de Taxa de Compressão',
    },
  },

  id: {
    title: 'Memperkecil Ukuran Gambar dalam KB – ImageCompressPlus',
    metaDescription:
      'Alat gratis untuk mengecilkan ukuran foto dan memperkecil ukuran foto dalam kb atau MB langsung di browser tanpa unggah server. Ada ZIP massal.',
    h1: 'Memperkecil Ukuran Gambar dalam KB Online',
    breadcrumb: 'Kecilkan Ukuran KB',
    directAnswer:
      'Gunakan alat gratis ini untuk memperkecil ukuran gambar ke target KB atau MB apa pun secara lokal di browser—pencarian kualitas biner dan penskalaan pintar menyusutkan JPG, PNG, serta WebP tanpa mengunggah file ke server.',
    softwareName: 'ImageCompressPlus Pengurang Ukuran Gambar KB',
    introHeading: 'Cara memperkecil ukuran foto dalam KB tanpa menebak kualitas',
    introParagraphs: [
      'Saat portal CPNS, beasiswa, atau lamaran kerja menolak foto HP 4 MB, menebak persentase kompresi memaksa Anda mencoba berulang kali. Alat khusus untuk kecilkan ukuran foto kb ini langsung menuntaskan kendala tersebut: masukkan batas ukuran Anda dan biarkan mesin browser mencari ketajaman tertinggi di bawah target.',
      'Baik Anda perlu mengecilkan ukuran foto untuk berkas administrasi maupun kompres gambar ke ukuran tertentu demi kecepatan website, toko online, atau lampiran email, setiap hasil dilengkapi pratinjau Sebelum/Sesudah dan status kualitas yang jujur.',
    ],
    presetsHeading: 'Daftar Target Ukuran KB & MB Populer',
    presetsSubtitle:
      'Klik tombol ukuran di bawah untuk membuka alat dengan batas byte tersebut, atau ketik angka kustom Anda di atas.',
    howItWorksHeading: 'Cara kerja kompres foto sesuai ukuran KB di browser',
    howItWorksParagraphs: [
      'Setiap format menyeimbangkan ketajaman gambar dan ukuran byte secara berbeda. Untuk kompres foto sesuai ukuran kb tanpa merusak tepi teks atau wajah, encoder mengevaluasi langkah kualitas biner pada JPG atau WebP terlebih dahulu dengan mempertahankan resolusi asli selama masih mencukupi.',
      'Jika Anda perlu menurunkan foto 12 megapiksel menjadi 20 KB atau 50 KB, mengaktifkan penskalaan dimensi pintar akan mengecilkan lebar dan tinggi secara bertahap agar tanda tangan dan wajah tetap jelas dibaca, sekaligus menghapus metadata GPS EXIF tersembunyi.',
      'Ingin mengolah satu folder foto katalog sekaligus? Gunakan Kompresor Massal untuk memproses banyak file dalam antrean dan mengunduh semuanya dalam satu arsip ZIP lokal.',
    ],
    comparisonHeading: 'Pemilihan Format, Resolusi Piksel & Kompatibilitas Portal',
    comparisonParagraphs: [
      'Banyak pengguna menanyakan format mana yang paling efisien untuk memperkecil ukuran foto dalam kb sambil menjaga kejernihan. Untuk website modern dan optimasi Core Web Vitals, WebP rata-rata 25%–35% lebih ringkas daripada JPG sekaligus mendukung transparansi.',
      'Sebaliknya, untuk keperluan pasfoto, verifikasi KYC perbankan, formulir pendaftaran kampus, dan portal pemerintah, format JPG tetap menjadi standar paling aman agar dokumen diterima tanpa kendala.',
    ],
    tableCaption: 'Panduan cepat target KB: skenario umum, lebar piksel, dan format terbaik',
    tableHeaders: ['Target Ukuran', 'Skenario Umum', 'Lebar Disarankan', 'Format Terbaik'],
    tableRows: [
      ['10 KB – 25 KB', 'Scan tanda tangan, avatar mikro, stempel portal', '150 px – 400 px', 'JPG / WebP'],
      ['30 KB – 50 KB', 'Pasfoto 3x4/4x6, KYC, visa, CPNS & beasiswa', '320 px – 850 px', 'JPG / WebP'],
      ['75 KB – 150 KB', 'Header artikel blog, WordPress & katalog marketplace', '700 px – 1400 px', 'WebP / JPG'],
      ['200 KB – 300 KB', 'Foto zoom produk e-commerce, scan A4 & banner', '1280 px – 2200 px', 'WebP / JPG'],
      ['500 KB – 1 MB', 'Arsip kamera DSLR, portofolio & berkas cetak', '1920 px – 4000 px', 'JPG / WebP'],
    ],
    toolsHeading: 'Alat Kompresi & Pengubah Ukuran Terkait',
    faqHeading: 'Pertanyaan umum seputar memperkecil ukuran foto dalam KB',
    faqs: [
      {
        q: 'Bagaimana cara tercepat memperkecil ukuran gambar ke KB tertentu?',
        a: 'Masukkan gambar JPG, PNG, atau WebP Anda di atas, pilih preset KB (atau isi target kustom seperti 45 KB atau 150 KB), lalu biarkan pencarian biner otomatis menyesuaikan kualitas di browser dalam hitungan detik.',
      },
      {
        q: 'Format mana yang terbaik untuk kompres gambar ke ukuran tertentu?',
        a: 'Gunakan WebP untuk website, toko online, dan blog; gunakan JPG apabila foto akan diunggah ke portal pemerintah, lamaran kerja, atau sistem universitas.',
      },
      {
        q: 'Bagaimana cara mengecilkan ukuran foto di bawah 100 KB tanpa terlihat buram?',
        a: 'Potong pinggiran kosong di sekeliling subjek sebelum mengompres dan biarkan penskalaan pintar aktif agar bit gambar terfokus pada wajah atau teks utama.',
      },
      {
        q: 'Dapatkah saya mengubah dimensi piksel sekaligus mengompres?',
        a: 'Bisa. Penskalaan pintar otomatis menyesuaikan dimensi jika target sangat ketat, atau buka Pengubah Ukuran Gambar untuk menentukan lebar dan tinggi piksel pasti.',
      },
      {
        q: 'Apakah pasfoto atau KTP saya diunggah ke server eksternal?',
        a: 'Tidak pernah. Seluruh proses dekode, pencarian kualitas, dan pembuatan file ZIP berlangsung murni di memori browser Anda sendiri.',
      },
      {
        q: 'Bagaimana jika ukuran file asli sudah lebih kecil dari target KB?',
        a: 'Pada mode "Di bawah batas (≤)", sistem mengembalikan gambar asli tanpa mengompres ulang agar kualitas tetap terjaga.',
      },
    ],
    relatedLabels: {
      bulk: 'Kompresor Massal (ZIP)',
      resizer: 'Pengubah Ukuran Gambar',
      jpg: 'Kompresor JPG',
      png: 'Kompresor PNG',
      guide: 'Cara Mengompres Gambar Langkah demi Langkah',
      calculator: 'Kalkulator Rasio Kompresi',
    },
  },

  hi: {
    title: 'फोटो का साइज़ कम करें (KB में) – मुफ़्त | ImageCompressPlus',
    metaDescription:
      'सीधे अपने ब्राउज़र में फोटो का साइज़ kb में कम करें (photo size kam kare)। बिना सर्वर अपलोड किए सही KB/MB में इमेज कंप्रेस करें और ZIP पाएं।',
    h1: 'फोटो का साइज़ कम करें – ऑनलाइन KB कम्प्रेशन टूल',
    breadcrumb: 'फोटो का साइज़ KB में कम करें',
    directAnswer:
      'इस मुफ़्त टूल से आप बिना सर्वर अपलोड किए अपने ब्राउज़र में फोटो का साइज़ कम करें और किसी भी तय KB या MB लक्ष्य तक पहुंचाएं—बाइनरी क्वालिटी सर्च व स्मार्ट स्केलिंग से JPG, PNG और WebP बिल्कुल साफ रहते हैं।',
    softwareName: 'ImageCompressPlus KB साइज इमेज कंप्रेसर',
    introHeading: 'अंदाज़ा लगाए बिना फोटो का साइज़ KB में कैसे कम करें (Photo Size KB Me Kaise Kare)',
    introParagraphs: [
      'जब सरकारी परीक्षा, स्कॉलरशिप या वीज़ा पोर्टल 4 MB के मोबाइल फोटो को अस्वीकार कर देता है, तो बार-बार क्वालिटी घटाकर अलग-अलग फाइल सेव करने में समय बर्बाद होता है। यहाँ आप सीधे तय बाइट सीमा चुनकर फोटो का साइज़ kb में कम करें—हमारा इंजन ब्राउज़र मेमोरी में अपने आप सबसे साफ आउटपुट खोज लेता है।',
      'चाहे आपको प्रतियोगी फॉर्म के लिए फोटो को सही साइज़ में कंप्रेस करें करना हो या वेबसाइट, ब्लॉग व ईमेल के लिए इमेज हल्की बनानी हो, यह टूल सटीक Before/After प्रीव्यू और ईमानदार क्वालिटी स्टेटस दिखाता है।',
    ],
    presetsHeading: 'सभी लोकप्रिय KB और MB टारगेट साइज पेज',
    presetsSubtitle:
      'उस तय साइज के लिए प्री-सेट टूल खोलने हेतु नीचे कोई बटन चुनें या ऊपर बॉक्स में अपनी मनचाही संख्या लिखें।',
    howItWorksHeading: 'ब्राउज़र में फोटो को सही साइज़ में कंप्रेस करने की तकनीक',
    howItWorksParagraphs: [
      'हर फॉर्मेट में क्वालिटी और फाइल साइज का संतुलन अलग होता है। इमेज को सही KB में बदलने (image specific size me compress) के लिए हमारा एन्कोडर पहले JPG या WebP पर बाइनरी क्वालिटी जांच चलाता है और मूल पिक्सल आकार तभी तक बनाए रखता है जब तक संभव हो।',
      'यदि 12MP कैमरे की फोटो को 20 KB या 50 KB तक लाना हो, तो स्मार्ट डाइमेंशन स्केलिंग चालू रखने पर चेहरा और हस्ताक्षर साफ बने रहते हैं तथा छिपा हुआ GPS EXIF डेटा अपने आप हट जाता है।',
      'एक साथ दर्जनों दस्तावेज़ या प्रोडक्ट फोटो तैयार करने हों, तो हमारे बल्क इमेज कंप्रेसर का उपयोग करें और सारी फाइलों को एक लोकल ZIP फाइल में डाउनलोड करें।',
    ],
    comparisonHeading: 'सही फॉर्मेट चुनाव, पिक्सल आकार और फॉर्म पोर्टल दिशानिर्देश',
    comparisonParagraphs: [
      'अक्सर पूछा जाता है कि किस फॉर्मेट में photo size kam kare ताकि अक्षर या चेहरा धुंधला न हो। आधुनिक वेबसाइट्स और ब्लॉग तेज़ करने के लिए WebP फॉर्मेट JPG से 25%–35% कम जगह में ट्रांसपेरेंसी व बेहतरीन शार्पनेस देता है।',
      'वहीं यूपीएससी, एसएससी, बैंकिंग, एडमिशन और पासपोर्ट पोर्टल्स पर JPG आज भी सबसे ज़्यादा मान्य फॉर्मेट है जहाँ साफ दस्तावेज़ बिना किसी एरर के तुरंत अपलोड हो जाते हैं।',
    ],
    tableCaption: 'KB टारगेट साइज गाइड: उपयोग, सुझाई गई चौड़ाई और बेहतर फॉर्मेट',
    tableHeaders: ['टारगेट फाइल साइज', 'सामान्य उपयोग', 'सुझाई गई चौड़ाई', 'बेहतर फॉर्मेट'],
    tableRows: [
      ['10 KB – 25 KB', 'स्कैन हस्ताक्षर, छोटे आइकन व सख्त फॉर्म साइन', '150 px – 400 px', 'JPG / WebP'],
      ['30 KB – 50 KB', 'पासपोर्ट फोटो, KYC, पैन/आधार, सरकारी व परीक्षा फॉर्म', '320 px – 850 px', 'JPG / WebP'],
      ['75 KB – 150 KB', 'ब्लॉग हेडर, WordPress कार्ड व ऑनलाइन लिस्टिंग', '700 px – 1400 px', 'WebP / JPG'],
      ['200 KB – 300 KB', 'ई-कॉमर्स ज़ूम फोटो, A4 स्कैन दस्तावेज़ व बैनर', '1280 px – 2200 px', 'WebP / JPG'],
      ['500 KB – 1 MB', 'DSLR आर्काइव, रियल एस्टेट व प्रिंट प्रूफ', '1920 px – 4000 px', 'JPG / WebP'],
    ],
    toolsHeading: 'अन्य उपयोगी कम्प्रेशन और रीसाइज़ टूल्स',
    faqHeading: 'फोटो का साइज़ KB में कम करने से जुड़े प्रश्न',
    faqs: [
      {
        q: 'फोटो का साइज़ KB में जल्दी और सटीक कैसे कम करें (photo size kb me kaise kare)?',
        a: 'ऊपर टूल में अपनी JPG, PNG या WebP तस्वीर डालें, तय KB बटन चुनें (या 45 KB जैसा कस्टम नंबर लिखें) और कुछ ही सेकंड में ब्राउज़र मेमोरी में तैयार फाइल डाउनलोड करें।',
      },
      {
        q: 'सरकारी फॉर्म बनाम वेबसाइट के लिए कौन-सा फॉर्मेट बेहतर है?',
        a: 'वेबसाइट और तेज़ पेज लोडिंग के लिए WebP चुनें, जबकि नौकरी, परीक्षा और पासपोर्ट जैसे आधिकारिक पोर्टल्स के लिए JPG सबसे सुरक्षित रहता है।',
      },
      {
        q: '100 KB से कम करते समय चेहरा या हस्ताक्षर साफ कैसे रखें?',
        a: 'कम्प्रेशन से पहले फोटो के चारों ओर का खाली सफेद भाग क्रॉप करें और स्मार्ट स्केलिंग चालू रखें ताकि पूरा डेटा मुख्य हिस्से पर खर्च हो।',
      },
      {
        q: 'क्या मैं पिक्सल डाइमेंशन बदलने और कम्प्रेशन को एक साथ कर सकता हूँ?',
        a: 'हाँ। यहाँ स्मार्ट स्केलिंग जरूरत पर आकार खुद समायोजित करती है, या सटीक चौड़ाई-ऊंचाई के लिए हमारा ऑनलाइन इमेज रीसाइज़र उपयोग करें।',
      },
      {
        q: 'क्या मेरे निजी दस्तावेज़ और फोटो किसी बाहरी सर्वर पर अपलोड होते हैं?',
        a: 'बिल्कुल नहीं। पूरी डिकोडिंग, क्वालिटी जांच और ZIP पैकिंग केवल आपके अपने ब्राउज़र में होती है और कोई फाइल बाहर नहीं जाती।',
      },
      {
        q: 'अगर मेरी फोटो पहले से चुनी गई KB सीमा से कम हो तो क्या होगा?',
        a: '"सीमा से कम (≤)" मोड में आपकी मूल फाइल बिना दोबारा कंप्रेस हुए सुरक्षित लौटाई जाती है ताकि क्वालिटी खराब न हो।',
      },
    ],
    relatedLabels: {
      bulk: 'बल्क इमेज कंप्रेसर (ZIP)',
      resizer: 'ऑनलाइन इमेज रीसाइज़र',
      jpg: 'JPG कंप्रेसर',
      png: 'PNG कंप्रेसर',
      guide: 'इमेज को स्टेप-बाय-स्टेप कैसे कंप्रेस करें',
      calculator: 'कम्प्रेशन रेशियो कैलकुलेटर',
    },
  },
};
