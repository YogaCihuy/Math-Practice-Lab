/* =========================================================================
   LEARN_DATA — Isi Flashcard dan Mind Map untuk tiap topik
   Id topik: tambah, kurang, basic (kali), pembagian, pangkat, akar, faktorial

   FLASH_DATA: tiap kartu = { f: "sisi depan (pertanyaan)", b: "sisi belakang (jawaban)", e: "penjelasan tambahan (boleh kosong)" }
   MIND_DATA : { center: "judul tengah", branches: [ { label: "cabang", leaves: ["daun 1", "daun 2", "daun 3"] } ] }
               (maksimal 5 cabang, dan tiap cabang maksimal 3 daun supaya tidak berantakan)
   ========================================================================= */

const FLASH_DATA = {

  tambah: [
    { f: "Apa arti TAMBAH?", b: "Menggabungkan.", e: "Barang dikumpulkan jadi satu, lalu kita hitung semuanya." },
    { f: "3 + 2 = ?", b: "5 🍎", e: "Mulai dari 3, hitung maju 2 kali: 4, 5." },
    { f: "Kata ajaib apa yang artinya TAMBAH?", b: "ditambah, dikasih lagi, semuanya, jadi", e: "Kalau ketemu kata ini di soal cerita, pakai tambah." },
    { f: "Apakah 4 + 7 sama dengan 7 + 4?", b: "Sama! Hasilnya 11.", e: "Dalam tambah, angkanya boleh ditukar tempat." },
    { f: "Cara cepat untuk 8 + 5?", b: "Lompat ke 10 dulu.", e: "8 butuh 2 lagi jadi 10. Sisa 5 − 2 = 3. Jadi 10 + 3 = 13." },
    { f: "47 + 38 = ? (pisah puluhan dan satuan)", b: "85", e: "47 + 30 = 77, lalu 77 + 8 = 85." },
    { f: "46 + 99 = ? (pakai trik hampir 100)", b: "145", e: "46 + 100 = 146, lalu kurangi 1 → 145." },
    { f: "6 + ? = 10", b: "4", e: "Kebalikan tambah itu kurang. 10 − 6 = 4." },
    { f: "Angka apa saja ditambah 0, hasilnya apa?", b: "Angka itu sendiri.", e: "Contoh: 9 + 0 = 9." }
  ],

  kurang: [
    { f: "Apa arti KURANG?", b: "Mengambil sebagian.", e: "Dari banyak, kita ambil sedikit. Yang tersisa itulah hasilnya." },
    { f: "5 − 2 = ?", b: "3 🍎", e: "Ada 5, diambil 2, tersisa 3." },
    { f: "Kata ajaib apa yang artinya KURANG?", b: "diambil, dimakan, hilang, diberikan, sisa", e: "Kalau ketemu kata ini di soal cerita, pakai kurang." },
    { f: "Apa lawannya kurang?", b: "Tambah.", e: "3 + 2 = 5, jadi 5 − 2 = 3. Pakai tambah untuk mengecek jawaban." },
    { f: "Apakah 7 − 3 sama dengan 3 − 7?", b: "Tidak sama!", e: "7 − 3 = 4. Dalam kurang, angkanya tidak boleh ditukar tempat." },
    { f: "83 − 27 = ? (pisah puluhan dan satuan)", b: "56", e: "83 − 20 = 63, lalu 63 − 7 = 56." },
    { f: "345 − 99 = ? (pakai trik)", b: "246", e: "345 − 100 = 245, lalu tambah 1 → 246." },
    { f: "100 − 64 = ? (pakai hitung maju)", b: "36", e: "64 ke 70 = 6 langkah, 70 ke 100 = 30 langkah. 6 + 30 = 36." },
    { f: "Angka apa saja dikurangi 0, hasilnya apa?", b: "Angka itu sendiri.", e: "Contoh: 8 − 0 = 8. Dan 8 − 8 = 0." }
  ],

  basic: [
    { f: "Apa arti KALI?", b: "Tambah yang diulang-ulang.", e: "3 × 4 artinya 3 kelompok, tiap kelompok isi 4. Jadi 4 + 4 + 4 = 12." },
    { f: "3 × 4 = ?", b: "12", e: "4 + 4 + 4 = 12." },
    { f: "Apakah 3 × 4 sama dengan 4 × 3?", b: "Sama! Hasilnya 12.", e: "Dalam kali, angkanya boleh ditukar tempat." },
    { f: "Cara cepat kali 10?", b: "Tambahkan angka 0 di belakang.", e: "7 × 10 = 70 dan 34 × 10 = 340." },
    { f: "Trik kali 9?", b: "Kali 10 dulu, lalu kurangi angka itu.", e: "8 × 9 = 80 − 8 = 72." },
    { f: "Trik kali 5?", b: "Kali 10 dulu, lalu bagi 2.", e: "14 × 5 → 140 ÷ 2 = 70." },
    { f: "Trik kali 4?", b: "Kali 2, lalu kali 2 lagi.", e: "15 × 4 → 15 × 2 = 30 → 30 × 2 = 60." },
    { f: "23 × 11 = ? (trik kali 11)", b: "253", e: "Ambil 2 dan 3, jumlahkan (2+3=5), taruh di tengah: 2 5 3." },
    { f: "Angka apa saja dikali 0, hasilnya apa?", b: "0", e: "Dan angka apa saja dikali 1 hasilnya tetap angka itu." }
  ],

  pembagian: [
    { f: "Apa arti BAGI?", b: "Membagi sama rata.", e: "6 permen dibagi ke 3 teman, tiap teman dapat sama banyak." },
    { f: "6 ÷ 3 = ?", b: "2", e: "Karena 3 × 2 = 6." },
    { f: "Apa lawannya bagi?", b: "Kali.", e: "Dipakai untuk mengecek jawaban. 6 ÷ 3 = 2, cek 3 × 2 = 6." },
    { f: "7 permen dibagi 2 anak. Tiap anak dapat berapa, dan sisa berapa?", b: "Tiap anak 3, sisa 1.", e: "2 × 3 = 6. 7 − 6 = 1 permen sisa." },
    { f: "Trik bagi 2?", b: "Ambil setengahnya.", e: "86 ÷ 2 → 80 ÷ 2 = 40, 6 ÷ 2 = 3. Jadi 43." },
    { f: "Trik bagi 5?", b: "Kali 2 dulu, lalu bagi 10.", e: "65 ÷ 5 → 65 × 2 = 130 → 130 ÷ 10 = 13." },
    { f: "Trik bagi 4?", b: "Bagi 2 dua kali.", e: "48 ÷ 4 → 48 ÷ 2 = 24 → 24 ÷ 2 = 12." },
    { f: "36 ÷ 4 = 9. Benar atau salah?", b: "Benar!", e: "Cek: 4 × 9 = 36." },
    { f: "Boleh bagi dengan 0?", b: "Tidak boleh.", e: "Membagi permen ke 0 anak itu tidak mungkin, jadi tidak ada jawabannya 😄" }
  ],

  pangkat: [
    { f: "3² itu berapa?", b: "9", e: "3² = 3 × 3 = 9." },
    { f: "2³ itu berapa?", b: "8", e: "2³ = 2 × 2 × 2 = 8." },
    { f: "Angka kecil di atas (pangkat) artinya apa?", b: "Angka itu ditulis berapa kali.", e: "4³ artinya tulis 4 sebanyak tiga kali: 4 × 4 × 4." },
    { f: "Apakah 2³ sama dengan 2 × 3?", b: "Bukan!", e: "2³ = 2 × 2 × 2 = 8, sedangkan 2 × 3 = 6." },
    { f: "25² = ? (trik akhiran 5)", b: "625", e: "Ambil 2, kali 3 (=6), lalu tempel 25 di belakangnya." },
    { f: "10³ = ?", b: "1.000", e: "Angka 1 diikuti 3 buah nol." },
    { f: "Pangkat 2 punya nama apa? Pangkat 3?", b: "Kuadrat dan kubik.", e: "Kuadrat seperti persegi, kubik seperti kubus." },
    { f: "5² sama dengan jumlah bilangan ganjil berapa saja?", b: "1 + 3 + 5 + 7 + 9 = 25", e: "n² adalah jumlah n bilangan ganjil pertama." },
    { f: "Berapa 4² dan 2⁴?", b: "Dua-duanya 16!", e: "4 × 4 = 16 dan 2 × 2 × 2 × 2 = 16. Kebetulan yang seru." }
  ],

  akar: [
    { f: "Apa arti √25?", b: "5", e: "Angka yang dikali dirinya sendiri hasilnya 25. Karena 5 × 5 = 25." },
    { f: "√49 = ?", b: "7", e: "7 × 7 = 49." },
    { f: "Akar adalah kebalikan dari apa?", b: "Pangkat dua.", e: "5² = 25, jadi √25 = 5." },
    { f: "√144 = ?", b: "12", e: "12 × 12 = 144." },
    { f: "Sebutkan kuadrat 1 sampai 10!", b: "1, 4, 9, 16, 25, 36, 49, 64, 81, 100", e: "Hafalkan ini supaya akar jadi gampang." },
    { f: "Bagaimana cara mengecek jawaban akar?", b: "Kalikan jawabanmu dengan dirinya sendiri.", e: "Kalau hasilnya sama dengan angka di dalam √, berarti benar." },
    { f: "√81 berakhiran 1. Akarnya berakhiran apa?", b: "1 atau 9. Ternyata 9.", e: "9 × 9 = 81." },
    { f: "√50 terjepit di antara angka berapa dan berapa?", b: "Antara 7 dan 8.", e: "7² = 49 dan 8² = 64. Angka 50 ada di antaranya." },
    { f: "Luas taman persegi 36 petak. Satu sisinya berapa?", b: "6 petak", e: "√36 = 6, karena 6 × 6 = 36." }
  ],

  faktorial: [
    { f: "5! = ?", b: "120", e: "5 × 4 × 3 × 2 × 1 = 120." },
    { f: "Apakah tanda seru ! di faktorial artinya berteriak?", b: "Bukan 😄", e: "Artinya kali turun: kalikan angka itu dengan angka di bawahnya sampai 1." },
    { f: "0! = ?", b: "1", e: "Ini kesepakatan para ahli matematika." },
    { f: "4! = ?", b: "24", e: "4 × 3 × 2 × 1 = 24." },
    { f: "Ada 3 buku. Ada berapa cara menyusunnya berjajar?", b: "6 cara", e: "3! = 3 × 2 × 1 = 6." },
    { f: "6! = ?", b: "720", e: "6 × 5! = 6 × 120 = 720." },
    { f: "7! ÷ 6! = ?", b: "7", e: "7! = 7 × 6!, jadi 6! saling habis." },
    { f: "Rumus 'faktorial itu bisa dipotong'?", b: "n! = n × (n − 1)!", e: "Contoh: 5! = 5 × 4! = 5 × 24 = 120." },
    { f: "7‼ (double factorial) = ?", b: "105", e: "Loncat 2 langkah: 7 × 5 × 3 × 1 = 105." }
  ]
};

const MIND_DATA = {

  tambah: {
    center: "➕ Tambah",
    branches: [
      { label: "Artinya", leaves: ["Menggabungkan", "Jadi lebih banyak", "Tandanya +"] },
      { label: "Kata Ajaib", leaves: ["ditambah", "dikasih lagi", "semuanya"] },
      { label: "Sifat", leaves: ["3 + 2 = 2 + 3", "Tambah 0 tetap sama"] },
      { label: "Trik Cepat", leaves: ["Lompat ke puluhan", "Pisah puluhan dan satuan", "99 = 100 dikurang 1"] },
      { label: "Contoh", leaves: ["3 + 2 = 5", "8 + 5 = 13", "47 + 38 = 85"] }
    ]
  },

  kurang: {
    center: "➖ Kurang",
    branches: [
      { label: "Artinya", leaves: ["Mengambil sebagian", "Hasilnya disebut sisa", "Tandanya −"] },
      { label: "Kata Ajaib", leaves: ["diambil, dimakan", "hilang, diberikan", "sisa"] },
      { label: "Lawan Tambah", leaves: ["3 + 2 = 5", "5 − 2 = 3", "Cek pakai tambah"] },
      { label: "Aturan", leaves: ["Tidak boleh ditukar", "8 − 0 = 8", "8 − 8 = 0"] },
      { label: "Trik Cepat", leaves: ["Hitung maju", "Pisah puluhan dan satuan", "Kurang 99 = −100 lalu +1"] }
    ]
  },

  basic: {
    center: "✖️ Kali",
    branches: [
      { label: "Artinya", leaves: ["Tambah berulang", "3 × 4 = 4 + 4 + 4", "Tandanya ×"] },
      { label: "Kata Ajaib", leaves: ["tiap", "setiap", "masing-masing"] },
      { label: "Sifat", leaves: ["3 × 4 = 4 × 3", "× 1 tetap sama", "× 0 jadi 0"] },
      { label: "Trik Cepat", leaves: ["× 10: tambah nol", "× 9 = × 10 − N", "× 5 = × 10 ÷ 2"] },
      { label: "Trik Lain", leaves: ["× 4 = × 2 dua kali", "× 11: jumlah di tengah"] }
    ]
  },

  pembagian: {
    center: "➗ Bagi",
    branches: [
      { label: "Artinya", leaves: ["Membagi sama rata", "6 ÷ 3 = 2", "Tandanya ÷"] },
      { label: "Kata Ajaib", leaves: ["dibagi rata", "tiap anak dapat", "sisa"] },
      { label: "Lawan Kali", leaves: ["6 ÷ 3 = 2", "3 × 2 = 6", "Cek pakai kali"] },
      { label: "Aturan", leaves: ["÷ 1 tetap sama", "Angka ÷ dirinya = 1", "Tidak boleh ÷ 0"] },
      { label: "Trik Cepat", leaves: ["÷ 2 ambil setengah", "÷ 5 = × 2 lalu ÷ 10", "÷ 4 = ÷ 2 dua kali"] }
    ]
  },

  pangkat: {
    center: "🔺 Pangkat",
    branches: [
      { label: "Artinya", leaves: ["Kali diri sendiri", "3² = 3 × 3 = 9", "Angka kecil = berapa kali"] },
      { label: "Nama", leaves: ["Pangkat 2: kuadrat", "Pangkat 3: kubik", "2³ = 8 bukan 6"] },
      { label: "Trik", leaves: ["Akhiran 5: A × (A+1) + 25", "10ⁿ = 1 dan n nol", "n² = n bilangan ganjil"] },
      { label: "Contoh", leaves: ["4² = 16", "2⁵ = 32", "10³ = 1.000"] }
    ]
  },

  akar: {
    center: "√ Akar",
    branches: [
      { label: "Artinya", leaves: ["Kebalikan pangkat 2", "√25 = 5", "Mencari sisi persegi"] },
      { label: "Cek Jawaban", leaves: ["Kalikan dirinya sendiri", "5 × 5 = 25 ✅", "Sama berarti benar"] },
      { label: "Hafalan", leaves: ["1, 4, 9, 16, 25", "36, 49, 64, 81, 100", "12² = 144"] },
      { label: "Trik", leaves: ["Tebak angka akhir", "Akhiran 5 → akar 5", "Terjepit dua kuadrat"] }
    ]
  },

  faktorial: {
    center: "❗ Faktorial",
    branches: [
      { label: "Artinya", leaves: ["Kali turun sampai 1", "5! = 5×4×3×2×1", "Tanda ! bukan teriak"] },
      { label: "Nilai Penting", leaves: ["0! = 1", "3! = 6", "5! = 120"] },
      { label: "Gunanya", leaves: ["Cara menyusun benda", "3 buku = 6 cara", "Cara antri"] },
      { label: "Trik", leaves: ["n! = n × (n−1)!", "7! ÷ 6! = 7", "7‼ = 7×5×3×1 = 105"] }
    ]
  }
};
