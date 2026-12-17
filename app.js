/**
 * ==========================================================================
 * KINETIX MOBILE — SMARTPHONE STORE APPLICATION LOGIC
 * Storage Selection (256GB / 512GB), Tech Specs Modal, Search, Cart & Checkout
 * ==========================================================================
 */

'use strict';

// 1. SMARTFON MODELLARI BAZASI (Curated High-Resolution Unsplash Smartphone Photography)
const PHONE_PRODUCTS = [
    {
        id: 1,
        name: "Kinetix X1 Pro Titanium",
        category: "flagship",
        categoryLabel: "Flagman",
        badge: "TOP MODEL",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 11400000,
            "512GB": 13100000
        },
        processor: "3nm Flagman Chip • 12 GB RAM",
        display: "6.3\" LTPO OLED • 120Hz • 2600 nits",
        camera: "200 MP asosiy + 48 MP telefoto + 48 MP ultra-keng",
        battery: "5000 mAh • 65W tezkor quvvatlash",
        description: "Yengil titan korpus, yuqori tezlikdagi protsessor va kundalik vazifalarda mukammal balansga ega flagman smartfon."
    },
    {
        id: 2,
        name: "Kinetix Ultra Studio",
        category: "pro-ultra",
        categoryLabel: "Pro & Ultra",
        badge: "LIMITED",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 13400000,
            "512GB": 14800000
        },
        processor: "3nm Pro Octa-Core • 16 GB RAM",
        display: "6.8\" Dynamic LTPO OLED • 120Hz • HDR10+",
        camera: "200 MP asosiy + 50 MP 5x periskop + 50 MP keng",
        battery: "5500 mAh • 80W tezkor + simsiz quvvat",
        description: "Mobil fotosurat, video montaj va og'ir o'yinlar uchun yaratilgan eng kuchli studiya darajasidagi smartfon."
    },
    {
        id: 3,
        name: "Kinetix Fold Matrix",
        category: "foldable",
        categoryLabel: "Foldable",
        badge: "YANGI",
        badgeType: "light",
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 15200000,
            "512GB": 17100000
        },
        processor: "3nm Flagman Chip • 16 GB RAM",
        display: "7.6\" ichki OLED + 6.4\" tashqi displey • 120Hz",
        camera: "108 MP asosiy + 32 MP telefoto + 24 MP keng",
        battery: "4800 mAh • 45W quvvatlash",
        description: "Bitta harakat bilan planshetga aylanadigan buklama smartfon. Ko'p oynali ish rejimi va qulay ergonomika."
    },
    {
        id: 4,
        name: "Kinetix Air Compact",
        category: "compact",
        categoryLabel: "Compact",
        badge: "QULAY",
        badgeType: "light",
        image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 8600000,
            "512GB": 9950000
        },
        processor: "4nm Octa-Core Chip • 8 GB RAM",
        display: "6.1\" OLED displey • 120Hz",
        camera: "64 MP OIS asosiy + 16 MP ultra-keng",
        battery: "4400 mAh • 45W quvvatlash",
        description: "Bir qo'lda boshqarishga mos ixcham va yengil korpus. Tezkor ishlash va uzoq avtonomlikni qadrlaydiganlar uchun."
    },
    {
        id: 5,
        name: "Kinetix Pro Max Noir",
        category: "pro-ultra",
        categoryLabel: "Pro & Ultra",
        badge: "BESTSELLER",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 12600000,
            "512GB": 14200000
        },
        processor: "3nm Flagman Chip • 12 GB RAM",
        display: "6.7\" LTPO OLED • 120Hz",
        camera: "108 MP asosiy + 48 MP 3x zoom + 48 MP keng",
        battery: "5300 mAh • 67W quvvatlash",
        description: "Katta ekranli, mat qora korpusli va kuchli avtonomiyaga ega kundalik professional smartfon."
    },
    {
        id: 6,
        name: "Kinetix Edge Vision",
        category: "flagship",
        categoryLabel: "Flagman",
        badge: null,
        badgeType: "light",
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 10200000,
            "512GB": 11700000
        },
        processor: "3nm Flagman Chip • 12 GB RAM",
        display: "6.6\" AMOLED • 120Hz",
        camera: "120 MP asosiy + 32 MP portret",
        battery: "5000 mAh • 65W quvvatlash",
        description: "Ingichka profil, ravon displey va barqaror unumdorlikka ega zamonaviy flagman model."
    },
    {
        id: 7,
        name: "Kinetix Flip Pocket",
        category: "foldable",
        categoryLabel: "Foldable",
        badge: "TREND",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 11900000,
            "512GB": 13500000
        },
        processor: "3nm Octa-Core Chip • 12 GB RAM",
        display: "6.7\" buklama OLED + 3.6\" tashqi ekran",
        camera: "64 MP OIS asosiy + 24 MP ultra-keng",
        battery: "4200 mAh • 33W quvvatlash",
        description: "Cho'ntakka oson sig'adigan ixcham buklama smartfon. Tashqi ekran orqali tezkor bildirishnomalar va selfilar."
    },
    {
        id: 8,
        name: "Kinetix Lite Mini",
        category: "compact",
        categoryLabel: "Compact",
        badge: "HAMYONBOP",
        badgeType: "light",
        image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 6800000,
            "512GB": 7900000
        },
        processor: "4nm Efficient Chip • 8 GB RAM",
        display: "6.0\" OLED • 90Hz",
        camera: "50 MP asosiy + 12 MP keng",
        battery: "4500 mAh • 33W quvvatlash",
        description: "Yengil vazn, ishonchli kamera va kundalik aloqa hamda ilovalar uchun tejamkor tanlov."
    },
    {
        id: 9,
        name: "Kinetix Aero One",
        category: "flagship",
        categoryLabel: "Flagman",
        badge: null,
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 9650000,
            "512GB": 11100000
        },
        processor: "3nm Flagman Chip • 12 GB RAM",
        display: "6.4\" LTPO OLED • 120Hz",
        camera: "108 MP asosiy + 32 MP telefoto",
        battery: "4900 mAh • 60W quvvatlash",
        description: "Sokin oq-qora estetika, tezkor xotira va barqaror sovitish tizimiga ega universal smartfon."
    },
    {
        id: 10,
        name: "Kinetix Titan Note",
        category: "pro-ultra",
        categoryLabel: "Pro & Ultra",
        badge: "PRO",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=800&q=85",
        storages: {
            "256GB": 12950000,
            "512GB": 14500000
        },
        processor: "3nm Pro Chip • 16 GB RAM",
        display: "6.8\" OLED • 120Hz • 2600 nits",
        camera: "200 MP asosiy + 50 MP periskop",
        battery: "5400 mAh • 80W quvvatlash",
        description: "Katta ish maydoni, kuchli kamera va uzoq vaqt ishlaydigan akkumulyatorga ega professional qurilma."
    },
    {
        id: 11,
        name: "Kinetix Duo Flex",
        category: "foldable",
        categoryLabel: "Foldable",
        badge: null,
        badgeType: "light",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
        storages: {
            "256GB": 14400000,
            "512GB": 16100000
        },
        processor: "3nm Flagman Chip • 16 GB RAM",
        display: "7.5\" buklama OLED + 6.3\" tashqi OLED",
        camera: "108 MP asosiy + 48 MP keng",
        battery: "4700 mAh • 45W quvvatlash",
        description: "Hujjatlar bilan ishlash, video ko'rish va safarlar uchun moslashuvchan ikki ekranli smartfon."
    },
    {
        id: 12,
        name: "Kinetix Pure Small",
        category: "compact",
        categoryLabel: "Compact",
        badge: "YANGI",
        badgeType: "dark",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
        storages: {
            "256GB": 7750000,
            "512GB": 9100000
        },
        processor: "4nm Octa-Core Chip • 8 GB RAM",
        display: "6.0\" LTPO OLED • 120Hz",
        camera: "64 MP OIS asosiy + 16 MP keng",
        battery: "4450 mAh • 45W quvvatlash",
        description: "Ixcham o'lchamda 120Hz ekran va tiniq kamerani birlashtirgan zamonaviy kundalik smartfon."
    }
];

// 2. ILOVA HOLATI
const state = {
    products: PHONE_PRODUCTS,
    selectedStorages: {}, // { [productId]: '256GB' | '512GB' }
    cart: JSON.parse(localStorage.getItem('kinetix_mobile_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('kinetix_mobile_wishlist')) || [],
    activeCategory: 'all',
    sortBy: 'featured',
    searchQuery: '',
    promoApplied: false,
    promoCode: 'MOBILE5',
    discountRate: 0.05
};

// Har bir model uchun boshlang'ich xotira hajmini 256GB qilib belgilaymiz
state.products.forEach(p => {
    state.selectedStorages[p.id] = '256GB';
});

// 3. DOM ELEMENTLAR
const DOM = {
    preloader: document.getElementById('preloader'),
    header: document.getElementById('header'),
    productsGrid: document.getElementById('productsGrid'),
    showingCount: document.getElementById('showingCount'),
    categoryFilters: document.getElementById('categoryFilters'),
    sortSelect: document.getElementById('sortSelect'),

    // Search
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    searchBarOverlay: document.getElementById('searchBarOverlay'),
    globalSearchInput: document.getElementById('globalSearchInput'),
    closeSearchBtn: document.getElementById('closeSearchBtn'),

    // Mobile Nav
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileNavDrawer: document.getElementById('mobileNavDrawer'),
    closeMobileMenuBtn: document.getElementById('closeMobileMenuBtn'),

    // Backdrop
    backdrop: document.getElementById('globalBackdrop'),

    // Cart
    cartToggleBtn: document.getElementById('cartToggleBtn'),
    cartDrawer: document.getElementById('cartDrawer'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    cartFooter: document.getElementById('cartFooter'),
    cartCount: document.getElementById('cartCount'),
    drawerCartCount: document.getElementById('drawerCartCount'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    discountRow: document.getElementById('discountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartTotal: document.getElementById('cartTotal'),
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoMessage: document.getElementById('promoMessage'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),

    // Wishlist
    wishlistToggleBtn: document.getElementById('wishlistToggleBtn'),
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    closeWishlistBtn: document.getElementById('closeWishlistBtn'),
    wishlistItemsContainer: document.getElementById('wishlistItemsContainer'),
    wishlistCount: document.getElementById('wishlistCount'),
    drawerWishlistCount: document.getElementById('drawerWishlistCount'),

    // Modals
    quickViewModal: document.getElementById('quickViewModal'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    quickViewContent: document.getElementById('quickViewContent'),

    checkoutModal: document.getElementById('checkoutModal'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutFinalTotal: document.getElementById('checkoutFinalTotal'),

    // Flagship & Newsletter
    addFlagshipBtn: document.getElementById('addFlagshipBtn'),
    newsletterForm: document.getElementById('newsletterForm'),
    toastContainer: document.getElementById('toastContainer')
};

// 4. YORDAMCHI FUNKSIYALAR
function formatSom(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function saveStorage() {
    localStorage.setItem('kinetix_mobile_cart', JSON.stringify(state.cart));
    localStorage.setItem('kinetix_mobile_wishlist', JSON.stringify(state.wishlist));
}

function notify(text, icon = 'fa-solid fa-check-circle') {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="${icon}"></i> <span>${text}</span>`;
    DOM.toastContainer.appendChild(el);

    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(100%)';
        el.style.transition = 'all 0.3s ease';
        setTimeout(() => el.remove(), 300);
    }, 3200);
}

// 5. XOTIRA HAJMINI TANLASH (256GB / 512GB)
window.selectStorage = function(productId, storage) {
    state.selectedStorages[productId] = storage;
    renderProducts();
};

// 6. FILTRLASH, SARALASH VA RENDER
function getFilteredPhones() {
    let list = [...state.products];

    if (state.activeCategory !== 'all') {
        list = list.filter(item => item.category === state.activeCategory);
    }

    if (state.searchQuery.trim() !== '') {
        const q = state.searchQuery.toLowerCase().trim();
        list = list.filter(item =>
            item.name.toLowerCase().includes(q) ||
            item.categoryLabel.toLowerCase().includes(q) ||
            item.processor.toLowerCase().includes(q) ||
            item.display.toLowerCase().includes(q) ||
            item.camera.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
    }

    switch (state.sortBy) {
        case 'price-asc':
            list.sort((a, b) => a.storages[state.selectedStorages[a.id]] - b.storages[state.selectedStorages[b.id]]);
            break;
        case 'price-desc':
            list.sort((a, b) => b.storages[state.selectedStorages[b.id]] - a.storages[state.selectedStorages[a.id]]);
            break;
        case 'name-asc':
            list.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            break;
    }

    return list;
}

function renderProducts() {
    const items = getFilteredPhones();
    DOM.showingCount.textContent = items.length;

    if (items.length === 0) {
        DOM.productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; border: 1px solid #e5e5e5;">
                <i class="fa-solid fa-mobile-screen-button" style="font-size: 2.4rem; color: #8a8a8a; margin-bottom: 14px;"></i>
                <h3 style="font-family: var(--font-display); margin-bottom: 8px;">Bunday model topilmadi</h3>
                <p style="color: #525252; margin-bottom: 20px;">Boshqa kalit so'z (masalan: Pro, Fold, OLED, 200 MP) yoki bo'limni tanlang.</p>
                <button class="btn btn-outline" onclick="resetCatalog()">Barcha smartfonlarni ko'rsatish</button>
            </div>
        `;
        return;
    }

    DOM.productsGrid.innerHTML = items.map(item => {
        const currentStorage = state.selectedStorages[item.id] || '256GB';
        const currentPrice = item.storages[currentStorage];
        const isWished = state.wishlist.includes(item.id);

        return `
            <article class="phone-card">
                <div class="phone-img-box">
                    ${item.badge ? `<span class="card-badge ${item.badgeType === 'light' ? 'light' : ''}">${item.badge}</span>` : ''}
                    
                    <button class="wish-btn ${isWished ? 'active' : ''}" onclick="toggleWishlist(${item.id})" aria-label="Sevimlilar">
                        <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>

                    <img src="${item.image}" alt="${item.name}" loading="lazy">

                    <button class="specs-overlay-btn" onclick="openQuickView(${item.id})">
                        <i class="fa-solid fa-microchip"></i> Texnik xususiyatlar
                    </button>
                </div>

                <div class="phone-body">
                    <span class="phone-cat">${item.categoryLabel}</span>
                    <h3 class="phone-name" onclick="openQuickView(${item.id})">${item.name}</h3>
                    <p class="phone-specs-preview">${item.processor} • ${item.display}</p>

                    <div class="storage-selector">
                        <button type="button" class="storage-btn ${currentStorage === '256GB' ? 'active' : ''}" onclick="selectStorage(${item.id}, '256GB')">256 GB</button>
                        <button type="button" class="storage-btn ${currentStorage === '512GB' ? 'active' : ''}" onclick="selectStorage(${item.id}, '512GB')">512 GB</button>
                    </div>

                    <div class="phone-footer">
                        <span class="phone-price">${formatSom(currentPrice)}</span>
                        <button type="button" class="card-cart-btn" onclick="addPhoneToCart(${item.id}, '${currentStorage}')">
                            + Savatchaga
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

window.resetCatalog = function() {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.sortBy = 'featured';
    DOM.globalSearchInput.value = '';
    DOM.sortSelect.value = 'featured';
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.category === 'all');
    });
    renderProducts();
};

// 7. SAVATCHA LOGIKASI
window.addPhoneToCart = function(productId, storage = '256GB', qty = 1) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const unitPrice = product.storages[storage] || product.storages['256GB'];
    const cartKey = `${product.id}_${storage}`;

    const existing = state.cart.find(c => c.cartKey === cartKey);
    if (existing) {
        existing.qty += qty;
    } else {
        state.cart.push({
            cartKey,
            id: product.id,
            name: product.name,
            storage,
            price: unitPrice,
            image: product.image,
            qty
        });
    }

    saveStorage();
    renderCart();
    notify(`"${product.name}" (${storage}) savatchaga qo'shildi`);
};

window.changeCartQty = function(cartKey, delta) {
    const entry = state.cart.find(c => c.cartKey === cartKey);
    if (!entry) return;

    entry.qty += delta;
    if (entry.qty <= 0) {
        removeCartItem(cartKey);
        return;
    }

    saveStorage();
    renderCart();
};

window.removeCartItem = function(cartKey) {
    state.cart = state.cart.filter(c => c.cartKey !== cartKey);
    saveStorage();
    renderCart();
    notify("Model savatchadan o'chirildi", "fa-regular fa-trash-can");
};

function getCartAmounts() {
    const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const discount = state.promoApplied ? Math.round(subtotal * state.discountRate) : 0;
    const total = subtotal - discount;
    return { subtotal, discount, total };
}

function renderCart() {
    const count = state.cart.reduce((acc, item) => acc + item.qty, 0);
    DOM.cartCount.textContent = count;
    DOM.drawerCartCount.textContent = count;

    if (state.cart.length === 0) {
        DOM.cartItemsContainer.innerHTML = `
            <div class="empty-box">
                <i class="fa-solid fa-bag-shopping"></i>
                <h4>Savatchangiz bo'sh</h4>
                <p style="font-size: 0.85rem; margin-top: 8px;">Katalogdan o'zingizga mos smartfonni tanlang.</p>
            </div>
        `;
        DOM.cartFooter.style.display = 'none';
        return;
    }

    DOM.cartFooter.style.display = 'block';
    DOM.cartItemsContainer.innerHTML = state.cart.map(item => `
        <div class="cart-row">
            <img src="${item.image}" alt="${item.name}" class="cart-row-img">
            <div class="cart-row-info">
                <h4 class="cart-row-title">${item.name}</h4>
                <div class="cart-row-meta">Xotira: <strong>${item.storage}</strong></div>
                <div class="cart-row-price">${formatSom(item.price)}</div>
                <div class="cart-row-actions">
                    <div class="qty-control">
                        <button type="button" onclick="changeCartQty('${item.cartKey}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button type="button" onclick="changeCartQty('${item.cartKey}', 1)">+</button>
                    </div>
                    <button type="button" class="del-btn" onclick="removeCartItem('${item.cartKey}')">O'chirish</button>
                </div>
            </div>
        </div>
    `).join('');

    const { subtotal, discount, total } = getCartAmounts();
    DOM.cartSubtotal.textContent = formatSom(subtotal);

    if (state.promoApplied) {
        DOM.discountRow.style.display = 'flex';
        DOM.cartDiscount.textContent = `-${formatSom(discount)}`;
    } else {
        DOM.discountRow.style.display = 'none';
    }

    DOM.cartTotal.textContent = formatSom(total);
    DOM.checkoutFinalTotal.textContent = formatSom(total);
}

// 8. SEVIMLILAR LOGIKASI
window.toggleWishlist = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
        state.wishlist.push(productId);
        notify(`"${product.name}" sevimlilarga qo'shildi`, "fa-solid fa-heart");
    } else {
        state.wishlist.splice(idx, 1);
        notify(`"${product.name}" sevimlilardan olib tashlandi`, "fa-regular fa-heart");
    }

    saveStorage();
    renderProducts();
    renderWishlist();
};

function renderWishlist() {
    DOM.wishlistCount.textContent = state.wishlist.length;
    DOM.drawerWishlistCount.textContent = state.wishlist.length;

    if (state.wishlist.length === 0) {
        DOM.wishlistItemsContainer.innerHTML = `
            <div class="empty-box">
                <i class="fa-regular fa-heart"></i>
                <h4>Sevimli modellar yo'q</h4>
                <p style="font-size: 0.85rem; margin-top: 8px;">Yoqtirgan smartfonlaringizni yurakcha tugmasi bilan saqlang.</p>
            </div>
        `;
        return;
    }

    const wished = state.products.filter(p => state.wishlist.includes(p.id));
    DOM.wishlistItemsContainer.innerHTML = wished.map(item => `
        <div class="cart-row">
            <img src="${item.image}" alt="${item.name}" class="cart-row-img">
            <div class="cart-row-info">
                <h4 class="cart-row-title">${item.name}</h4>
                <div class="cart-row-price">${formatSom(item.storages['256GB'])} <small style="font-weight:400; color:#525252;">(256 GB)</small></div>
                <div class="cart-row-actions">
                    <button type="button" class="card-cart-btn" onclick="addPhoneToCart(${item.id}, '256GB'); closeOverlays();">
                        Savatchaga
                    </button>
                    <button type="button" class="del-btn" onclick="toggleWishlist(${item.id})">O'chirish</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 9. BATAFSIL TEXNIK KO'RISH MODALI (Quick View)
window.openQuickView = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const currentStorage = state.selectedStorages[product.id] || '256GB';

    DOM.quickViewContent.innerHTML = `
        <div class="qv-layout">
            <div class="qv-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="qv-info">
                <span class="phone-cat">${product.categoryLabel}</span>
                <h2>${product.name}</h2>
                <div class="qv-price">${formatSom(product.storages[currentStorage])} <span style="font-size:0.85rem; font-weight:400; color:#525252;">(${currentStorage})</span></div>
                <p class="qv-desc">${product.description}</p>

                <div class="specs-box">
                    <p><strong>Protsessor:</strong> ${product.processor}</p>
                    <p><strong>Ekran:</strong> ${product.display}</p>
                    <p><strong>Kamera:</strong> ${product.camera}</p>
                    <p><strong>Batareya:</strong> ${product.battery}</p>
                </div>

                <div style="display: flex; gap: 12px;">
                    <button type="button" class="btn btn-primary" style="flex: 1;" onclick="addPhoneToCart(${product.id}, '${currentStorage}'); closeOverlays();">
                        <i class="fa-solid fa-bag-shopping"></i> Savatchaga (${currentStorage})
                    </button>
                    <button type="button" class="btn btn-outline" onclick="toggleWishlist(${product.id})" aria-label="Sevimlilar">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    openDrawerOrModal(DOM.quickViewModal);
};

// 10. OVERLAY BOSHQARUVI
function openDrawerOrModal(el) {
    closeOverlays();
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    DOM.backdrop.classList.add('active');
    document.body.classList.add('no-scroll');
}

window.closeOverlays = function() {
    [DOM.cartDrawer, DOM.wishlistDrawer, DOM.mobileNavDrawer, DOM.quickViewModal, DOM.checkoutModal].forEach(el => {
        if (el) {
            el.classList.remove('open');
            el.setAttribute('aria-hidden', 'true');
        }
    });
    DOM.backdrop.classList.remove('active');
    document.body.classList.remove('no-scroll');
};

// 11. HODISALARNI ULASH
function bindEvents() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            DOM.preloader.classList.add('hidden');
        }, 500);
    });

    window.addEventListener('scroll', () => {
        DOM.header.classList.toggle('scrolled', window.scrollY > 40);
    });

    DOM.categoryFilters.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeCategory = btn.dataset.category;
        renderProducts();
    });

    document.querySelectorAll('[data-filter-link]').forEach(link => {
        link.addEventListener('click', () => {
            const cat = link.dataset.filterLink;
            state.activeCategory = cat;
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.toggle('active', b.dataset.category === cat);
            });
            renderProducts();
        });
    });

    DOM.sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderProducts();
    });

    // Qidiruv
    DOM.searchToggleBtn.addEventListener('click', () => {
        DOM.searchBarOverlay.classList.toggle('open');
        if (DOM.searchBarOverlay.classList.contains('open')) {
            DOM.globalSearchInput.focus();
        }
    });

    DOM.closeSearchBtn.addEventListener('click', () => {
        DOM.searchBarOverlay.classList.remove('open');
        state.searchQuery = '';
        DOM.globalSearchInput.value = '';
        renderProducts();
    });

    DOM.globalSearchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderProducts();
    });

    // Menyu, Savatcha, Sevimlilar, Modallar
    DOM.mobileMenuBtn.addEventListener('click', () => openDrawerOrModal(DOM.mobileNavDrawer));
    DOM.closeMobileMenuBtn.addEventListener('click', closeOverlays);
    document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeOverlays));

    DOM.cartToggleBtn.addEventListener('click', () => openDrawerOrModal(DOM.cartDrawer));
    DOM.closeCartBtn.addEventListener('click', closeOverlays);

    DOM.wishlistToggleBtn.addEventListener('click', () => openDrawerOrModal(DOM.wishlistDrawer));
    DOM.closeWishlistBtn.addEventListener('click', closeOverlays);

    DOM.closeQuickViewBtn.addEventListener('click', closeOverlays);
    DOM.closeCheckoutBtn.addEventListener('click', closeOverlays);
    DOM.backdrop.addEventListener('click', closeOverlays);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeOverlays();
            DOM.searchBarOverlay.classList.remove('open');
        }
    });

    // Flagman model (ID: 2 - Kinetix Ultra Studio, 512GB)
    if (DOM.addFlagshipBtn) {
        DOM.addFlagshipBtn.addEventListener('click', () => {
            addPhoneToCart(2, '512GB');
        });
    }

    // Promokod
    DOM.applyPromoBtn.addEventListener('click', () => {
        const val = DOM.promoInput.value.trim().toUpperCase();
        if (val === state.promoCode) {
            state.promoApplied = true;
            DOM.promoMessage.textContent = "Promokod qo'llanildi! 5% chegirma faol.";
            DOM.promoMessage.style.color = "#0a0a0a";
            renderCart();
        } else {
            state.promoApplied = false;
            DOM.promoMessage.textContent = "Noto'g'ri kod. Sinab ko'ring: MOBILE5";
            DOM.promoMessage.style.color = "#666666";
            renderCart();
        }
    });

    // Buyurtma
    DOM.proceedCheckoutBtn.addEventListener('click', () => {
        if (state.cart.length === 0) return;
        renderCart();
        openDrawerOrModal(DOM.checkoutModal);
    });

    DOM.checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const city = document.getElementById('customerCity').value;

        closeOverlays();
        state.cart = [];
        state.promoApplied = false;
        saveStorage();
        renderCart();
        DOM.checkoutForm.reset();

        notify(`Rahmat, ${name}! Buyurtmangiz (${city}) qabul qilindi. Tez orada ${phone} raqamiga bog'lanamiz.`);
    });

    DOM.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail');
        if (email.value.trim()) {
            notify("Obuna yakunlandi! Promokod: MOBILE5");
            email.value = '';
        }
    });
}

// 12. ISHGA TUSHIRISH
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
    renderWishlist();
    bindEvents();
});