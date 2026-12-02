import type { TargetSizeProfile } from '../data/targetSizes';

export type MilestoneOverride = Omit<TargetSizeProfile, 'slug' | 'kb'>;

export const TARGET_MILESTONES_A: Record<
  'es' | 'pt' | 'fr' | 'de',
  Record<string, MilestoneOverride>
> = {
  es: {
    'compress-image-to-10kb': {
      label: '10 KB',
      title: 'Comprimir Imagen a 10 KB Online Gratis — Firmas e Iconos',
      metaDescription:
        'Reduce firmas escaneadas, microavatares y sellos por debajo de 10 KB directamente en tu navegador sin subir documentos personales.',
      h1: 'Comprimir Imagen a 10 KB para Firmas y Miniaturas',
      directAnswer:
        'Un tope de 10 KB (10.240 bytes) funciona mejor para firmas manuscritas recortadas, sellos e iconos pequeños entre 150×150 y 300×200 px en JPG o WebP tras escalar el tamaño original.',
      idealUseCases: [
        'Firmas digitales manuscritas en trámites bancarios y formularios estrictos',
        'Microavatares de perfil de hasta 180×180 píxeles',
        'Iconos ligeros e insignias incrustadas en boletines HTML',
      ],
      recommendedDimensions: '150×150 px a 300×200 px',
      recommendedFormat: 'JPG o WebP (evita PNG sin pérdida)',
      expectedQualityRange: '45% – 70% tras escalado',
      limitations:
        'Con apenas ~10.240 bytes incluyendo cabeceras, cualquier foto de cámara de varios megapíxeles requiere activar el escalado gradual de dimensiones.',
      steps: [
        'Recorta los bordes blancos alrededor de tu firma o icono y cárgalo en el compresor.',
        'Mantén el objetivo de 10 KB con el modo "Por debajo del límite (≤)".',
        'Elige salida JPG o WebP si tu origen es un PNG pesado.',
        'Comprime y revisa que los trazos sean legibles antes de descargar.',
      ],
      faqs: [
        {
          q: '¿Por qué una foto de móvil de 4 MB no cabe en 10 KB a tamaño completo?',
          a: 'Porque solo las tablas JPEG y la estructura de bloques de 4000×3000 px superan 10 KB incluso en calidad mínima. Reducir dimensiones a ~260 px mantiene el dibujo nítido dentro del límite.',
        },
        {
          q: '¿Cómo mejorar la nitidez de una firma de 10 KB?',
          a: 'Aumenta ligeramente el contraste antes de subirla y recorta el margen blanco sobrante para dedicar los bytes únicamente al trazo.',
        },
      ],
    },
    'compress-image-to-20kb': {
      label: '20 KB',
      title: 'Comprimir Imagen a 20 KB Online — Fotos Tipo Carné y Trámites',
      metaDescription:
        'Ajusta fotografías de rostro, oposiciones y documentos de identidad por debajo de 20 KB en local sin enviar copias privadas a servidores.',
      h1: 'Comprimir Imagen a 20 KB para Carné y Solicitudes',
      directAnswer:
        'Comprimir a 20 KB permite guardar retratos tipo carné y fotografías de examen de 200×250 a 420×320 px en formato JPG manteniendo rasgos faciales reconocibles sin usar servidores externos.',
      idealUseCases: [
        'Fotografías de convocatorias académicas, becas y oposiciones con tope de 20 KB',
        'Acreditaciones internas y directorios de personal',
        'Botones gráficos y miniaturas compactas de interfaz',
      ],
      recommendedDimensions: '200×250 px a 420×320 px',
      recommendedFormat: 'JPG (estándar oficial) o WebP',
      expectedQualityRange: '55% – 78% en tamaño carné',
      limitations:
        'Fondos con muchos objetos consumen bits innecesarios; un fondo liso claro concentra la compresión de 20 KB sobre el rostro.',
      steps: [
        'Suelta tu fotografía tipo carné en la zona de carga local.',
        'Comprueba que 20 KB está seleccionado y conserva JPG si el portal no admite WebP.',
        'Mantén activado el escalado gradual para fotos procedentes del móvil.',
        'Verifica el rostro en el comparador visual y descarga el archivo.',
      ],
      faqs: [
        {
          q: '¿Un portal oficial aceptará WebP si pide foto de 20 KB?',
          a: 'La mayoría de portales administrativos siguen exigiendo extensión JPG/JPEG. Selecciona JPG en Formato de salida para compatibilidad total.',
        },
        {
          q: '¿Mi foto de documento queda almacenada en algún servidor?',
          a: 'Nunca. Todo el recodificado y reescalado se ejecuta dentro de la memoria de tu navegador.',
        },
      ],
    },
    'compress-image-to-30kb': {
      label: '30 KB',
      title: 'Comprimir Imagen a 30 KB Online — Verificación KYC y Visados',
      metaDescription:
        'Reduce imágenes a 30 KB o menos en tu navegador. Equilibrio claro para formularios KYC, visados, avatares de autor y boletines.',
      h1: 'Comprimir Imagen a 30 KB con Control Visual',
      directAnswer:
        'Un presupuesto de 30 KB ofrece espacio suficiente para retratos limpios de 300×400 a 550×400 px o miniaturas de boletín con texto corto legible.',
      idealUseCases: [
        'Verificación de identidad KYC y formularios de visado digital',
        'Avatares de autor en blogs, foros y plataformas educativas',
        'Cabeceras reducidas y tarjetas de correo electrónico',
      ],
      recommendedDimensions: '300×300 px a 550×400 px',
      recommendedFormat: 'JPG o WebP',
      expectedQualityRange: '60% – 82%',
      limitations:
        'Capturas de pantalla grandes con letra pequeña pueden difuminarse si se escalan demasiado; recorta primero la región útil.',
      steps: [
        'Añade la imagen JPG, PNG o WebP al panel superior.',
        'Selecciona el preajuste de 30 KB en modo "Por debajo del límite (≤)".',
        'Ejecuta la búsqueda iterativa y revisa las dimensiones finales mostradas.',
        'Descarga tu archivo listo para subir.',
      ],
      faqs: [
        {
          q: '¿Qué hago si la imagen queda en 32 KB en lugar de 30 KB?',
          a: 'Activa tanto "Por debajo del límite (≤)" como el escalado gradual de dimensiones para que el motor dé un pequeño paso de resolución.',
        },
      ],
    },
    'compress-image-to-50kb': {
      label: '50 KB',
      title: 'Comprimir Imagen a 50 KB Gratis (JPG, PNG, WebP) — Sin Subidas',
      metaDescription:
        'Comprime fotos JPG, PNG o WebP a menos de 50 KB en tu navegador. Ideal para solicitudes oficiales, currículums y miniaturas web rápidas.',
      h1: 'Comprimir Imagen a 50 KB Sin Subir Archivos',
      directAnswer:
        'Para dejar una imagen en 50 KB con buena nitidez, combina calidad iterativa JPEG/WebP (68%–85%) con dimensiones moderadas entre 500×500 y 800×600 px.',
      idealUseCases: [
        'Portales de inmigración, becas y empleo con tope estricto de 50 KB',
        'Retratos profesionales para currículum vitae y LinkedIn ligero',
        'Miniaturas de entradas en blogs móviles y tarjetas de categorías',
      ],
      recommendedDimensions: '500×500 px a 800×600 px',
      recommendedFormat: 'JPG (portales) o WebP (web)',
      expectedQualityRange: '68% – 85%',
      limitations:
        'Capturas PNG en 4K exceden 50 KB por su almacenamiento sin pérdidas; convierte a WebP o JPG si no necesitas transparencia exacta.',
      steps: [
        'Arrastra una o varias imágenes al área de trabajo local.',
        'Confirma el límite de 50 KB marcado arriba.',
        'Haz clic en Comprimir imagen (hasta 10 pasadas de optimización).',
        'Compara el antes y después y descarga el archivo o ZIP.',
      ],
      faqs: [
        {
          q: '¿Cómo comprimir a 50 KB sin pixelar una foto de cámara?',
          a: 'Es mucho mejor bajar el ancho de 4000 px a ~750 px con calidad 78% que forzar 4000 px al 10% de calidad. Nuestro algoritmo prioriza mantener buena calidad visual.',
        },
        {
          q: '¿Puedo procesar varios archivos de 50 KB a la vez?',
          a: 'Sí, suelta todo un lote o carpeta y descárgalos comprimidos en un único paquete ZIP.',
        },
      ],
    },
    'compress-image-to-75kb': {
      label: '75 KB',
      title: 'Comprimir Imagen a 75 KB Online — Miniaturas E-Commerce Nítidas',
      metaDescription:
        'Reduce el peso de fotografías de catálogo y tarjetas web por debajo de 75 KB en el navegador manteniendo bordes definidos.',
      h1: 'Comprimir Imagen a 75 KB con Nitidez de Producto',
      directAnswer:
        'Los 75 KB representan un margen muy equilibrado para imágenes de 640×480 a 1000×750 px en cuadrículas de tienda online y documentos con detalle medio.',
      idealUseCases: [
        'Cuadrículas de catálogo e-commerce y fichas de marketplace',
        'Tarjetas editoriales con texto superpuesto o empaques de producto',
        'Documentación escaneada de formularios con firmas y sellos visibles',
      ],
      recommendedDimensions: '640×480 px a 1000×750 px',
      recommendedFormat: 'WebP o JPG',
      expectedQualityRange: '72% – 86%',
      limitations:
        'Texturas muy densas como telas o follaje nocturno pueden requerir acercarse a 750 px de ancho para evitar artefactos bajo 75 KB.',
      steps: [
        'Carga tus imágenes de producto o tarjeta en el navegador.',
        'Comprueba que 75 KB está seleccionado.',
        'Pulsa Comprimir y revisa los bordes en la vista ampliada.',
        'Guarda las imágenes optimizadas en tu equipo.',
      ],
      faqs: [
        {
          q: '¿Qué aporta elegir 75 KB frente a 50 KB en miniaturas de tienda?',
          a: 'Esos 25 KB adicionales reducen notablemente los halos alrededor de etiquetas impresas, costuras y contornos de alto contraste.',
        },
      ],
    },
    'compress-image-to-100kb': {
      label: '100 KB',
      title: 'Comprimir Imagen a 100 KB Online Gratis — Estándar Web y Trámites',
      metaDescription:
        'Comprime imágenes JPG, PNG y WebP por debajo de 100 KB directamente en el navegador. El referente para Core Web Vitals y portales.',
      h1: 'Comprimir Imagen a 100 KB Sin Pérdida Visible',
      directAnswer:
        '100 KB es el tamaño de referencia en rendimiento web: una fotografía de 1000 a 1400 px de ancho en WebP o JPG al 75%–86% luce prácticamente idéntica al original cargando en milisegundos.',
      idealUseCases: [
        'Imágenes de artículos en WordPress y Shopify enfocadas a PageSpeed',
        'Escaneos legibles para trámites oficiales con límite de 100 KB',
        'Banners medianos y fichas principales en móvil',
      ],
      recommendedDimensions: '800×600 px a 1400×933 px',
      recommendedFormat: 'WebP (web) o JPG (universal)',
      expectedQualityRange: '74% – 86%',
      limitations:
        'Si tu formulario valida 100.000 bytes decimales exactos en lugar de 102.400 bytes, introduce 97 KB en la casilla personalizada.',
      steps: [
        'Suelta las fotos en la zona de carga del compresor.',
        'Asegúrate de que 100 KB está activo.',
        'Conserva el formato original o selecciona WebP para sitios web.',
        'Comprime y descarga el resultado o el lote en ZIP.',
      ],
      faqs: [
        {
          q: '¿Siempre se reduce el tamaño en píxeles al comprimir a 100 KB?',
          a: 'No. Cuando ajustar solo la calidad JPEG o WebP ya baja de 100 KB, tus dimensiones originales permanecen intactas.',
        },
      ],
    },
    'compress-image-to-150kb': {
      label: '150 KB',
      title: 'Comprimir Imagen a 150 KB Online — Tiendas Shopify y Artículos',
      metaDescription:
        'Optimiza fotos de producto e ilustraciones editoriales por debajo de 150 KB en local. Colores vivos y carga rápida en redes 4G.',
      h1: 'Comprimir Imagen a 150 KB para Web y Comercio',
      directAnswer:
        'Con 150 KB, imágenes de 1200 a 1600 px en WebP o JPG conservan degradados suaves y texturas detalladas aptas para galerías de producto y cabeceras de blog.',
      idealUseCases: [
        'Galerías principales de WooCommerce, PrestaShop y Shopify',
        'Capturas instructivas dentro de tutoriales técnicos',
        'Cabeceras destacadas de boletines por correo',
      ],
      recommendedDimensions: '1000×750 px a 1600×1066 px',
      recommendedFormat: 'WebP o JPG',
      expectedQualityRange: '76% – 88%',
      limitations:
        'Capturas de escritorio en PNG con miles de tonos pueden requerir cuantización de paleta o cambio a WebP para bajar de 150 KB.',
      steps: [
        'Arrastra tus imágenes de tienda o artículo al panel.',
        'Mantén el preset de 150 KB seleccionado.',
        'Pulsa Comprimir todo y valida el detalle de texturas.',
        'Descarga individualmente o en un archivo ZIP.',
      ],
      faqs: [
        {
          q: '¿150 KB es adecuado para fotos principales de producto en e-commerce?',
          a: 'Sí, ofrece excelente balance entre fidelidad del producto (telas, metales, etiquetas) y velocidad de carga móvil en 4G.',
        },
      ],
    },
    'compress-image-to-200kb': {
      label: '200 KB',
      title: 'Comprimir Imagen a 200 KB Online Gratis — Full HD y Portales',
      metaDescription:
        'Reduce fotografías grandes y banners Full HD por debajo de 200 KB en tu navegador sin subir archivos. Ideal para héroes web y trámites.',
      h1: 'Comprimir Imagen a 200 KB sin Subir al Servidor',
      directAnswer:
        'Un límite de 200 KB permite servir banners Full HD (1920 px de ancho) en WebP o fotografías detalladas de 1400–1800 px en JPG con calidad entre 78% y 88%.',
      idealUseCases: [
        'Banners principales (hero) y portadas de páginas de aterrizaje',
        'Portales tributarios, inmobiliarios y registros con límite de 200 KB',
        'Fotografías de portafolio con alta riqueza tonal',
      ],
      recommendedDimensions: '1200×800 px a 1920×1080 px',
      recommendedFormat: 'WebP o JPG',
      expectedQualityRange: '78% – 88%',
      limitations:
        'Fotos nocturnas con mucho ruido ISO o exportaciones de 6000 px conviene limitarlas a 1920 px para aprovechar los 200 KB.',
      steps: [
        'Selecciona una o varias fotografías de gran tamaño.',
        'Verifica que 200 KB esté activo.',
        'Ejecuta la compresión local y comprueba el ahorro porcentual.',
        'Descarga tus imágenes listas para publicar.',
      ],
      faqs: [
        {
          q: '¿Puedo bajar una foto réflex de 6 MB a 200 KB sin arruinarla?',
          a: 'Sí. Al escalar de 6000 px a ~1800 px y codificar en torno al 82%, la imagen resultante luce nítida en cualquier pantalla.',
        },
      ],
    },
    'compress-image-to-300kb': {
      label: '300 KB',
      title: 'Comprimir Imagen a 300 KB Online — Infografías y Carruseles HD',
      metaDescription:
        'Comprime banners panorámicos, gráficos informativos y fotos ampliables por debajo de 300 KB en local con máxima nitidez.',
      h1: 'Comprimir Imagen a 300 KB Conservando el Detalle',
      directAnswer:
        'Comprimir a 300 KB preserva calidad casi indistinguible del original para cabeceras de 1920×1080 px, infografías detalladas y vistas ampliables de catálogo.',
      idealUseCases: [
        'Carruseles de escritorio a ancho completo y cabeceras editoriales',
        'Fotografías de moda y electrónica con lupa o zoom activo',
        'Gráficos complejos e infografías con etiquetas pequeñas',
      ],
      recommendedDimensions: '1600×1066 px a 2200×1466 px',
      recommendedFormat: 'JPG, WebP o PNG',
      expectedQualityRange: '82% – 91%',
      limitations:
        'Fotografías guardadas como PNG sin pérdida de más de 2000 px siguen requiriendo conversión a WebP o JPG para bajar de 300 KB.',
      steps: [
        'Carga tus banners o infografías en el compresor.',
        'Elige el preset de 300 KB.',
        'Compara lado a lado antes de guardar.',
        'Descarga los archivos optimizados.',
      ],
      faqs: [
        {
          q: '¿Afecta negativamente a SEO usar 300 KB en una imagen hero de escritorio?',
          a: 'En pantallas grandes es un rango habitual, aunque si tu imagen principal aparece en móviles conviene probar también 150–200 KB en WebP.',
        },
      ],
    },
    'compress-image-to-500kb': {
      label: '500 KB',
      title: 'Comprimir Imagen a 500 KB Gratis — Pantallas Retina y Adjuntos',
      metaDescription:
        'Reduce fotos de cámara de 4 MB–12 MB por debajo de 500 KB en el navegador. Perfecto para becas, adjuntos de correo y pantallas Retina.',
      h1: 'Comprimir Imagen a 500 KB con Alta Resolución',
      directAnswer:
        'El límite de 500 KB permite reducir fotografías de cámara de 5–10 MB manteniendo entre 2000 y 2800 px de resolución al 85%–93% de calidad sin pérdida apreciable.',
      idealUseCases: [
        'Solicitudes universitarias, médicas y subvenciones con tope de 500 KB',
        'Fondos visuales de alta densidad para pantallas Retina',
        'Adjuntos de correo electrónico con varias fotos legibles',
      ],
      recommendedDimensions: '1920×1080 px a 2800×1866 px',
      recommendedFormat: 'JPG, WebP o PNG',
      expectedQualityRange: '85% – 93%',
      limitations:
        'Los archivos que ya pesan menos de 500 KB se conservan intactos en modo "Por debajo del límite" para evitar recomprimir sin sentido.',
      steps: [
        'Añade tus fotografías de cámara o escaneos pesados.',
        'Confirma 500 KB como tamaño objetivo.',
        'Ejecuta el motor iterativo local.',
        'Descarga el resultado o genera un ZIP.',
      ],
      faqs: [
        {
          q: '¿Se puede bajar un JPEG de 5 MB a 500 KB sin redimensionarlo?',
          a: 'Muchas veces sí: las cámaras suelen guardar al 98%–100% de calidad; ajustar hacia ~84% suele bastar para bajar de 500 KB conservando los píxeles originales.',
        },
      ],
    },
    'compress-image-to-1mb': {
      label: '1 MB',
      title: 'Comprimir Imagen a 1 MB Online Gratis — Fotos DSLR Sin Perder Nitidez',
      metaDescription:
        'Reduce fotos pesadas de 5 MB a 25 MB por debajo de 1 MB directamente en el navegador conservando resolución casi original.',
      h1: 'Comprimir Imagen a 1 MB desde Archivos Pesados',
      directAnswer:
        'Comprimir una fotografía DSLR o de móvil de 5–20 MB hasta 1 MB (1.024 KB) logra ahorros superiores al 80% conservando gran resolución para impresión digital, portales y archivo.',
      idealUseCases: [
        'Formularios gubernamentales, aseguradoras y mercados con tope de 1 MB',
        'Envío de colecciones fotográficas de alta resolución por correo',
        'Ahorro de espacio en la nube para archivos familiares o de estudio',
      ],
      recommendedDimensions: '2500×1667 px a 4000×3000 px',
      recommendedFormat: 'JPG, WebP o PNG',
      expectedQualityRange: '88% – 95%',
      limitations:
        'Por seguridad de memoria en navegador el máximo de entrada por archivo es de 50 MB; si partes de PNG de 4K, elige WebP o JPG.',
      steps: [
        'Suelta tus fotos originales de varios megabytes.',
        'Verifica el objetivo de 1 MB seleccionado.',
        'Pulsa Comprimir imagen para optimizar calidad sin recortes.',
        'Descarga los archivos o el paquete ZIP completo.',
      ],
      faqs: [
        {
          q: '¿1 MB equivale a 1000 KB o a 1024 KB?',
          a: 'Habitualmente equivale a 1.024 KB (1.048.576 bytes). Si un formulario estricto mide 1.000.000 bytes decimales, escribe 975 KB en la casilla personalizada.',
        },
      ],
    },
  },

  pt: {
    'compress-image-to-10kb': {
      label: '10 KB',
      title: 'Comprimir Imagem para 10 KB Online Grátis — Assinaturas e Ícones',
      metaDescription:
        'Reduza assinaturas digitalizadas e ícones abaixo de 10 KB direto no navegador, sem enviar documentos privados para servidores.',
      h1: 'Comprimir Imagem para 10 KB para Assinaturas e Selos',
      directAnswer:
        'Um teto de 10 KB (10.240 bytes) funciona melhor para assinaturas recortadas, avatares compactos e ícones entre 150×150 e 300×200 px em JPG ou WebP com redimensionamento ativo.',
      idealUseCases: [
        'Assinaturas manuscritas em cadastros bancários e portais rigorosos',
        'Microavatares de perfil de até 180×180 pixels',
        'Ícones leves e selos para assinaturas de e-mail em HTML',
      ],
      recommendedDimensions: '150×150 px a 300×200 px',
      recommendedFormat: 'JPG ou WebP (evite PNG sem perdas)',
      expectedQualityRange: '45% – 70% após escala',
      limitations:
        'Com cerca de 10.240 bytes disponíveis, fotos grandes exigem redução gradual das dimensões em pixels para permanecerem legíveis.',
      steps: [
        'Recorte as margens brancas extras da assinatura e adicione o arquivo.',
        'Mantenha o alvo de 10 KB no modo "Abaixo do limite (≤)".',
        'Mude para JPG ou WebP caso o arquivo original seja PNG.',
        'Comprima e verifique a nitidez dos traços antes de baixar.',
      ],
      faqs: [
        {
          q: 'Por que uma foto de 4 MB não cabe em 10 KB no tamanho original?',
          a: 'Cabeçalhos e blocos JPEG em 4000×3000 px já ultrapassam 10 KB até na menor qualidade. Escalar para ~260 px mantém o desenho nítido.',
        },
      ],
    },
    'compress-image-to-20kb': {
      label: '20 KB',
      title: 'Comprimir Imagem para 20 KB Online — Foto 3x4 e Concursos',
      metaDescription:
        'Diminua fotos de rosto, vestibulares e editais abaixo de 20 KB localmente no navegador sem enviar arquivos pessoais.',
      h1: 'Comprimir Imagem para 20 KB para Documentos e Portais',
      directAnswer:
        'Comprimir para 20 KB atende fotos 3x4 e retratos de concursos em 200×250 a 420×320 px em formato JPG mantendo o rosto claro sem envio a servidores.',
      idealUseCases: [
        'Inscrições em concursos públicos, vestibulares e bolsas com limite de 20 KB',
        'Crachás digitais e diretórios corporativos',
        'Miniaturas leves e ícones de interface',
      ],
      recommendedDimensions: '200×250 px a 420×320 px',
      recommendedFormat: 'JPG (padrão oficial) ou WebP',
      expectedQualityRange: '55% – 78% em tamanho 3x4',
      limitations:
        'Fundos muito detalhados consomem bytes preciosos; fundos lisos claros preservam muito mais definição no rosto aos 20 KB.',
      steps: [
        'Arraste sua foto de identificação para o compressor local.',
        'Confirme o preset de 20 KB e selecione saída JPG se o portal exigir.',
        'Deixe o redimensionamento gradual ativado para fotos de celular.',
        'Inspecione a prévia Antes/Depois e faça o download.',
      ],
      faqs: [
        {
          q: 'Portais públicos aceitam WebP no envio de 20 KB?',
          a: 'Muitos formulários ainda exigem extensão JPG/JPEG. Selecione JPG em Formato de saída para evitar rejeições.',
        },
      ],
    },
    'compress-image-to-30kb': {
      label: '30 KB',
      title: 'Comprimir Imagem para 30 KB Online — Vistos e Verificação KYC',
      metaDescription:
        'Reduza imagens para 30 KB ou menos no navegador. Qualidade equilibrada para validação KYC, vistos, avatares e newsletters.',
      h1: 'Comprimir Imagem para 30 KB com Controle de Nitidez',
      directAnswer:
        'Um orçamento de 30 KB comporta com folga retratos nítidos de 300×400 a 550×400 px ou miniaturas compactas de boletim eletrônico.',
      idealUseCases: [
        'Validação de identidade KYC e solicitações de visto online',
        'Avatares de autores em blogs, fóruns e comunidades',
        'Miniaturas enxutas para campanhas de e-mail',
      ],
      recommendedDimensions: '300×300 px a 550×400 px',
      recommendedFormat: 'JPG ou WebP',
      expectedQualityRange: '60% – 82%',
      limitations:
        'Capturas de tela inteiras com texto pequeno podem borrar se reduzidas demais; recorte a área útil antes de comprimir.',
      steps: [
        'Adicione sua imagem JPG, PNG ou WebP acima.',
        'Verifique a seleção de 30 KB.',
        'Execute a busca iterativa e confira as dimensões resultantes.',
        'Baixe o arquivo direto do navegador.',
      ],
      faqs: [
        {
          q: 'O que fazer se o resultado parar em 32 KB em vez de 30 KB?',
          a: 'Deixe marcados tanto "Abaixo do limite (≤)" quanto o redimensionamento gradual para dar um leve ajuste de resolução.',
        },
      ],
    },
    'compress-image-to-50kb': {
      label: '50 KB',
      title: 'Comprimir Imagem para 50 KB Grátis (JPG, PNG, WebP)',
      metaDescription:
        'Comprima imagens JPG, PNG ou WebP abaixo de 50 KB no navegador sem envio a servidores. Ideal para currículos, portais e blogs.',
      h1: 'Comprimir Imagem para 50 KB Online Sem Envio',
      directAnswer:
        'Para chegar a 50 KB mantendo ótima clareza, combine ajuste iterativo de qualidade JPG/WebP (68%–85%) com dimensões entre 500×500 e 800×600 px.',
      idealUseCases: [
        'Portais governamentais, acadêmicos e de visto com teto de 50 KB',
        'Fotos de perfil profissional para currículos e cadastros',
        'Miniaturas rápidas para cartões de artigos em dispositivos móveis',
      ],
      recommendedDimensions: '500×500 px a 800×600 px',
      recommendedFormat: 'JPG (portais) ou WebP (sites)',
      expectedQualityRange: '68% – 85%',
      limitations:
        'Capturas PNG 4K ultrapassam 50 KB por serem sem perdas; converta para WebP ou JPG se transparência exata não for obrigatória.',
      steps: [
        'Envie uma ou mais imagens para a fila local.',
        'Confira o limite de 50 KB destacado.',
        'Clique em Comprimir imagem (até 10 passadas automáticas).',
        'Compare o resultado e baixe individualmente ou em ZIP.',
      ],
      faqs: [
        {
          q: 'Como reduzir para 50 KB sem deixar a foto quadriculada?',
          a: 'Reduza a largura de 4000 px para ~750 px com qualidade ~78% em vez de forçar 4000 px na qualidade mínima.',
        },
      ],
    },
    'compress-image-to-75kb': {
      label: '75 KB',
      title: 'Comprimir Imagem para 75 KB Online — Catálogos e Cards Web',
      metaDescription:
        'Diminua imagens de lojas virtuais e cards editoriais abaixo de 75 KB no navegador mantendo detalhes e bordas definidos.',
      h1: 'Comprimir Imagem para 75 KB para E-Commerce e Cards',
      directAnswer:
        '75 KB oferece ótimo equilíbrio para imagens de 640×480 a 1000×750 px em grades de produtos, cards com texto e digitalizações legíveis.',
      idealUseCases: [
        'Grades de produtos em marketplaces e lojas virtuais',
        'Cards de blog com tipografia ou embalagens nítidas',
        'Comprovantes digitalizados em formulários online',
      ],
      recommendedDimensions: '640×480 px a 1000×750 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '72% – 86%',
      limitations:
        'Texturas muito densas (folhagem, tecidos finos) podem pedir largura próxima de 750 px para ficar abaixo de 75 KB sem artefatos.',
      steps: [
        'Solte suas fotos de catálogo no painel acima.',
        'Garanta que 75 KB esteja marcado.',
        'Execute a compressão e verifique rótulos e contornos.',
        'Baixe os arquivos otimizados.',
      ],
      faqs: [
        {
          q: 'Qual a vantagem de usar 75 KB em vez de 50 KB para miniaturas?',
          a: 'Os 25 KB extras reduzem halos em torno de rótulos de produtos e textos sobrepostos em imagens de vitrine.',
        },
      ],
    },
    'compress-image-to-100kb': {
      label: '100 KB',
      title: 'Comprimir Imagem para 100 KB Grátis — Padrão Web e Portais',
      metaDescription:
        'Comprima imagens JPG, PNG e WebP abaixo de 100 KB no navegador. O ponto ideal para Core Web Vitals, WordPress e formulários.',
      h1: 'Comprimir Imagem para 100 KB Sem Perda Aparente',
      directAnswer:
        '100 KB é o padrão de referência para desempenho web: fotos de 1000 a 1400 px em WebP ou JPG a 75%–86% mantêm nitidez excelente carregando rapidamente no celular.',
      idealUseCases: [
        'Imagens de artigos WordPress, Shopify e melhoria de LCP/PageSpeed',
        'Documentos digitalizados para portais com limite de 100 KB',
        'Cards de catálogo e destaques responsivos em desktop',
      ],
      recommendedDimensions: '800×600 px a 1400×933 px',
      recommendedFormat: 'WebP (web) ou JPG (universal)',
      expectedQualityRange: '74% – 86%',
      limitations:
        'Se um formulário conferir 100.000 bytes decimais em vez de 102.400 bytes, digite 97 KB no campo personalizado.',
      steps: [
        'Arraste suas imagens para a área do compressor.',
        'Confirme que 100 KB está selecionado.',
        'Escolha Manter formato original ou WebP para sites.',
        'Comprima e faça o download individual ou em ZIP.',
      ],
      faqs: [
        {
          q: 'Comprimir para 100 KB sempre diminui a resolução em pixels?',
          a: 'Não. Se apenas o ajuste de qualidade já deixar a imagem abaixo de 100 KB, a resolução original é preservada.',
        },
      ],
    },
    'compress-image-to-150kb': {
      label: '150 KB',
      title: 'Comprimir Imagem para 150 KB Online — Lojas Virtuais e Blogs',
      metaDescription:
        'Otimize fotos de produto e ilustrações de artigos abaixo de 150 KB no navegador com cores fiéis e carregamento veloz no 4G.',
      h1: 'Comprimir Imagem para 150 KB com Alta Fidelidade',
      directAnswer:
        'Em 150 KB, imagens de 1200 a 1600 px em WebP ou JPG preservam degradês suaves e detalhes de textura ideais para galerias de lojas e cabeçalhos editoriais.',
      idealUseCases: [
        'Galerias principais de produtos no WooCommerce e Shopify',
        'Imagens destacadas em artigos longos e tutoriais visuais',
        'Banners principais de e-mail marketing',
      ],
      recommendedDimensions: '1000×750 px a 1600×1066 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '76% – 88%',
      limitations:
        'Capturas em PNG com milhares de cores podem precisar de otimização de paleta ou conversão para WebP.',
      steps: [
        'Adicione suas imagens de produto ou postagem.',
        'Mantenha o alvo de 150 KB ativo.',
        'Clique em Comprimir tudo e confira os detalhes na prévia.',
        'Baixe os arquivos ou um pacote ZIP.',
      ],
      faqs: [
        {
          q: '150 KB é um bom tamanho para fotos de produto no Shopify?',
          a: 'Sim, mantém excelente definição em tecidos e acabamentos enquanto garante abertura rápida no 4G.',
        },
      ],
    },
    'compress-image-to-200kb': {
      label: '200 KB',
      title: 'Comprimir Imagem para 200 KB Grátis — Banners Full HD',
      metaDescription:
        'Reduza banners Full HD e fotos detalhadas abaixo de 200 KB no navegador sem uploads. Ideal para capas de site e portais.',
      h1: 'Comprimir Imagem para 200 KB Direto no Navegador',
      directAnswer:
        'O limite de 200 KB comporta banners Full HD (1920 px de largura) em WebP ou fotografias nítidas de 1400–1800 px em JPG com qualidade de 78% a 88%.',
      idealUseCases: [
        'Seções hero de página inicial e banners largos de landing pages',
        'Portais imobiliários, fiscais e de editais com limite de 200 KB',
        'Fotos de portfólio com rica variação tonal',
      ],
      recommendedDimensions: '1200×800 px a 1920×1080 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '78% – 88%',
      limitations:
        'Fotos noturnas com muito ruído ISO ou arquivos de 6000 px devem ficar limitados a 1920 px para aproveitar melhor os 200 KB.',
      steps: [
        'Carregue suas imagens grandes no compressor.',
        'Confirme o preajuste de 200 KB.',
        'Rode a compressão e verifique a economia exibida.',
        'Salve os arquivos localmente.',
      ],
      faqs: [
        {
          q: 'É possível baixar uma foto DSLR de 5 MB para 200 KB com nitidez?',
          a: 'Sim. Reduzir de 5000 px para ~1800 px a ~82% de qualidade gera uma imagem nítida abaixo de 200 KB.',
        },
      ],
    },
    'compress-image-to-300kb': {
      label: '300 KB',
      title: 'Comprimir Imagem para 300 KB Online — Infográficos e Carrosséis',
      metaDescription:
        'Comprima banners widescreen, infográficos complexos e fotos com zoom abaixo de 300 KB localmente com máxima clareza.',
      h1: 'Comprimir Imagem para 300 KB Preservando Detalhes',
      directAnswer:
        '300 KB preserva qualidade quase indistinguível da original para banners de 1920×1080 px, infográficos com texto e fotos de loja com zoom.',
      idealUseCases: [
        'Carrosséis em largura total para desktop e vitrines principais',
        'Fotos de moda e eletrônicos com lupa de ampliação',
        'Gráficos e infográficos detalhados com legendas finas',
      ],
      recommendedDimensions: '1600×1066 px a 2200×1466 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '82% – 91%',
      limitations:
        'Fotografias salvas como PNG sem perdas acima de 2000 px ainda precisam de WebP ou JPG para caber em 300 KB.',
      steps: [
        'Adicione seus banners ou infográficos à fila.',
        'Selecione o limite de 300 KB.',
        'Compare o antes e depois lado a lado.',
        'Faça o download das imagens otimizadas.',
      ],
      faqs: [
        {
          q: 'O PageSpeed Insights aceita imagens principais de 300 KB?',
          a: 'Em telas desktop grandes é comum usar 180–300 KB em WebP, embora manter abaixo de 200 KB acelere ainda mais no celular.',
        },
      ],
    },
    'compress-image-to-500kb': {
      label: '500 KB',
      title: 'Comprimir Imagem para 500 KB Grátis — Telas Retina e Anexos',
      metaDescription:
        'Reduza fotos de câmera de 4 MB–12 MB abaixo de 500 KB no navegador. Perfeito para anexos de e-mail, editais e telas Retina.',
      h1: 'Comprimir Imagem para 500 KB em Alta Resolução',
      directAnswer:
        'A meta de 500 KB reduz fotos pesadas de 5–10 MB mantendo 2000 a 2800 px de resolução e 85%–93% de qualidade visual praticamente intacta.',
      idealUseCases: [
        'Editais universitários, médicos e financeiros com teto de 500 KB',
        'Imagens de destaque em alta densidade Retina',
        'Envio de várias fotos nítidas por anexo de e-mail',
      ],
      recommendedDimensions: '1920×1080 px a 2800×1866 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '85% – 93%',
      limitations:
        'Arquivos que já medem menos de 500 KB não são reprocessados no modo "Abaixo do limite" para evitar perda desnecessária.',
      steps: [
        'Solte suas fotos de câmera ou documentos escaneados.',
        'Verifique a seleção de 500 KB.',
        'Execute o algoritmo iterativo no navegador.',
        'Baixe cada imagem ou todo o lote em ZIP.',
      ],
      faqs: [
        {
          q: 'Posso reduzir um JPEG de 5 MB para 500 KB sem alterar as dimensões?',
          a: 'Na maioria das vezes, sim: câmeras salvam em 98%–100%, e descer para ~85% costuma bastar para ficar abaixo de 500 KB.',
        },
      ],
    },
    'compress-image-to-1mb': {
      label: '1 MB',
      title: 'Comprimir Imagem para 1 MB Online Grátis — Fotos DSLR Pesadas',
      metaDescription:
        'Comprima fotos de 5 MB a 25 MB abaixo de 1 MB diretamente no navegador mantendo altíssima definição para impressão e portais.',
      h1: 'Comprimir Imagem para 1 MB Sem Perda Visível',
      directAnswer:
        'Comprimir uma foto DSLR de 5–20 MB para 1 MB (1.024 KB) gera economia superior a 80% preservando resolução quase integral para provas, portais e arquivo.',
      idealUseCases: [
        'Formulários de seguros, registros públicos e plataformas com limite de 1 MB',
        'Compartilhamento de ensaios fotográficos por e-mail',
        'Economia de armazenamento na nuvem sem perda perceptível',
      ],
      recommendedDimensions: '2500×1667 px a 4000×3000 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '88% – 95%',
      limitations:
        'Arquivos acima de 50 MB são bloqueados para proteger a memória do navegador; converta PNGs 4K para WebP ou JPG para grandes reduções.',
      steps: [
        'Arraste suas fotos originais de vários megabytes.',
        'Confirme a meta de 1 MB selecionada.',
        'Comprima e confira quantos megabytes foram economizados.',
        'Baixe individualmente ou em um arquivo ZIP.',
      ],
      faqs: [
        {
          q: '1 MB equivale a 1000 KB ou 1024 KB?',
          a: 'Em sistemas e navegadores, 1 MB equivale comumente a 1.024 KB (1.048.576 bytes). Se um site exigir 1.000.000 bytes exatos, digite 975 KB no campo personalizado.',
        },
      ],
    },
  },

  fr: {
    'compress-image-to-10kb': {
      label: '10 Ko',
      title: 'Compresser une image à 10 Ko en ligne — Signatures et icônes',
      metaDescription:
        'Réduisez une signature numérisée, un avatar ou une vignette sous 10 Ko localement dans votre navigateur sans aucun envoi serveur.',
      h1: 'Compresser une image à 10 Ko sans envoi serveur',
      directAnswer:
        'Un plafond de 10 Ko (10 240 octets) convient aux signatures détourées, tampons et micro-icônes entre 150×150 et 300×200 px en JPG ou WebP avec mise à l’échelle active.',
      idealUseCases: [
        'Signatures manuscrites pour formulaires administratifs ou bancaires stricts',
        'Mini-avatars de profil jusqu’à 180×180 pixels',
        'Icônes légères pour signatures d’e-mails HTML',
      ],
      recommendedDimensions: '150×150 px à 300×200 px',
      recommendedFormat: 'JPG ou WebP (évitez le PNG sans perte)',
      expectedQualityRange: '45 % – 70 % après réduction',
      limitations:
        'À ~10 240 octets maximum, toute photo haute définition impose la réduction graduelle des dimensions en pixels pour rester lisible.',
      steps: [
        'Rognez les marges blanches autour de la signature et déposez le fichier.',
        'Conservez le préréglage 10 Ko en mode « Sous la limite (≤) ».',
        'Choisissez JPG ou WebP si le fichier d’origine est un PNG lourd.',
        'Lancez la compression et vérifiez la netteté du tracé avant de télécharger.',
      ],
      faqs: [
        {
          q: 'Pourquoi une photo de 4 Mo ne peut-elle pas tenir dans 10 Ko en pleine taille ?',
          a: 'Les en-têtes et blocs JPEG d’une image 4000×3000 px dépassent 10 Ko même au réglage minimal. Réduire vers ~260 px préserve la lisibilité.',
        },
      ],
    },
    'compress-image-to-20kb': {
      label: '20 Ko',
      title: 'Compresser une image à 20 Ko — Photo d’identité et concours',
      metaDescription:
        'Réduisez vos photos d’identité, dossiers d’examen et portraits sous 20 Ko dans votre navigateur en toute confidentialité.',
      h1: 'Compresser une image à 20 Ko pour dossiers et démarches',
      directAnswer:
        'Compresser à 20 Ko permet d’obtenir un portrait d’identité net entre 200×250 et 420×320 px au format JPG pour les portails administratifs et universitaires.',
      idealUseCases: [
        'Dossiers d’inscription universitaire, bourses et concours limités à 20 Ko',
        'Badges internes et trombinoscopes d’entreprise',
        'Vignettes légères et icônes compactes d’interface',
      ],
      recommendedDimensions: '200×250 px à 420×320 px',
      recommendedFormat: 'JPG (standard des portails) ou WebP',
      expectedQualityRange: '55 % – 78 % en format portrait',
      limitations:
        'Un arrière-plan très chargé consomme des octets inutiles ; un fond uni clair concentre les 20 Ko sur les traits du visage.',
      steps: [
        'Importez votre photo portrait localement dans l’outil.',
        'Confirmez l’objectif 20 Ko et sélectionnez JPG si le portail refuse WebP.',
        'Laissez le redimensionnement progressif activé pour les clichés de smartphone.',
        'Contrôlez le rendu Avant/Après puis téléchargez le fichier.',
      ],
      faqs: [
        {
          q: 'Les portails administratifs acceptent-ils le format WebP à 20 Ko ?',
          a: 'La plupart exigent encore le format JPG/JPEG. Sélectionnez JPG comme format de sortie pour garantir la compatibilité.',
        },
      ],
    },
    'compress-image-to-30kb': {
      label: '30 Ko',
      title: 'Compresser une image à 30 Ko en ligne — Vérification KYC et visa',
      metaDescription:
        'Compressez vos images à 30 Ko maximum localement. Idéal pour contrôles d’identité KYC, visas, portraits d’auteurs et infolettres.',
      h1: 'Compresser une image à 30 Ko avec précision',
      directAnswer:
        'Un budget de 30 Ko produit des portraits nets de 300×400 à 550×400 px ou des vignettes d’e-mail parfaitement lisibles sans transfert serveur.',
      idealUseCases: [
        'Procédures de vérification d’identité KYC et formulaires de visa',
        'Portraits d’auteurs sur blogs, forums et annuaires',
        'Vignettes compactes de lettres d’information',
      ],
      recommendedDimensions: '300×300 px à 550×400 px',
      recommendedFormat: 'JPG ou WebP',
      expectedQualityRange: '60 % – 82 %',
      limitations:
        'Les captures d’écran contenant du petit texte deviennent floues si elles sont trop réduites ; recadrez la zone utile au préalable.',
      steps: [
        'Déposez votre image JPG, PNG ou WebP ci-dessus.',
        'Vérifiez que l’objectif 30 Ko est sélectionné.',
        'Lancez la recherche itérative de qualité et contrôlez la définition finale.',
        'Enregistrez l’image sur votre appareil.',
      ],
      faqs: [
        {
          q: 'Que faire si le fichier s’arrête à 32 Ko au lieu de 30 Ko ?',
          a: 'Gardez « Sous la limite (≤) » et le redimensionnement progressif cochés afin d’abaisser légèrement la définition si la qualité atteint son plancher.',
        },
      ],
    },
    'compress-image-to-50kb': {
      label: '50 Ko',
      title: 'Compresser une image à 50 Ko gratuit (JPG, PNG, WebP)',
      metaDescription:
        'Réduisez vos images JPG, PNG ou WebP à 50 Ko ou moins localement dans votre navigateur. Parfait pour CV, démarches et vignettes web.',
      h1: 'Compresser une image à 50 Ko sans perte inutile',
      directAnswer:
        'Pour atteindre 50 Ko proprement, l’outil associe un encodage JPG/WebP optimisé (68 %–85 %) à des dimensions adaptées autour de 500×500 à 800×600 px.',
      idealUseCases: [
        'Téléservices publics, bourses et candidatures plafonnés à 50 Ko',
        'Photos professionnelles pour CV et profils en ligne',
        'Vignettes rapides d’articles web sur mobile',
      ],
      recommendedDimensions: '500×500 px à 800×600 px',
      recommendedFormat: 'JPG (portails) ou WebP (web)',
      expectedQualityRange: '68 % – 85 %',
      limitations:
        'Une capture PNG 4K dépasse largement 50 Ko en compression sans perte ; basculez vers WebP ou JPG si la transparence n’est pas requise.',
      steps: [
        'Ajoutez une ou plusieurs images dans la file locale.',
        'Vérifiez le préréglage 50 Ko.',
        'Cliquez sur Compresser : jusqu’à 10 passes locales s’exécutent.',
        'Vérifiez l’aperçu comparatif et téléchargez en unité ou en ZIP.',
      ],
      faqs: [
        {
          q: 'Comment descendre à 50 Ko sans pixeliser une photo de téléphone ?',
          a: 'Mieux vaut passer de 4000 px à ~750 px à 78 % de qualité que d’écraser une image 4000 px à 10 %. Le moteur privilégie la netteté perçue.',
        },
      ],
    },
    'compress-image-to-75kb': {
      label: '75 Ko',
      title: 'Compresser une image à 75 Ko en ligne — Fiches produits nettes',
      metaDescription:
        'Allégez vos visuels e-commerce et vignettes de cartes web sous 75 Ko directement dans le navigateur avec bords nets.',
      h1: 'Compresser une image à 75 Ko pour e-commerce et cartes',
      directAnswer:
        'Le palier de 75 Ko offre un excellent équilibre pour des visuels de 640×480 à 1000×750 px en grilles produits, cartes d’articles et justificatifs numérisés.',
      idealUseCases: [
        'Vignettes de catalogues e-commerce et places de marché',
        'Cartes éditoriales comportant du texte ou des emballages',
        'Justificatifs numérisés avec cachets ou mentions fines',
      ],
      recommendedDimensions: '640×480 px à 1000×750 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '72 % – 86 %',
      limitations:
        'Les textures très denses (feuillage, textiles) gagnent à rester sous ~800 px de large pour préserver un rendu propre à 75 Ko.',
      steps: [
        'Déposez vos photos produits ou cartes dans l’atelier.',
        'Confirmez le choix de 75 Ko.',
        'Lancez la compression et inspectez les étiquettes ou contours.',
        'Téléchargez vos fichiers optimisés.',
      ],
      faqs: [
        {
          q: 'Pourquoi choisir 75 Ko plutôt que 50 Ko pour une vignette produit ?',
          a: 'Les 25 Ko supplémentaires éliminent nettement les artefacts autour des contrastes marqués, logos et emballages.',
        },
      ],
    },
    'compress-image-to-100kb': {
      label: '100 Ko',
      title: 'Compresser une image à 100 Ko gratuit — Référence Web & Portails',
      metaDescription:
        'Compressez vos images JPG, PNG et WebP sous 100 Ko dans votre navigateur. Le standard idéal pour Core Web Vitals et WordPress.',
      h1: 'Compresser une image à 100 Ko sans perte visible',
      directAnswer:
        '100 Ko constitue la référence du web performant : des photos de 1000 à 1400 px en WebP ou JPG (75 %–86 %) restent visuellement fidèles tout en se chargeant instantanément.',
      idealUseCases: [
        'Visuels d’articles WordPress et Shopify optimisés pour PageSpeed (LCP)',
        'Documents numérisés pour démarches plafonnées à 100 Ko',
        'Fiches catalogues responsives sur ordinateur et mobile',
      ],
      recommendedDimensions: '800×600 px à 1400×933 px',
      recommendedFormat: 'WebP (web) ou JPG (universel)',
      expectedQualityRange: '74 % – 86 %',
      limitations:
        'Si un portail contrôle strictement 100 000 octets décimaux plutôt que 102 400 octets, saisissez 97 Ko dans le champ personnalisé.',
      steps: [
        'Glissez vos images dans le compresseur local.',
        'Vérifiez que 100 Ko est sélectionné.',
        'Conservez le format d’origine ou choisissez WebP pour le web.',
        'Compressez et téléchargez à l’unité ou en archive ZIP.',
      ],
      faqs: [
        {
          q: 'La compression à 100 Ko réduit-elle toujours la résolution en pixels ?',
          a: 'Non. Si l’ajustement de qualité suffit déjà à passer sous 100 Ko, les dimensions exactes d’origine sont préservées.',
        },
      ],
    },
    'compress-image-to-150kb': {
      label: '150 Ko',
      title: 'Compresser une image à 150 Ko — Galeries Shopify et articles',
      metaDescription:
        'Optimisez photos de boutique et visuels d’articles sous 150 Ko localement. Dégradés naturels et affichage rapide sur réseau 4G.',
      h1: 'Compresser une image à 150 Ko pour boutique et blog',
      directAnswer:
        'À 150 Ko, des images de 1200 à 1600 px en WebP ou JPG conservent de riches nuances et textures adaptées aux galeries produits et en-têtes éditoriaux.',
      idealUseCases: [
        'Galeries principales WooCommerce et Shopify',
        'Visuels à la une et captures commentées d’articles techniques',
        'Bannières principales de lettres d’information',
      ],
      recommendedDimensions: '1000×750 px à 1600×1066 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '76 % – 88 %',
      limitations:
        'Les captures d’interface en PNG comportant des milliers de couleurs peuvent nécessiter une optimisation de palette ou un passage en WebP.',
      steps: [
        'Importez vos visuels produits ou éditoriaux.',
        'Conservez le seuil de 150 Ko.',
        'Cliquez sur Tout compresser et contrôlez la finesse du rendu.',
        'Téléchargez les fichiers ou un ZIP groupé.',
      ],
      faqs: [
        {
          q: '150 Ko est-il adapté aux photos principales d’une boutique en ligne ?',
          a: 'Oui, ce gabarit préserve la texture des matières (tissu, métal, étiquettes) tout en restant rapide sur connexion mobile.',
        },
      ],
    },
    'compress-image-to-200kb': {
      label: '200 Ko',
      title: 'Compresser une image à 200 Ko gratuit — Bannières Full HD',
      metaDescription:
        'Réduisez bannières Full HD et grandes photos sous 200 Ko dans votre navigateur sans envoi serveur.',
      h1: 'Compresser une image à 200 Ko localement en Full HD',
      directAnswer:
        'Le seuil de 200 Ko accueille aisément des bannières Full HD (1920 px) en WebP ou des photographies JPG détaillées de 1400–1800 px à 78 %–88 % de qualité.',
      idealUseCases: [
        'Bannières héro pleine largeur et pages de destination',
        'Portails immobiliers, fiscaux et dossiers limités à 200 Ko',
        'Visuels de portfolio à grande richesse colorimétrique',
      ],
      recommendedDimensions: '1200×800 px à 1920×1080 px',
      recommendedFormat: 'WebP ou JPG',
      expectedQualityRange: '78 % – 88 %',
      limitations:
        'Les clichés nocturnes très bruités ou exports de 6000 px gagnent à être plafonnés vers 1920 px de large pour rester sous 200 Ko.',
      steps: [
        'Sélectionnez une ou plusieurs grandes images.',
        'Vérifiez que l’option 200 Ko est active.',
        'Lancez le traitement local et consultez le gain en octets.',
        'Téléchargez le résultat final.',
      ],
      faqs: [
        {
          q: 'Peut-on réduire une photo reflex de 6 Mo à 200 Ko sans la dégrader ?',
          a: 'Oui. Ramener 6000 px vers ~1800 px autour de 82 % de qualité donne un résultat très net sous 200 Ko.',
        },
      ],
    },
    'compress-image-to-300kb': {
      label: '300 Ko',
      title: 'Compresser une image à 300 Ko — Infographies et carrousels HD',
      metaDescription:
        'Allégez bannières larges, infographies détaillées et visuels avec zoom sous 300 Ko dans votre navigateur.',
      h1: 'Compresser une image à 300 Ko tout en gardant le détail',
      directAnswer:
        'Compresser à 300 Ko conserve une qualité quasi identique à l’original pour les bannières 1920×1080 px, infographies denses et photos e-commerce zoomables.',
      idealUseCases: [
        'Carrousels pleine largeur sur ordinateur et visuels éditoriaux',
        'Photos produits avec loupe de zoom (mode, joaillerie, matériel)',
        'Infographies détaillées comportant de fines annotations',
      ],
      recommendedDimensions: '1600×1066 px à 2200×1466 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '82 % – 91 %',
      limitations:
        'Les photos enregistrées en PNG sans perte au-delà de 2000 px nécessitent un encodage WebP ou JPG pour passer sous 300 Ko.',
      steps: [
        'Ajoutez vos bannières ou infographies.',
        'Activez le palier de 300 Ko.',
        'Comparez côte à côte l’original et la version optimisée.',
        'Téléchargez les images finales.',
      ],
      faqs: [
        {
          q: '300 Ko convient-il encore pour les indicateurs Core Web Vitals ?',
          a: 'Pour une grande bannière d’ordinateur c’est courant, mais viser 150–200 Ko en WebP améliore encore la vitesse sur mobile.',
        },
      ],
    },
    'compress-image-to-500kb': {
      label: '500 Ko',
      title: 'Compresser une image à 500 Ko gratuit — Écrans Retina et e-mails',
      metaDescription:
        'Réduisez des photos de 4 à 12 Mo sous 500 Ko dans le navigateur tout en gardant une haute définition pour écrans Retina et pièces jointes.',
      h1: 'Compresser une image à 500 Ko en haute définition',
      directAnswer:
        'Le plafond de 500 Ko réduit de lourdes photos d’appareil (5–10 Mo) en conservant 2000 à 2800 px de résolution entre 85 % et 93 % de qualité visuelle.',
      idealUseCases: [
        'Dossiers universitaires, médicaux et appels à projets limités à 500 Ko',
        'Fonds visuels haute densité pour écrans Retina',
        'Envoi de séries photo nettes en pièce jointe par e-mail',
      ],
      recommendedDimensions: '1920×1080 px à 2800×1866 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '85 % – 93 %',
      limitations:
        'Les fichiers pesant déjà moins de 500 Ko restent intacts en mode « Sous la limite » afin d’éviter tout réencodage inutile.',
      steps: [
        'Déposez vos clichés lourds ou scans haute définition.',
        'Vérifiez que l’objectif 500 Ko est coché.',
        'Lancez l’optimisation locale.',
        'Enregistrez chaque fichier ou exportez en ZIP.',
      ],
      faqs: [
        {
          q: 'Peut-on ramener un JPEG de 5 Mo à 500 Ko sans changer ses dimensions ?',
          a: 'Souvent oui : les appareils exportent à 98 %–100 %, et passer vers ~85 % suffit fréquemment à descendre sous 500 Ko.',
        },
      ],
    },
    'compress-image-to-1mb': {
      label: '1 Mo',
      title: 'Compresser une image à 1 Mo gratuit — Alléger les photos reflex',
      metaDescription:
        'Réduisez des photos de 5 à 25 Mo sous 1 Mo dans votre navigateur en conservant une définition quasi intacte.',
      h1: 'Compresser une image à 1 Mo sans perte visible',
      directAnswer:
        'Compresser une photo reflex ou smartphone de 5–20 Mo à 1 Mo (1 024 Ko) procure plus de 80 % d’allègement tout en gardant une très haute définition pour l’impression et l’archivage.',
      idealUseCases: [
        'Formulaires d’assurance, démarches officielles et plateformes limitées à 1 Mo',
        'Envoi de galeries haute résolution par messagerie',
        'Archivage photo allégé pour économiser l’espace cloud',
      ],
      recommendedDimensions: '2500×1667 px à 4000×3000 px',
      recommendedFormat: 'JPG, WebP ou PNG',
      expectedQualityRange: '88 % – 95 %',
      limitations:
        'Pour protéger la mémoire du navigateur, la limite par fichier entrant est fixée à 50 Mo ; convertissez les PNG 4K en WebP ou JPG.',
      steps: [
        'Déposez vos photos originales de plusieurs mégaoctets.',
        'Confirmez le préréglage 1 Mo.',
        'Compressez et vérifiez l’espace économisé en mégaoctets.',
        'Téléchargez à l’unité ou en archive ZIP.',
      ],
      faqs: [
        {
          q: '1 Mo correspond-il à 1 000 Ko ou à 1 024 Ko ?',
          a: 'En informatique, 1 Mo équivaut généralement à 1 024 Ko (1 048 576 octets). Pour une limite stricte à 1 000 000 octets décimaux, saisissez 975 Ko.',
        },
      ],
    },
  },

  de: {
    'compress-image-to-10kb': {
      label: '10 KB',
      title: 'Bild auf 10 KB komprimieren – Kostenlos für Signaturen & Icons',
      metaDescription:
        'Verkleinern Sie gescannte Unterschriften, Stempel und Mini-Icons lokal im Browser unter 10 KB ohne Upload auf fremde Server.',
      h1: 'Bild auf 10 KB im Browser komprimieren',
      directAnswer:
        'Ein 10-KB-Limit (10.240 Bytes) eignet sich am besten für zugeschnittene Unterschriften, kleine Siegel und Icons mit 150×150 bis 300×200 px in JPG oder WebP inklusive automatischer Skalierung.',
      idealUseCases: [
        'Gescannte Unterschriften für Bank-, Versicherungs- und Behördenformulare',
        'Sehr kleine Profil-Avatare bis 180×180 Pixel',
        'Kompakte HTML-E-Mail-Icons und kleine Badges',
      ],
      recommendedDimensions: '150×150 px bis 300×200 px',
      recommendedFormat: 'JPG oder WebP (verlustfreies PNG für Fotos meiden)',
      expectedQualityRange: '45% – 70% nach Skalierung',
      limitations:
        'Bei rund 10.240 Bytes Gesamtbudget müssen große Kamerabilder stufenweise herunterskaliert werden, damit Linien sauber bleiben.',
      steps: [
        'Schneiden Sie weiße Ränder um die Signatur zu und laden Sie die Datei lokal.',
        'Lassen Sie 10 KB im Modus „Unter Limit (≤)“ aktiv.',
        'Wählen Sie JPG oder WebP, falls die Quelle ein großes PNG ist.',
        'Komprimieren, Lesbarkeit prüfen und direkt herunterladen.',
      ],
      faqs: [
        {
          q: 'Warum passt ein 4-MB-Handyfoto nicht in voller Größe in 10 KB?',
          a: 'Bereits Header und Blocktabellen eines 4000×3000-px-Bildes überschreiten 10 KB bei niedrigster Qualität. Eine Skalierung auf ~260 px hält Konturen scharf.',
        },
      ],
    },
    'compress-image-to-20kb': {
      label: '20 KB',
      title: 'Bild auf 20 KB komprimieren – Passfotos & Bewerbungsportale',
      metaDescription:
        'Reduzieren Sie Bewerbungsfotos und Ausweisporträts direkt im Browser auf unter 20 KB – ideal für Formulare mit strengem Upload-Limit.',
      h1: 'Bild auf 20 KB verkleinern ohne Server-Upload',
      directAnswer:
        'Mit 20 KB lassen sich klare Pass- und Bewerbungsfotos zwischen 200×250 und 420×320 px als JPG lokal speichern, sodass Gesichtsmerkmale sauber erkennbar bleiben.',
      idealUseCases: [
        'Hochschul-, Stipendien- und Behördenportale mit 20-KB-Grenze',
        'Ausweis-Miniaturen und Mitarbeiterverzeichnisse',
        'Schlanke Profil-Thumbnails und UI-Grafiken',
      ],
      recommendedDimensions: '200×250 px bis 420×320 px',
      recommendedFormat: 'JPG (Portal-Standard) oder WebP',
      expectedQualityRange: '55% – 78% bei Passbildgröße',
      limitations:
        'Unruhige Hintergründe kosten unnötige Bytes; ein heller, ruhiger Hintergrund reserviert mehr Datenrate für das Gesicht.',
      steps: [
        'Ziehen Sie Ihr Porträt oder Dokument in das lokale Werkzeug.',
        'Bestätigen Sie 20 KB und lassen Sie JPG aktiv, falls das Portal kein WebP akzeptiert.',
        'Belassen Sie die intelligente Skalierung für große Fotos aktiv.',
        'Prüfen Sie die Vorher/Nachher-Ansicht und laden Sie das Bild herunter.',
      ],
      faqs: [
        {
          q: 'Akzeptieren Behördenportale WebP bei einem 20-KB-Upload?',
          a: 'Viele Prüfportale verlangen weiterhin JPG/JPEG. Wählen Sie bei Bedarf JPG als Ausgabeformat.',
        },
      ],
    },
    'compress-image-to-30kb': {
      label: '30 KB',
      title: 'Bild auf 30 KB komprimieren – KYC-Prüfung & Visumsanträge',
      metaDescription:
        'Komprimieren Sie Bilder lokal unter 30 KB. Ausgewogene Schärfe für KYC-Verifizierung, Visaportal-Uploads und Autorenfotos.',
      h1: 'Bild auf 30 KB präzise verkleinern',
      directAnswer:
        'Ein Budget von 30 KB liefert saubere Porträts in 300×400 bis 550×400 px sowie kompakte Newsletter-Vorschaubilder ohne Qualitätsverlust durch Übertragung.',
      idealUseCases: [
        'KYC-Identitätsprüfungen und digitale Visumsanträge',
        'Autoren-Avatare in Blogs, Foren und Lernplattformen',
        'Leichte Newsletter-Grafiken',
      ],
      recommendedDimensions: '300×300 px bis 550×400 px',
      recommendedFormat: 'JPG oder WebP',
      expectedQualityRange: '60% – 82%',
      limitations:
        'Große Screenshots mit sehr kleiner Schrift verschwimmen bei starker Skalierung; schneiden Sie zuerst den relevanten Bereich aus.',
      steps: [
        'Fügen Sie Ihre JPG-, PNG- oder WebP-Datei hinzu.',
        'Wählen Sie das Preset 30 KB.',
        'Starten Sie die iterative Qualitätssuche und prüfen Sie die Endmaße.',
        'Laden Sie die komprimierte Datei herunter.',
      ],
      faqs: [
        {
          q: 'Was tun, wenn das Ergebnis bei 32 KB statt 30 KB stoppt?',
          a: 'Halten Sie „Unter Limit (≤)“ und die stufenweise Skalierung aktiviert, damit ein kleiner Auflösungsschritt unter 30 KB führt.',
        },
      ],
    },
    'compress-image-to-50kb': {
      label: '50 KB',
      title: 'Bild auf 50 KB komprimieren kostenlos (JPG, PNG, WebP)',
      metaDescription:
        'Verkleinern Sie JPG, PNG oder WebP lokal im Browser auf unter 50 KB. Ideal für Lebenslauf, Visum und schnelle Web-Thumbnails.',
      h1: 'Bild auf 50 KB ohne Upload komprimieren',
      directAnswer:
        'Für scharfe 50-KB-Bilder kombiniert die Engine iterative JPG-/WebP-Optimierung (68%–85%) mit passenden Abmessungen von 500×500 bis 800×600 px.',
      idealUseCases: [
        'Einwanderungs-, Stipendien- und Bewerbungsformulare mit 50-KB-Deckel',
        'Bewerbungsfotos im Lebenslauf und schlanke Mitarbeiterkarten',
        'Schnelle mobile Blog-Vorschaubilder',
      ],
      recommendedDimensions: '500×500 px bis 800×600 px',
      recommendedFormat: 'JPG (Portale) oder WebP (Websites)',
      expectedQualityRange: '68% – 85%',
      limitations:
        'Verlustfreie 4K-PNG-Screenshots überschreiten 50 KB deutlich; konvertieren Sie zu WebP oder JPG, wenn keine exakte Transparenz nötig ist.',
      steps: [
        'Ziehen Sie ein oder mehrere Bilder in den Arbeitsbereich.',
        'Prüfen Sie die Vorgabe 50 KB.',
        'Starten Sie die bis zu 10 lokalen Optimierungsdurchläufe.',
        'Vergleichen Sie Vorher/Nachher und speichern Sie einzeln oder als ZIP.',
      ],
      faqs: [
        {
          q: 'Wie schaffe ich 50 KB bei einem Kamerafoto ohne Blockartefakte?',
          a: 'Besser 4000 px auf ~750 px bei 78% Qualität verkleinern statt 4000 px auf 10% Qualität zu drücken.',
        },
      ],
    },
    'compress-image-to-75kb': {
      label: '75 KB',
      title: 'Bild auf 75 KB komprimieren – Scharfe Shop-Kacheln & Cards',
      metaDescription:
        'Optimieren Sie Produktkacheln und Web-Vorschaubilder direkt im Browser auf unter 75 KB bei klaren Kanten und Texturen.',
      h1: 'Bild auf 75 KB für Shops und Web-Cards verkleinern',
      directAnswer:
        'Mit 75 KB entstehen kontrastreiche Bilder in 640×480 bis 1000×750 px für Online-Shop-Übersichten, Blog-Cards und mehrseitige Antragsanhänge.',
      idealUseCases: [
        'Produktübersichten und Marktplatz-Kacheln im E-Commerce',
        'Blog-Karten mit Produktetiketten oder Textüberlagerung',
        'Lesbare Dokumentenscans für Upload-Masken',
      ],
      recommendedDimensions: '640×480 px bis 1000×750 px',
      recommendedFormat: 'WebP oder JPG',
      expectedQualityRange: '72% – 86%',
      limitations:
        'Sehr feine Muster (Stoffe, Laub) bleiben bei ca. 750 px Breite unter 75 KB deutlich ruhiger und sauberer.',
      steps: [
        'Laden Sie Ihre Produktbilder lokal in das Tool.',
        'Stellen Sie sicher, dass 75 KB gewählt ist.',
        'Starten Sie den Vorgang und kontrollieren Sie Etiketten in der Vorschau.',
        'Laden Sie Ihre optimierten Dateien herunter.',
      ],
      faqs: [
        {
          q: 'Welchen Vorteil haben 75 KB gegenüber 50 KB bei Vorschaubildern?',
          a: 'Die zusätzlichen 25 KB reduzieren Kompressionssäume rund um Schriften, Verpackungen und starke Kontraste spürbar.',
        },
      ],
    },
    'compress-image-to-100kb': {
      label: '100 KB',
      title: 'Bild auf 100 KB komprimieren kostenlos – Web- & SEO-Standard',
      metaDescription:
        'Komprimieren Sie JPG, PNG und WebP lokal im Browser auf unter 100 KB. Ideal für Core Web Vitals, WordPress und Formulare.',
      h1: 'Bild auf 100 KB ohne sichtbaren Qualitätsverlust',
      directAnswer:
        '100 KB ist der Richtwert für schnelle Websites: Fotos von 1000 bis 1400 px Breite sehen in WebP oder JPG bei 75%–86% praktisch wie das Original aus.',
      idealUseCases: [
        'WordPress-, Shopify- und Redaktionsbilder für bessere Ladezeiten (LCP)',
        'Offizielle Formulare und PDF-Begleitscans mit 100-KB-Obergrenze',
        'Produktkarten und responsive Inhaltsbilder',
      ],
      recommendedDimensions: '800×600 px bis 1400×933 px',
      recommendedFormat: 'WebP (Web) oder JPG (universal)',
      expectedQualityRange: '74% – 86%',
      limitations:
        'Prüft ein Portal dezimale 100.000 Bytes statt binärer 102.400 Bytes, tragen Sie einfach 97 KB in das Wunschfeld ein.',
      steps: [
        'Ziehen Sie Ihre Bilder in das Upload-Feld.',
        'Bestätigen Sie die Vorgabe 100 KB.',
        'Behalten Sie das Originalformat bei oder wählen Sie WebP für Websites.',
        'Komprimieren und als Einzeldatei oder ZIP exportieren.',
      ],
      faqs: [
        {
          q: 'Verringert die 100-KB-Komprimierung immer die Pixelauflösung?',
          a: 'Nein. Reicht bereits die Anpassung der JPEG- oder WebP-Qualität, bleiben Ihre exakten Pixelmaße unverändert.',
        },
      ],
    },
    'compress-image-to-150kb': {
      label: '150 KB',
      title: 'Bild auf 150 KB komprimieren – Shopify, WooCommerce & Artikel',
      metaDescription:
        'Optimieren Sie Shop-Produktfotos und Beitragsgrafiken im Browser auf unter 150 KB mit feinen Farbverläufen und schnellem 4G-Aufbau.',
      h1: 'Bild auf 150 KB präzise für Web & Shop verkleinern',
      directAnswer:
        'Bei 150 KB bewahren 1200 bis 1600 px breite WebP- und JPG-Bilder natürliche Hauttöne und feine Materialstrukturen für E-Commerce-Galerien.',
      idealUseCases: [
        'Hauptgalerien in Shopify und WooCommerce',
        'Beitragsbilder und detaillierte Erklär-Screenshots in Fachartikeln',
        'Header-Grafiken für E-Mail-Newsletter',
      ],
      recommendedDimensions: '1000×750 px bis 1600×1066 px',
      recommendedFormat: 'WebP oder JPG',
      expectedQualityRange: '76% – 88%',
      limitations:
        'Farbenreiche PNG-Screenshots profitieren stark von der optionalen Paletten-Optimierung oder Konvertierung zu WebP.',
      steps: [
        'Fügen Sie Produktfotos oder Artikelbilder hinzu.',
        'Lassen Sie 150 KB aktiviert.',
        'Klicken Sie auf Alle komprimieren und prüfen Sie Texturen.',
        'Laden Sie die Dateien oder das ZIP-Archiv herunter.',
      ],
      faqs: [
        {
          q: 'Sind 150 KB optimal für Shop-Produktbilder?',
          a: 'Ja, im Bereich 100–150 KB wirken Stoffe, Metalle und Etiketten scharf, während Produktseiten im Mobilfunk schnell laden.',
        },
      ],
    },
    'compress-image-to-200kb': {
      label: '200 KB',
      title: 'Bild auf 200 KB komprimieren kostenlos – Full-HD-Banner',
      metaDescription:
        'Verkleinern Sie Full-HD-Banner und große Fotos lokal im Browser auf unter 200 KB – ideal für Hero-Bilder und Behördenportale.',
      h1: 'Bild auf 200 KB im Browser komprimieren',
      directAnswer:
        'Ein Budget von 200 KB trägt Full-HD-Banner (1920 px Breite) als WebP oder detailreiche JPG-Fotografien mit 1400–1800 px bei 78%–88% Qualität.',
      idealUseCases: [
        'Hero-Banner und Startseiten-Visuals auf Unternehmenswebsites',
        'Steuer-, Immobilien- und Antragsportale mit 200-KB-Grenze',
        'Portfolio-Fotografien mit weichen Farbverläufen',
      ],
      recommendedDimensions: '1200×800 px bis 1920×1080 px',
      recommendedFormat: 'WebP oder JPG',
      expectedQualityRange: '78% – 88%',
      limitations:
        'Stark verrauschte Nachtaufnahmen oder 6000-px-Exporte sollten auf maximal 1920 px begrenzt werden, um unter 200 KB brillant zu wirken.',
      steps: [
        'Wählen Sie eine oder mehrere große Bilddateien.',
        'Bestätigen Sie das Preset 200 KB.',
        'Führen Sie die lokale Komprimierung aus und prüfen Sie die Ersparnis.',
        'Speichern Sie Ihre Ergebnisse.',
      ],
      faqs: [
        {
          q: 'Lässt sich ein 6-MB-DSLR-Foto sauber auf 200 KB reduzieren?',
          a: 'Ja. Durch Skalierung auf ~1800 px Breite und ~82% Qualität entsteht eine gestochen scharfe Datei unter 200 KB.',
        },
      ],
    },
    'compress-image-to-300kb': {
      label: '300 KB',
      title: 'Bild auf 300 KB komprimieren – Infografiken & Zoom-Ansichten',
      metaDescription:
        'Reduzieren Sie breite Desktop-Banner, Infografiken und zoombare Shop-Fotos lokal im Browser unter 300 KB.',
      h1: 'Bild auf 300 KB mit voller Detailtreue verkleinern',
      directAnswer:
        '300 KB liefert nahezu verlustfreie Anmutung für 1920×1080-HD-Banner, komplexe Infografiken mit feiner Beschriftung und Zoom-Ansichten im Handel.',
      idealUseCases: [
        'Desktop-Karussells über die volle Seitenbreite',
        'Zoomfähige Produktansichten für Mode und Technik',
        'Komplexe Diagramme und Infografiken',
      ],
      recommendedDimensions: '1600×1066 px bis 2200×1466 px',
      recommendedFormat: 'JPG, WebP oder PNG',
      expectedQualityRange: '82% – 91%',
      limitations:
        'Verlustfreie PNG-Fotos über 2000 px Breite benötigen für 300 KB meist eine Umwandlung in WebP oder JPG.',
      steps: [
        'Laden Sie Banner oder Infografiken hoch.',
        'Wählen Sie das Ziel 300 KB.',
        'Prüfen Sie feine Schriften im direkten Bildvergleich.',
        'Laden Sie die optimierten Dateien herunter.',
      ],
      faqs: [
        {
          q: 'Sind 300 KB für Hero-Bilder mit PageSpeed vereinbar?',
          a: 'Für große Desktop-Hero-Grafiken ist das üblich; für Smartphones beschleunigen 150–200 KB in WebP den Seitenaufbau zusätzlich.',
        },
      ],
    },
    'compress-image-to-500kb': {
      label: '500 KB',
      title: 'Bild auf 500 KB komprimieren kostenlos – Retina & E-Mail',
      metaDescription:
        'Schrumpfen Sie 4–12-MB-Fotos direkt im Browser auf unter 500 KB für Hochschulportale, E-Mail-Anhänge und Retina-Displays.',
      h1: 'Bild auf 500 KB in hoher Auflösung komprimieren',
      directAnswer:
        'Die 500-KB-Grenze verkleinert große Kamerabilder (5–10 MB) bei 2000 bis 2800 px Auflösung und 85%–93% Qualität ohne erkennbare Unterschiede.',
      idealUseCases: [
        'Universitäts-, Förder- und Gesundheitsportale mit 500-KB-Limit',
        'Hochauflösende Retina-Hintergründe auf Desktop-Monitoren',
        'Mehrere detailreiche Fotos per E-Mail versenden',
      ],
      recommendedDimensions: '1920×1080 px bis 2800×1866 px',
      recommendedFormat: 'JPG, WebP oder PNG',
      expectedQualityRange: '85% – 93%',
      limitations:
        'Dateien, die bereits kleiner als 500 KB sind, bleiben im Modus „Unter Limit“ unangetastet.',
      steps: [
        'Ziehen Sie Ihre hochauflösenden Fotos in das Fenster.',
        'Bestätigen Sie 500 KB als Zielgröße.',
        'Starten Sie die lokale Optimierung.',
        'Laden Sie einzelne Bilder oder ein ZIP-Paket herunter.',
      ],
      faqs: [
        {
          q: 'Kann ein 5-MB-JPEG ohne Größenänderung unter 500 KB fallen?',
          a: 'Oft ja: Kameras speichern mit 98%–100% Qualität, sodass eine Absenkung auf ~85% bereits ohne Pixelverlust ausreicht.',
        },
      ],
    },
    'compress-image-to-1mb': {
      label: '1 MB',
      title: 'Bild auf 1 MB komprimieren kostenlos – Große DSLR-Fotos',
      metaDescription:
        'Komprimieren Sie schwere 5–25-MB-Fotos im Browser auf unter 1 MB bei nahezu originaler Auflösung für Druckabzüge und Archive.',
      h1: 'Bild auf 1 MB ohne sichtbaren Qualitätsverlust',
      directAnswer:
        'Das Komprimieren von 5–20-MB-Kamerafotos auf 1 MB (1.024 KB) spart über 80% Speicherplatz und erhält volle Detailtiefe für Portale, E-Mail und Archiv.',
      idealUseCases: [
        'Behörden-, Versicherungs- und Marktplatzformulare mit 1-MB-Grenze',
        'Versand ganzer Fotostrecken per E-Mail',
        'Platzsparendes Cloud-Archiv ohne sichtbare Abstriche',
      ],
      recommendedDimensions: '2500×1667 px bis 4000×3000 px',
      recommendedFormat: 'JPG, WebP oder PNG',
      expectedQualityRange: '88% – 95%',
      limitations:
        'Zum Schutz des Browser-Speichers gilt pro Eingabedatei ein Limit von 50 MB; 4K-PNGs sollten als WebP oder JPG exportiert werden.',
      steps: [
        'Laden Sie Ihre Originalfotos mit mehreren Megabyte.',
        'Prüfen Sie die Vorgabe 1 MB.',
        'Klicken Sie auf Bild komprimieren und sehen Sie die Megabyte-Ersparnis.',
        'Laden Sie einzeln oder gebündelt als ZIP herunter.',
      ],
      faqs: [
        {
          q: 'Entspricht 1 MB genau 1.000 KB oder 1.024 KB?',
          a: 'Betriebssysteme rechnen üblicherweise binär mit 1.024 KB (1.048.576 Bytes). Verlangt ein Formular strikte 1.000.000 Bytes, geben Sie 975 KB ein.',
        },
      ],
    },
  },
};
