export const STORY_CONFIG = {
  nama: 'Rahman Tuasamu',
  peran: 'Intern',
  instansi: 'Setwan SDAN / Pelayanan Informasi & Humas',
  tanggalMulai: '14 September 2026',
  tanggalSelesai: '31 Desember 2026',
  musicUrl: `${import.meta.env.BASE_URL}music/bgm.mp3`,
};

// SCENE 2: Angka & Stiker
export const STATS_DATA = [
  { label: 'Days of Surviving Together', value: 109, suffix: '', color: 'text-blue-600' },
  { label: 'New Skills Unlocked 🔓', value: 99, suffix: '+', color: 'text-amber-600' },
  { label: 'Good Vibes, Great People', value: 100, suffix: '%', color: 'text-slate-900' },
];

export const VIBE_TAGS = [
  'ModeDeadline',
  'JamIstirahat',
  'ObrolanRandom',
  'HabisJamKerja'
];

// SCENE 3: Top 5 Momen (Ala Spotify Wrapped Top 5)
export const TOP_MOMENTS = [
  { rank: '01', title: 'Ngerjain Project Baru', sub: 'Paling banyak ngasih ilmu baru', percent: 100 },
  { rank: '02', title: 'Makan di Siang di tempat SOTO', sub: 'Bikin suasana kerja selalu cair', percent: 88 },
  { rank: '03', title: 'Ngulik & Benerin Revisian', sub: 'Kadang pusing, tapi puas pas kelar', percent: 76 },
  { rank: '04', title: 'Candaan di Sela Kesibukan', sub: 'Obat capek paling ampuh di ruangan', percent: 68 },
  { rank: '05', title: 'Momen Pamitan Akhir Tahun', sub: 'Sedih sih, tapi penuh rasa syukur', percent: 60 },
];

// SCENE 4: Vibe & Atmosfer Ruangan (Kartu Bisa Dibalik / Tap to Flip)

export const INTERN_PERSONA = {
  badge: 'OFFICE VIBE ERA 🎧',
  title: 'Work Hard, Laugh Harder',
  subtitle: 'Bisa serius kalau kerjaan lagi padat, santai kalau waktunya ngobrol, dan selalu punya alasan buat ketawa bareng.',
  traits: ['Teamwork On Point', 'No Awkward Vibes', 'Good Energy Only'],
  secretTitle: 'A Little Office Secret ✨',
  secretFacts: [
    'Jam-jam paling hidup? Menjelang istirahat dan pastinya saat countdown menuju jam pulang! 👀',
    'Niatnya cuma ngobrol 5 menit, eh tahu-tahu udah panjang ke mana-mana. 😭',
    'Ternyata, bukan cuma kerjaan yang bikin betah, tapi juga orang-orang dan suasana yang bikin hari jadi lebih berwarna.',
  ],
};


export const JOURNEY_PHASES = [
  {
    phase: 'FASE 01 • FIRST STEP',
    title: 'Awalnya Masih Canggung',
    desc: 'Mulai kenalan sama lingkungan kerja, adaptasi sama sistem kantor, dan pelan-pelan nemuin ritme tim.',
  },
  {
    phase: 'FASE 02 • LET’S DO THIS',
    title: 'Saatnya Turun Tangan!',
    desc: 'Nggak cuma jadi penonton, mulai ikut ngerjain project nyata, eksplor hal baru, dan ambil tanggung jawab langsung.',
  },
  {
    phase: 'FASE 03 • LEVEL UP',
    title: 'Datang Buat Belajar, Pulang Bawa Cerita',
    desc: 'Dapat banyak hal baru, mulai dari skill teknis, komunikasi, sampai pengalaman kerja bareng tim.',
  },
];

// SCENE 6: Foto Kenangan
export const FILM_PHOTOS = [
  {
    id: 1,
    date: 'REEL 01 • Foto Di Lift',
    caption: 'Foto Ramean Pertama Kali.',
    image: `${import.meta.env.BASE_URL}photos/foto1.jpeg`,
  },
  {
    id: 2,
    date: 'REEL 02 • Makan Siang',
    caption: 'Makan Bareng PI.',
    image: `${import.meta.env.BASE_URL}photos/foto2.jpeg`,
  },
  {
    id: 3,
    date: 'REEL 03 • Perpisahan Bu Eci',
    caption: 'Foto Bareng Keluarga Setwan SDAN.',
    image: `${import.meta.env.BASE_URL}photos/foto3.jpeg`,
  },
  {
    id: 4,
    date: 'REEL 04 • Setwan DSDAN',
    caption: '❤️‍🔥',
    image: `${import.meta.env.BASE_URL}photos/foto9.jpeg`,
  },
  {
    id: 5,
    date: 'REEL 05 • Rumah Hantu',
    caption: 'Ke rumah Hantu Blok M.',
    image: `${import.meta.env.BASE_URL}photos/foto4.jpeg`,
  },
  {
    id: 6,
    date: 'REEL 06 • Harbak PU',
    caption: 'Keliling Stand.',
    image: `${import.meta.env.BASE_URL}photos/foto5.jpeg`,
  },
  {
    id: 7,
    date: 'REEL 07 • Gancit',
    caption: '🔥.',
    image: `${import.meta.env.BASE_URL}photos/foto6.jpeg`,
  },
  {
    id: 8,
    date: 'REEL 08 • BSD',
    caption: 'Strike Bowling!!',
    image: `${import.meta.env.BASE_URL}photos/foto7.jpeg`,
  },
  {
    id: 9,
    date: 'REEL 09 • Peri Kecil Ayah',
    caption: '🤣',
    image: `${import.meta.env.BASE_URL}photos/foto8.jpeg`,
  },
];

// SCENE 7: Ucapan Khusus per Kelompok
export const SHOUTOUTS = [
  {
    id: 'mentor',
    tab: 'Pembimbing',
    recipient: 'Untuk Bu Farah & Bu Kenta & Bu Eci',
    role: 'Mentor & Pengarah Utama',
    message:
      'Terima kasih banyak bu, sudah memberi kepercayaan, arahan yang jelas, dan kesabaran luar biasa selama membimbing saya dari awal sampai akhir magang.',
  },
  {
    id: 'Sobat PI',
    tab: 'Rekan Tim',
    recipient: 'Untuk Abang & Kakak',
    role: 'Sobat PI',
    message:
      'Terima kasih sudah selalu ramah, mau diajak diskusi kapan saja, dan bikin suasana kantor nggak pernah kaku. Kalian keren banget!',
  },
  {
    id: 'semua',
    tab: 'Semuanya',
    recipient: 'Untuk Seluruh Keluarga Setwan SDAN',
    role: 'Kenangan Terbaik 2026',
    message:
      'Mohon maaf jika selama magang masih ada kekurangan atau salah kata. Doa terbaik selalu menyertai kesehatan dan kesuksesan kalian semua.',
  },
];

// SCENE 8: Mini-Quiz Interaktif
export const INTERACTIVE_CHOICES = [
  {
    id: 'focus',
    emoji: '💻',
    title: 'Mode Serius: ON',
    reply:
      'Kelihatannya sih fokus kerja, padahal kadang lagi berantem sama error yang cuma gara-gara kurang satu titik koma 😭. Thanks udah sabar banget nemenin proses belajarku!',
  },
  {
    id: 'laugh',
    emoji: '☕',
    title: 'Selingan Ngobrol & Ketawa',
    reply:
      'Nah, ini salah satu part paling seru! Dari obrolan random sampai ketawa bareng di tengah kerjaan. Ternyata hal-hal kecil kayak gini yang bikin magang jadi lebih berkesan.',
  },
  {
    id: 'learn',
    emoji: '🚀',
    title: 'Si Paling Haus Ilmu',
    reply:
      'Dikit-dikit nanya, Makasih udah nggak pelit ilmu dan selalu kasih insight baru. Semua yang diajarin bakal jadi bekal buat next journey!',
  },
];

// SCENE 9: Surat Perpisahan
export const FAREWELL_LETTER = [
  'Halo, semuanya! 👋',
  'Nggak kerasa, ya, akhirnya kita sampai juga di penghujung perjalanan, tepatnya 31 Desember. Rasanya baru kemarin datang dengan perasaan campur aduk, masih canggung, dan belum tahu bakal ketemu pengalaman seperti apa di sini.',
  'Thank you for everything! Makasih sudah menyambut aku dengan hangat, ngasih banyak kesempatan buat belajar, berbagi pengalaman, dan tentunya sabar nemenin setiap prosesku selama di sini.',
  'Mungkin hari ini jadi hari terakhirku sebagai anak magang, tapi cerita, ilmu, pengalaman, dan semua momen bareng kalian nggak akan ikut selesai. Banyak banget hal yang bakal aku bawa dari tempat ini, dan semuanya punya cerita tersendiri.',
  'Sukses dan sehat selalu buat kita semua! Sampai jumpa di cerita baik berikutnya! ❤️',
];