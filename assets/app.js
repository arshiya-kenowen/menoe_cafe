let activeCategory = 'all';
let searchQuery = '';
let cart = {};

const menuGrid = document.getElementById('menuGrid');
const emptyState = document.getElementById('emptyState');
const currentCategoryTitle = document.getElementById('currentCategoryTitle');
const itemsCount = document.getElementById('itemsCount');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const categoriesNav = document.getElementById('categoriesNav');

// Floating compact cart button elements
const floatingCartBtn = document.getElementById('floatingCartBtn');
const cartBadgeCount = document.getElementById('cartBadgeCount');
const cartPillLabel = document.getElementById('cartPillLabel');

// Modals
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartFooter = document.getElementById('cartFooter');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const clearCartBtn = document.getElementById('clearCartBtn');
const submitOrderBtn = document.getElementById('submitOrderBtn');

const receiptModal = document.getElementById('receiptModal');
const receiptDetails = document.getElementById('receiptDetails');
const closeReceiptBtn = document.getElementById('closeReceiptBtn');

function toPersianDigits(num) {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/\d/g, x => persianDigits[x]);
}

function formatPrice(price) {
    return toPersianDigits(price.toLocaleString('en-US'));
}

function renderMenu() {
    const filtered = menuItems.filter(item => {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch = !q ||
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
    });

    currentCategoryTitle.textContent = categoryLabels[activeCategory] || 'منو';
    itemsCount.textContent = `${toPersianDigits(filtered.length)} مورد`;

    if (filtered.length === 0) {
        menuGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    menuGrid.innerHTML = filtered.map(item => {
        const qty = cart[item.id] || 0;
        return `
            <article class="menu-card">
                <div class="card-img-wrap">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    ${item.tag ? `<span class="item-tag">${item.tag}</span>` : ''}
                </div>
                <div class="card-body">
                    <div>
                        <h3 class="card-title">${item.name}</h3>
                        <p class="card-desc">${item.desc}</p>
                    </div>
                    <div class="card-footer">
                        <div class="card-price">
                            ${formatPrice(item.price)} <small>تومان</small>
                        </div>
                        ${qty === 0
                            ? `<button class="add-btn" onclick="updateCart(${item.id}, 1)">+ افزودن</button>`
                            : `<div class="qty-control">
                                <button class="qty-btn" onclick="updateCart(${item.id}, 1)">+</button>
                                <span class="qty-num">${toPersianDigits(qty)}</span>
                                <button class="qty-btn" onclick="updateCart(${item.id}, -1)">−</button>
                               </div>`
                        }
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function updateCart(id, delta) {
    const current = cart[id] || 0;
    const next = current + delta;
    if (next <= 0) {
        delete cart[id];
    } else {
        cart[id] = next;
    }
    updateCartSummary(true);
    renderMenu();
    if (cartModal.classList.contains('open')) {
        renderCartModal();
    }
}

function updateCartSummary(animate = false) {
    let totalItems = 0;
    let totalPrice = 0;

    for (const [id, qty] of Object.entries(cart)) {
        const item = menuItems.find(m => m.id === Number(id));
        if (item) {
            totalItems += qty;
            totalPrice += item.price * qty;
        }
    }

    cartBadgeCount.textContent = toPersianDigits(totalItems);
    cartPillLabel.textContent = totalItems > 0 ? `${formatPrice(totalPrice)} ت` : 'سبد خرید';

    if (animate) {
        floatingCartBtn.classList.remove('pill-bump');
        void floatingCartBtn.offsetWidth;
        floatingCartBtn.classList.add('pill-bump');
    }
}

function renderCartModal() {
    const entries = Object.entries(cart);
    if (entries.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-msg">
                <span>🛒</span>
                <p>سبد خرید شما در حال حاضر خالی است.</p>
                <small>از منو آیتم‌های دلخواهتان را انتخاب کنید.</small>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartFooter.style.display = 'block';
    let total = 0;

    cartItemsContainer.innerHTML = entries.map(([id, qty]) => {
        const item = menuItems.find(m => m.id === Number(id));
        const subtotal = item.price * qty;
        total += subtotal;
        return `
            <div class="cart-row">
                <div class="cart-row-info">
                    <h4>${item.name}</h4>
                    <span>${formatPrice(subtotal)} تومان</span>
                </div>
                <div class="qty-control">
                    <button class="qty-btn" onclick="updateCart(${item.id}, 1)">+</button>
                    <span class="qty-num">${toPersianDigits(qty)}</span>
                    <button class="qty-btn" onclick="updateCart(${item.id}, -1)">−</button>
                </div>
            </div>
        `;
    }).join('');

    modalTotalPrice.textContent = `${formatPrice(total)} تومان`;
}

// Category filter
categoriesNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderMenu();
});

// Search filter
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearSearch.style.display = searchQuery ? 'block' : 'none';
    renderMenu();
});

clearSearch.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    clearSearch.style.display = 'none';
    renderMenu();
});

// Cart Modal controls
floatingCartBtn.addEventListener('click', () => {
    renderCartModal();
    cartModal.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('open');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('open');
});

clearCartBtn.addEventListener('click', () => {
    cart = {};
    updateCartSummary();
    renderMenu();
    renderCartModal();
});

submitOrderBtn.addEventListener('click', () => {
    const entries = Object.entries(cart);
    if (entries.length === 0) return;

    const table = document.getElementById('tableNumber').value.trim();
    const note = document.getElementById('orderNote').value.trim();
    let total = 0;

    const lines = entries.map(([id, qty]) => {
        const item = menuItems.find(m => m.id === Number(id));
        const sub = item.price * qty;
        total += sub;
        return `
            <div class="receipt-line">
                <span>${item.name} × ${toPersianDigits(qty)}</span>
                <strong>${formatPrice(sub)} تومان</strong>
            </div>
        `;
    }).join('');

    const metaParts = [];
    if (table) metaParts.push(`شماره میز: <strong>${toPersianDigits(table)}</strong>`);
    if (note) metaParts.push(`توضیحات: <strong>${note}</strong>`);

    receiptDetails.innerHTML = `
        ${lines}
        <div class="receipt-line" style="margin-top: 8px; padding-top: 10px; border-top: 1px solid var(--accent);">
            <span>جمع کل:</span>
            <strong style="color: var(--accent); font-size: 1rem;">${formatPrice(total)} تومان</strong>
        </div>
        ${metaParts.length ? `<div class="receipt-meta">${metaParts.join('<br>')}</div>` : ''}
    `;

    cartModal.classList.remove('open');
    receiptModal.classList.add('open');
});

closeReceiptBtn.addEventListener('click', () => {
    receiptModal.classList.remove('open');
});

receiptModal.addEventListener('click', (e) => {
    if (e.target === receiptModal) receiptModal.classList.remove('open');
});

// Initial render
renderMenu();
updateCartSummary();
