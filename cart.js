// ===================================================
// VANZ STORE - CART SYSTEM (FINAL COMPLETE VERSION)
// ===================================================

// --- Ambil keranjang dari localStorage (dengan validasi aman) ---
function getCart() {
  try {
    const data = JSON.parse(localStorage.getItem("cart"));
    return Array.isArray(data) ? data : [];
  } catch {
    localStorage.removeItem("cart");
    return [];
  }
}

// --- Simpan ulang ke localStorage ---
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  // Simpan juga total harga agar bisa dibaca di checkout.html
  localStorage.setItem("cartTotal", calculateTotal());
}

// --- Tambahkan produk ke keranjang ---
function addToCart(product) {
  if (!product || !product.name || isNaN(product.price)) {
    console.warn("Invalid product:", product);
    return;
  }

  let cart = getCart();
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
}

// --- Hapus produk dari keranjang berdasarkan index ---
function removeFromCart(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
  updateCartCount();
  // Update total harga di localStorage
  localStorage.setItem("cartTotal", calculateTotal());
}

// --- Hitung total harga semua produk ---
function calculateTotal() {
  const cart = getCart();
  let total = 0;

  cart.forEach(item => {
    if (item && !isNaN(item.price) && item.quantity > 0) {
      total += item.price * item.quantity;
    }
  });

  return total;
}

// --- Tampilkan isi keranjang di cart.html ---
function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  const cart = getCart();

  if (!cartContainer || !totalElement) return;

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `<p class="empty">Your cart is empty.</p>`;
    totalElement.textContent = "Rp 0";
    localStorage.setItem("cartTotal", 0);
    return;
  }

  cart.forEach((item, index) => {
    if (!item || isNaN(item.price)) return;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-details">
        <h4>${item.name}</h4>
        <p>Rp ${item.price.toLocaleString("id-ID")}</p>
        <div class="quantity">
          <button class="minus">−</button>
          <span>${item.quantity}</span>
          <button class="plus">+</button>
        </div>
      </div>
      <button class="remove">Remove</button>
    `;

    cartContainer.appendChild(div);

    // Tambah jumlah
    div.querySelector(".plus").addEventListener("click", () => {
      item.quantity++;
      saveCart(cart);
      renderCart();
      updateCartCount();
    });

    // Kurangi jumlah
    div.querySelector(".minus").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart.splice(index, 1);
      }
      saveCart(cart);
      renderCart();
      updateCartCount();
    });

    // Hapus item
    div.querySelector(".remove").addEventListener("click", () => {
      removeFromCart(index);
    });
  });

  const total = calculateTotal();
  totalElement.textContent = `Rp ${total.toLocaleString("id-ID")}`;

  // Simpan total untuk checkout.html
  localStorage.setItem("cartTotal", total);
}

// --- Update angka item di ikon keranjang ---
function updateCartCount() {
  const cart = getCart();
  const countEl = document.getElementById("cart-count");

  if (!countEl) return;

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  countEl.textContent = totalItems || 0;
}

// --- Bersihkan data rusak ---
function cleanInvalidData() {
  const cart = getCart().filter(item => item && !isNaN(item.price));
  saveCart(cart);
}

// --- Sinkronisasi realtime antar halaman (home, cart, checkout) ---
window.addEventListener("storage", () => {
  updateCartCount();

  if (window.location.pathname.includes("cart.html")) {
    renderCart();
  }
});

// --- Jalankan saat halaman dimuat ---
document.addEventListener("DOMContentLoaded", () => {
  cleanInvalidData();

  if (window.location.pathname.includes("cart.html")) {
    renderCart();
  }

  updateCartCount();
});
