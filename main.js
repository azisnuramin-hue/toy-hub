/* =========================================
   TOYHUB MAIN UI & PAGE CONTROLLERS
   ========================================= */

// Nomor WhatsApp toko (gunakan kode negara 62 tanpa tanda + atau 0 di depan)
const TOYHUB_WA_NUMBER = '6285864094544';
const ORDERS_STORAGE_KEY = 'toyhub_orders';

// Gambar cadangan otomatis jika file foto lokal gagal dimuat
const FALLBACK_TOY_IMAGE =
  typeof createToyThumbnail === 'function'
    ? createToyThumbnail('#E0F2FE', '#38BDF8', '🧸', 'ToyHub')
    : '';

// Format angka ke Rupiah (Rp 285.000)
function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

// Simpan riwayat pesanan ke LocalStorage
function saveOrderHistory(orderData) {
  try {
    const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
    existing.unshift(orderData);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error('Gagal menyimpan riwayat pesanan:', error);
  }
}

// Bangun tautan WhatsApp dengan format rincian pesanan otomatis
function buildWhatsAppOrderLink(order) {
  const itemLines = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.condition}) — ${item.quantity}x ${formatRupiah(item.price)} = ${formatRupiah(item.price * item.quantity)}`
    )
    .join('\n');

  const shippingText =
    order.shippingFee === 0 ? 'GRATIS' : formatRupiah(order.shippingFee);

  const message = [
    `Halo *ToyHub*! Saya ingin konfirmasi pesanan:`,
    ``,
    `*Kode Pesanan:* #${order.orderCode}`,
    `*Nama:* ${order.buyerName}`,
    `*WhatsApp:* ${order.buyerPhone}`,
    `*Alamat:* ${order.buyerAddress}`,
    `*Pembayaran:* ${order.paymentMethod}`,
    ``,
    `*Rincian Mainan:*`,
    itemLines,
    ``,
    `Subtotal: ${formatRupiah(order.subtotal)}`,
    `Ongkir: ${shippingText}`,
    `*Total Bayar: ${formatRupiah(order.grandTotal)}*`,
    ``,
    `Mohon info selanjutnya ya, terima kasih!`
  ].join('\n');

  return `https://wa.me/${TOYHUB_WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Tentukan class warna badge berdasarkan kondisi barang
function getConditionBadgeClass(condition) {
  switch (condition) {
    case 'Like New':
      return 'badge-like-new';
    case 'Excellent':
      return 'badge-excellent';
    case 'Good':
      return 'badge-good';
    case 'Fair':
      return 'badge-fair';
    default:
      return 'badge-excellent';
  }
}

// Penjelasan detail tiap tingkat kondisi barang
function getConditionExplanation(condition) {
  const explanations = {
    'Like New': 'Kondisi nyaris baru (95–99%), warna cerah, tanpa cacat berarti, dan siap pajang.',
    'Excellent': 'Sangat terawat (88–94%), hanya terdapat tanda pemakaian mikro yang nyaris tidak terlihat.',
    'Good': 'Kondisi baik dan kokoh (78–87%), terdapat bekas pemakaian wajar namun fungsi 100% normal.',
    'Fair': 'Kondisi layak pakai/koleksi (65–77%), ada lecet pemakaian terlihat dengan harga lebih hemat.'
  };
  return explanations[condition] || 'Sudah melalui pengecekan kualitas dan sanitasi tim ToyHub.';
}

// Template HTML kartu produk (dipakai di Homepage, Shop & Related Products)
function createProductCardHTML(product) {
  const badgeClass = getConditionBadgeClass(product.condition);
  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}" class="product-thumb">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null; this.src=FALLBACK_TOY_IMAGE;"
        />
        <span class="condition-badge ${badgeClass}">${product.condition}</span>
      </a>
      <div class="product-body">
        <div class="product-meta">
          <span class="product-category">${product.category}</span>
          <span>Stok: ${product.stock}</span>
        </div>
        <h3 class="product-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-footer">
          <span class="product-price">${formatRupiah(product.price)}</span>
          <button
            type="button"
            class="btn-card-cart btn-add-cart"
            data-id="${product.id}"
            aria-label="Tambah ${product.name} ke keranjang"
          >
            + Keranjang
          </button>
        </div>
      </div>
    </article>
  `;
}

// Aktivasi navigasi mobile (hamburger menu)
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================
   1. HOMEPAGE (index.html)
   ========================================= */
function initHomepage() {
  const categoriesGrid = document.getElementById('categoriesGrid');
  const featuredGrid = document.getElementById('featuredGrid');
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');

  if (categoriesGrid) {
    categoriesGrid.innerHTML = TOYHUB_CATEGORIES.map((cat) => {
      const count = PRODUCTS.filter((p) => p.category === cat.name).length;
      const encodedCat = encodeURIComponent(cat.name);
      return `
        <a href="shop.html?category=${encodedCat}" class="category-card">
          <div class="category-icon" style="background-color: ${cat.bg};">
            ${cat.icon}
          </div>
          <h3>${cat.name}</h3>
          <span class="category-count">${count} Produk</span>
        </a>
      `;
    }).join('');
  }

  if (featuredGrid) {
    const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
    featuredGrid.innerHTML = featuredProducts.map(createProductCardHTML).join('');
  }

  if (newArrivalsGrid) {
    const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    newArrivalsGrid.innerHTML = newArrivals.map(createProductCardHTML).join('');
  }
}

/* =========================================
   2. SHOP CATALOG (shop.html)
   ========================================= */
function initShopPage() {
  const shopGrid = document.getElementById('shopProductsGrid');
  if (!shopGrid) return;

  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const conditionFilter = document.getElementById('conditionFilter');
  const sortSelect = document.getElementById('sortSelect');
  const productCount = document.getElementById('productCount');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  TOYHUB_CATEGORIES.forEach((cat) => {
    const option = document.createElement('option');
    option.value = cat.name;
    option.textContent = `${cat.icon} ${cat.name}`;
    categoryFilter.appendChild(option);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get('category');
  if (initialCategory) {
    const exists = TOYHUB_CATEGORIES.some((cat) => cat.name === initialCategory);
    if (exists) {
      categoryFilter.value = initialCategory;
    }
  }

  function renderShopProducts() {
    const keyword = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedCondition = conditionFilter.value;
    const selectedSort = sortSelect.value;

    let filtered = PRODUCTS.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword);

      const matchCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchCondition =
        selectedCondition === 'all' || product.condition === selectedCondition;

      return matchSearch && matchCategory && matchCondition;
    });

    if (selectedSort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (productCount) {
      productCount.textContent = filtered.length;
    }

    if (filtered.length === 0) {
      shopGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔎</div>
          <h3>Produk Tidak Ditemukan</h3>
          <p>Coba ubah kata kunci pencarian atau reset filter untuk melihat semua koleksi ToyHub.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">
            Tampilkan Semua Produk
          </button>
        </div>
      `;

      const emptyResetBtn = document.getElementById('emptyResetBtn');
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener('click', resetAllFilters);
      }
      return;
    }

    shopGrid.innerHTML = filtered.map(createProductCardHTML).join('');
  }

  function resetAllFilters() {
    searchInput.value = '';
    categoryFilter.value = 'all';
    conditionFilter.value = 'all';
    sortSelect.value = 'default';

    if (window.location.search) {
      window.history.replaceState({}, '', 'shop.html');
    }

    renderShopProducts();
  }

  searchInput.addEventListener('input', renderShopProducts);
  categoryFilter.addEventListener('change', renderShopProducts);
  conditionFilter.addEventListener('change', renderShopProducts);
  sortSelect.addEventListener('change', renderShopProducts);
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', resetAllFilters);
  }

  renderShopProducts();
}

/* =========================================
   3. PRODUCT DETAIL (product.html)
   ========================================= */
function initProductDetailPage() {
  const detailContainer = document.getElementById('productDetailContainer');
  if (!detailContainer) return;

  const breadcrumbName = document.getElementById('breadcrumbProductName');
  const relatedGrid = document.getElementById('relatedProductsGrid');

  const urlParams = new URLSearchParams(window.location.search);
  const idParam = urlParams.get('id');
  const productId = idParam ? Number(idParam) : PRODUCTS[0].id;
  const product = PRODUCTS.find((item) => item.id === productId);

  if (!product) {
    if (breadcrumbName) breadcrumbName.textContent = 'Produk Tidak Ditemukan';
    detailContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🧸</div>
        <h3>Oops! Mainan Tidak Ditemukan</h3>
        <p>Produk yang kamu cari mungkin sudah terjual atau tautannya tidak valid.</p>
        <a href="shop.html" class="btn btn-primary">Kembali ke Katalog</a>
      </div>
    `;
    return;
  }

  document.title = `${product.name} — ToyHub`;
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  const badgeClass = getConditionBadgeClass(product.condition);
  const conditionNote = getConditionExplanation(product.condition);

  detailContainer.innerHTML = `
    <div class="product-detail-card">
      <div class="detail-image-box">
        <img
          src="${product.image}"
          alt="${product.name}"
          onerror="this.onerror=null; this.src=FALLBACK_TOY_IMAGE;"
        />
      </div>

      <div class="detail-info">
        <a href="shop.html?category=${encodeURIComponent(product.category)}" class="detail-category-tag">
          ${product.category}
        </a>
        <h1 class="detail-title">${product.name}</h1>
        <div class="detail-price">${formatRupiah(product.price)}</div>

        <div class="detail-meta-row">
          <span class="condition-badge detail-badge-inline ${badgeClass}">
            Kondisi: ${product.condition}
          </span>
          <span class="stock-pill">📦 Stok Tersedia: ${product.stock} pcs</span>
        </div>

        <p class="detail-description">${product.description}</p>

        <div class="condition-guide-box">
          <strong>Info Grading (${product.condition})</strong>
          <span>${conditionNote}</span>
        </div>

        <div class="detail-purchase-row">
          <div class="qty-control" aria-label="Atur jumlah barang">
            <button type="button" class="qty-btn" id="qtyMinus" aria-label="Kurangi jumlah">−</button>
            <span class="qty-value" id="qtyValue">1</span>
            <button type="button" class="qty-btn" id="qtyPlus" aria-label="Tambah jumlah">+</button>
          </div>

          <button type="button" class="btn btn-primary" id="detailAddCartBtn">
            🛒 Tambah ke Keranjang
          </button>

          <button type="button" class="btn btn-secondary" id="detailBuyNowBtn">
            Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  `;

  let quantity = 1;
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const qtyValue = document.getElementById('qtyValue');
  const detailAddCartBtn = document.getElementById('detailAddCartBtn');
  const detailBuyNowBtn = document.getElementById('detailBuyNowBtn');

  qtyMinus.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      qtyValue.textContent = quantity;
    }
  });

  qtyPlus.addEventListener('click', () => {
    if (quantity < product.stock) {
      quantity += 1;
      qtyValue.textContent = quantity;
    } else {
      showToast(`Stok maksimal untuk produk ini adalah ${product.stock} pcs.`);
    }
  });

  detailAddCartBtn.addEventListener('click', () => {
    addToCart(product.id, quantity);
  });

  detailBuyNowBtn.addEventListener('click', () => {
    const added = addToCart(product.id, quantity);
    if (added) {
      window.location.href = 'cart.html';
    }
  });

  if (relatedGrid) {
    const sameCategory = PRODUCTS.filter(
      (item) => item.category === product.category && item.id !== product.id
    );
    const otherProducts = PRODUCTS.filter(
      (item) => item.category !== product.category && item.id !== product.id
    );
    const relatedList = [...sameCategory, ...otherProducts].slice(0, 4);

    relatedGrid.innerHTML = relatedList.map(createProductCardHTML).join('');
  }
}

/* =========================================
   4. SHOPPING CART & CHECKOUT WA (cart.html)
   ========================================= */
function initCartPage() {
  const cartContainer = document.getElementById('cartContainer');
  if (!cartContainer) return;

  const FREE_SHIPPING_MIN = 300000;
  const FLAT_SHIPPING_FEE = 20000;

  const checkoutModal = document.getElementById('checkoutModal');
  const checkoutModalBody = document.getElementById('checkoutModalBody');
  const closeModalBtn = document.getElementById('closeCheckoutModal');

  function renderCart() {
    const cart = getCart();

    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛒</div>
          <h3>Keranjang Belanjamu Masih Kosong</h3>
          <p>Yuk, jelajahi koleksi mainan impor bekas terkurasi dan temukan incaranmu sekarang!</p>
          <a href="shop.html" class="btn btn-primary">Mulai Belanja &rarr;</a>
        </div>
      `;
      return;
    }

    const totalItems = getCartCount();
    const subtotal = getCartTotal();
    const shippingFee = subtotal >= FREE_SHIPPING_MIN ? 0 : FLAT_SHIPPING_FEE;
    const grandTotal = subtotal + shippingFee;
    const remainingForFreeShip = FREE_SHIPPING_MIN - subtotal;

    const itemsHTML = cart
      .map((item) => {
        const badgeClass = getConditionBadgeClass(item.condition);
        const itemSubtotal = item.price * item.quantity;

        return `
          <div class="cart-item" data-id="${item.id}">
            <a href="product.html?id=${item.id}" class="cart-item-thumb">
              <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.onerror=null; this.src=FALLBACK_TOY_IMAGE;"
              />
            </a>

            <div class="cart-item-info">
              <h3><a href="product.html?id=${item.id}">${item.name}</a></h3>
              <div class="cart-item-meta">
                <span>${item.category}</span>
                <span class="condition-badge detail-badge-inline ${badgeClass}">${item.condition}</span>
              </div>
              <div class="cart-item-price">${formatRupiah(item.price)} / pcs</div>
            </div>

            <div class="cart-item-actions">
              <span class="cart-item-subtotal">${formatRupiah(itemSubtotal)}</span>
              <div class="qty-control qty-control-sm">
                <button
                  type="button"
                  class="qty-btn btn-cart-minus"
                  data-id="${item.id}"
                  aria-label="Kurangi jumlah ${item.name}"
                >−</button>
                <span class="qty-value">${item.quantity}</span>
                <button
                  type="button"
                  class="qty-btn btn-cart-plus"
                  data-id="${item.id}"
                  aria-label="Tambah jumlah ${item.name}"
                >+</button>
              </div>
              <button
                type="button"
                class="btn-remove-item"
                data-id="${item.id}"
              >
                Hapus
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    const shippingBanner =
      shippingFee === 0
        ? '🎉 Selamat! Pesananmu mendapatkan Gratis Ongkir ke seluruh Indonesia.'
        : `💡 Tambah belanja ${formatRupiah(remainingForFreeShip)} lagi untuk Gratis Ongkir!`;

    cartContainer.innerHTML = `
      <div class="cart-layout">
        <div class="cart-list-card">
          <div class="cart-list-header">
            <h2>Daftar Mainan (${totalItems} item)</h2>
            <button type="button" class="btn-reset" id="clearCartBtn">
              Kosongkan Keranjang
            </button>
          </div>
          <div class="cart-items-wrapper">
            ${itemsHTML}
          </div>
        </div>

        <aside class="cart-summary-card">
          <h2>Ringkasan Pesanan</h2>
          <div class="summary-row">
            <span>Subtotal (${totalItems} item)</span>
            <strong>${formatRupiah(subtotal)}</strong>
          </div>
          <div class="summary-row">
            <span>Estimasi Ongkir</span>
            <strong>${shippingFee === 0 ? 'GRATIS' : formatRupiah(shippingFee)}</strong>
          </div>

          <div class="summary-shipping-note">${shippingBanner}</div>

          <div class="summary-total">
            <span>Total Pembayaran</span>
            <span>${formatRupiah(grandTotal)}</span>
          </div>

          <div class="summary-actions">
            <button type="button" class="btn btn-primary btn-full" id="openCheckoutBtn">
              Lanjut ke Checkout &rarr;
            </button>
            <a href="shop.html" class="btn btn-outline btn-full">
              Lanjut Belanja
            </a>
          </div>
        </aside>
      </div>
    `;
  }

  function openCheckoutModal() {
    if (!checkoutModal || !checkoutModalBody) return;

    const currentCart = getCart();
    if (currentCart.length === 0) return;

    const subtotal = getCartTotal();
    const shippingFee = subtotal >= FREE_SHIPPING_MIN ? 0 : FLAT_SHIPPING_FEE;
    const grandTotal = subtotal + shippingFee;

    checkoutModalBody.innerHTML = `
      <form id="checkoutForm" class="form-stack">
        <div class="control-group">
          <label for="buyerName">Nama Lengkap</label>
          <input type="text" id="buyerName" class="form-input" placeholder="Masukkan nama penerima" required />
        </div>
        <div class="control-group">
          <label for="buyerPhone">Nomor WhatsApp</label>
          <input type="tel" id="buyerPhone" class="form-input" placeholder="Contoh: 081234567890" required />
        </div>
        <div class="control-group">
          <label for="buyerAddress">Alamat Pengiriman</label>
          <textarea id="buyerAddress" class="form-textarea" placeholder="Jalan, Kecamatan, Kota, Kode Pos" required></textarea>
        </div>
        <div class="control-group">
          <label for="paymentMethod">Metode Pembayaran</label>
          <select id="paymentMethod" class="form-select">
            <option value="Transfer Bank (BCA / Mandiri)">Transfer Bank (BCA / Mandiri)</option>
            <option value="E-Wallet (QRIS / GoPay / DANA)">E-Wallet (QRIS / GoPay / DANA)</option>
            <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
          </select>
        </div>

        <div class="summary-total" style="margin-bottom: 10px;">
          <span>Total Tagihan</span>
          <span>${formatRupiah(grandTotal)}</span>
        </div>

        <button type="submit" class="btn btn-primary btn-full">
          Konfirmasi &amp; Buat Pesanan
        </button>
      </form>
    `;

    checkoutModal.classList.add('open');

    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const orderData = {
        orderCode: `TH-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toLocaleString('id-ID'),
        buyerName: document.getElementById('buyerName').value.trim(),
        buyerPhone: document.getElementById('buyerPhone').value.trim(),
        buyerAddress: document.getElementById('buyerAddress').value.trim(),
        paymentMethod: document.getElementById('paymentMethod').value,
        items: currentCart,
        subtotal: subtotal,
        shippingFee: shippingFee,
        grandTotal: grandTotal,
        status: 'Menunggu Konfirmasi'
      };

      saveOrderHistory(orderData);
      const waLink = buildWhatsAppOrderLink(orderData);

      saveCart([]);
      renderCart();

      checkoutModalBody.innerHTML = `
        <div class="order-success-box">
          <div class="order-success-icon">🎉</div>
          <h3>Pesanan Berhasil Dibuat!</h3>
          <span class="order-code-pill">Kode Pesanan: #${orderData.orderCode}</span>

          <div class="order-summary-preview">
            <p><strong>Penerima:</strong> ${orderData.buyerName}</p>
            <p><strong>Total:</strong> ${formatRupiah(orderData.grandTotal)}</p>
            <p><strong>Metode:</strong> ${orderData.paymentMethod}</p>
          </div>

          <div class="summary-actions">
            <a
              href="${waLink}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp btn-full"
            >
              💬 Kirim Pesanan ke WhatsApp
            </a>
            <a href="shop.html" class="btn btn-outline btn-full">
              Kembali ke Katalog
            </a>
          </div>
        </div>
      `;
    });
  }

  function closeCheckoutModal() {
    if (checkoutModal) {
      checkoutModal.classList.remove('open');
    }
  }

  cartContainer.addEventListener('click', (event) => {
    const minusBtn = event.target.closest('.btn-cart-minus');
    const plusBtn = event.target.closest('.btn-cart-plus');
    const removeBtn = event.target.closest('.btn-remove-item');
    const clearBtn = event.target.closest('#clearCartBtn');
    const checkoutBtn = event.target.closest('#openCheckoutBtn');

    if (minusBtn) {
      const id = Number(minusBtn.dataset.id);
      const item = getCart().find((entry) => entry.id === id);
      if (item) {
        updateCartQuantity(id, item.quantity - 1);
        renderCart();
      }
    } else if (plusBtn) {
      const id = Number(plusBtn.dataset.id);
      const item = getCart().find((entry) => entry.id === id);
      if (item) {
        updateCartQuantity(id, item.quantity + 1);
        renderCart();
      }
    } else if (removeBtn) {
      const id = Number(removeBtn.dataset.id);
      removeFromCart(id);
      showToast('Produk dihapus dari keranjang.');
      renderCart();
    } else if (clearBtn) {
      saveCart([]);
      showToast('Keranjang belanja telah dikosongkan.');
      renderCart();
    } else if (checkoutBtn) {
      openCheckoutModal();
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeCheckoutModal);
  }

  if (checkoutModal) {
    checkoutModal.addEventListener('click', (event) => {
      if (event.target === checkoutModal) {
        closeCheckoutModal();
      }
    });
  }

  renderCart();
}

/* =========================================
   5. CONTACT FORM & FAQ ACCORDION (contact.html)
   ========================================= */
function initContactPage() {
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('contactFormAlert');

  if (contactForm && formAlert) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) {
        formAlert.className = 'form-alert error';
        formAlert.textContent = 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
        return;
      }

      formAlert.className = 'form-alert success';
      formAlert.textContent = `Terima kasih, ${name}! Pesanmu tentang "${subject}" sudah kami terima. Tim ToyHub akan membalas ke ${email} dalam 1×24 jam.`;
      contactForm.reset();
      showToast('Pesan berhasil dikirim ke tim ToyHub!');
    });
  }

  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const currentItem = button.closest('.faq-item');
      const isOpen = currentItem.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((item) => {
        item.classList.remove('open');
      });

      if (!isOpen) {
        currentItem.classList.add('open');
      }
    });
  });
}

// Event Delegation global untuk semua tombol "+ Keranjang"
document.addEventListener('click', (event) => {
  const addBtn = event.target.closest('.btn-add-cart');
  if (!addBtn) return;

  const productId = addBtn.getAttribute('data-id');
  if (productId) {
    addToCart(productId, 1);
  }
});

// Inisialisasi seluruh halaman saat DOM selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  updateCartBadge();
  initHomepage();
  initShopPage();
  initProductDetailPage();
  initCartPage();
  initContactPage();
});