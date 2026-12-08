/* =========================================
   TOYHUB PRODUCT & CATEGORY DATA
   ========================================= */

// Daftar 7 Kategori Resmi ToyHub
const TOYHUB_CATEGORIES = [
  { name: 'Action Figures', icon: '🤖', bg: '#E0F2FE' },
  { name: 'Plush Toys', icon: '🧸', bg: '#FFEDD5' },
  { name: 'Diecast & Cars', icon: '🏎️', bg: '#FEF9C3' },
  { name: 'Building Blocks', icon: '🧱', bg: '#DCFCE7' },
  { name: 'Dolls', icon: '🎀', bg: '#FCE7F3' },
  { name: 'Educational Toys', icon: '🧩', bg: '#EDE9FE' },
  { name: 'Collectible Toys', icon: '✨', bg: '#E0F2FE' }
];

// Helper membuat thumbnail SVG colorful (anti broken image)
// Tips: Bisa diganti path lokal seperti "assets/images/produk-1.jpg"
function createToyThumbnail(bgColor, accentColor, emoji, originTag) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="${bgColor}" />
      <circle cx="510" cy="80" r="95" fill="${accentColor}" opacity="0.22" />
      <circle cx="85" cy="390" r="115" fill="${accentColor}" opacity="0.18" />
      <rect x="195" y="105" width="210" height="210" rx="44" fill="#FFFFFF" opacity="0.88" />
      <text x="300" y="232" font-size="112" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <rect x="200" y="348" width="200" height="38" rx="19" fill="#1E293B" opacity="0.82" />
      <text x="300" y="372" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${originTag}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

// Katalog Produk Mainan Impor Bekas
const PRODUCTS = [
  {
    id: 1,
    name: 'Bandai Gundam RX-78-2 Action Figure',
    image: createToyThumbnail('#E0F2FE', '#38BDF8', '🤖', 'Japan Import'),
    price: 285000,
    category: 'Action Figures',
    description: 'Action figure Gundam original impor Jepang skala 1/144 dengan artikulasi sendi masih seret dan lengkap dengan shield serta beam rifle. Sudah dibersihkan higienis.',
    condition: 'Like New',
    stock: 3,
    featured: true,
    isNew: false
  },
  {
    id: 2,
    name: 'Jellycat Bashful Cream Bunny Plush',
    image: createToyThumbnail('#FFEDD5', '#FF6B4A', '🧸', 'UK Import'),
    price: 195000,
    category: 'Plush Toys',
    description: 'Boneka kelinci super lembut khas Jellycat London ukuran Medium (31 cm). Bulu tetap halus, tanpa noda, sudah melalui proses steam-sanitize.',
    condition: 'Like New',
    stock: 4,
    featured: true,
    isNew: true
  },
  {
    id: 3,
    name: 'Tomica Limited Vintage Nissan Skyline GT-R',
    image: createToyThumbnail('#FEF9C3', '#FACC15', '🏎️', 'Japan Import'),
    price: 240000,
    category: 'Diecast & Cars',
    description: 'Diecast kolektor skala 1/64 berbahan metal berat dengan detail lampu dan velg presisi. Cat mulus tanpa merintis, lengkap dengan box bawaan.',
    condition: 'Excellent',
    stock: 2,
    featured: true,
    isNew: false
  },
  {
    id: 4,
    name: 'LEGO Creator 3-in-1 Retro Space Shuttle',
    image: createToyThumbnail('#DCFCE7', '#38BDF8', '🧱', 'Denmark Import'),
    price: 320000,
    category: 'Building Blocks',
    description: 'Set balok susun original LEGO lengkap 99% parts beserta buku panduan cetak. Warna brick masih cerah, cocok untuk pajangan meja belajar maupun koleksi.',
    condition: 'Excellent',
    stock: 3,
    featured: true,
    isNew: false
  },
  {
    id: 5,
    name: 'Sylvanian Families Chocolate Rabbit Set',
    image: createToyThumbnail('#FCE7F3', '#FF6B4A', '🎀', 'Japan Import'),
    price: 165000,
    category: 'Dolls',
    description: 'Boneka miniatur Sylvanian Families edisi keluarga kelinci dengan kostum kain jahit rapi. Permukaan flocking tetap terjaga dan bersih.',
    condition: 'Good',
    stock: 5,
    featured: false,
    isNew: true
  },
  {
    id: 6,
    name: 'Melissa & Doug Classic Wooden Abacus',
    image: createToyThumbnail('#EDE9FE', '#38BDF8', '🧩', 'USA Import'),
    price: 135000,
    category: 'Educational Toys',
    description: 'Mainan edukasi berhitung dari kayu solid dengan manik warna-warni berbahan cat non-toxic. Kokoh dan awet untuk melatih logika berhitung.',
    condition: 'Good',
    stock: 6,
    featured: false,
    isNew: false
  },
  {
    id: 7,
    name: 'Sonny Angel Animal Series Mini Figurine',
    image: createToyThumbnail('#E0F2FE', '#FACC15', '✨', 'Japan Import'),
    price: 175000,
    category: 'Collectible Toys',
    description: 'Mini figure kolektor seri Animal edisi unboxed terawat. Tidak ada goresan cat, sangat cocok untuk dekorasi rak buku atau setup meja kerja.',
    condition: 'Like New',
    stock: 2,
    featured: false,
    isNew: true
  },
  {
    id: 8,
    name: 'Hot Wheels Premium Porsche 911 Carrera',
    image: createToyThumbnail('#FEF9C3', '#FF6B4A', '🚗', 'Malaysia / US'),
    price: 115000,
    category: 'Diecast & Cars',
    description: 'Hot Wheels seri premium dengan ban karet Real Riders dan base metal. Kondisi loose terawat, sedikit tanda pemakaian halus di bagian bawah.',
    condition: 'Fair',
    stock: 4,
    featured: false,
    isNew: true
  },
  {
    id: 9,
    name: 'Marvel Legends Spider-Man Classic Suit',
    image: createToyThumbnail('#E0F2FE', '#FF6B4A', '🦸', 'USA Import'),
    price: 260000,
    category: 'Action Figures',
    description: 'Action figure 6 inci dengan artikulasi penuh dan 2 pasang tangan alternatif. Kondisi cat sangat baik, ideal untuk foto toy photography.',
    condition: 'Excellent',
    stock: 2,
    featured: false,
    isNew: false
  },
  {
    id: 10,
    name: 'Sanrio Cinnamoroll Fluffy Cushion Plush',
    image: createToyThumbnail('#FFEDD5', '#38BDF8', '☁️', 'Japan Import'),
    price: 145000,
    category: 'Plush Toys',
    description: 'Boneka Cinnamoroll original berlisensi Sanrio Jepang. Lembut dan empuk, jahitan utuh dan sudah dicuci dengan deterjen ramah kulit.',
    condition: 'Good',
    stock: 3,
    featured: false,
    isNew: false
  },
  {
    id: 11,
    name: 'Brio Wooden Railway Starter Track',
    image: createToyThumbnail('#EDE9FE', '#FACC15', '🚂', 'Sweden Import'),
    price: 290000,
    category: 'Educational Toys',
    description: 'Set rel kereta kayu magnetik impor Swedia. Terdiri dari 18 potongan rel, lokomotif, dan gerbong. Terdapat lecet pemakaian wajar namun fungsi magnet normal.',
    condition: 'Fair',
    stock: 2,
    featured: false,
    isNew: false
  },
  {
    id: 12,
    name: 'Funko Pop! Retro Arcade Collector Edition',
    image: createToyThumbnail('#FCE7F3', '#38BDF8', '👾', 'USA Import'),
    price: 210000,
    category: 'Collectible Toys',
    description: 'Vinyl figure Funko Pop edisi retro lengkap dengan mika pelindung kotak. Kondisi figur 98% mulus tanpa cacat pabrik.',
    condition: 'Excellent',
    stock: 1,
    featured: false,
    isNew: false
  }
];