import type { TargetSizeProfile } from '../data/targetSizes';
import { getSizeKeywordVariants } from './localeKeywords';

export type MilestoneOverride = Omit<TargetSizeProfile, 'slug' | 'kb'>;

interface IdHiSeed {
  kb: number;
  slug: string;
  label: string;
  dims: string;
  qualityRangeId: string;
  qualityRangeHi: string;
  bytesId: string;
  bytesHi: string;
  id: {
    metaTail: string;
    directContext: string;
    whatPara1: string;
    whatPara2: string;
    formatRec: string;
    limitations: string;
    useCases: [string, string, string, string];
    situations: [{ title: string; detail: string }, { title: string; detail: string }, { title: string; detail: string }];
    stepsTail: [string, string, string];
    tips: [string, string, string];
    tableRows: [[string, string, string], [string, string, string], [string, string, string]];
    extraFaqQ: string;
    extraFaqA: string;
  };
  hi: {
    metaTail: string;
    directContext: string;
    whatPara1: string;
    whatPara2: string;
    formatRec: string;
    limitations: string;
    useCases: [string, string, string, string];
    situations: [{ title: string; detail: string }, { title: string; detail: string }, { title: string; detail: string }];
    stepsTail: [string, string, string];
    tips: [string, string, string];
    tableRows: [[string, string, string], [string, string, string], [string, string, string]];
    extraFaqQ: string;
    extraFaqA: string;
  };
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const WAVE_L1_ID_HI_SEEDS: IdHiSeed[] = [
  {
    kb: 10,
    slug: 'compress-image-to-10kb',
    label: '10 KB',
    dims: '150×150 px – 300×200 px',
    qualityRangeId: '48% – 72% setelah skala',
    qualityRangeHi: '48% – 72% (स्केलिंग के बाद)',
    bytesId: '10.240 byte biner',
    bytesHi: '10,240 बाइनरी बाइट्स',
    id: {
      metaTail: 'Cocok untuk tanda tangan dan stempel privat.',
      directContext: 'potong tepi kertas putih di sekeliling subjek, aktifkan penskalaan dimensi pintar, dan simpan sebagai JPG atau WebP selebar 180–300 piksel.',
      whatPara1: 'Sepuluh kilobyte setara dengan tepat 10.240 byte biner. Pada file gambar apa pun, sekitar 400 hingga 900 byte sudah dipakai header wadah dan tabel kuantisasi, sehingga tersisa kira-kira 9.300 byte untuk detail piksel.',
      whatPara2: 'Foto kamera 12 megapiksel menyimpan lebih dari 36 juta byte mentah; memasukkannya ke 10 KB pada resolusi 4K mustahil tanpa mengecilkan dimensi. Penurunan piksel bertahap dipadukan pencarian biner menjaga goresan tanda tangan tetap tajam.',
      formatRec: 'JPG untuk portal resmi; WebP untuk avatar web',
      limitations: 'Foto pemandangan ramai atau halaman penuh teks kecil kehilangan keterbacaan di 10 KB. Jika portal menerima hingga 20 KB, pilih 20 KB untuk kejernihan ganda.',
      useCases: [
        'Scan tanda tangan tinta hitam/biru untuk formulir perbankan & pajak',
        'Avatar mikro profil karyawan atau forum berukuran ringkas',
        'Stempel monokrom, QR kecil, dan lencana tanda tangan email HTML',
        'Ikon sederhana pada antarmuka web ringan',
      ],
      situations: [
        {
          title: 'Kolom tanda tangan formulir ketat',
          detail: 'Banyak portal beasiswa dan layanan keuangan membatasi unggahan tanda tangan di 10 KB–20 KB. Memotong margin kosong memfokuskan byte pada garis tinta.',
        },
        {
          title: 'Avatar mini di forum dan direktori',
          detail: 'Saat kotak foto hanya tampil 96×96 hingga 160×160 px, gambar WebP 10 KB tampil tajam tanpa membuang kuota.',
        },
        {
          title: 'Lencana kecil tanda tangan email',
          detail: 'Menjaga email bisnis tetap ringan ketika dibuka lewat jaringan seluler lambat.',
        },
      ],
      stepsTail: [
        'Potong pinggiran putih berlebih di sekitar tanda tangan atau ikon sebelum memuat file.',
        'Ubah Format Output dari PNG ke JPG untuk portal resmi atau WebP untuk web.',
        'Periksa ketajaman goresan pada penggeser Sebelum/Sesudah lalu unduh hasilnya.',
      ],
      tips: [
        'Pangkas agresif: membuang 40% kertas putih kosong melipatgandakan detail pada tinta tanda tangan.',
        'Ubah foto PNG menjadi JPG atau WebP karena PNG lossless tidak mampu menyusutkan gradien ke 10 KB.',
        'Tingkatkan kontras sedikit pada kertas tanda tangan sebelum mengompres.',
      ],
      tableRows: [
        ['Tanda tangan terpotong', '260 – 340 px lebar', 'JPG 7–9 KB; WebP 5–8 KB'],
        ['Avatar mikro wajah', '160 – 220 px lebar', 'JPG 8–10 KB; WebP 6–9 KB'],
        ['Stempel atau lencana', '180 – 240 px lebar', 'JPG 7–10 KB; WebP 4–7 KB'],
      ],
      extraFaqQ: 'Apa yang sebaiknya dipilih jika formulir membolehkan 10 KB hingga 20 KB?',
      extraFaqA: 'Pilih 20 KB bila diizinkan; kapasitas ganda sangat mengurangi kotak kasar di sekitar mata dan huruf tipis.',
    },
    hi: {
      metaTail: 'हस्ताक्षर और छोटे आइकन बिना अपलोड किए सेट करें।',
      directContext: 'हस्ताक्षर या स्टैम्प के चारों ओर खाली सफेद किनारा काटें, स्मार्ट स्केलिंग चालू रखें और 180–300 पिक्सल चौड़ाई पर JPG या WebP में सेव करें।',
      whatPara1: 'दस किलोबाइट का अर्थ ठीक 10,240 बाइनरी बाइट्स होता है। किसी भी इमेज फाइल में लगभग 400 से 900 बाइट्स तो हेडर और क्वांटाइज़ेशन टेबल में खर्च हो जाते हैं, जिससे असली पिक्सल के लिए ~9,300 बाइट्स बचते हैं।',
      whatPara2: '12MP फोन कैमरा फोटो में करोड़ों बाइट्स डेटा होता है; इसलिए 4K रिज़ॉल्यूशन में 10 KB पाना भौतिक रूप से संभव नहीं। पिक्सल स्केलिंग व बाइनरी सर्च से हस्ताक्षर और छोटे आइकन स्पष्ट रहते हैं।',
      formatRec: 'फॉर्म पोर्टल के लिए JPG; वेब आइकन के लिए WebP',
      limitations: 'भीड़भाड़ वाले दृश्य या पूरे पेज के छोटे अक्षर 10 KB में धुंधले हो सकते हैं। यदि पोर्टल 20 KB स्वीकार करे तो 20 KB चुनें।',
      useCases: [
        'बैंक, सरकारी और परीक्षा पोर्टल के लिए स्कैन किए गए हस्ताक्षर',
        'छोटे प्रोफ़ाइल आइकन और आईडी थंबनेल',
        'मोनोक्रोम मुहर, स्टैम्प और छोटे QR कोड',
        'HTML ईमेल सिग्नेचर बैज',
      ],
      situations: [
        {
          title: 'परीक्षा व बैंक फॉर्म में सिग्नेचर अपलोड',
          detail: 'कई प्रतियोगी परीक्षा और स्कॉलरशिप पोर्टल साइन की सीमा 10 KB–20 KB रखते हैं; खाली कागज़ क्रॉप करने पर स्याही बेहद साफ आती है।',
        },
        {
          title: 'छोटे प्रोफ़ाइल अवतार',
          detail: '96×96 या 160×160 पिक्सल स्लॉट में 10 KB WebP तस्वीर तेज़ी से लोड होती है।',
        },
        {
          title: 'हल्के ईमेल बैज',
          detail: 'धीमे मोबाइल नेटवर्क पर भी तुरंत खुलने वाले छोटे लोगो तैयार करता है।',
        },
      ],
      stepsTail: [
        'फाइल डालने से पहले हस्ताक्षर या लोगो के आसपास का खाली सफेद भाग क्रॉप करें।',
        'फॉर्म के लिए आउटपुट फॉर्मेट PNG से JPG या वेब के लिए WebP चुनें।',
        'Before/After स्लाइडर में लिखावट जांचें और डाउनलोड करें।',
      ],
      tips: [
        '40% खाली कागज़ पहले ही क्रॉप कर देने से हस्ताक्षर की स्पष्टता दोगुनी हो जाती है।',
        'PNG फोटो को JPG या WebP में बदलें क्योंकि लॉसलेस PNG 10 KB तक आसानी से नहीं घटता।',
        'हल्के पेन से बने साइन का कॉन्ट्रास्ट हल्का बढ़ाकर कंप्रेस करें।',
      ],
      tableRows: [
        ['क्रॉप किए गए हस्ताक्षर', '260 – 340 px चौड़ाई', 'JPG 7–9 KB; WebP 5–8 KB'],
        ['छोटा पासपोर्ट आइकन', '160 – 220 px चौड़ाई', 'JPG 8–10 KB; WebP 6–9 KB'],
        ['साधारण मुहर या बैज', '180 – 240 px चौड़ाई', 'JPG 7–10 KB; WebP 4–7 KB'],
      ],
      extraFaqQ: 'यदि फॉर्म 10 KB से 20 KB के बीच साइज मांगे तो क्या चुनना चाहिए?',
      extraFaqA: 'जब पोर्टल 20 KB तक अनुमति दे तो 20 KB चुनें; दोगुनी क्षमता से आंखों और बारीक अक्षरों की स्पष्टता काफी बेहतर रहती है।',
    },
  },
  {
    kb: 20,
    slug: 'compress-image-to-20kb',
    label: '20 KB',
    dims: '220×280 px – 420×320 px',
    qualityRangeId: '56% – 78% setelah skala',
    qualityRangeHi: '56% – 78% (स्केलिंग के बाद)',
    bytesId: '20.480 byte biner',
    bytesHi: '20,480 बाइनरी बाइट्स',
    id: {
      metaTail: 'Pas untuk pasfoto CPNS, beasiswa, dan ujian.',
      directContext: 'gunakan format JPG atau WebP berukuran 220×280 hingga 420×320 px sambil mengaktifkan penskalaan dimensi agar wajah dan tanda tangan tetap jelas.',
      whatPara1: 'Dua puluh kilobyte sama dengan 20.480 byte biner—dua kali lipat ruang 10 KB dan standar klasik portal seleksi CPNS, SNBP, beasiswa, serta kolom tanda tangan tajam.',
      whatPara2: 'Pada 20 KB, gambar berlatar polos dapat mempertahankan garis mata, ekspresi wajah, dan huruf yang terbaca jelas asal tidak memaksakan resolusi asli 4000 px.',
      formatRec: 'JPG untuk portal ujian; WebP untuk web',
      limitations: 'Latar belakang penuh dedaunan atau pola ramai memboroskan byte; gunakan latar polos terang agar wajah tetap jernih di 20 KB.',
      useCases: [
        'Pasfoto pendaftaran ujian, beasiswa, dan seleksi ASN',
        'Tanda tangan panjang lengkap beserta nama terang',
        'Foto kartu anggota dan direktori pelajar',
        'Thumbnail kartu profil berukuran ringkas',
      ],
      situations: [
        {
          title: 'Portal pendaftaran sekolah & seleksi kerja',
          detail: 'Banyak sistem unggah menolak file jika lewat dari 20 KB meskipun hanya beberapa byte.',
        },
        {
          title: 'Tanda tangan detail di atas kertas putih',
          detail: 'Kapasitas 20 KB menjaga lengkungan pena tipis tetap utuh tanpa putus.',
        },
        {
          title: 'Daftar profil karyawan ringan',
          detail: 'Menampilkan puluhan foto profil dalam satu halaman tanpa memperlambat peramban.',
        },
      ],
      stepsTail: [
        'Gunakan foto berlatar polos dan pangkas jarak kosong di atas kepala.',
        'Pilih JPG untuk portal pendaftaran atau WebP untuk situs web modern.',
        'Periksa wajah atau tinta lewat pratinjau Sebelum/Sesudah lalu unduh.',
      ],
      tips: [
        'Pangkas foto hingga setinggi bahu agar 20 KB terfokus pada detail wajah.',
        'Ubah PNG tangkapan layar ke JPG atau WebP supaya ukuran turun drastis.',
        'Biarkan mode "Di bawah batas (≤)" aktif agar aman di bawah 20.480 byte.',
      ],
      tableRows: [
        ['Pasfoto latar polos', '240 × 320 px', 'JPG 14–19 KB; WebP 10–15 KB'],
        ['Tanda tangan panjang', '360 – 450 px lebar', 'JPG 13–18 KB; WebP 9–14 KB'],
        ['Thumbnail profil', '320 × 240 px', 'JPG 15–20 KB; WebP 11–16 KB'],
      ],
      extraFaqQ: 'Mengapa pasfoto berlatar ramai terlihat buram di 20 KB?',
      extraFaqA: 'Pola latar ikut menyedot jatah 20.480 byte yang terbatas; memangkas foto lebih rapat pada latar polos segera menajamkan wajah.',
    },
    hi: {
      metaTail: 'परीक्षा फॉर्म, पासपोर्ट साइज फोटो और साइन के लिए।',
      directContext: 'चेहरे और हस्ताक्षर को साफ रखने के लिए स्मार्ट स्केलिंग चालू रखकर 220×280 से 420×320 पिक्सल पर JPG या WebP में कंप्रेस करें।',
      whatPara1: 'बीस किलोबाइट का मतलब 20,480 बाइट्स है—10 KB से दोगुनी जगह, जो SSC, NTA, छात्रवृत्ति, बैंक और प्रवेश परीक्षा फॉर्म में सबसे आम फोटो व साइन सीमा है।',
      whatPara2: 'साफ हल्की पृष्ठभूमि वाली फोटो में 20 KB के अंदर चेहरा, आंखें और हस्ताक्षर आसानी से पहचाने जा सकते हैं, बशर्ते 4000px मूल आकार को स्मार्ट स्केलिंग से संतुलित किया जाए।',
      formatRec: 'परीक्षा पोर्टल के लिए JPG; वेब के लिए WebP',
      limitations: 'जटिल पृष्ठभूमि (पेड़, पर्दे, भीड़) 20 KB के बाइट्स बर्बाद करती है; सादे बैकग्राउंड से फोटो ज्यादा साफ आती है।',
      useCases: [
        'SSC, JEE, NEET, बैंक और छात्रवृत्ति फॉर्म की फोटो व साइन',
        'पूरे नाम वाले स्पष्ट हस्ताक्षर स्कैन',
        'कॉलेज आईडी और लाइब्रेरी कार्ड फोटो',
        'हल्के प्रोफ़ाइल थंबनेल',
      ],
      situations: [
        {
          title: 'प्रवेश परीक्षा व भर्ती पोर्टल',
          detail: 'सरकारी परीक्षा साइट्स 20 KB से 1 बाइट भी ऊपर होने पर अपलोड रोक देती हैं।',
        },
        {
          title: 'बारीक हस्ताक्षर और अंगूठे के निशान',
          detail: '10 KB के मुकाबले 20 KB में पेन की पतली रेखाएं टूटे बिना साफ दिखती हैं।',
        },
        {
          title: 'मोबाइल से फॉर्म भरना',
          detail: 'बिना किसी ऐप को इंस्टॉल किए सीधे फोन ब्राउज़र में फोटो तैयार करें।',
        },
      ],
      stepsTail: [
        'सिर के ऊपर खाली जगह व किनारे काटकर साफ पृष्ठभूमि वाली फोटो चुनें।',
        'फॉर्म अपलोड के लिए JPG या वेबसाइट के लिए WebP आउटपुट रखें।',
        'Before/After से चेहरा व साइन जांचें और तुरंत सेव करें।',
      ],
      tips: [
        'कंधे तक क्रॉप करके अपलोड करने से पूरा 20 KB डेटा चेहरे पर केंद्रित होता है।',
        'PNG फोटो को JPG में बदलकर कंप्रेस करें।',
        '"सीमा से कम (≤)" मोड चालू रखें ताकि फाइल 20 KB से पार न जाए।',
      ],
      tableRows: [
        ['पासपोर्ट फोटो (सादा बैकग्राउंड)', '240 × 320 px', 'JPG 14–19 KB; WebP 10–15 KB'],
        ['स्पष्ट हस्ताक्षर / निशान', '360 – 450 px चौड़ाई', 'JPG 13–18 KB; WebP 9–14 KB'],
        ['प्रोफ़ाइल कार्ड इमेज', '320 × 240 px', 'JPG 15–20 KB; WebP 11–16 KB'],
      ],
      extraFaqQ: '20 KB में चेहरा धुंधला दिखने से कैसे बचाएं?',
      extraFaqA: 'सफेद या हल्के सादे बैकग्राउंड वाली फोटो चुनें, सिर के आसपास फालतू हिस्सा क्रॉप करें और स्मार्ट डाइमेंशन स्केलिंग ऑन रखें।',
    },
  },
  {
    kb: 25,
    slug: 'compress-image-to-25kb',
    label: '25 KB',
    dims: '280×320 px – 480×360 px',
    qualityRangeId: '60% – 80% setelah skala',
    qualityRangeHi: '60% – 80% (स्केलिंग के बाद)',
    bytesId: '25.600 byte biner',
    bytesHi: '25,600 बाइनरी बाइट्स',
    id: {
      metaTail: 'Cocok untuk kartu anggota, avatar, dan portal.',
      directContext: 'ekspor JPG atau WebP antara 280×320 dan 480×360 px untuk menjaga bingkai kacamata, logo, dan teks tetap bersih di bawah batas 25 KB.',
      whatPara1: 'Dua puluh lima kilobyte (25.600 byte) sering muncul sebagai batas ketat kartu anggota profesional, portal kampus, dan lencana tanda tangan email.',
      whatPara2: 'Tambahan 5.120 byte dibandingkan 20 KB mengurangi blok kompresi di area kacamata, rambut gelap, serta tepi huruf pada stempel.',
      formatRec: 'JPG atau WebP',
      limitations: 'Tangkapan layar penuh desktop atau surat A4 padat tulisan tetap butuh 100 KB+ untuk keterbacaan optimal.',
      useCases: [
        'Kartu anggota digital dan foto profil e-learning',
        'Potret berkacamata dengan detail bingkai tajam',
        'Logo header email dan lencana sertifikasi web',
        'Thumbnail persegi kecil pada toko online',
      ],
      situations: [
        {
          title: 'Portal organisasi & universitas 25 KB',
          detail: 'Memenuhi batas tepat 25 KB tanpa mengorbankan detail wajah atau teks singkat.',
        },
        {
          title: 'Avatar platform belajar online',
          detail: 'Menjaga halaman kelas daring tetap cepat saat menampilkan puluhan profil siswa.',
        },
        {
          title: 'Logo email bisnis ringan',
          detail: 'WebP 320 px tampil tajam sekaligus sangat kecil di kotak masuk email.',
        },
      ],
      stepsTail: [
        'Unggah foto profil, lencana, atau logo ke area kerja lokal.',
        'Pilih WebP untuk web atau JPG untuk formulir resmi.',
        'Periksa detail di penggeser visual lalu unduh.',
      ],
      tips: [
        'Potong ruang kosong di pinggir gambar sebelum mulai mengompres.',
        'Untuk logo bersih, WebP menghasilkan tepi lebih rapi daripada JPG.',
        'Cek apakah formulir sebenarnya membolehkan 30 KB atau 50 KB untuk kualitas lebih tinggi.',
      ],
      tableRows: [
        ['Kartu anggota / profil', '300 × 380 px', 'JPG 18–24 KB; WebP 13–19 KB'],
        ['Avatar persegi web', '256 × 256 px', 'JPG 16–22 KB; WebP 11–17 KB'],
        ['Logo tanda tangan email', '320 – 420 px lebar', 'WebP 10–18 KB; JPG 15–23 KB'],
      ],
      extraFaqQ: 'Kapan sebaiknya memilih 25 KB dibanding 20 KB?',
      extraFaqA: 'Gunakan 25 KB jika portal menetapkan batas tepat 25 KB; tambahan 5 KB sangat membantu ketajaman kacamata dan logo.',
    },
    hi: {
      metaTail: 'पहचान पत्र, अवतार और ऑनलाइन पोर्टल के लिए।',
      directContext: 'चश्मे, लोगो और अक्षरों की स्पष्टता बचाए रखने के लिए 280×320 से 480×360 पिक्सल पर JPG या WebP में कंप्रेस करें।',
      whatPara1: 'पच्चीस किलोबाइट (25,600 बाइट्स) कई कॉलेज पोर्टल, सदस्यता कार्ड और ईमेल सिग्नेचर में फोटो व लोगो के लिए तय मानक सीमा होती है।',
      whatPara2: '20 KB के मुकाबले 5 KB अधिक जगह मिलने से चश्मे के फ्रेम, बालों और छोटे बैज के किनारों पर कम्प्रेशन के धब्बे काफी कम हो जाते हैं।',
      formatRec: 'JPG या WebP',
      limitations: 'पूरे डेस्कटॉप स्क्रीनशॉट या बहुत बारीक पाठ वाले दस्तावेज़ को साफ पढ़ने के लिए 100 KB+ साइज बेहतर रहता है।',
      useCases: [
        'ऑनलाइन परीक्षा, कॉलेज आईडी व सदस्यता पोर्टल फोटो',
        'चश्मे या दाढ़ी वाले स्पष्ट पोर्ट्रेट',
        'ईमेल हेडर लोगो और छोटे बैज',
        'कॉम्पैक्ट प्रोफ़ाइल थंबनेल',
      ],
      situations: [
        {
          title: '25 KB नियम वाले आवेदन पोर्टल',
          detail: 'बिना रिजेक्शन के पहली ही बार में सही साइज की फोटो अपलोड करने में मदद करता है।',
        },
        {
          title: 'LMS व ई-लर्निंग प्रोफ़ाइल',
          detail: 'डैशबोर्ड और छात्र सूची तेजी से लोड होने के लिए उपयुक्त।',
        },
        {
          title: 'वेब और न्यूज़लेटर आइकन',
          detail: 'WebP में 320 px चौड़ा आइकन 25 KB के नीचे बहुत साफ दिखता है।',
        },
      ],
      stepsTail: [
        'ऊपर दिए बॉक्स में फोटो, लोगो या कार्ड इमेज चुनें।',
        'पोर्टल के लिए JPG या वेबसाइट के लिए WebP चुनें।',
        'स्लाइडर से शार्पनेस जांचकर डाउनलोड करें।',
      ],
      tips: [
        'फालतू बॉर्डर क्रॉप करने से मुख्य चेहरे या लोगो की क्वालिटी बढ़ती है।',
        'लोगो ग्राफिक्स के लिए JPG के बजाय WebP चुनना बेहतर होता है।',
        'यदि पोर्टल 50 KB स्वीकार करता है तो अधिक स्पष्टता के लिए 50 KB चुनें।',
      ],
      tableRows: [
        ['आईडी कार्ड / सदस्यता फोटो', '300 × 380 px', 'JPG 18–24 KB; WebP 13–19 KB'],
        ['स्क्वायर वेब अवतार', '256 × 256 px', 'JPG 16–22 KB; WebP 11–17 KB'],
        ['ईमेल सिग्नेचर लोगो', '320 – 420 px चौड़ाई', 'WebP 10–18 KB; JPG 15–23 KB'],
      ],
      extraFaqQ: '20 KB की तुलना में 25 KB का क्या फायदा है?',
      extraFaqA: 'अतिरिक्त 5 KB जगह चश्मे, बालों और छोटे टेक्स्ट के आसपास के ब्लॉक आर्टिफैक्ट्स को काफी कम कर देती है।',
    },
  },
  {
    kb: 30,
    slug: 'compress-image-to-30kb',
    label: '30 KB',
    dims: '320×400 px – 540×405 px',
    qualityRangeId: '64% – 82% setelah skala',
    qualityRangeHi: '64% – 82% (स्केलिंग के बाद)',
    bytesId: '30.720 byte biner',
    bytesHi: '30,720 बाइनरी बाइट्स',
    id: {
      metaTail: 'Ideal untuk verifikasi KYC, CV, dan kartu web.',
      directContext: 'gunakan JPG atau WebP berukuran 320×400 hingga 540×405 px untuk warna kulit alami dan garis tegas pada verifikasi KYC maupun pasfoto.',
      whatPara1: 'Tiga puluh kilobyte sama dengan 30.720 byte biner—titik nyaman tempat foto potret 350×450 px menampilkan warna kulit mulus dan kontur tajam.',
      whatPara2: 'Aplikasi bank digital, proses verifikasi KYC, serta portal lamaran kerja sering menetapkan 30 KB agar pemeriksaan identitas berjalan cepat di jaringan mobile.',
      formatRec: 'JPG (portal KYC) atau WebP (web)',
      limitations: 'Dokumen A4 penuh paragraf kecil membutuhkan 100 KB–200 KB agar huruf terbaca sempurna; gunakan 30 KB khusus potret dan kartu UI.',
      useCases: [
        'Foto selfie dan verifikasi KYC aplikasi bank & dompet digital',
        'Pasfoto CV, LinkedIn internal, dan biodata lamaran',
        'Thumbnail blog mobile yang ringan untuk katalog cepat',
        'Ikon produk atau ilustrasi kartu sedang',
      ],
      situations: [
        {
          title: 'Verifikasi identitas KYC & aplikasi keuangan',
          detail: 'Menjaga fitur wajah jernih agar sistem verifikasi otomatis maupun manual cepat menyetujui.',
        },
        {
          title: 'Foto CV dan lamaran kerja daring',
          detail: 'Ringan di dalam file lamaran PDF namun tetap profesional dan jelas.',
        },
        {
          title: 'Katalog produk cepat di jaringan 4G',
          detail: 'Gambar WebP 480 px di bawah 30 KB mempercepat waktu muat halaman daftar produk.',
        },
      ],
      stepsTail: [
        'Masukkan pasfoto KYC atau thumbnail Anda langsung di peramban.',
        'Gunakan JPG untuk sistem KYC atau WebP untuk gambar halaman web.',
        'Cek detail kulit dan mata di penggeser Sebelum/Sesudah lalu simpan.',
      ],
      tips: [
        'Pencahayaan depan yang merata mencegah noise warna yang memboroskan byte.',
        'Hindari format PNG untuk foto kamera; JPG/WebP menghasilkan ukuran jauh lebih kecil.',
        'Aktifkan penskalaan pintar saat mengolah foto beresolusi 12 MP atau 48 MP.',
      ],
      tableRows: [
        ['Potret KYC / Pasfoto', '350 × 450 px', 'JPG 22–29 KB; WebP 16–23 KB'],
        ['Kartu blog mobile', '480 × 320 px', 'WebP 18–26 KB; JPG 24–30 KB'],
        ['Lencana detail web', '360 × 360 px', 'WebP 15–24 KB; PNG 22–30 KB'],
      ],
      extraFaqQ: 'Mengapa batas 30 KB populer untuk verifikasi KYC dan CV?',
      extraFaqA: 'Ukuran ini cukup untuk detail wajah jernih pada 350×450 px sekaligus mengunggah seketika di jaringan seluler lambat.',
    },
    hi: {
      metaTail: 'KYC, रिज्यूमे और जॉब पोर्टल फोटो के लिए उत्तम।',
      directContext: 'साफ त्वचा और स्पष्ट पहचान के लिए 320×400 से 540×405 पिक्सल पर JPG या WebP में कंप्रेस करें।',
      whatPara1: 'तीस किलोबाइट बराबर 30,720 बाइट्स होते हैं—जहां 350×450 पिक्सल की पोर्ट्रेट फोटो प्राकृतिक रंग और साफ आंखों के साथ तैयार होती है।',
      whatPara2: 'डिजिटल बैंकिंग, KYC सत्यापन और नौकरी पोर्टल्स में अक्सर 30 KB की सीमा तय होती है ताकि धीमे मोबाइल नेटवर्क पर भी फोटो तुरंत अपलोड हो।',
      formatRec: 'KYC पोर्टल के लिए JPG; वेब के लिए WebP',
      limitations: 'छोटे अक्षरों वाले पूरे A4 दस्तावेज़ के लिए 100 KB–200 KB साइज रखें; 30 KB मुख्यतः चेहरे और छोटे कार्ड्स के लिए उत्तम है।',
      useCases: [
        'बैंक व वॉलेट ऐप के लिए KYC सेल्फी और आईडी फोटो',
        'रिज्यूमे व बायोडाटा हेडशॉट',
        'ब्लॉग व मोबाइल ई-कॉमर्स के हल्के थंबनेल',
        'सरकारी नौकरी व छात्र पोर्टल फोटो',
      ],
      situations: [
        {
          title: 'डिजिटल KYC और बैंक वेरिफिकेशन',
          detail: 'चेहरे के साफ विवरण बनाए रखकर ऑटो-वेरिफिकेशन फेल होने से बचाता है।',
        },
        {
          title: 'रिज्यूमे व PDF प्रोफ़ाइल फोटो',
          detail: 'पूरे रिज्यूमे PDF का कुल साइज हल्का रखते हुए फोटो को प्रोफेशनल दिखाता है।',
        },
        {
          title: 'फास्ट मोबाइल थंबनेल',
          detail: '480 px WebP इमेज 30 KB से कम में 4G पर तुरंत खुलती है।',
        },
      ],
      stepsTail: [
        'अपनी पोर्ट्रेट या थंबनेल फोटो को ब्राउज़र में डालें।',
        'पोर्टल के लिए JPG या वेबसाइट के लिए WebP फॉर्मेट चुनें।',
        'Before/After से स्पष्टता जांचें और फाइल डाउनलोड करें।',
      ],
      tips: [
        'सीधी साफ रोशनी वाली फोटो में दाने नहीं आते और फाइल कम KB में ज्यादा साफ रहती है।',
        'कैमरा फोटो के लिए PNG की जगह JPG/WebP चुनें।',
        '12MP–48MP मोबाइल फोटो के लिए स्मार्ट स्केलिंग चालू रखें।',
      ],
      tableRows: [
        ['KYC / पोर्टल पोर्ट्रेट', '350 × 450 px', 'JPG 22–29 KB; WebP 16–23 KB'],
        ['मोबाइल ब्लॉग कार्ड', '480 × 320 px', 'WebP 18–26 KB; JPG 24–30 KB'],
        ['डिटेल्ड वेब बैज', '360 × 360 px', 'WebP 15–24 KB; PNG 22–30 KB'],
      ],
      extraFaqQ: 'KYC और नौकरी फॉर्म में 30 KB साइज क्यों मांगा जाता है?',
      extraFaqA: '350×450 पिक्सल पर चेहरा साफ पहचान में आता है और धीमे इंटरनेट पर भी तुरंत अपलोड हो जाता है।',
    },
  },
  {
    kb: 40,
    slug: 'compress-image-to-40kb',
    label: '40 KB',
    dims: '400×500 px – 640×480 px',
    qualityRangeId: '68% – 84% setelah skala',
    qualityRangeHi: '68% – 84% (स्केलिंग के बाद)',
    bytesId: '40.960 byte biner',
    bytesHi: '40,960 बाइनरी बाइट्स',
    id: {
      metaTail: 'Pas untuk rekrutmen, kartu katalog, dan web.',
      directContext: 'padukan JPG atau WebP berdimensi 400×500 hingga 640×480 px untuk menghasilkan pasfoto lamaran kerja dan kartu produk tajam.',
      whatPara1: 'Empat puluh kilobyte (40.960 byte) memberi ruang cukup besar untuk pasfoto 450×550 px atau pratinjau horizontal selebar 640 px tanpa distorsi warna.',
      whatPara2: 'Portal rekrutmen karyawan, pendaftaran ujian masuk, dan situs katalog ringan sering menetapkan 40 KB atau 50 KB sebagai standar foto.',
      formatRec: 'JPG atau WebP',
      limitations: 'Tangkapan layar penuh beresolusi tinggi dengan teks kecil tetap lebih jernih di 100 KB.',
      useCases: [
        'Portal lamaran kerja, visa, dan pendaftaran akademik',
        'Foto produk persegi 550×550 px untuk daftar toko',
        'Thumbnail artikel WordPress pada tata letak mobile',
        'Stempel perusahaan detail dan grafik newsletter',
      ],
      situations: [
        {
          title: 'Portal rekrutmen dan lamaran daring',
          detail: 'Menghindari error batas ukuran sekaligus menampilkan wajah natural dan bersih.',
        },
        {
          title: 'Kartu produk katalog web',
          detail: 'Foto WebP 550×550 px masuk dengan nyaman di bawah 40 KB.',
        },
        {
          title: 'Ilustrasi ringan email pemasaran',
          detail: 'Menjaga keseluruhan ukuran email agar tidak masuk filter berat.',
        },
      ],
      stepsTail: [
        'Masukkan satu atau banyak foto ke alat lokal di atas.',
        'Pilih WebP untuk website atau JPG untuk portal pendaftaran.',
        'Bandingkan Sebelum/Sesudah lalu unduh.',
      ],
      tips: [
        'Untuk toko online, WebP rata-rata lebih hemat ~25% dibanding JPG pada kejernihan setara.',
        'Pastikan opsi "Di bawah batas (≤)" dipilih agar tidak melewati 40 KB.',
        'Biarkan penskalaan bertahap aktif untuk foto berdimensi di atas 2000 px.',
      ],
      tableRows: [
        ['Pasfoto portal kerja', '420 × 520 px', 'JPG 28–38 KB; WebP 22–31 KB'],
        ['Foto produk persegi', '550 × 550 px', 'WebP 25–36 KB; JPG 32–40 KB'],
        ['Banner mini email', '600 × 300 px', 'WebP 26–38 KB; JPG 34–40 KB'],
      ],
      extraFaqQ: 'Apa beda utama memilih 40 KB dibanding 50 KB?',
      extraFaqA: 'Kualitas keduanya sangat mirip untuk pasfoto; pakai 40 KB saat portal meminta maksimal 40 KB atau butuh ruang aman di bawah 50 KB.',
    },
    hi: {
      metaTail: 'नौकरी पोर्टल, प्रोफ़ाइल व वेब थंबनेल के लिए।',
      directContext: 'भर्ती पोर्टल और प्रोडक्ट थंबनेल में साफ क्वालिटी के लिए 400×500 से 640×480 px पर JPG या WebP चुनें।',
      whatPara1: 'चालीस किलोबाइट (40,960 बाइट्स) 450×550 पिक्सल पोर्ट्रेट या 640px चौड़े वेब कार्ड को बिना किसी भद्दे धब्बे के सहेजने के लिए पर्याप्त है।',
      whatPara2: 'कई भर्ती बोर्ड, एडमिशन फॉर्म और कॉर्पोरेट HR पोर्टल ठीक 40 KB या 50 KB की फोटो सीमा तय करते हैं।',
      formatRec: 'JPG या WebP',
      limitations: 'छोटे अक्षरों वाले पूरे डेस्कटॉप स्क्रीनशॉट के लिए 100 KB या उससे अधिक साइज चुनें।',
      useCases: [
        'सरकारी व प्राइवेट नौकरी पोर्टल फोटो अपलोड',
        'ई-कॉमर्स ग्रिड के लिए 550×550 px प्रोडक्ट कार्ड',
        'ब्लॉग व WordPress मोबाइल थंबनेल',
        'ईमेल न्यूज़लेटर के हल्के ग्राफिक्स',
      ],
      situations: [
        {
          title: 'ऑनलाइन आवेदन व नौकरी फॉर्म',
          detail: '40 KB सीमा में प्राकृतिक रंग और स्पष्ट चेहरे की गारंटी देता है।',
        },
        {
          title: 'ऑनलाइन स्टोर प्रोडक्ट कार्ड',
          detail: '550×550 px WebP इमेज 40 KB से कम में बहुत शार्प दिखती है।',
        },
        {
          title: 'हल्के ईमेल बैनर',
          detail: 'तेजी से खुलने वाले न्यूज़लेटर कार्ड तैयार करता है।',
        },
      ],
      stepsTail: [
        'ब्राउज़र के टूल में अपनी एक या अधिक इमेज जोड़ें।',
        'वेबसाइट के लिए WebP या आवेदन फॉर्म के लिए JPG चुनें।',
        'Before/After से मिलान कर डाउनलोड करें।',
      ],
      tips: [
        'ई-कॉमर्स वेबसाइट पर WebP समान क्वालिटी में JPG से ~25% कम जगह लेता है।',
        '"सीमा से कम (≤)" विकल्प चालू रखें।',
        '2000px से बड़े कैमरा फोटो के लिए स्मार्ट स्केलिंग ऑन रखें।',
      ],
      tableRows: [
        ['जॉब पोर्टल / CV फोटो', '420 × 520 px', 'JPG 28–38 KB; WebP 22–31 KB'],
        ['स्क्वायर प्रोडक्ट इमेज', '550 × 550 px', 'WebP 25–36 KB; JPG 32–40 KB'],
        ['कॉम्पैक्ट न्यूज़लेटर बैनर', '600 × 300 px', 'WebP 26–38 KB; JPG 34–40 KB'],
      ],
      extraFaqQ: '40 KB और 50 KB चुनने में क्या मुख्य अंतर है?',
      extraFaqA: 'दोनों पासपोर्ट फोटो के लिए बढ़िया हैं; जब पोर्टल की ठीक सीमा 40 KB हो या 50 KB से सुरक्षित अंतर रखना हो तो 40 KB चुनें।',
    },
  },
  {
    kb: 50,
    slug: 'compress-image-to-50kb',
    label: '50 KB',
    dims: '450×600 px – 850×600 px',
    qualityRangeId: '70% – 84% setelah skala',
    qualityRangeHi: '70% – 84% (स्केलिंग के बाद)',
    bytesId: '51.200 byte biner',
    bytesHi: '51,200 बाइनरी बाइट्स',
    id: {
      metaTail: 'Standar pasfoto visa, paspor, CV, dan portal.',
      directContext: 'pilih JPG atau WebP berdimensi 450×600 hingga 850×600 px—ukuran standar untuk pasfoto visa, lamaran kerja, dan thumbnail blog yang tajam.',
      whatPara1: 'Lima puluh kilobyte setara dengan 51.200 byte biner dan menjadi batas unggah paling populer di portal pemerintah, pengajuan visa, penerimaan mahasiswa, dan formulir kerja.',
      whatPara2: 'Dengan anggaran 50 KB, dimensi 500×650 hingga 800×600 px tetap tajam untuk fitur wajah maupun teks sertifikat tanpa perlu mengunggah dokumen sensitif ke server luar.',
      formatRec: 'JPG (visa/portal) atau WebP (web)',
      limitations: 'Tangkapan layar PNG beresolusi 4K umumnya melebihi 50 KB; ubah format output ke WebP atau JPG agar langsung masuk batas.',
      useCases: [
        'Pasfoto digital visa, paspor, dan pendaftaran imigrasi',
        'Foto CV profesional dan portal rekrutmen ASN/BUMN',
        'Thumbnail artikel WordPress dan feed berita cepat',
        'Scan potongan KTP, SIM, atau kartu identitas',
      ],
      situations: [
        {
          title: 'Formulir visa & paspor resmi',
          detail: 'Kedutaan dan portal visa umum menetapkan batas JPG 20 KB–50 KB dengan wajah jelas.',
        },
        {
          title: 'Portal pendaftaran kerja dan kampus',
          detail: 'Menghindari penolakan sistem tanpa merusak kejelasan pasfoto atau dokumen singkat.',
        },
        {
          title: 'Thumbnail blog cepat di ponsel',
          detail: 'Gambar WebP 750 px di bawah 50 KB terbuka seketika di koneksi seluler.',
        },
      ],
      stepsTail: [
        'Seret pasfoto, berkas lamaran, atau thumbnail dari perangkat Anda.',
        'Pertahankan JPG untuk formulir resmi atau pilih WebP untuk halaman situs web.',
        'Periksa detail wajah dan huruf di slider Sebelum/Sesudah lalu unduh lokal.',
      ],
      tips: [
        'Jika formulir mensyaratkan 20 KB–50 KB, pilih 42–48 KB untuk kejernihan maksimal tanpa lewat batas.',
        'Pangkas area latar kosong sebelum mengompres.',
        'Gunakan antrean massal dan unduh satu ZIP saat menyiapkan banyak foto.',
      ],
      tableRows: [
        ['Pasfoto visa / paspor', '500 × 620 px', 'JPG 35–48 KB; WebP 26–39 KB'],
        ['Thumbnail blog WordPress', '800 × 450 px', 'WebP 34–47 KB; JPG 40–49 KB'],
        ['Kartu produk persegi', '650 × 650 px', 'WebP 32–46 KB; JPG 39–50 KB'],
      ],
      extraFaqQ: 'Apakah aman mengompres pasfoto paspor atau KTP ke 50 KB di sini?',
      extraFaqA: 'Ya. Seluruh pemrosesan berjalan 100% di memori peramban Anda tanpa API pengunggahan ke server eksternal.',
    },
    hi: {
      metaTail: 'पासपोर्ट, वीज़ा, सरकारी फॉर्म और पैन कार्ड हेतु।',
      directContext: 'वीज़ा, पासपोर्ट, सरकारी परीक्षा और वेब थंबनेल के लिए 450×600 से 850×600 px पर JPG या WebP में कंप्रेस करें।',
      whatPara1: 'पचास किलोबाइट बराबर 51,200 बाइट्स होते हैं—जो सरकारी नौकरी पोर्टल, पैन/आधार अपडेट, वीज़ा फोटो और कॉलेज एडमिशन में सबसे अधिक उपयोग होने वाला मानक साइज है।',
      whatPara2: '50 KB में 500×650 से 800×600 पिक्सल तक शानदार स्पष्टता बनी रहती है और पासपोर्ट व दस्तावेज़ आपके अपने डिवाइस की मेमोरी से बाहर नहीं जाते।',
      formatRec: 'सरकारी फॉर्म हेतु JPG; वेब हेतु WebP',
      limitations: '4K PNG स्क्रीनशॉट बिना फॉर्मेट बदले 50 KB से ऊपर रहते हैं; JPG या WebP चुनते ही साइज आसानी से 50 KB में फिट हो जाता है।',
      useCases: [
        'पैन कार्ड, पासपोर्ट, वीज़ा व UPSC/SSC फोटो अपलोड',
        'रिज्यूमे हेडशॉट और कॉलेज प्रवेश फोटो',
        'तेज़ WordPress ब्लॉग थंबनेल कार्ड',
        'स्कैन किए गए पहचान पत्र (आगे/पीछे)',
      ],
      situations: [
        {
          title: 'पैन, पासपोर्ट व वीज़ा पोर्टल',
          detail: 'अधिकतर सरकारी व दूतावास साइटें 20 KB–50 KB JPG फोटो मांगती हैं।',
        },
        {
          title: 'प्राइवेट व सरकारी आवेदन',
          detail: 'दस्तावेज़ व चेहरे की बारीकी सुरक्षित रखते हुए साइज एरर दूर करता है।',
        },
        {
          title: 'फास्ट वेबसाइट थंबनेल',
          detail: '50 KB से कम की 750 px WebP फोटो 4G मोबाइल पर पलक झपकते खुलती है।',
        },
      ],
      stepsTail: [
        'अपने डिवाइस से पासपोर्ट फोटो या दस्तावेज़ सीधे जोड़ें।',
        'सरकारी पोर्टल हेतु JPG या वेबसाइट हेतु WebP चुनें।',
        'Before/After से तुलना करें और लोकल डाउनलोड करें।',
      ],
      tips: [
        'यदि सीमा 20 KB से 50 KB है तो अधिकतम स्पष्टता के लिए 44–48 KB के पास लक्ष्य रखें।',
        'फालतू खाली बैकग्राउंड पहले क्रॉप कर लें।',
        'कई फोटो हों तो बैच कतार से एक साथ एक ZIP में सेव करें।',
      ],
      tableRows: [
        ['पासपोर्ट / वीज़ा फोटो', '500 × 620 px', 'JPG 35–48 KB; WebP 26–39 KB'],
        ['WordPress ब्लॉग थंबनेल', '800 × 450 px', 'WebP 34–47 KB; JPG 40–49 KB'],
        ['ई-कॉमर्स प्रोडक्ट कार्ड', '650 × 650 px', 'WebP 32–46 KB; JPG 39–50 KB'],
      ],
      extraFaqQ: 'क्या पैन, आधार या पासपोर्ट फोटो को यहाँ 50 KB करना सुरक्षित है?',
      extraFaqA: 'जी हाँ। कोई सर्वर अपलोड API नहीं है; सारी प्रोसेसिंग पूरी तरह आपके ब्राउज़र की मेमोरी में होती है।',
    },
  },
  {
    kb: 100,
    slug: 'compress-image-to-100kb',
    label: '100 KB',
    dims: '800×600 px – 1280×853 px',
    qualityRangeId: '75% – 86%',
    qualityRangeHi: '75% – 86%',
    bytesId: '102.400 byte biner',
    bytesHi: '102,400 बाइनरी बाइट्स',
    id: {
      metaTail: 'Ukuran ideal untuk web, WordPress, dan formulir.',
      directContext: 'ekspor WebP atau JPG berdimensi 800×600 hingga 1280×853 px pada kualitas 75%–86% untuk gambar blog cepat, toko online, dan portal resmi.',
      whatPara1: 'Seratus kilobyte tepat sama dengan 102.400 byte biner (atau 100.000 byte desimal pada beberapa portal). Ini adalah anggaran ukuran emas bagi performa website sekaligus unggahan dokumen.',
      whatPara2: 'Di bawah 100 KB, file WebP dan JPG mempertahankan gradasi halus, ketajaman tinggi, dan tampilan hampir identik dengan file kamera 4 MB, mempercepat Core Web Vitals (LCP).',
      formatRec: 'WebP (website) atau JPG (portal resmi)',
      limitations: 'Foto RAW atau PNG lossless beresolusi 4K selalu melampaui 100 KB; menjaga lebar antara 1200–1400 px menghasilkan ketajaman maksimal.',
      useCases: [
        'Gambar header artikel blog dan WordPress cepat',
        'Foto katalog Shopee, Tokopedia, Shopify, dan WooCommerce',
        'Scan bukti bayar, ijazah kecil, dan sertifikat portal',
        'Banner konten dan foto sampul media ringan',
      ],
      situations: [
        {
          title: 'Optimasi kecepatan WordPress & SEO (LCP)',
          detail: 'Menjaga gambar utama di bawah 100 KB menaikkan skor PageSpeed Insights di perangkat mobile.',
        },
        {
          title: 'Portal ketat batas 100.000 byte',
          detail: 'Sebagian formulir memakai hitungan desimal (≈97,6 KiB); pakai batas 95 KB bila ditolak di angka pas.',
        },
        {
          title: 'Katalog produk massal',
          detail: 'Kompres seluruh folder foto toko ke bawah 100 KB dan unduh satu ZIP.',
        },
      ],
      stepsTail: [
        'Masukkan satu foto atau folder gambar ke kotak kerja lokal.',
        'Pilih WebP untuk website modern atau JPG untuk formulir pendaftaran.',
        'Bandingkan Sebelum/Sesudah lalu unduh satuan atau arsip ZIP.',
      ],
      tips: [
        'Jika server menganggap 100 KB sebagai 100.000 byte, masukkan target kustom 95 KB.',
        'Gunakan WebP di website karena ~25% lebih tajam daripada JPG pada bobot KB yang sama.',
        'Biarkan penskalaan pintar aktif untuk foto 4K dari kamera atau HP.',
      ],
      tableRows: [
        ['Header artikel blog', '1200 × 675 px', 'WebP 65–95 KB; JPG 80–99 KB'],
        ['Foto produk e-commerce', '1000 × 1000 px', 'WebP 60–92 KB; JPG 78–98 KB'],
        ['Dokumen pindaian jelas', '1000 × 1400 px', 'JPG 72–96 KB; WebP 55–88 KB'],
      ],
      extraFaqQ: 'Mengapa 100 KB menjadi ukuran favorit untuk WordPress dan toko online?',
      extraFaqA: 'Memberikan resolusi tajam (800–1280 px) untuk layar HP maupun laptop dengan waktu muat di bawah satu detik pada jaringan 4G.',
    },
    hi: {
      metaTail: 'वेबसाइट स्पीड, डॉक्यूमेंट और ऑनलाइन फॉर्म हेतु।',
      directContext: 'वेबसाइट, ब्लॉग और दस्तावेज़ अपलोड के लिए 800×600 से 1280×853 px पर 75%–86% क्वालिटी के साथ WebP या JPG चुनें।',
      whatPara1: 'सौ किलोबाइट का मतलब 102,400 बाइनरी बाइट्स (या कई पोर्टलों में 100,000 डेसिमल बाइट्स) होता है। तेज़ वेबसाइट लोडिंग और स्कैन डॉक्यूमेंट अपलोड के लिए यह सबसे संतुलित सीमा है।',
      whatPara2: '100 KB में WebP या JPG फोटो असली 4 MB कैमरा फाइल की तरह साफ दिखती है और आकार 95% तक घटने से Google PageSpeed (LCP) स्कोर बेहतर होता है।',
      formatRec: 'वेबसाइट के लिए WebP; सरकारी पोर्टल के लिए JPG',
      limitations: '4K लॉसलेस PNG हमेशा 100 KB से अधिक रहते हैं; 1200–1400 px चौड़ाई रखने से गुणवत्ता व साइज का सबसे अच्छा तालमेल मिलता है।',
      useCases: [
        'WordPress, ब्लॉग पोस्ट हेडर और तेज़ वेब इमेज',
        'Amazon, Flipkart, Shopify व WooCommerce प्रोडक्ट फोटो',
        'स्कैन की गई मार्कशीट, रसीद और प्रमाण पत्र',
        'सोशल मीडिया कवर व न्यूज़ पोर्टल फोटो',
      ],
      situations: [
        {
          title: 'Core Web Vitals व तेज़ वेबसाइट',
          detail: 'मुख्य तस्वीरों को 100 KB से कम रखने पर मोबाइल पर पेज तुरंत लोड होता है।',
        },
        {
          title: 'सख्त 100 KB वाले फॉर्म पोर्टल',
          detail: 'कुछ पोर्टल 100,000 बाइट्स (≈97.6 KB) गिनते हैं; अतिरिक्त सुरक्षा के लिए 95 KB सेट कर सकते हैं।',
        },
        {
          title: 'पूरे फोल्डर का बैच ऑप्टिमाइज़ेशन',
          detail: 'दर्जनों फोटो को एक साथ 100 KB से नीचे लाकर एक ZIP में डाउनलोड करें।',
        },
      ],
      stepsTail: [
        'टूल में एक फोटो या पूरा फोल्डर डालें।',
        'वेबसाइट के लिए WebP या डॉक्यूमेंट पोर्टल के लिए JPG चुनें।',
        'Before/After से मिलान करके सिंगल इमेज या ZIP डाउनलोड करें।',
      ],
      tips: [
        'सख्त पोर्टल पर अतिरिक्त सुरक्षा के लिए कस्टम टारगेट 95 KB भी उपयोग कर सकते हैं।',
        'वेबसाइट के लिए WebP चुनें क्योंकि यह JPG से ~25% कम साइज में ज्यादा साफ दिखता है।',
        '4K कैमरा फोटो पर स्मार्ट स्केलिंग चालू रखें।',
      ],
      tableRows: [
        ['ब्लॉग पोस्ट हेडर', '1200 × 675 px', 'WebP 65–95 KB; JPG 80–99 KB'],
        ['ई-कॉमर्स प्रोडक्ट इमेज', '1000 × 1000 px', 'WebP 60–92 KB; JPG 78–98 KB'],
        ['स्कैन प्रमाण पत्र / दस्तावेज़', '1000 × 1400 px', 'JPG 72–96 KB; WebP 55–88 KB'],
      ],
      extraFaqQ: 'ब्लॉग और ऑनलाइन स्टोर के लिए 100 KB को आदर्श सीमा क्यों माना जाता है?',
      extraFaqA: 'इसमें 800–1280 px पर शानदार HD स्पष्टता रहती है और 4G मोबाइल नेटवर्क पर भी तस्वीर एक सेकंड से कम समय में खुल जाती है।',
    },
  },
  {
    kb: 150,
    slug: 'compress-image-to-150kb',
    label: '150 KB',
    dims: '1000×750 px – 1600×900 px',
    qualityRangeId: '78% – 88%',
    qualityRangeHi: '78% – 88%',
    bytesId: '153.600 byte biner',
    bytesHi: '153,600 बाइनरी बाइट्स',
    id: {
      metaTail: 'Ideal untuk Open Graph, katalog, dan dokumen.',
      directContext: 'atur WebP atau JPG di dimensi 1000×750 hingga 1600×900 px pada kualitas 78%–88% untuk kartu sosial 1200×630 dan gambar produk detail.',
      whatPara1: 'Seratus lima puluh kilobyte (153.600 byte) memberi ruang lega bagi gambar unggulan Open Graph (1200×630 px), banner blog lebar, dan tampilan produk dengan tekstur rinci.',
      whatPara2: 'Kapasitas ini juga sangat sesuai bagi pindaian sertifikat berwarna atau tangkapan layar UI berteks kecil agar huruf tipis terbaca jernih.',
      formatRec: 'WebP atau JPG',
      limitations: 'File PNG berukuran besar dengan latar foto sering melampaui 150 KB; pilih WebP untuk mempertahankan transparansi sekaligus ukuran ringan.',
      useCases: [
        'Kartu pratinjau Open Graph (1200×630 px) untuk WhatsApp & media sosial',
        'Foto detail produk toko online dengan tekstur kain atau label',
        'Banner widescreen ringan untuk landing page modern',
        'Pindaian dokumen berwarna dengan tulisan kecil',
      ],
      situations: [
        {
          title: 'Gambar berbagi sosial & blog',
          detail: 'Kartu 1200×630 px di bawah 150 KB tampil tajam saat dibagikan di WhatsApp maupun X.',
        },
        {
          title: 'Halaman produk dengan detail tinggi',
          detail: 'Menampilkan label, jahitan, dan warna akurat di layar laptop.',
        },
        {
          title: 'Portal dokumen 150 KB – 200 KB',
          detail: 'Memenuhi batas portal sambil mempertahankan kejernihan stempel dan huruf kecil.',
        },
      ],
      stepsTail: [
        'Masukkan gambar sampul, produk, atau dokumen ke area kompresor.',
        'Gunakan WebP untuk halaman web atau JPG untuk kompatibilitas dokumen.',
        'Periksa detail huruf atau tekstur lalu unduh file lokal.',
      ],
      tips: [
        'Pada 1200×630 px, JPG atau WebP tampak sangat tajam di kisaran 90–135 KB.',
        'Ubah PNG transparan berat ke WebP untuk tetap transparan di bawah 150 KB.',
        'Kelompokkan banyak foto katalog dalam satu arsip ZIP.',
      ],
      tableRows: [
        ['Open Graph / sampul web', '1200 × 630 px', 'JPG 90–135 KB; WebP 65–110 KB'],
        ['Foto produk detail', '1200 × 1200 px', 'WebP 85–130 KB; JPG 105–145 KB'],
        ['Dokumen berwarna lengkap', '1240 × 1754 px', 'JPG 110–145 KB; WebP 85–125 KB'],
      ],
      extraFaqQ: 'Apakah 150 KB cocok untuk banner utama atau sampul artikel?',
      extraFaqA: 'Ya. Dalam format WebP selebar 1200–1600 px, 150 KB memberi kualitas visual tinggi tanpa memperlambat waktu muat halaman.',
    },
    hi: {
      metaTail: 'Open Graph बैनर, प्रोडक्ट व दस्तावेज़ों के लिए।',
      directContext: 'Open Graph कार्ड (1200×630 px) और प्रोडक्ट फोटो में बेहतरीन डिटेल के लिए 78%–88% क्वालिटी पर WebP या JPG चुनें।',
      whatPara1: 'डेढ़ सौ किलोबाइट (153,600 बाइट्स) वाइडस्क्रीन ब्लॉग हेडर, Open Graph सोशल कार्ड (1200×630 px) और बारीक टेक्सचर वाली प्रोडक्ट फोटो के लिए बहुत आरामदायक साइज है।',
      whatPara2: 'रंगीन स्कैन किए गए दस्तावेज़ और छोटे टेक्स्ट वाले UI स्क्रीनशॉट भी 150 KB में बिना धुंधलापन लिए साफ दिखाई देते हैं।',
      formatRec: 'WebP या JPG',
      limitations: 'फोटो बैकग्राउंड वाले बड़े PNG अक्सर 150 KB से पार हो जाते हैं; पारदर्शिता के साथ छोटा साइज पाने के लिए WebP चुनें।',
      useCases: [
        'सोशल शेयरिंग और WhatsApp प्रिव्यू के लिए Open Graph (1200×630 px) कार्ड',
        'ऑनलाइन स्टोर के विस्तृत प्रोडक्ट फोटो',
        'हल्के वाइडस्क्रीन वेबसाइट बैनर',
        'छोटे अक्षरों वाले रंगीन स्कैन सर्टिफिकेट',
      ],
      situations: [
        {
          title: 'सोशल मीडिया व ब्लॉग थंबनेल',
          detail: 'WhatsApp, Facebook और Discover में शेयर लिंक की फोटो 150 KB से कम में तुरंत दिखती है।',
        },
        {
          title: 'डिटेल्ड प्रोडक्ट लिस्टिंग',
          detail: 'कपड़े की बुनाई और प्रोडक्ट लेबल लैपटॉप स्क्रीन पर भी साफ नजर आते हैं।',
        },
        {
          title: '150–200 KB सीमा वाले डॉक्यूमेंट पोर्टल',
          detail: 'स्टैम्प और बारीक लिखावट को बिना कटे अपलोड करने में मदद करता है।',
        },
      ],
      stepsTail: [
        'कवर बैनर, प्रोडक्ट फोटो या स्कैन दस्तावेज़ ड्रॉप करें।',
        'वेब के लिए WebP या डॉक्यूमेंट पोर्टल के लिए JPG चुनें।',
        'Before/After से बारीकी जांचें और सेव करें।',
      ],
      tips: [
        '1200×630 px बैनर 90–135 KB में WebP व JPG दोनों में बेहतरीन दिखता है।',
        'पारदर्शी PNG को WebP में बदलकर 150 KB के अंदर लाएं।',
        'पूरे कैटलॉग को बैच कतार से एक ZIP फाइल में एक्सपोर्ट करें।',
      ],
      tableRows: [
        ['Open Graph / वेब कवर', '1200 × 630 px', 'JPG 90–135 KB; WebP 65–110 KB'],
        ['डिटेल्ड प्रोडक्ट फोटो', '1200 × 1200 px', 'WebP 85–130 KB; JPG 105–145 KB'],
        ['रंगीन सर्टिफिकेट / पेज', '1240 × 1754 px', 'JPG 110–145 KB; WebP 85–125 KB'],
      ],
      extraFaqQ: 'क्या वेबसाइट के मुख्य बैनर या ब्लॉग कवर के लिए 150 KB सही है?',
      extraFaqA: 'हाँ, WebP फॉर्मेट में 1200–1600 px चौड़ाई पर 150 KB बेहतरीन क्वालिटी के साथ तेज़ लोडिंग स्पीड देता है।',
    },
  },
  {
    kb: 200,
    slug: 'compress-image-to-200kb',
    label: '200 KB',
    dims: '1200×900 px – 1920×1080 px',
    qualityRangeId: '80% – 90%',
    qualityRangeHi: '80% – 90%',
    bytesId: '204.800 byte biner',
    bytesHi: '204,800 बाइनरी बाइट्स',
    id: {
      metaTail: 'Untuk banner Full HD dan scan A4 di browser.',
      directContext: 'ekspor WebP atau JPG pada dimensi 1200×900 hingga 1920×1080 px (kualitas 80%–90%) untuk banner Full HD, zoom produk, dan dokumen A4 jelas.',
      whatPara1: 'Dua ratus kilobyte sama dengan 204.800 byte—cukup lega bagi gambar Full HD (1920×1080 px), foto produk berfitur zoom, serta pindaian lembar A4 berwarna.',
      whatPara2: 'Berbeda dengan batas ketat 20 KB atau 50 KB, pada 200 KB hampir tidak ada penurunan ketajaman visual dibanding foto asli 5 MB.',
      formatRec: 'WebP (website) atau JPG (dokumen/universal)',
      limitations: 'PNG tanpa kompresi beresolusi > 2500 px akan melebihi 200 KB; ubah ke WebP atau batasi lebar ke 1920 px.',
      useCases: [
        'Banner utama website Full HD (1920×1080 px) yang cepat dimuat',
        'Foto produk e-commerce mendukung fitur zoom',
        'Scan dokumen A4 (kontrak, ijazah, faktur) penuh dan tajam',
        'Gambar presentasi PowerPoint atau laporan PDF ringan',
      ],
      situations: [
        {
          title: 'Dokumen A4 lengkap berteks kecil',
          detail: 'Klausul kontrak, tanda tangan, dan QR dokumen tetap terbaca sempurna di bawah 200 KB.',
        },
        {
          title: 'Toko online dengan fitur perbesaran (zoom)',
          detail: 'Menjaga detail jahitan dan material tetap bersih tanpa memperlambat halaman produk.',
        },
        {
          title: 'Slide presentasi PowerPoint ramping',
          detail: 'Memangkas ukuran berkas PPTX puluhan megabyte menjadi beberapa megabyte saja.',
        },
      ],
      stepsTail: [
        'Masukkan banner Full HD atau pindaian dokumen ke kotak kerja.',
        'Biarkan Format Asli atau ganti ke WebP khusus halaman website.',
        'Cek kejernihan tulisan pada pratinjau lalu unduh satuan atau ZIP.',
      ],
      tips: [
        'Untuk dokumen A4 berwarna dalam JPG, lebar 1300–1500 px menghasilkan teks sangat tajam.',
        'Membatasi foto kamera 6000 px ke 1920 px mengoptimalkan alokasi kilobyte.',
        'Gunakan unduhan ZIP saat menyiapkan banyak halaman berkas sekaligus.',
      ],
      tableRows: [
        ['Banner web Full HD', '1920 × 1080 px', 'WebP 120–180 KB; JPG 150–198 KB'],
        ['Foto produk zoom HD', '1600 × 1600 px', 'WebP 115–175 KB; JPG 145–195 KB'],
        ['Dokumen A4 berwarna', '1400 × 1980 px', 'JPG 140–192 KB; WebP 110–170 KB'],
      ],
      extraFaqQ: 'Mengapa foto 200 KB terlihat hampir sama seperti file asli 5 MB?',
      extraFaqA: 'Kamera sering menyimpan kualitas 98%–100% yang membengkak karena derau sensor tak kasat mata; menyetel ke ~84% membuang derau itu tanpa merusak detail utama.',
    },
    hi: {
      metaTail: 'Full HD बैनर और साफ A4 दस्तावेज़ स्कैन के लिए।',
      directContext: 'Full HD बैनर (1920×1080 px), प्रोडक्ट ज़ूम और साफ A4 स्कैन के लिए 80%–90% क्वालिटी पर WebP या JPG चुनें।',
      whatPara1: 'दो सौ किलोबाइट (204,800 बाइट्स) Full HD (1920×1080 px) वेबसाइट बैनर, ज़ूम सपोर्ट वाली ई-कॉमर्स फोटो और पूरे A4 पेज के स्कैन दस्तावेज़ों के लिए पर्याप्त जगह देता है।',
      whatPara2: '20 KB या 50 KB की सख्त सीमा के विपरीत, 200 KB पर 5 MB असली फोटो की तुलना में आंखों से कोई अंतर नज़र नहीं आता।',
      formatRec: 'वेबसाइट हेतु WebP; दस्तावेज़ हेतु JPG',
      limitations: '2500px से बड़े लॉसलेस PNG आसानी से 200 KB पार करते हैं; WebP अपनाएं या चौड़ाई 1920px तक सीमित रखें।',
      useCases: [
        'वेबसाइट्स के लिए तेज़ Full HD (1920×1080 px) हीरो बैनर',
        'ज़ूम फीचर वाली हाई-डेफिनिशन प्रोडक्ट इमेज',
        'पूरा A4 पेज स्कैन (डिग्री, एग्रीमेंट, बिल)',
        'PowerPoint स्लाइड्स और हल्के PDF रिपोर्ट ग्राफिक्स',
      ],
      situations: [
        {
          title: 'पूरा A4 दस्तावेज़ व मार्कशीट अपलोड',
          detail: 'छोटे अक्षर, मुहर और बारकोड 200 KB से कम में बिल्कुल स्पष्ट पढ़े जाते हैं।',
        },
        {
          title: 'ज़ूम-फ्रेंडली ऑनलाइन स्टोर',
          detail: 'कपड़ों या उत्पादों की बारीक बनावट पेज को भारी किए बिना साफ दिखती है।',
        },
        {
          title: 'PowerPoint और PDF हल्का करना',
          detail: 'प्रेजेंटेशन की भारी इमेज को 200 KB के भीतर लाकर PPTX साइज बहुत कम करें।',
        },
      ],
      stepsTail: [
        'Full HD बैनर या A4 स्कैन पेज टूल में डालें।',
        'मूल फॉर्मेट रखें या वेब के लिए WebP चुनें।',
        'टेक्स्ट और किनारों की स्पष्टता जांचकर फाइल या ZIP डाउनलोड करें।',
      ],
      tips: [
        'रंगीन A4 स्कैन के लिए JPG में 1300–1500 px चौड़ाई बहुत साफ परिणाम देती है।',
        '6000px कैमरा फोटो को 1920px तक स्केल करने पर प्रत्येक बाइट बेहतर डिटेल देता है।',
        'एक से ज्यादा पन्नों के लिए बैच ZIP एक्सपोर्ट चुनें।',
      ],
      tableRows: [
        ['Full HD हीरो बैनर', '1920 × 1080 px', 'WebP 120–180 KB; JPG 150–198 KB'],
        ['ज़ूम प्रोडक्ट फोटो', '1600 × 1600 px', 'WebP 115–175 KB; JPG 145–195 KB'],
        ['पूरा A4 स्कैन दस्तावेज़', '1400 × 1980 px', 'JPG 140–192 KB; WebP 110–170 KB'],
      ],
      extraFaqQ: '200 KB की इमेज 5 MB ओरिजिनल फोटो जैसी साफ कैसे दिखती है?',
      extraFaqA: 'कैमरे अक्सर 98%–100% क्वालिटी सेव करते हैं जिसमें अदृश्य नॉइज़ साइज तीन गुना बढ़ा देता है; ~84% पर लाने से वही फोटो बिना अंतर दिखे 200 KB में फिट हो जाती है।',
    },
  },
  {
    kb: 300,
    slug: 'compress-image-to-300kb',
    label: '300 KB',
    dims: '1600×1066 px – 2400×1350 px',
    qualityRangeId: '82% – 92%',
    qualityRangeHi: '82% – 92%',
    bytesId: '307.200 byte biner',
    bytesHi: '307,200 बाइनरी बाइट्स',
    id: {
      metaTail: 'Untuk foto properti, banner lebar, dan portofolio.',
      directContext: 'mempertahankan resolusi lebar 1600×1066 hingga 2400×1350 px di kualitas 82%–92% untuk banner desktop, foto properti, dan arsip dokumen rinci.',
      whatPara1: 'Tiga ratus kilobyte (307.200 byte) banyak dipakai pada banner desktop layar lebar, galeri properti, serta portal berkas hukum yang menuntut kejernihan detail.',
      whatPara2: 'Kapasitas ini menjaga transisi cahaya tetap halus di monitor resolusi tinggi tanpa mengirimkan file kamera mentah 10 MB ke internet.',
      formatRec: 'JPG atau WebP',
      limitations: 'Jika file Anda sudah di bawah 300 KB dalam mode "Di bawah batas", alat tidak mengompres ulang agar keaslian piksel terjaga.',
      useCases: [
        'Banner desktop widescreen & tampilan Retina',
        'Foto interior properti, arsitektur, dan hotel',
        'Scan akta, denah ringan, dan berkas legal penuh rincian',
        'Galeri portofolio fotografi daring',
      ],
      situations: [
        {
          title: 'Situs properti dan arsitektur',
          detail: 'Menjaga pencahayaan ruangan dan tekstur material di bawah 300 KB.',
        },
        {
          title: 'Header desktop layar penuh',
          detail: 'Gambar WebP selebar 2200 px tampil mulus dan ringan.',
        },
        {
          title: 'Lampiran email multiberkas',
          detail: 'Mengirim banyak foto tajam dalam satu pesan tanpa melebihi batas lampiran.',
        },
      ],
      stepsTail: [
        'Seret foto kamera atau banner lebar ke area kerja.',
        'Gunakan JPG untuk pengiriman umum atau WebP untuk situs web.',
        'Periksa jumlah MB yang dihemat lalu unduh file atau ZIP.',
      ],
      tips: [
        'Gambar yang sudah lebih kecil dari 300 KB dikembalikan utuh tanpa kehilangan kualitas.',
        'Untuk foto properti di web, WebP mempertahankan rentang cahaya dinamis lebih hemat.',
        'Data lokasi GPS EXIF dihapus otomatis saat pengodean lokal.',
      ],
      tableRows: [
        ['Banner desktop lebar', '2200 × 1238 px', 'WebP 190–275 KB; JPG 235–295 KB'],
        ['Foto interior properti', '2000 × 1333 px', 'JPG 220–290 KB; WebP 175–260 KB'],
        ['Dokumen legal rinci', '1650 × 2338 px', 'JPG 210–285 KB; WebP 165–250 KB'],
      ],
      extraFaqQ: 'Apa yang terjadi jika ukuran foto saya sudah di bawah 300 KB?',
      extraFaqA: 'Pada mode "Di bawah batas (≤)", file dibiarkan apa adanya sehingga tidak terjadi penurunan mutu ulang.',
    },
    hi: {
      metaTail: 'प्रॉपर्टी फोटो, बड़े बैनर और पोर्टफोलियो के लिए।',
      directContext: 'डेस्कटॉप बैनर, रियल एस्टेट फोटो और बारीक कानूनी दस्तावेज़ों के लिए 82%–92% क्वालिटी पर 1600×1066 से 2400×1350 px में सेव करें।',
      whatPara1: 'तीन सौ किलोबाइट (307,200 बाइट्स) वाइड डेस्कटॉप हीरो बैनर, आर्किटेक्चर व प्रॉपर्टी गैलरी और विस्तृत कानूनी दस्तावेज़ पोर्टल्स के लिए उपयुक्त सीमा है।',
      whatPara2: 'इससे बड़ी हाई-DPI स्क्रीन पर भी रंगों की कोमलता और बारीकी कायम रहती है, जबकि 10 MB मूल फाइल का अनावश्यक बोझ हट जाता है।',
      formatRec: 'JPG या WebP',
      limitations: 'यदि कोई इमेज पहले से 300 KB से कम है, तो "सीमा से कम" मोड में गुणवत्ता बचाने हेतु उसे दोबारा कंप्रेस नहीं किया जाता।',
      useCases: [
        'डेस्कटॉप वेबसाइट्स के बड़े वाइडस्क्रीन बैनर',
        'रियल एस्टेट, होटल और इंटीरियर फोटोग्राफी',
        'रजिस्ट्री, नक्शे व बारीक कानूनी दस्तावेज़ स्कैन',
        'हाई-डेफिनिशन फोटोग्राफी पोर्टफोलियो',
      ],
      situations: [
        {
          title: 'रियल एस्टेट और पोर्टफोलियो साइट्स',
          detail: 'कमरों की रोशनी व बनावट बिना ब्लर हुए 300 KB से कम में साफ दिखती है।',
        },
        {
          title: 'वाइड डेस्कटॉप स्क्रीन बैनर',
          detail: '2200px चौड़ी WebP फाइल तेज़ लोडिंग के साथ शानदार लगती है।',
        },
        {
          title: 'ईमेल में कई साफ तस्वीरें भेजना',
          detail: 'एक ही ईमेल में दर्जनों उच्च-गुणवत्ता तस्वीरें अटैच करने योग्य बनाता है।',
        },
      ],
      stepsTail: [
        'बड़े कैमरा फोटो या वाइड बैनर टूल में डालें।',
        'यूनिवर्सल उपयोग हेतु JPG या वेब हेतु WebP चुनें।',
        'बचे हुए MB देखें और सिंगल फाइल या ZIP डाउनलोड करें।',
      ],
      tips: [
        '300 KB से छोटी फाइलें बिना नुकसान के ज्यों की त्यों लौटाई जाती हैं।',
        'वेब पर प्रॉपर्टी फोटो के लिए WebP बेहतर रंग और छोटा साइज देता है।',
        'लोकल एन्कोडिंग में छिपे हुए GPS EXIF टैग अपने आप हट जाते हैं।',
      ],
      tableRows: [
        ['वाइड डेस्कटॉप बैनर', '2200 × 1238 px', 'WebP 190–275 KB; JPG 235–295 KB'],
        ['रियल एस्टेट इंटीरियर फोटो', '2000 × 1333 px', 'JPG 220–290 KB; WebP 175–260 KB'],
        ['विस्तृत कानूनी दस्तावेज़', '1650 × 2338 px', 'JPG 210–285 KB; WebP 165–250 KB'],
      ],
      extraFaqQ: 'यदि मेरी तस्वीर पहले से 300 KB से कम की है तो क्या होगा?',
      extraFaqA: '"सीमा से कम (≤)" मोड में आपकी फाइल बिना अनावश्यक री-कम्प्रेशन के सुरक्षित रूप से वैसी ही लौटा दी जाती है।',
    },
  },
  {
    kb: 500,
    slug: 'compress-image-to-500kb',
    label: '500 KB',
    dims: '1920×1280 px – 3000×2000 px',
    qualityRangeId: '85% – 94%',
    qualityRangeHi: '85% – 94%',
    bytesId: '512.000 byte biner',
    bytesHi: '512,000 बाइनरी बाइट्स',
    id: {
      metaTail: 'Kecilkan foto DSLR multi-megabyte ke browser.',
      directContext: 'menjaga dimensi tinggi 1920×1280 hingga 3000×2000 px pada kualitas 85%–94%, memangkas foto 8 MB ke bawah 500 KB tanpa beda kasat mata.',
      whatPara1: 'Lima ratus kilobyte (512.000 byte) mendekati setengah megabyte—cukup lapang untuk menampung foto kamera DSLR maupun ponsel flagship dengan ketajaman luar biasa.',
      whatPara2: 'Portal klaim asuransi, arsip fotografi, dan lampiran email profesional sering memakai batas 500 KB per foto untuk memangkas ukuran file hingga 90% tanpa mengorbankan kejernihan.',
      formatRec: 'JPG, WebP, atau PNG teroptimasi',
      limitations: 'Tangkapan layar 4K PNG mentah dapat melampaui 500 KB; pilih WebP untuk menjaga transparansi dengan bobot sangat kecil.',
      useCases: [
        'Foto kamera DSLR 24 MP dipangkas dari 10 MB ke < 500 KB',
        'Bukti foto klaim asuransi dan dokumentasi proyek',
        'Gambar latar Retina dan lookbook katalog',
        'Potongan produk PNG transparan beresolusi besar',
      ],
      situations: [
        {
          title: 'Klaim asuransi & dokumentasi lapangan',
          detail: 'Unggah puluhan foto bukti resolusi tinggi tanpa membuat portal melambat.',
        },
        {
          title: 'Pengiriman galeri foto dalam ZIP',
          detail: 'Kecilkan satu folder pemotretan langsung di browser lalu unduh satu file ZIP.',
        },
        {
          title: 'Layar Retina berkerapatan piksel tinggi',
          detail: 'Menampilkan detail halus hingga lebar 3000 px.',
        },
      ],
      stepsTail: [
        'Pilih foto resolusi besar atau seluruh folder kamera.',
        'Biarkan format asli atau gunakan WebP untuk publikasi web.',
        'Periksa perbandingan visual lalu unduh tunggal atau ZIP.',
      ],
      tips: [
        'Kamera sering menyimpan di kualitas 99%; menurunkan ke ~87% memangkas 7 MB jadi < 500 KB secara alami.',
        'Foto yang sudah di bawah 500 KB tetap utuh dalam mode "Di bawah batas".',
        'Metadata GPS EXIF kamera terhapus otomatis demi privasi.',
      ],
      tableRows: [
        ['Foto kamera DSLR 24 MP', '2800 × 1867 px', 'JPG 360–480 KB; WebP 290–430 KB'],
        ['Latar Retina desktop', '2560 × 1440 px', 'WebP 310–445 KB; JPG 390–490 KB'],
        ['PNG transparan besar', '1400 × 1400 px', 'WebP 220–380 KB; PNG 360–495 KB'],
      ],
      extraFaqQ: 'Bagaimana mengecilkan foto 8 MB ke bawah 500 KB tanpa memotong gambar?',
      extraFaqA: 'Pencarian biner menurunkan kualitas berlebih dari ~99% ke sekitar 87%, mencapai ukuran di bawah 500 KB pada resolusi tetap tinggi.',
    },
    hi: {
      metaTail: 'बड़े DSLR फोटो को बिना कटे कम साइज में बदलें।',
      directContext: '8 MB कैमरा फोटो को 1920×1280 से 3000×2000 px पर 85%–94% बेहतरीन क्वालिटी के साथ सीधे ब्राउज़र में 500 KB से कम करें।',
      whatPara1: 'पांच सौ किलोबाइट (512,000 बाइट्स) लगभग आधा मेगाबाइट होता है—जो DSLR कैमरे और फ्लैगशिप मोबाइल से ली गई हाई-रिज़ॉल्यूशन तस्वीरों को बेहतरीन डिटेल के साथ रखने में सक्षम है।',
      whatPara2: 'बीमा क्लेम पोर्टल, फोटोग्राफी प्रूफ और हाई-रिज़ॉल्यूशन ईमेल अटैचमेंट अक्सर 500 KB की सीमा रखते हैं ताकि फाइलें 85%–92% हल्की होकर भी बिल्कुल असली जैसी दिखें।',
      formatRec: 'JPG, WebP या ऑप्टिमाइज़्ड PNG',
      limitations: 'बड़े 4K PNG स्क्रीनशॉट 500 KB से ऊपर जा सकते हैं; पारदर्शिता के साथ छोटा साइज रखने हेतु WebP चुनें।',
      useCases: [
        '10 MB DSLR कैमरा फोटो को < 500 KB करना',
        'बीमा क्लेम, सर्वे और प्रोजेक्ट प्रूफ फोटो',
        'रेटिना डेस्कटॉप वॉलपेपर और लुकबुक गैलरी',
        'हाई-डेफिनिशन पारदर्शी PNG प्रोडक्ट इमेज',
      ],
      situations: [
        {
          title: 'बीमा व फील्ड निरीक्षण दस्तावेज़',
          detail: 'बिना पोर्टल रुके हाई-रिज़ॉल्यूशन सबूत वाली दर्जनों तस्वीरें अपलोड करें।',
        },
        {
          title: 'पूरे फोटो एल्बम को ZIP में बदलना',
          detail: 'ब्राउज़र में पूरा फोल्डर प्रोसेस कर एक कॉम्पैक्ट ZIP डाउनलोड करें।',
        },
        {
          title: 'हाई-DPI रेटिना स्क्रीन',
          detail: '3000 px तक चौड़ी तस्वीरों की बारीक बनावट सुरक्षित रहती है।',
        },
      ],
      stepsTail: [
        'अपनी हाई-रिज़ॉल्यूशन तस्वीरें या पूरा फोल्डर चुनें।',
        'मूल फॉर्मेट रखें या वेब पब्लिशिंग के लिए WebP चुनें।',
        'कुल बचत देखकर सिंगल फाइल या ZIP डाउनलोड करें।',
      ],
      tips: [
        'कैमरे की अतिरिक्त 99% क्वालिटी को ~87% करने से 7 MB फाइल बिना क्रॉप के 500 KB से कम हो जाती है।',
        '500 KB से पहले से छोटी फाइलें अपरिवर्तित रहती हैं।',
        'लोकेशन वाले EXIF GPS टैग स्वतः हट जाते हैं।',
      ],
      tableRows: [
        ['DSLR 24 MP कैमरा फोटो', '2800 × 1867 px', 'JPG 360–480 KB; WebP 290–430 KB'],
        ['रेटिना डेस्कटॉप बैकग्राउंड', '2560 × 1440 px', 'WebP 310–445 KB; JPG 390–490 KB'],
        ['बड़ा पारदर्शी PNG', '1400 × 1400 px', 'WebP 220–380 KB; PNG 360–495 KB'],
      ],
      extraFaqQ: '8 MB कैमरा फोटो को बिना क्रॉप किए 500 KB से कम कैसे करें?',
      extraFaqA: 'बाइनरी सर्च कैमरे की अनावश्यक 99% क्वालिटी को ~87% पर संतुलित कर देता है जिससे हाई रिज़ॉल्यूशन में ही साइज 500 KB के नीचे आ जाता है।',
    },
  },
  {
    kb: 1024,
    slug: 'compress-image-to-1mb',
    label: '1 MB',
    dims: '2500×1667 px – 4000×3000 px',
    qualityRangeId: '88% – 95%',
    qualityRangeHi: '88% – 95%',
    bytesId: '1.048.576 byte biner',
    bytesHi: '1,048,576 बाइनरी बाइट्स',
    id: {
      metaTail: 'Pangkas foto 5 MB–25 MB ke bawah 1 MB lokal.',
      directContext: 'mempertahankan resolusi 2500×1667 hingga 4000×3000 px pada kualitas 88%–95% untuk foto kamera 48 MP, pracetak, dan portal batas 1 MB.',
      whatPara1: 'Satu megabyte sama dengan 1.048.576 byte biner (1.024 KB). Batas ini sangat populer untuk memangkas foto ponsel 48 MP atau kamera 8 MB–24 MB tanpa kehilangan detail cetak.',
      whatPara2: 'Pada 1 MB hampir tidak perlu menurunkan resolusi di bawah 3000–4000 px; cukup membuang kompresi berlebih 99% bawaan kamera serta metadata EXIF.',
      formatRec: 'JPG atau WebP (PNG untuk grafis besar)',
      limitations: 'Beberapa server mengecek 1.000.000 byte desimal (≈976 KB); masukkan target kustom 950 KB bila formulir sangat ketat.',
      useCases: [
        'Foto kamera DSLR atau HP 48 MP dari 10 MB–25 MB ke < 1 MB',
        'Portal lomba foto, cetak profesional, dan dokumen resmi 1 MB',
        'Tangkapan layar 4K dan ilustrasi teknis resolusi penuh',
        'Aset PNG transparan beresolusi tinggi untuk desain',
      ],
      situations: [
        {
          title: 'Portal resmi dan lomba berbatas 1 MB',
          detail: 'Menjaga resolusi besar 4000 px tetap tajam tanpa melewati batas unggahan.',
        },
        {
          title: 'Menghemat penyimpanan album foto secara massal',
          detail: 'Proses folder berisi puluhan foto 15 MB di RAM peramban dan unduh satu ZIP.',
        },
        {
          title: 'Materi pracetak dan portofolio 4K',
          detail: 'Mengurangi 80%–90% ruang tanpa perbedaan visual saat diperiksa dekat.',
        },
      ],
      stepsTail: [
        'Masukkan foto asli beresolusi penuh atau pilih folder kamera.',
        'Pertahankan Format Asli untuk kompatibilitas cetak atau pilih WebP.',
        'Pastikan hasil di bawah 1 MB lalu unduh satuan atau arsip ZIP.',
      ],
      tips: [
        'Bila portal menghitung 1.000.000 byte pas, ketik batas kustom 950 KB untuk aman.',
        'File yang sudah di bawah 1 MB tidak diubah pada mode "Di bawah batas".',
        'Bebas batas harian—cocok membersihkan folder foto kamera berukuran gigabyte.',
      ],
      tableRows: [
        ['Foto HP 48 MP / DSLR', '4000 × 3000 px', 'JPG 760–960 KB; WebP 620–860 KB'],
        ['Tangkapan layar 4K UI', '3840 × 2160 px', 'WebP 580–890 KB; PNG 780–990 KB'],
        ['Dokumen dua halaman / cetak', '2600 × 3600 px', 'JPG 720–940 KB; WebP 590–840 KB'],
      ],
      extraFaqQ: 'Mengapa file 1.010 KB bisa ditolak portal yang bertuliskan batas 1 MB?',
      extraFaqA: 'Sebagian sistem menghitung 1 MB secara desimal (1.000.000 byte ≈ 976 KB). Gunakan batas kustom 950 KB agar lolos di sistem desimal maupun biner.',
    },
    hi: {
      metaTail: '5 MB से 25 MB फोटो को हाई रिज़ॉल्यूशन में 1 MB करें।',
      directContext: '48 MP मोबाइल या DSLR कैमरा फोटो (8 MB–25 MB) को 2500×1667 से 4000×3000 px व 88%–95% क्वालिटी पर 1 MB से कम करें।',
      whatPara1: 'एक मेगाबाइट का मतलब 1,048,576 बाइनरी बाइट्स (या 1,024 KB) होता है। इस स्तर पर 8 MB से 25 MB की भारी कैमरा तस्वीरों को प्रिंट-रेडी रिज़ॉल्यूशन में 1 MB के भीतर लाया जाता है।',
      whatPara2: '1 MB के अंदर 3000–4000 पिक्सल आकार घटाने की शायद ही कभी जरूरत पड़े—सिर्फ अतिरिक्त 99% कैमरा ओवरहेड और EXIF डेटा हटाने से साइज 85% घट जाता है।',
      formatRec: 'JPG या WebP (बड़े ग्राफिक्स हेतु PNG)',
      limitations: 'कुछ वेबसाइटें 1 MB को 1,000,000 डेसिमल बाइट्स (≈976 KB) मानती हैं; ऐसी सख्त साइटों पर कस्टम 950 KB सेट करें।',
      useCases: [
        '48 MP फोन व DSLR कैमरा की 10 MB–25 MB तस्वीरों को < 1 MB करना',
        'सरकारी पोर्टल, फोटोग्राफी प्रतियोगिता व प्रिंट प्रूफ अपलोड',
        '4K UI स्क्रीनशॉट और बड़े तकनीकी नक्शे',
        'डिजाइनिंग हेतु बड़े पारदर्शी PNG ग्राफिक्स',
      ],
      situations: [
        {
          title: '1 MB सीमा वाले आधिकारिक पोर्टल',
          detail: '4000 px जैसी बड़ी फोटो की पूरी बारीकी बचाकर सुरक्षित अपलोड करता है।',
        },
        {
          title: 'पूरे कैमरा एल्बम की मेमोरी बचत',
          detail: 'बिना क्लाउड अपलोड का इंतज़ार किए दर्जनों 15 MB फाइलों को सेकंडों में ZIP बनाएं।',
        },
        {
          title: 'प्रिंट प्रूफ और 4K डिस्प्ले',
          detail: 'ज़ूम करके देखने पर भी असली जैसी स्पष्टता और 85% स्टोरेज बचत।',
        },
      ],
      stepsTail: [
        'अपनी असली हाई-रिज़ॉल्यूशन फोटो या पूरा फोल्डर डालें।',
        'प्रिंट व पोर्टल हेतु मूल फॉर्मेट या वेब हेतु WebP चुनें।',
        '1 MB से कम साइज जांचकर अलग फाइल या ZIP डाउनलोड करें।',
      ],
      tips: [
        'डेसिमल बाइट चेक करने वाले पोर्टल के लिए कस्टम मान 950 KB सेट करना सुरक्षित रहता है।',
        'पहले से 1 MB से कम वाली फोटो पर कोई री-कम्प्रेशन नहीं किया जाता।',
        'कोई दैनिक लिमिट नहीं—बड़े एल्बम मुफ्त में साफ करें।',
      ],
      tableRows: [
        ['48 MP फोन / DSLR फोटो', '4000 × 3000 px', 'JPG 760–960 KB; WebP 620–860 KB'],
        ['4K डिज़ाइन स्क्रीनशॉट', '3840 × 2160 px', 'WebP 580–890 KB; PNG 780–990 KB'],
        ['बड़ा प्रिंट या डबल-पेज स्कैन', '2600 × 3600 px', 'JPG 720–940 KB; WebP 590–840 KB'],
      ],
      extraFaqQ: 'यदि पोर्टल 1 MB सीमा लिखता है तो 1,010 KB फाइल क्यों रिजेक्ट हो सकती है?',
      extraFaqA: 'कुछ सर्वर 1 MB को 1,000,000 बाइट्स (≈976 KB) गिनते हैं। कस्टम 950 KB चुनने पर फाइल हर पोर्टल में पास हो जाती है।',
    },
  },
];

function buildIdProfile(seed: IdHiSeed): MilestoneOverride {
  const s1 = getSizeKeywordVariants('S1', seed.kb, 'id')!;
  const s2 = getSizeKeywordVariants('S2', seed.kb, 'id')!;
  const s3 = getSizeKeywordVariants('S3', seed.kb, 'id')!;
  const s4 = getSizeKeywordVariants('S4', seed.kb, 'id')!;
  const s5 = getSizeKeywordVariants('S5', seed.kb, 'id')!;
  const s6 = getSizeKeywordVariants('S6', seed.kb, 'id')!;
  const s7 = getSizeKeywordVariants('S7', seed.kb, 'id')!;

  return {
    label: seed.label,
    primaryKeyword: s1.variantA,
    keywordVariants: [s1.variantB, s2.variantA, s3.variantA, s4.variantA, s5.variantA, s6.variantA, s7.variantA],
    title: `${capitalize(s1.variantA)} Gratis – ImageCompressPlus`,
    metaDescription: `Pakai ${s2.variantA} untuk ${s1.variantB} di browser dan ${s7.variantB}. ${seed.id.metaTail}`,
    h1: `${capitalize(s1.variantA)} Online`,
    directAnswer: `Untuk ${s1.variantB} dengan hasil tetap jelas, ${seed.id.directContext}`,
    whatSizeMeans: [
      `${seed.id.whatPara1} Halaman ini berfungsi sebagai ${s2.variantB} khusus untuk ${s5.variantA}.`,
      `${seed.id.whatPara2} Pencarian kualitas biner memudahkan Anda ${s5.variantB} langsung di browser tanpa mengunggah dokumen pribadi ke server.`,
    ],
    idealUseCases: seed.id.useCases,
    situations: [
      {
        title: `${seed.id.situations[0].title} (${s3.variantA})`,
        detail: `${seed.id.situations[0].detail} Dapatkan ${s3.variantB} yang tetap tajam dibaca.`,
      },
      seed.id.situations[1],
      seed.id.situations[2],
    ],
    recommendedDimensions: seed.dims,
    recommendedFormat: seed.id.formatRec,
    expectedQualityRange: seed.qualityRangeId,
    limitations: seed.id.limitations,
    steps: [
      `Seret file JPG, PNG, atau WebP untuk ${s7.variantA} di memori browser.`,
      seed.id.stepsTail[0],
      `Pastikan preset ${seed.label} aktif pada mode "Di bawah batas (≤)".`,
      seed.id.stepsTail[1],
      seed.id.stepsTail[2],
    ],
    tipsOverLimit: seed.id.tips,
    sizeTable: {
      headers: ['Jenis gambar', 'Lebar awal disarankan', 'Perkiraan hasil JPG vs WebP'],
      rows: seed.id.tableRows,
    },
    faqs: [
      {
        q: `${capitalize(s6.variantA)} tanpa unggah ke server?`,
        a: `Masukkan gambar di atas, pastikan ${seed.label} dengan penskalaan pintar aktif, lalu tekan kompres. Semua berjalan lokal di peramban Anda.`,
      },
      {
        q: `${capitalize(s6.variantB)} tetap tajam pada ${seed.label}?`,
        a: `Untuk mendapatkan ${s4.variantA} yang rapi, potong tepi kosong lebih dulu lalu gunakan format JPG atau WebP ketimbang PNG foto.`,
      },
      {
        q: `Bisakah membuat ${s4.variantB} berlatar transparan?`,
        a: `Bisa: pilih WebP di Format Output. WebP menjaga latar belakang transparan dengan ukuran 25%–35% lebih ringkas agar pas sebagai ${s4.variantB}.`,
      },
      {
        q: `Mengapa foto HP 4000 px tidak muat di ${seed.label} tanpa pengecilan?`,
        a: `Pada kualitas terendah sekalipun, jutaan piksel melebihi ${seed.bytesId}. Penskalaan bertahap menurunkan dimensi agar ${s2.variantA} menjaga kejernihan.`,
      },
      {
        q: `Apa arti status Umpan Balik Kualitas Jujur setelah selesai?`,
        a: `Menampilkan secara transparan apakah batas tercapai dengan tajam, mendekati target, atau butuh penskalaan dimensi.`,
      },
      {
        q: seed.id.extraFaqQ,
        a: seed.id.extraFaqA,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'how-to-compress-an-image', label: 'Cara Mengompres Gambar Langkah demi Langkah' },
      { slug: 'jpg-vs-png-vs-webp', label: 'Panduan JPG vs PNG vs WebP' },
    ],
    lastUpdated: '2026-12-03',
  };
}

function buildHiProfile(seed: IdHiSeed): MilestoneOverride {
  const s1 = getSizeKeywordVariants('S1', seed.kb, 'hi')!;
  const s2 = getSizeKeywordVariants('S2', seed.kb, 'hi')!;
  const s3 = getSizeKeywordVariants('S3', seed.kb, 'hi')!;
  const s4 = getSizeKeywordVariants('S4', seed.kb, 'hi')!;
  const s5 = getSizeKeywordVariants('S5', seed.kb, 'hi')!;
  const s6 = getSizeKeywordVariants('S6', seed.kb, 'hi')!;
  const s7 = getSizeKeywordVariants('S7', seed.kb, 'hi')!;

  return {
    label: seed.label,
    primaryKeyword: s1.variantA,
    keywordVariants: [s1.variantB, s2.variantA, s3.variantA, s4.variantA, s5.variantA, s6.variantA, s7.variantA],
    title: `${s1.variantA} – ImageCompressPlus`,
    metaDescription: `इस ${s2.variantA} से ब्राउज़र में ${s1.variantB} व ${s7.variantB} मुफ़्त करें। ${seed.hi.metaTail}`,
    h1: `${s1.variantA} ऑनलाइन (बिना अपलोड)`,
    directAnswer: `किसी भी तस्वीर को ${s1.variantB} करने के लिए ${seed.hi.directContext}`,
    whatSizeMeans: [
      `${seed.hi.whatPara1} यह पेज खास तौर पर ${s5.variantA} के लिए समर्पित ${s2.variantB} (image compressor ${seed.kb >= 1024 ? '1mb' : `${seed.kb}kb`}) है।`,
      `${seed.hi.whatPara2} यहाँ स्मार्ट बाइनरी सर्च बताता है कि आसानी से ${s5.variantB} और बिना किसी सर्वर अपलोड के फाइल सेव करें।`,
    ],
    idealUseCases: seed.hi.useCases,
    situations: [
      {
        title: `${seed.hi.situations[0].title} (${s3.variantA})`,
        detail: `${seed.hi.situations[0].detail} यह विकल्प आसानी से ${s3.variantB} करने में मदद करता है।`,
      },
      seed.hi.situations[1],
      seed.hi.situations[2],
    ],
    recommendedDimensions: seed.dims,
    recommendedFormat: seed.hi.formatRec,
    expectedQualityRange: seed.qualityRangeHi,
    limitations: seed.hi.limitations,
    steps: [
      `अपने ब्राउज़र में ${s7.variantA} करने के लिए JPG, PNG या WebP फाइल डालें।`,
      seed.hi.stepsTail[0],
      `सुनिश्चित करें कि ${seed.label} और "सीमा से कम (≤)" विकल्प चुना गया है।`,
      seed.hi.stepsTail[1],
      seed.hi.stepsTail[2],
    ],
    tipsOverLimit: seed.hi.tips,
    sizeTable: {
      headers: ['इमेज का प्रकार', 'सुझाई गई शुरुआती चौड़ाई', 'अनुमानित JPG vs WebP परिणाम'],
      rows: seed.hi.tableRows,
    },
    faqs: [
      {
        q: `${s6.variantA} बिना सर्वर अपलोड किए?`,
        a: `ऊपर दिए टूल में इमेज डालें, ${seed.label} और स्मार्ट स्केलिंग चालू रखकर कंप्रेस बटन दबाएं। पूरी प्रोसेसिंग आपके ब्राउज़र में होती है।`,
      },
      {
        q: `${s6.variantB} ताकि फोटो की शार्पनेस बनी रहे?`,
        a: `स्पष्ट ${s4.variantA} पाने के लिए अनावश्यक खाली किनारा पहले काट लें और PNG के बजाय JPG या WebP चुनें।`,
      },
      {
        q: `क्या पारदर्शी बैकग्राउंड वाली ${s4.variantB} बन सकती है?`,
        a: `हाँ, आउटपुट फॉर्मेट में WebP चुनें। यह PNG से 25%–35% कम जगह में ट्रांसपेरेंसी सुरक्षित रखकर ${s4.variantB} तैयार करता है।`,
      },
      {
        q: `4000 px मोबाइल फोटो बिना डाइमेंशन कम किए ${seed.label} में क्यों नहीं समाती?`,
        a: `न्यूनतम क्वालिटी पर भी करोड़ों पिक्सल ${seed.bytesHi} से बड़े रहते हैं। स्मार्ट स्केलिंग पिक्सल संतुलित कर ${s2.variantA} को स्पष्ट आउटपुट देने देती है।`,
      },
      {
        q: `कम्प्रेशन के बाद क्वालिटी स्टेटस क्या दिखाता है?`,
        a: `हमारा पारदर्शी बैज साफ बताता है कि टारगेट अच्छी क्वालिटी में हासिल हुआ, करीब पहुंचा या डाइमेंशन स्केलिंग की आवश्यकता पड़ी।`,
      },
      {
        q: seed.hi.extraFaqQ,
        a: seed.hi.extraFaqA,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'how-to-compress-an-image', label: 'इमेज कंप्रेस करने की पूरी विधि' },
      { slug: 'jpg-vs-png-vs-webp', label: 'JPG बनाम PNG बनाम WebP गाइड' },
    ],
    lastUpdated: '2026-12-03',
  };
}

export const WAVE_L1_ID_PROFILES: Record<string, MilestoneOverride> = Object.fromEntries(
  WAVE_L1_ID_HI_SEEDS.map((seed) => [seed.slug, buildIdProfile(seed)]),
);

export const WAVE_L1_HI_PROFILES: Record<string, MilestoneOverride> = Object.fromEntries(
  WAVE_L1_ID_HI_SEEDS.map((seed) => [seed.slug, buildHiProfile(seed)]),
);
