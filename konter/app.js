/* ==========================================================================
   AGBI CELL — Konfigurasi Utama & Data Katalog
   Ubah nomor WhatsApp dan harga sampel di blok bawah sesuai kondisi riil konter.
   ========================================================================== */

const CONFIG = {
  businessName: "AGBI CELL",
  // Ganti dengan nomor WhatsApp konter Anda (format internasional tanpa tanda +)
  whatsappNumber: "6281234567890",
  openHourWeekday: 8,   // Senin - Sabtu: 08.00
  closeHourWeekday: 21, // Senin - Sabtu: 21.00
  openHourSunday: 9,    // Minggu: 09.00
  closeHourSunday: 20,  // Minggu: 20.00
};

/* Data sampel voucher — silakan sesuaikan harga & kuota fisik yang tersedia */
const VOUCHERS = [
  {
    id: "v-tri-1",
    operator: "tri",
    opLabel: "Tri (3)",
    name: "Happy Mini 3,5 GB",
    detail: "24 Jam · Kuota Harian",
    quota: "3,5 GB / 3 hari",
    scope: "Nasional",
    price: 13000,
  },
  {
    id: "v-tri-2",
    operator: "tri",
    opLabel: "Tri (3)",
    name: "Happy 12 GB",
    detail: "Reguler + Kuota Lokal",
    quota: "12 GB / 30 hari",
    scope: "Lokal Jatim",
    price: 38000,
  },
  {
    id: "v-tri-3",
    operator: "tri",
    opLabel: "Tri (3)",
    name: "AON 6 GB",
    detail: "Masa aktif ikut kartu",
    quota: "6 GB / Aktif panjang",
    scope: "Nasional",
    price: 35000,
  },
  {
    id: "v-tsel-1",
    operator: "telkomsel",
    opLabel: "Telkomsel",
    name: "Hot Promo 4,5 GB",
    detail: "Semua jaringan 24 jam",
    quota: "4,5 GB / 5 hari",
    scope: "Lokal Sidoarjo",
    price: 17000,
  },
  {
    id: "v-tsel-2",
    operator: "telkomsel",
    opLabel: "Telkomsel",
    name: "Internet 10 GB",
    detail: "Utama 24 jam stabil",
    quota: "10 GB / 30 hari",
    scope: "Nasional",
    price: 42000,
  },
  {
    id: "v-tsel-3",
    operator: "telkomsel",
    opLabel: "Telkomsel",
    name: "Internet 25 GB",
    detail: "Cocok kerja & streaming",
    quota: "25 GB / 30 hari",
    scope: "Nasional",
    price: 78000,
  },
  {
    id: "v-axis-1",
    operator: "axis",
    opLabel: "Axis",
    name: "Bronet Mini 4 GB",
    detail: "Full reguler 24 jam",
    quota: "4 GB / 5 hari",
    scope: "Nasional",
    price: 14000,
  },
  {
    id: "v-axis-2",
    operator: "axis",
    opLabel: "Axis",
    name: "Aigo 9 GB",
    detail: "Bonus area lokal aktif",
    quota: "9 GB / 30 hari",
    scope: "Lokal Jatim",
    price: 30000,
  },
  {
    id: "v-axis-3",
    operator: "axis",
    opLabel: "Axis",
    name: "Aigo 20 GB",
    detail: "Kuota utama tanpa pembagian jam",
    quota: "20 GB / 30 hari",
    scope: "Nasional",
    price: 58000,
  },
  {
    id: "v-im3-1",
    operator: "im3",
    opLabel: "IM3",
    name: "Freedom Internet 5 GB",
    detail: "24 jam tanpa ribet aplikasi",
    quota: "5 GB / 7 hari",
    scope: "Nasional",
    price: 19000,
  },
  {
    id: "v-im3-2",
    operator: "im3",
    opLabel: "IM3",
    name: "Freedom Internet 14 GB",
    detail: "Utama + bonus area aktif",
    quota: "14 GB / 30 hari",
    scope: "Lokal Jatim",
    price: 45000,
  },
  {
    id: "v-im3-3",
    operator: "im3",
    opLabel: "IM3",
    name: "Freedom Internet 30 GB",
    detail: "Kapasitas besar pemakaian sebulan",
    quota: "30 GB / 30 hari",
    scope: "Nasional",
    price: 85000,
  },
];

/* Data sampel aksesoris — taruh foto asli ke folder assets/ sesuai nama file */
const ACCESSORIES = [
  {
    id: "acc-1",
    cat: "daya",
    catLabel: "Charger & Kabel",
    name: "Kepala Charger Fast Charging 20W",
    desc: "Output stabil USB-C PD, aman untuk Android maupun iPhone seri terbaru. Tes langsung di tempat.",
    price: 65000,
    image: "assets/acc-charger-20w.webp",
    hint: "assets/acc-charger-20w.webp · Foto produk di meja (4:3)",
  },
  {
    id: "acc-2",
    cat: "daya",
    catLabel: "Charger & Kabel",
    name: "Kabel Data Braided Type-C / Lightning",
    desc: "Pelindung rajut nilon 1 meter, lebih tahan tekuk untuk pemakaian harian maupun di motor.",
    price: 25000,
    image: "assets/acc-kabel-braided.webp",
    hint: "assets/acc-kabel-braided.webp · Foto detail ujung konektor (4:3)",
  },
  {
    id: "acc-3",
    cat: "proteksi",
    catLabel: "Proteksi & Case",
    name: "Tempered Glass / Hydrogel Clear & Spy",
    desc: "Termasuk jasa pasang rapi bebas debu di konter. Tersedia untuk berbagai tipe Android dan iPhone.",
    price: 20000,
    image: "assets/acc-tempered.webp",
    hint: "assets/acc-tempered.webp · Foto pemasangan layar (4:3)",
  },
  {
    id: "acc-4",
    cat: "proteksi",
    catLabel: "Proteksi & Case",
    name: "Softcase Matte / Hardcase Armor",
    desc: "Proteksi sudut bodi dengan grip tidak licin dan potongan kamera presisi.",
    price: 30000,
    image: "assets/acc-case.webp",
    hint: "assets/acc-case.webp · Foto jajaran casing di rak (4:3)",
  },
  {
    id: "acc-5",
    cat: "audio",
    catLabel: "Audio & Lainnya",
    name: "Earphone Kabel & TWS Harian",
    desc: "Mic jernih untuk telepon maupun rapat daring. Bisa coba koneksi dan suara sebelum transaksi.",
    price: 45000,
    image: "assets/acc-tws.webp",
    hint: "assets/acc-tws.webp · Foto earphone & box TWS (4:3)",
  },
  {
    id: "acc-6",
    cat: "audio",
    catLabel: "Audio & Lainnya",
    name: "Holder Meja & Stang Motor",
    desc: "Dudukan aluminium kokoh untuk navigasi peta maupun kebutuhan kerja harian.",
    price: 35000,
    image: "assets/acc-holder.webp",
    hint: "assets/acc-holder.webp · Foto holder terpasang (4:3)",
  },
];

/* Data sampel layanan service & software */
const SERVICES = {
  hardware: {
    android: [
      {
        name: "Ganti LCD / Layar Touchscreen",
        detail: "Layar pecah, bergaris, blank hitam, atau ghost touch",
        eta: "~60–120 menit",
        warranty: "7 – 30 hari",
        priceLabel: "Mulai Rp220.000",
      },
      {
        name: "Ganti Baterai Tanam",
        detail: "Baterai kembung, cepat drop, atau mati mendadak",
        eta: "~45–60 menit",
        warranty: "30 hari",
        priceLabel: "Mulai Rp120.000",
      },
      {
        name: "Ganti Konektor Cas / Sub-board",
        detail: "Tidak masuk arus, port longgar, atau mic mati",
        eta: "~60–90 menit",
        warranty: "14 hari",
        priceLabel: "Mulai Rp85.000",
      },
      {
        name: "Ganti Backdoor / Tombol Power & Volume",
        detail: "Kaca belakang retak atau tombol fleksibel mendem",
        eta: "~45–90 menit",
        warranty: "14 hari",
        priceLabel: "Mulai Rp75.000",
      },
      {
        name: "Pembersihan Korosi / Kena Air",
        detail: "Bongkar cepat & pengeringan jalur mesin",
        eta: "1 hari kerja",
        warranty: "Cek unit",
        priceLabel: "Mulai Rp100.000",
      },
    ],
    iphone: [
      {
        name: "Ganti LCD iPhone (Incell / OEM)",
        detail: "Tersedia opsi True Tone transfer pada seri pendukung",
        eta: "~60–90 menit",
        warranty: "30 hari",
        priceLabel: "Mulai Rp350.000",
      },
      {
        name: "Ganti Baterai iPhone",
        detail: "Battery health rendah atau unit cepat panas",
        eta: "~45–60 menit",
        warranty: "30 hari",
        priceLabel: "Mulai Rp190.000",
      },
      {
        name: "Ganti Port Lightning / Speaker Earpiece",
        detail: "Suara telepon kecil atau kabel pengisi daya sering lepas",
        eta: "~60–120 menit",
        warranty: "14 hari",
        priceLabel: "Mulai Rp175.000",
      },
      {
        name: "Penggantian Housing / Kaca Belakang",
        detail: "Bodi penyok atau retak bagian belakang",
        eta: "1 hari kerja",
        warranty: "14 hari",
        priceLabel: "Mulai Rp280.000",
      },
      {
        name: "Diagnosa Mesin / IC Power & Sinyal",
        detail: "No service, restart sendiri, atau mati total",
        eta: "1–3 hari kerja",
        warranty: "Sesuai nota",
        priceLabel: "Cek dulu gratis",
      },
    ],
  },
  software: [
    {
      name: "Flash Ulang Firmware / Bootloop (Android)",
      detail: "HP mentok logo, error sistem, atau hang berat",
      eta: "~45–90 menit",
      warranty: "7 hari",
      priceLabel: "Mulai Rp75.000",
    },
    {
      name: "Reset Pola / PIN / Verifikasi FRP",
      detail: "Wajib bawa bukti kepemilikan unit yang sah",
      eta: "~30–60 menit",
      warranty: "—",
      priceLabel: "Mulai Rp65.000",
    },
    {
      name: "Restore / Update iOS iPhone",
      detail: "Stuck logo Apple, mode pemulihan, atau gagal update OTA",
      eta: "~60–120 menit",
      warranty: "7 hari",
      priceLabel: "Mulai Rp90.000",
    },
    {
      name: "Pembersihan Iklan / Malware Membandel",
      detail: "Aplikasi sering keluar sendiri atau pop-up iklan acak",
      eta: "~30–45 menit",
      warranty: "7 hari",
      priceLabel: "Mulai Rp50.000",
    },
    {
      name: "Backup & Pindah Data ke HP Baru",
      detail: "Kontak, galeri, serta riwayat chat WhatsApp lokal/cloud",
      eta: "~45–90 menit",
      warranty: "—",
      priceLabel: "Mulai Rp50.000",
    },
  ],
};

/* ==========================================================================
   State & Helpers
   ========================================================================== */
const state = {
  op: "all",
  query: "",
  accCat: "all",
  serviceType: "hardware",
  device: "android",
  topupAmount: 50000,
  cart: loadCart(),
};

function formatRupiah(num) {
  return "Rp" + Math.round(num).toLocaleString("id-ID");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function calcTopupFee(provider, amount) {
  if (provider === "Transfer Bank") return 5000;
  if (amount <= 50000) return 2000;
  if (amount <= 200000) return 3000;
  if (amount <= 500000) return 5000;
  return 7000;
}

function loadCart() {
  try {
    const raw = localStorage.getItem("agbicell_draft_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("agbicell_draft_v1", JSON.stringify(state.cart));
  } catch {
    // Abaikan jika browser membatasi penyimpanan lokal
  }
}

function buildWaUrl(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

/* ==========================================================================
   Live Open/Closed Status (Zona Waktu Asia/Jakarta / WIB)
   ========================================================================== */
function updateStoreStatus() {
  const badge = document.getElementById("openStatusBadge");
  const label = document.getElementById("openStatusText");
  if (!badge || !label) return;

  const now = new Date();
  const wibDay = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
  }).format(now);
  const wibHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  const isSunday = wibDay === "Sun";
  const openH = isSunday ? CONFIG.openHourSunday : CONFIG.openHourWeekday;
  const closeH = isSunday ? CONFIG.closeHourSunday : CONFIG.closeHourWeekday;
  const isOpen = wibHour >= openH && wibHour < closeH;

  badge.classList.toggle("is-open", isOpen);
  badge.classList.toggle("is-closed", !isOpen);
  label.textContent = isOpen
    ? `Buka · s/d ${closeH}.00 WIB`
    : `Tutup · buka ${openH}.00 WIB`;
}

/* ==========================================================================
   Render: Voucher Board
   ========================================================================== */
function renderVouchers() {
  const container = document.getElementById("voucherList");
  const q = state.query.trim().toLowerCase();

  const items = VOUCHERS.filter((v) => {
    const matchOp = state.op === "all" || v.operator === state.op;
    const matchText =
      !q ||
      `${v.opLabel} ${v.name} ${v.detail} ${v.quota} ${v.scope}`
        .toLowerCase()
        .includes(q);
    return matchOp && matchText;
  });

  if (!items.length) {
    container.innerHTML = `<div class="ledger-empty">Voucher yang dicari belum tampil di papan. Coba kata kunci lain atau tanya stok langsung via WhatsApp.</div>`;
    return;
  }

  container.innerHTML = items
    .map(
      (v) => `
      <div class="ledger-row">
        <div class="item-main">
          <span class="op-dot op-${escapeHtml(v.operator)}" aria-hidden="true"></span>
          <div>
            <div class="item-title">${escapeHtml(v.opLabel)} · ${escapeHtml(v.name)}</div>
            <span class="item-meta">${escapeHtml(v.detail)}</span>
          </div>
        </div>
        <div class="cell-text mono">${escapeHtml(v.quota)}</div>
        <div class="cell-text">${escapeHtml(v.scope)}</div>
        <div class="cell-price">${formatRupiah(v.price)}</div>
        <div class="cell-action">
          <button
            type="button"
            class="btn-ghost-add"
            data-add-type="voucher"
            data-id="${escapeHtml(v.id)}"
          >+ Draft</button>
        </div>
      </div>`
    )
    .join("");
}

/* ==========================================================================
   Render: Accessories Grid
   ========================================================================== */
function renderAccessories() {
  const grid = document.getElementById("accessoryGrid");
  const items = ACCESSORIES.filter(
    (a) => state.accCat === "all" || a.cat === state.accCat
  );

  grid.innerHTML = items
    .map(
      (a) => `
      <article class="product-card">
        <figure class="photo-frame ratio-card" data-placeholder="${escapeHtml(a.hint)}">
          <img
            src="${escapeHtml(a.image)}"
            alt="${escapeHtml(a.name)}"
            width="480"
            height="360"
            loading="lazy"
            onerror="this.parentElement.classList.add('is-empty')"
          />
        </figure>
        <div class="product-body">
          <span class="product-cat">${escapeHtml(a.catLabel)}</span>
          <h3>${escapeHtml(a.name)}</h3>
          <p>${escapeHtml(a.desc)}</p>
          <div class="product-foot">
            <span class="product-price">${formatRupiah(a.price)}</span>
            <button
              type="button"
              class="btn-ghost-add"
              data-add-type="accessory"
              data-id="${escapeHtml(a.id)}"
            >+ Draft</button>
          </div>
        </div>
      </article>`
    )
    .join("");
}

/* ==========================================================================
   Render: Service & Software Ledger
   ========================================================================== */
function renderServices() {
  const list = document.getElementById("serviceList");
  const toggleWrap = document.getElementById("deviceToggleWrap");
  const isHw = state.serviceType === "hardware";

  toggleWrap.style.display = isHw ? "inline-flex" : "none";

  const rows = isHw ? SERVICES.hardware[state.device] : SERVICES.software;
  const deviceLabel = isHw
    ? state.device === "iphone"
      ? "iPhone"
      : "Android"
    : "Software";

  list.innerHTML = rows
    .map(
      (s) => `
      <div class="ledger-row ledger-row-service">
        <div>
          <div class="item-title">${escapeHtml(s.name)}</div>
          <span class="item-meta">${escapeHtml(s.detail)}</span>
        </div>
        <div class="cell-text mono">${escapeHtml(s.eta)}</div>
        <div class="cell-text">${escapeHtml(s.warranty)}</div>
        <div class="cell-price">${escapeHtml(s.priceLabel)}</div>
        <div class="cell-action">
          <button
            type="button"
            class="btn-dark-action"
            data-consult="${escapeHtml(`${deviceLabel} - ${s.name}`)}"
          >Tanya WA</button>
        </div>
      </div>`
    )
    .join("");
}

/* ==========================================================================
   Top Up Calculator
   ========================================================================== */
function updateTopupPreview() {
  const provider = document.getElementById("topupProvider").value;
  const customRaw = Number(document.getElementById("topupCustom").value);
  const amount = customRaw >= 10000 ? customRaw : state.topupAmount;
  const fee = calcTopupFee(provider, amount);

  document.getElementById("topupBaseDisplay").textContent = formatRupiah(amount);
  document.getElementById("topupFeeDisplay").textContent = formatRupiah(fee);
  document.getElementById("topupTotalDisplay").textContent = formatRupiah(
    amount + fee
  );

  return { provider, amount, fee, total: amount + fee };
}

/* ==========================================================================
   Cart / Draft WA Drawer
   ========================================================================== */
function addToCart(entry) {
  const existing = state.cart.find((item) => item.id === entry.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...entry, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Ditambahkan: ${entry.title}`);
}

function updateCartQty(id, delta) {
  const idx = state.cart.findIndex((item) => item.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cartItems");
  const empty = document.getElementById("cartEmptyState");
  const footer = document.getElementById("cartFooter");
  const countBadge = document.getElementById("cartCountBadge");
  const floatingBtn = document.getElementById("floatingCartBtn");
  const floatingCount = document.getElementById("floatingCartCount");
  const subtotalEl = document.getElementById("cartSubtotal");

  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countBadge.textContent = totalQty;
  floatingCount.textContent = totalQty;
  floatingBtn.hidden = totalQty === 0;

  if (totalQty === 0) {
    empty.hidden = false;
    footer.hidden = true;
    list.innerHTML = "";
    return;
  }

  empty.hidden = true;
  footer.hidden = false;
  subtotalEl.textContent = formatRupiah(subtotal);

  list.innerHTML = state.cart
    .map(
      (item) => `
      <li class="cart-item">
        <div>
          <div class="cart-item-title">${escapeHtml(item.title)}</div>
          <div class="cart-item-sub">${escapeHtml(item.sub)}</div>
          <div class="cart-item-price">${formatRupiah(item.price * item.qty)}</div>
        </div>
        <div class="qty-controls" aria-label="Atur jumlah ${escapeHtml(item.title)}">
          <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="-1">-</button>
          <span class="mono">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-delta="1">+</button>
        </div>
      </li>`
    )
    .join("");
}

function setDrawerOpen(open) {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  backdrop.hidden = !open;
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function init() {
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  const footerWa = document.getElementById("footerWaLink");
  footerWa.href = buildWaUrl(`Halo ${CONFIG.businessName}, saya mau tanya stok / jadwal konter.`);
  footerWa.target = "_blank";
  footerWa.rel = "noopener noreferrer";

  updateStoreStatus();
  renderVouchers();
  renderAccessories();
  renderServices();
  updateTopupPreview();
  renderCart();

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const siteNav = document.getElementById("siteNav");
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      siteNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Voucher operator tabs & search
  document.getElementById("voucherTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.op = btn.dataset.op;
    document.querySelectorAll("#voucherTabs .tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderVouchers();
  });

  document.getElementById("voucherSearch").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderVouchers();
  });

  // Top up calculator
  document.getElementById("topupProvider").addEventListener("change", updateTopupPreview);
  document.getElementById("topupCustom").addEventListener("input", (e) => {
    if (Number(e.target.value) >= 10000) {
      document.querySelectorAll("#topupAmountGroup .amount-btn").forEach((b) =>
        b.classList.remove("is-active")
      );
    }
    updateTopupPreview();
  });

  document.getElementById("topupAmountGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".amount-btn");
    if (!btn) return;
    state.topupAmount = Number(btn.dataset.amount);
    document.getElementById("topupCustom").value = "";
    document.querySelectorAll("#topupAmountGroup .amount-btn").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    updateTopupPreview();
  });

  document.getElementById("topupAddCartBtn").addEventListener("click", () => {
    const { provider, amount, fee, total } = updateTopupPreview();
    addToCart({
      id: `topup-${provider}-${amount}`,
      title: `Top Up ${provider} ${formatRupiah(amount)}`,
      sub: `Termasuk estimasi admin ${formatRupiah(fee)}`,
      price: total,
    });
  });

  document.getElementById("topupWaBtn").addEventListener("click", () => {
    const { provider, amount, fee, total } = updateTopupPreview();
    const msg =
      `Halo ${CONFIG.businessName}, saya mau top up saldo:\n` +
      `- Layanan: ${provider}\n` +
      `- Nominal: ${formatRupiah(amount)}\n` +
      `- Est. admin: ${formatRupiah(fee)} (Total ${formatRupiah(total)})\n` +
      `Mohon konfirmasi ya.`;
    window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
  });

  // Accessory category filter
  document.getElementById("accessoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.accCat = btn.dataset.cat;
    document.querySelectorAll("#accessoryTabs .tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderAccessories();
  });

  // Service tabs & device toggle
  document.getElementById("serviceCategoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.serviceType = btn.dataset.serviceType;
    document.querySelectorAll("#serviceCategoryTabs .tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderServices();
  });

  document.getElementById("deviceTabs")?.addEventListener("click", () => {});
  document.getElementById("deviceToggleWrap").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.device = btn.dataset.device;
    document.querySelectorAll("#deviceToggleWrap .seg-btn").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    renderServices();
  });

  // Delegasi klik tambah ke draft & tanya service WA
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-type]");
    if (addBtn) {
      const type = addBtn.dataset.addType;
      const id = addBtn.dataset.id;
      if (type === "voucher") {
        const v = VOUCHERS.find((x) => x.id === id);
        if (v) {
          addToCart({
            id: v.id,
            title: `${v.opLabel} · ${v.name}`,
            sub: `${v.quota} (${v.scope})`,
            price: v.price,
          });
        }
      } else if (type === "accessory") {
        const a = ACCESSORIES.find((x) => x.id === id);
        if (a) {
          addToCart({
            id: a.id,
            title: a.name,
            sub: a.catLabel,
            price: a.price,
          });
        }
      }
      return;
    }

    const consultBtn = e.target.closest("[data-consult]");
    if (consultBtn) {
      const topic = consultBtn.dataset.consult;
      const msg =
        `Halo ${CONFIG.businessName}, saya mau konsultasi perbaikan:\n` +
        `- Layanan: ${topic}\n` +
        `- Tipe HP / keluhan: (tulis di sini)\n` +
        `Kira-kira estimasi biaya & waktunya bagaimana?`;
      window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
    }
  });

  // Drawer controls
  document.getElementById("cartToggleBtn").addEventListener("click", () => setDrawerOpen(true));
  document.getElementById("floatingCartBtn").addEventListener("click", () => setDrawerOpen(true));
  document.getElementById("cartCloseBtn").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("cartBackdrop").addEventListener("click", () => setDrawerOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerOpen(false);
  });

  // Kirim rekap WA
  document.getElementById("cartSendWaBtn").addEventListener("click", () => {
    if (!state.cart.length) return;
    const payment = document.getElementById("cartPaymentSelect").value;
    const note = document.getElementById("cartNote").value.trim();
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);

    const lines = state.cart.map(
      (i, idx) =>
        `${idx + 1}. ${i.title} x${i.qty} — ${formatRupiah(i.price * i.qty)}`
    );

    const message =
      `Halo ${CONFIG.businessName}, saya mau konfirmasi ketersediaan pesanan:\n\n` +
      `${lines.join("\n")}\n\n` +
      `Perkiraan total: ${formatRupiah(total)}\n` +
      `Rencana pembayaran: ${payment}` +
      (note ? `\nCatatan: ${note}` : "") +
      `\n\nMohon info stok ya.`;

    window.open(buildWaUrl(message), "_blank", "noopener,noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", init);
