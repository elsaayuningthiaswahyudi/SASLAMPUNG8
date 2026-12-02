// Bank Soal Ujian Sumatif Akhir Semester (SAS) — Bahasa Lampung Kelas 8
// Materi: Pepaccogh, Lamban, & Unsur Kebahasaan
// Total: 50 Soal Pilihan Ganda (dilengkapi gambar aksara pada soal nomor 3, 6, 7, 9, dan 10)

window.EXAM_METADATA = {
  title: "Sumatif Akhir Semester — Bahasa Lampung Kelas 8",
  subject: "Bahasa Lampung",
  grade: "Kelas 8 SMP/MTs",
  material: "Pepaccogh, Lamban, & Unsur Kebahasaan",
  totalQuestions: 50,
  durationMinutes: 90,
  defaultAccessCode: "SASLAMPUNG8",
  maxViolations: 3,
  // Opsional: tempelkan URL Web App Google Apps Script (/exec) di sini jika ujian diakses dari banyak perangkat
  spreadsheetWebhookUrl: "https://script.google.com/macros/s/AKfycbx8vXG9Heqk04kF1X0P4AsGfNcgTVqf3RCDfD5kuzEf4mS1jI8JiAgdrFwO8vXxe1FoaA/exec"
};

window.EXAM_PASSAGES = {};

window.EXAM_QUESTIONS = [
  {
    id: 1,
    bab: "Pepaccogh",
    question:
      "Seni tradisional lisan hulun lampung sai digunako guwai nyampaiko cerita atau masalah sesuai urutan kejadian, mak putuk-putuk, kejadianni jelas ghik sesuai dialami tokoh tersebut...",
    options: {
      A: "wawarahan",
      B: "bebalahan",
      C: "pepaccogh",
      D: "memmang"
    },
    answer: "C",
    explanation:
      "Pepaccogh adalah seni sastra lisan tradisional Lampung yang disampaikan berurutan, jelas, dan memuat nasihat atau kisah tokoh."
  },
  {
    id: 2,
    bab: "Pepaccogh",
    question:
      "Pepaccogh dikeniko guwai ngeni nasihat jama sepasang pengantin waktu tiyan haga dikeni adok. Adok memiliki arti...",
    options: {
      A: "nama adat",
      B: "nama untuk pria",
      C: "nama untuk wanita",
      D: "kakak perempuan"
    },
    answer: "A",
    explanation: "Adok dalam adat Lampung berarti gelar atau nama adat."
  },
  {
    id: 3,
    bab: "Pepaccogh",
    image: "assets/images/soal-3.png",
    question: "Perhatikan aksara Lampung pada gambar di atas ....",
    options: {
      A: "sultan",
      B: "dalom",
      C: "batin",
      D: "pangiran"
    },
    answer: "B",
    explanation: "Sesuai kunci jawaban naskah soal nomor 3, jawabannya adalah dalom (B)."
  },
  {
    id: 4,
    bab: "Pepaccogh",
    question: "Selain pepaccogh wat munih istilah wawancan. Kapan wawancan disampaiko...",
    options: {
      A: "musyawarah",
      B: "waktu pernikahan",
      C: "makan besar",
      D: "ulang tahun"
    },
    answer: "B",
    explanation: "Wawancan disampaikan pada acara pernikahan adat Lampung."
  },
  {
    id: 5,
    bab: "Pepaccogh",
    question: "Api perbedaan pepaccogh ghik pantun...",
    options: {
      A: "pantun bersajak ab/ab sedangkan pepaccogh bersajak abcd",
      B: "pantun memiliki sampiran sedangkan pepaccogh semua baris berupa isi",
      C: "pantun berisi nasihat sedangkan pepaccogh berisi hiburan",
      D: "pantun tidak memiliki sampiran sedangkan pepaccogh memiliki sampiran"
    },
    answer: "B",
    explanation:
      "Pantun memiliki sampiran dan isi, sedangkan seluruh baris pada pepaccogh merupakan isi."
  },
  {
    id: 6,
    bab: "Pepaccogh",
    image: "assets/images/soal-6.png",
    question: "Lanjutkan bunyi pepaccogh dibah sinji iyulah...",
    options: {
      A: "ngelama di jaga baya// ngelebbu di labuhan ratu",
      B: "anjak lebbu tigoh kelama// asal usulni tattu",
      C: "kekalau ia wat guna// di kuti anak uppu",
      D: "disiplin sai utama// dang lalai jama wattu"
    },
    answer: "A",
    explanation:
      "Lanjutan bunyi pepaccogh sesuai aksara pada gambar nomor 6 adalah 'ngelama di jaga baya// ngelebbu di labuhan ratu'."
  },
  {
    id: 7,
    bab: "Pepaccogh",
    image: "assets/images/soal-7.png",
    question: "Aksara dibawah ini dibaca...",
    options: {
      A: "sultan yang agung",
      B: "pangeran yang mulia",
      C: "pangeran bangsa raja",
      D: "pangeran bangsa kita"
    },
    answer: "C",
    explanation: "Aksara pada gambar nomor 7 dibaca 'pangeran bangsa raja'."
  },
  {
    id: 8,
    bab: "Unsur Kebahasaan",
    question:
      "Pengemis sina “balak hati”, walau mak dikeni ia mak marah. Dilom kalimat di unggak, kata sai diberi tanda kutip makna ni iyulah...",
    options: {
      A: "besar hati",
      B: "lapang dada",
      C: "tebal muka",
      D: "ringan tangan"
    },
    answer: "B",
    explanation:
      "Ungkapan 'balak hati' pada konteks kalimat tersebut bermakna lapang dada / sabar."
  },
  {
    id: 9,
    bab: "Unsur Kebahasaan",
    image: "assets/images/soal-9.png",
    question: "Makna kata dibah sinji iyulah...",
    options: {
      A: "sombong",
      B: "pemalas",
      C: "tidak tau malu",
      D: "tidak sombong"
    },
    answer: "D",
    explanation: "Sesuai aksara pada gambar nomor 9, maknanya adalah 'tidak sombong'."
  },
  {
    id: 10,
    bab: "Unsur Kebahasaan",
    image: "assets/images/soal-10.png",
    question: "Kata yang bercetak tebal memiliki arti...",
    options: {
      A: "tebal muka",
      B: "rendah hati",
      C: "tebal kuping",
      D: "panjang tangan"
    },
    answer: "A",
    explanation:
      "Bagian yang digarisbawahi pada gambar nomor 10 (kedol pudak) memiliki arti 'tebal muka'."
  },
  {
    id: 11,
    bab: "Unsur Kebahasaan",
    question:
      "Andi sanak sai pemalas, unggal ghani ia mak lapah sekula. Ungkapan sai cocok untuk andi iyulah..",
    options: {
      A: "kedol pudak",
      B: "ibah hati",
      C: "biyak beghik",
      D: "hapang pungu"
    },
    answer: "C",
    explanation: "'Biyak beghik' adalah ungkapan untuk orang yang pemalas (berat pantat)."
  },
  {
    id: 12,
    bab: "Lamban",
    question: "Atap nuwo balak/lamban balak terbuat dari...",
    options: {
      A: "ijuk enau",
      B: "baja ringan",
      C: "genteng",
      D: "asbes"
    },
    answer: "A",
    explanation: "Atap rumah adat tradisional Lampung (nuwo balak/lamban balak) terbuat dari ijuk enau."
  },
  {
    id: 13,
    bab: "Lamban",
    question:
      "Untuk naik ke rumah panggung orang lampung kita menaiki tangga. “tangga” dalam bahasa lampung iyulah...",
    options: {
      A: "ijan",
      B: "pates",
      C: "lapangan",
      D: "sebai"
    },
    answer: "A",
    explanation: "Tangga rumah panggung dalam bahasa Lampung disebut 'ijan'."
  },
  {
    id: 14,
    bab: "Lamban",
    question:
      "Ruangan di lamban hulun lampung sai digunako guwai kamar miyanak sai maghing ghik mandiko mayat lamun wat miyanak sai ninggal iyulah...",
    options: {
      A: "pates",
      B: "serambi",
      C: "lembe pates",
      D: "lapangan agung"
    },
    answer: "C",
    explanation:
      "Lembe pates adalah bagian ruangan yang digunakan untuk keluarga yang sakit serta memandikan jenazah."
  },
  {
    id: 15,
    bab: "Lamban",
    question: "Bentuk bagian atap lamban hulun lampung iyulah...",
    options: {
      A: "segitiga",
      B: "bujur sangkar",
      C: "prisma",
      D: "limas"
    },
    answer: "D",
    explanation: "Atap rumah adat Lampung (lamban) berbentuk limas."
  },
  {
    id: 16,
    bab: "Lamban",
    question:
      "Lamun gham nemui di lamban hulun lampung mesti cakak ijan. Dibah sinji iyulah alasan sesuai pernyataan di unggak, kecuali...",
    options: {
      A: "ulih pintuni diunggak",
      B: "ulih bentukni panggung",
      C: "ulih jelmani diunggak unyin",
      D: "ulih ruang temuini wat diunggak"
    },
    answer: "C",
    explanation:
      "Yang bukan merupakan alasan harus menaiki tangga (kecuali) adalah 'ulih jelmani diunggak unyin' (C)."
  },
  {
    id: 17,
    bab: "Lamban",
    question: "Lamun gham haga kughuk lamban hulun lampung gham mesti...",
    options: {
      A: "cakak ijan pai",
      B: "ngetuk ghanguk pai",
      C: "ngeniko salam",
      D: "mencet bel pai"
    },
    answer: "A",
    explanation:
      "Karena berbentuk rumah panggung, untuk masuk ke lamban harus menaiki tangga terlebih dahulu ('cakak ijan pai')."
  },
  {
    id: 18,
    bab: "Unsur Kebahasaan",
    question: "Megungko kata dasarni...",
    options: {
      A: "megung",
      B: "pegung",
      C: "gungko",
      D: "meko"
    },
    answer: "B",
    explanation: "Kata 'megungko' berasal dari kata dasar 'pegung' (pegang)."
  },
  {
    id: 19,
    bab: "Unsur Kebahasaan",
    question:
      "Mak lagi “nyusui” adik di lamban. Kata sai bertanda kutip kata dasarni iyulah...",
    options: {
      A: "nyusu",
      B: "sui",
      C: "nyusui",
      D: "susu"
    },
    answer: "D",
    explanation: "Kata berimbuhan 'nyusui' memiliki kata dasar 'susu'."
  },
  {
    id: 20,
    bab: "Unsur Kebahasaan",
    question:
      "“penanoman” mangrove di pantai bagus. Kata sai bertanda kutip kata dasarni iyulah...",
    options: {
      A: "nanom",
      B: "pena",
      C: "nanoman",
      D: "tanom"
    },
    answer: "D",
    explanation: "Kata 'penanoman' berasal dari kata dasar 'tanom' (tanam)."
  },
  {
    id: 21,
    bab: "Lamban",
    question: "Artini “lamban” yakdo...",
    options: {
      A: "desa",
      B: "rumah",
      C: "sekolah",
      D: "penginapan"
    },
    answer: "B",
    explanation: "'Lamban' dalam bahasa Lampung berarti rumah."
  },
  {
    id: 22,
    bab: "Lamban",
    question: "Sinonim anjak “lamban”...",
    options: {
      A: "nuwo",
      B: "tiyuh",
      C: "tigoh",
      D: "pekon"
    },
    answer: "A",
    explanation: "Sinonim dari 'lamban' (rumah) adalah 'nuwo'."
  },
  {
    id: 23,
    bab: "Pepaccogh",
    question: "Huruf aksara lampung sai ke limo iyulah...",
    options: {
      A: "P",
      B: "B",
      C: "G",
      D: "H"
    },
    answer: "B",
    explanation: "Urutan aksara Lampung (ka, ga, nga, pa, ba) huruf kelimanya adalah 'ba' (B)."
  },
  {
    id: 24,
    bab: "Pepaccogh",
    question: "Hulun lampung dikeni adok, ki ya khadu...",
    options: {
      A: "begawi",
      B: "meghanai",
      C: "belamban",
      D: "balak"
    },
    answer: "C",
    explanation: "Orang Lampung diberi gelar adat (adok) apabila ia sudah berumah tangga ('belamban')."
  },
  {
    id: 25,
    bab: "Pepaccogh",
    question: "Pepaccogh ghik di sampaiko jama...",
    options: {
      A: "dilaguko",
      B: "dibaca",
      C: "ditulis",
      D: "disampaiko"
    },
    answer: "A",
    explanation: "Pepaccogh biasanya disampaikan dengan cara dilagukan/ditembangkan ('dilaguko')."
  },
  {
    id: 26,
    bab: "Pepaccogh",
    question: "Pengenian adok dilaksanko dilom acagha...",
    options: {
      A: "pernikahan",
      B: "saibatin",
      C: "peminggir",
      D: "melinting"
    },
    answer: "A",
    explanation: "Pemberian adok dilaksanakan dalam acara pernikahan adat."
  },
  {
    id: 27,
    bab: "Pepaccogh",
    question: "Pepaccogh sina berupa puisine tentang... guwai sepasang pengantin.",
    options: {
      A: "ajakan",
      B: "nasehat",
      C: "larangan",
      D: "perintah"
    },
    answer: "B",
    explanation: "Pepaccogh berisi puisi nasihat bagi sepasang pengantin."
  },
  {
    id: 28,
    bab: "Lamban",
    question: "Ruang sai gunani guwai nerima tamu yakdo...",
    options: {
      A: "kebik",
      B: "gakhang",
      C: "tepas",
      D: "pekhingdakhan luwah"
    },
    answer: "C",
    explanation: "Ruang di rumah adat Lampung yang berfungsi untuk menerima tamu adalah 'tepas'."
  },
  {
    id: 29,
    bab: "Lamban",
    question: "Anjungan/tepas depan nuwo dipakai sebagai pek...",
    options: {
      A: "ulun mejeng",
      B: "kuppulan tuwaloanau",
      C: "penyimbang pedem",
      D: "pek perwatin istirahat"
    },
    answer: "B",
    explanation: "Anjungan/tepas depan nuwo digunakan sebagai tempat berkumpul ('kuppulan tuwaloanau')."
  },
  {
    id: 30,
    bab: "Lamban",
    question: "Lamban balak maksudni yakdo...",
    options: {
      A: "rumah besar",
      B: "tempat tinggal",
      C: "rumah biasa",
      D: "rumah adat"
    },
    answer: "A",
    explanation: "Secara harfiah, 'lamban' berarti rumah dan 'balak' berarti besar (rumah besar)."
  },
  {
    id: 31,
    bab: "Lamban",
    question:
      "Nuwo sesat guna utamani guwai petemuan jama musyawarah unyin jama pekon sai ghisek digelaghei...",
    options: {
      A: "tuwaloanau",
      B: "merwatin",
      C: "penyimbang",
      D: "perwatin"
    },
    answer: "B",
    explanation: "Musyawarah adat di nuwo sesat sering disebut 'merwatin'."
  },
  {
    id: 32,
    bab: "Lamban",
    question: "Fungsi lamban panggung yakdo...",
    options: {
      A: "pakai rapat, musyawarah, ghik begawi",
      B: "pakai pedom, mengan ghik minum",
      C: "jengan tetabuhan",
      D: "jengan lelagaan"
    },
    answer: "A",
    explanation: "Sesuai kunci jawaban soal nomor 32, jawabannya adalah A."
  },
  {
    id: 33,
    bab: "Unsur Kebahasaan",
    question: "Api sai dimaksud jama “anjak”",
    options: {
      A: "ke",
      B: "dari",
      C: "di",
      D: "pada"
    },
    answer: "B",
    explanation: "Kata depan 'anjak' dalam bahasa Indonesia berarti 'dari'."
  },
  {
    id: 34,
    bab: "Unsur Kebahasaan",
    question: "Api sai dimaksud jama “nyak”?",
    options: {
      A: "kamu",
      B: "mereka",
      C: "saya",
      D: "dia"
    },
    answer: "C",
    explanation: "Kata ganti orang 'nyak' berarti 'saya'."
  },
  {
    id: 35,
    bab: "Unsur Kebahasaan",
    question: "Api sai dimaksud jama “haga”?",
    options: {
      A: "mau",
      B: "sudah",
      C: "belum",
      D: "tidak"
    },
    answer: "A",
    explanation: "Kata 'haga' dalam bahasa Indonesia berarti 'mau' atau 'akan'."
  },
  {
    id: 36,
    bab: "Unsur Kebahasaan",
    question: "Kata lapah dalam bahasa Indonesia berarti ....",
    options: {
      A: "tidur",
      B: "duduk",
      C: "berjalan",
      D: "Makan"
    },
    answer: "C",
    explanation: "'Lapah' berarti berjalan atau pergi."
  },
  {
    id: 37,
    bab: "Unsur Kebahasaan",
    question: "Bahasa Lampung dari kata \"air\" adalah ....",
    options: {
      A: "wai",
      B: "api",
      C: "hani",
      D: "bumi"
    },
    answer: "A",
    explanation: "Bahasa Lampung dari 'air' adalah 'wai'."
  },
  {
    id: 38,
    bab: "Unsur Kebahasaan",
    question: "bahasa lampung dari kata \"pintu\" adalah ....",
    options: {
      A: "lawang",
      B: "tangei",
      C: "dinding",
      D: "lantai"
    },
    answer: "A",
    explanation: "Bahasa Lampung dari 'pintu' pada pilihan di atas adalah 'lawang'."
  },
  {
    id: 39,
    bab: "Unsur Kebahasaan",
    question: "Kata ghani dalam bahasa Lampung berarti ....",
    options: {
      A: "malam",
      B: "siang",
      C: "pagi",
      D: "sore"
    },
    answer: "B",
    explanation: "'Ghani' dalam bahasa Lampung berarti hari/siang."
  },
  {
    id: 40,
    bab: "Unsur Kebahasaan",
    question: "Bahasa Lampung dari kata \"dapur\" adalah ....",
    options: {
      A: "gakhang",
      B: "panggakh",
      C: "lapang",
      D: "lamban"
    },
    answer: "A",
    explanation: "Bahasa Lampung dari 'dapur' adalah 'gakhang'."
  },
  {
    id: 41,
    bab: "Lamban",
    question: "Dalam bahasa Lampung, kata anjung berkaitan dengan bagian ....",
    options: {
      A: "atap rumah",
      B: "serambi atau bagian depan rumah",
      C: "dapur",
      D: "halaman belakang"
    },
    answer: "B",
    explanation: "Anjung (anjungan) berkaitan dengan serambi atau bagian depan rumah adat."
  },
  {
    id: 42,
    bab: "Lamban",
    question: "Fungsi utama tiang pada lamban panggung adalah ....",
    options: {
      A: "sebagai hiasan saja",
      B: "menopang bangunan rumah",
      C: "tempat memasak",
      D: "tempat menyimpan pakaian"
    },
    answer: "B",
    explanation: "Tiang pada rumah panggung berfungsi utama untuk menopang bangunan rumah."
  },
  {
    id: 43,
    bab: "Lamban",
    question:
      "Dalam kehidupan masyarakat Lampung, lamban tidak hanya digunakan sebagai tempat tinggal, tetapi juga sebagai tempat ....",
    options: {
      A: "bermain sepak bola",
      B: "berkumpul bersama keluarga",
      C: "berjualan",
      D: "belajar berenang"
    },
    answer: "B",
    explanation: "Lamban menjadi tempat tinggal sekaligus tempat berkumpul bersama keluarga besar."
  },
  {
    id: 44,
    bab: "Unsur Kebahasaan",
    question: "Kata dasar dari nuliskeu adalah ....",
    options: {
      A: "nulis",
      B: "tulis",
      C: "keu",
      D: "tuliskeu"
    },
    answer: "B",
    explanation: "Kata 'nuliskeu' terbentuk dari kata dasar 'tulis' dengan imbuhan."
  },
  {
    id: 45,
    bab: "Unsur Kebahasaan",
    question: "Imbuhan yang terletak di awal kata disebut ....",
    options: {
      A: "akhiran",
      B: "sisipan",
      C: "awalan",
      D: "gabungan"
    },
    answer: "C",
    explanation: "Imbuhan yang terletak di awal kata disebut awalan (prefiks)."
  },
  {
    id: 46,
    bab: "Unsur Kebahasaan",
    question: "Kata dasar dari nginum adalah ....",
    options: {
      A: "ngi-",
      B: "inum",
      C: "minum",
      D: "nginu"
    },
    answer: "C",
    explanation: "Sesuai kunci jawaban soal nomor 46 pada naskah, jawabannya adalah C (minum)."
  },
  {
    id: 47,
    bab: "Unsur Kebahasaan",
    question: "Kata bebalah memiliki kata dasar ....",
    options: {
      A: "balak",
      B: "balah",
      C: "belah",
      D: "balai"
    },
    answer: "B",
    explanation: "Kata 'bebalah' (berbicara) berasal dari kata dasar 'balah' dengan awalan be-."
  },
  {
    id: 48,
    bab: "Unsur Kebahasaan",
    question:
      "Imbuhan be- pada kata tertentu dalam bahasa Lampung dapat membentuk kata yang bermakna ....",
    options: {
      A: "melakukan suatu kegiatan atau memiliki sesuatu",
      B: "menyatakan tempat",
      C: "menyatakan jumlah",
      D: "menyatakan pertanyaan"
    },
    answer: "A",
    explanation: "Awalan be- bermakna melakukan suatu kegiatan atau memiliki sesuatu."
  },
  {
    id: 49,
    bab: "Unsur Kebahasaan",
    question: "Kata dasar dari begawi adalah ....",
    options: {
      A: "gawi",
      B: "be-",
      C: "gawai",
      D: "-i"
    },
    answer: "A",
    explanation: "Kata 'begawi' berasal dari kata dasar 'gawi' dengan imbuhan awalan be-."
  },
  {
    id: 50,
    bab: "Unsur Kebahasaan",
    question: "Dalam pembentukan kata, imbuhan dapat berfungsi untuk ....",
    options: {
      A: "menghilangkan arti kata",
      B: "mengubah atau membentuk makna kata",
      C: "menghapus huruf vokal",
      D: "mengilangkan kata dasar"
    },
    answer: "B",
    explanation: "Imbuhan berfungsi untuk mengubah bentuk dan membentuk makna kata baru."
  }
];
