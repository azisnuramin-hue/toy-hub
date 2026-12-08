/* =========================================
   TOYHUB SHOPPING CART & LOCALSTORAGE
   ========================================= */

const CART_STORAGE_KEY = 'toyhub_cart_items';

// Ambil data keranjang dari LocalStorage
function getCart() {
  try {
    const rawData = localStorage.getItem(CART_STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch (error) {
    console.error('Gagal membaca keranjang:', error);
    return [];
  }
}

// Simpan data keranjang ke LocalStorage & perbarui badge navbar
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
}

// Tambah produk ke keranjang dengan validasi stok
function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find((item) => item.id === Number(productId));
  if (!product) return false;

  const cart = getCart();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    if (existingItem.quantity + quantity > product.stock) {
      showToast(`Stok "${product.name}" hanya tersisa ${product.stock} pcs.`);
      return false;
    }
    existingItem.quantity += quantity;
  } else {
    if (quantity > product.stock) {
      showToast(`Stok "${product.name}" hanya tersisa ${product.stock} pcs.`);
      return false;
    }
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      condition: product.condition,
      category: product.category,
      stock: product.stock,
      quantity: quantity
    });
  }

  saveCart(cart);
  showToast(`"${product.name}" ditambahkan ke keranjang!`);
  return true;
}

// Hapus produk dari keranjang
function removeFromCart(productId) {
  const updatedCart = getCart().filter((item) => item.id !== Number(productId));
  saveCart(updatedCart);
  return updatedCart;
}

// Ubah jumlah produk di keranjang
function updateCartQuantity(productId, newQuantity) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === Number(productId));
  if (!item) return cart;

  const product = PRODUCTS.find((p) => p.id === Number(productId));
  const maxStock = product ? product.stock : item.stock;

  if (newQuantity <= 0) {
    return removeFromCart(productId);
  }

  if (newQuantity > maxStock) {
    showToast(`Maksimal stok tersedia adalah ${maxStock} pcs.`);
    item.quantity = maxStock;
  } else {
    item.quantity = newQuantity;
  }

  saveCart(cart);
  return cart;
}

// Hitung total item untuk Cart Badge
function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

// Hitung total nominal keranjang otomatis
function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}

// Perbarui angka badge keranjang di Navbar
function updateCartBadge() {
  const badgeElements = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badgeElements.forEach((badge) => {
    badge.textContent = count;
  });
}

// Tampilkan notifikasi Toast singkat
let toastTimer;
function showToast(message) {
  let toast = document.getElementById('toyhubToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toyhubToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}