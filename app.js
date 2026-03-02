// ===== PRODUCT DATA =====
const products = [
    { id: 1, name: 'Mercurial Superfly 9', brand: 'nike', price: 245, oldPrice: 280, size: [40, 41, 42, 43], img: 'images/nike_mercurial.png', rating: 5, badge: 'new', desc: 'Explosive speed boot with Flyknit upper and All Conditions Control technology. Loved by elite strikers worldwide.' },
    { id: 2, name: 'Phantom GX Elite', brand: 'nike', price: 210, oldPrice: null, size: [41, 42, 44], img: 'images/nike_phantom.png', rating: 4.5, badge: '', desc: 'Precision engineered for the creative player. Ghost Lace system delivers a clean strike zone.' },
    { id: 3, name: 'Air Zoom Mercurial', brand: 'nike', price: 195, oldPrice: 230, size: [39, 40, 41, 42, 43], img: 'images/nike_zoom.png', rating: 4, badge: 'sale', desc: 'Lightweight and breathable with Zoom Air cushioning for maximum energy return on firm ground.' },
    { id: 4, name: 'Tiempo Legend 10', brand: 'nike', price: 175, oldPrice: null, size: [40, 41, 42, 43, 44], img: 'images/nike_tiempo.png', rating: 4.5, badge: '', desc: 'The classic leather boot reimagined. Premium kangaroo leather for elite touch and comfort.' },
    { id: 5, name: 'Predator Edge .1', brand: 'adidas', price: 219, oldPrice: null, size: [40, 41, 42, 43, 44], img: 'images/adidas_predator.png', rating: 5, badge: 'new', desc: 'Control-zone zones on the upper give you unmatched grip on the ball. Primeknit sock collar.' },
    { id: 6, name: 'X Speedportal.1', brand: 'adidas', price: 198, oldPrice: 225, size: [40, 42, 43], img: 'images/adidas_xspeed.png', rating: 4, badge: 'sale', desc: 'Ultra-thin Speedskin upper for sprint-focused attackers. Zero-distraction fit system.' },
    { id: 7, name: 'Copa Pure II', brand: 'adidas', price: 165, oldPrice: null, size: [39, 40, 41, 42, 43, 44, 45], img: 'images/adidas_copa.png', rating: 4.5, badge: '', desc: 'Buttery-soft leather with a grippy texture insole for pinpoint passing and control.' },
    { id: 8, name: 'Predator Accuracy', brand: 'adidas', price: 235, oldPrice: null, size: [41, 42, 43, 44], img: 'images/adidas_accuracy.png', rating: 5, badge: 'new', desc: 'Engineered for set-piece specialists. All-rubber SEAMSKIN upper maximises strike width.' },
    { id: 9, name: 'Ultra Ultimate', brand: 'puma', price: 199, oldPrice: null, size: [41, 42, 43, 44], img: 'images/puma_ultra.png', rating: 4.5, badge: '', desc: 'ULTRAWEAVE upper — featherlight and strong. Sprint spike outsole for firm ground dominance.' },
    { id: 10, name: 'Future Z 1.4', brand: 'puma', price: 189, oldPrice: 210, size: [40, 41, 42], img: 'images/puma_future.png', rating: 4, badge: 'sale', desc: 'FUZIONFIT+ compression band wraps your foot for lockdown comfort even during sharp turns.' },
    { id: 11, name: 'King Ultimate', brand: 'puma', price: 215, oldPrice: null, size: [39, 40, 41, 42, 43, 44, 45], img: 'images/puma_king.png', rating: 5, badge: 'new', desc: 'Iconic K-leather boot. Born on the pitch, perfected through decades of football heritage.' },
    { id: 12, name: 'Future Match', brand: 'puma', price: 145, oldPrice: null, size: [40, 41, 42, 43], img: 'images/puma_match.png', rating: 3.5, badge: '', desc: 'The ideal entry-level performance boot. Durable synthetic upper with a moulded outsole.' },
    { id: 13, name: 'Phantom GT2 Elite', brand: 'nike', price: 228, oldPrice: 260, size: [40, 41, 42, 43, 44], img: 'images/nike_phantom.png', rating: 4.5, badge: 'sale', desc: 'Micro-texture on the upper gives ultra-precise ball control. Perfect for technical midfielders.' },
    { id: 14, name: 'Copa Sense+ FG', brand: 'adidas', price: 180, oldPrice: null, size: [39, 40, 41, 42], img: 'images/adidas_copa.png', rating: 4, badge: 'new', desc: 'SensePods in the soleplate deliver feel-responsive feedback on every touch and tackle.' },
    { id: 15, name: 'Puma Attacanto FG', brand: 'puma', price: 155, oldPrice: 175, size: [40, 41, 42, 43, 44], img: 'images/puma_future.png', rating: 4, badge: 'sale', desc: 'Dual-texture patterned upper for enhanced ball grip. Lightweight outsole for all game modes.' },
    { id: 16, name: 'Nike Zoom Vapor 15', brand: 'nike', price: 260, oldPrice: null, size: [41, 42, 43], img: 'images/nike_zoom.png', rating: 5, badge: 'new', desc: 'Speed and precision combined. Zoom Air pod in forefoot delivers explosive acceleration.' },
];

const testimonials = [
    { text: "JBcleats delivered my Nike Mercurials within hours. Best football gear shop in Kigali — 100% authentic!", author: "Patrick M.", role: "Rayon Sports FC", stars: 5 },
    { text: "I've tried many cleat shops in Rwanda, but JBcleats stands out. Premium quality, fair prices, and great customer service.", author: "Grace U.", role: "University Athlete", stars: 5 },
    { text: "From ordering on WhatsApp to same-day delivery — the experience was seamless. My Predator Edge.1s are incredible!", author: "Jean-Pierre K.", role: "APR FC Academy", stars: 5 },
    { text: "My teammates all shop at JBcleats now. The selection of Nike, Adidas and Puma is unmatched in Rwanda.", author: "Samuel N.", role: "National Youth Team", stars: 4 },
    { text: "King Ultimates arrived in perfect condition, beautifully packaged. 10/10 would recommend to any serious player!", author: "Diane R.", role: "Women's Premier League", stars: 5 }
];

const faqData = [
    { q: "Are all cleats 100% authentic?", a: "Yes — every pair sold by JBcleats is genuine and sourced directly from brand-authorized distributors. We carry authentication certificates for all our products." },
    { q: "How long does delivery take?", a: "Same-day delivery within Kigali (order before 2 PM). Nationwide delivery across Rwanda takes 2-3 business days via Moto or partner couriers." },
    { q: "What payment methods do you accept?", a: "We accept Mobile Money (MTN & Airtel), cash on delivery in Kigali, and bank transfer. No hidden fees." },
    { q: "Can I return or exchange a pair?", a: "Absolutely! We offer a 7-day hassle-free return policy on all unworn products. Just contact us on WhatsApp with your order details." },
    { q: "Do you offer bulk or team discounts?", a: "Yes! For orders of 5+ pairs we offer 10–20% team discounts. Reach out via WhatsApp or email to get a custom quote for your club or school." },
    { q: "What sizes are available?", a: "We stock EU sizes 39–45 across most models. Check each product for exact size availability or contact us if you need a size not listed." },
    { q: "How do I know which size to pick?", a: "Use our Size Guide in the Catalog page — it shows EU/US/UK/CM conversions. If you're between sizes, we recommend going half a size up for comfort." },
    { q: "Do you ship outside Rwanda?", a: "Currently we focus on the Rwandan market. For international orders please contact us directly via WhatsApp to discuss options." }
];

// ===== STATE =====
let cart = [];
let wishlist = [];
let comparison = [];
let productRatings = {};
let currentPage = 'home';
let testimonialIndex = 0;

// ===== LOCALSTORAGE =====
function saveState() {
    localStorage.setItem('jbc-cart', JSON.stringify(cart));
    localStorage.setItem('jbc-wishlist', JSON.stringify(wishlist));
    localStorage.setItem('jbc-ratings', JSON.stringify(productRatings));
}

function loadState() {
    try {
        const c = localStorage.getItem('jbc-cart');
        const w = localStorage.getItem('jbc-wishlist');
        const r = localStorage.getItem('jbc-ratings');
        if (c) cart = JSON.parse(c);
        if (w) wishlist = JSON.parse(w);
        if (r) productRatings = JSON.parse(r);
    } catch (e) { cart = []; wishlist = []; productRatings = {}; }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    createParticles();
    renderNewArrivals();
    renderTestimonials();
    renderFAQ();
    setupNavigation();
    setupCart();
    setupWishlist();
    setupThemeToggle();
    setupScrollEffects();
    setupFilters();
    setupCheckout();
    startStatsAnimation();
    autoRotateTestimonials();
    updateCartUI();
    updateWishlistBadge();
});

// ===== PARTICLES =====
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (5 + Math.random() * 6) + 's';
        p.style.background = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-3)'][Math.floor(Math.random() * 3)];
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        container.appendChild(p);
    }
}

// ===== STARS =====
function renderStars(rating) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) s += '<i class="fas fa-star"></i>';
        else if (i - 0.5 <= rating) s += '<i class="fas fa-star-half-alt"></i>';
        else s += '<i class="far fa-star"></i>';
    }
    return s;
}

// ===== PRODUCT CARD =====
function productCardHTML(p) {
    const inWishlist = wishlist.includes(p.id);
    const inCompare = comparison.includes(p.id);
    const badge = p.badge === 'new' ? '<span class="product-badge badge-new">New</span>' :
        p.badge === 'sale' ? '<span class="product-badge badge-sale">Sale</span>' : '';
    const oldPrice = p.oldPrice ? `<span class="old-price">${p.oldPrice}k</span>` : '';
    const userRating = productRatings[p.id];
    const displayRating = userRating || p.rating;
    return `
        <div class="product-card" data-id="${p.id}" onclick="quickView(${p.id})">
            <div class="product-image-wrap">
                ${badge}
                <div class="product-wishlist ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" title="Wishlist">
                    <i class="fas fa-heart"></i>
                </div>
                <div class="compare-check ${inCompare ? 'active' : ''}" onclick="event.stopPropagation();toggleCompare(${p.id})" title="Compare">
                    <i class="fas fa-balance-scale"></i>
                </div>
                <img src="${p.img}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-brand">${p.brand.toUpperCase()}</div>
                <div class="product-title">${p.name}</div>
                <div class="product-rating">${renderStars(displayRating)} <span>(${displayRating})</span></div>
                <div class="product-price">RWF ${p.price}k ${oldPrice}</div>
                <button class="add-to-cart" onclick="event.stopPropagation();addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>
            </div>
        </div>`;
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const brand = document.getElementById('brandFilter')?.value || 'all';
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || '350');
    const size = document.getElementById('sizeFilter')?.value || 'all';
    const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const sort = document.getElementById('sortFilter')?.value || 'default';
    const container = document.getElementById('productGridContainer');
    if (!container) return;

    let filtered = products.filter(p =>
        (brand === 'all' || p.brand === brand) &&
        p.price <= maxPrice &&
        (size === 'all' || p.size.includes(parseInt(size))) &&
        (!search || p.name.toLowerCase().includes(search) || p.brand.includes(search))
    );

    // Sort
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sort === 'newest') filtered.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));

    container.innerHTML = filtered.length
        ? filtered.map(productCardHTML).join('')
        : '<div style="text-align:center;color:var(--text-secondary);padding:4rem;grid-column:1/-1;"><i class="fas fa-search" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:0.2;"></i>No cleats match your filters.<br>Try adjusting your search.</div>';

    const pd = document.getElementById('priceDisplay');
    if (pd) pd.innerText = maxPrice + 'k';
}

function renderNewArrivals() {
    const container = document.getElementById('newArrivalsGrid');
    if (!container) return;
    const arrivals = products.filter(p => p.badge === 'new').slice(0, 4);
    container.innerHTML = arrivals.map(productCardHTML).join('');
}

// ===== QUICK VIEW MODAL =====
window.quickView = function (id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const userRating = productRatings[p.id];
    const displayRating = userRating || p.rating;
    const oldPriceHTML = p.oldPrice ? `<span style="font-size:1rem;color:var(--text-secondary);text-decoration:line-through;margin-left:0.5rem;">${p.oldPrice}k</span>` : '';
    document.getElementById('modalContent').innerHTML = `
        <i class="fas fa-times modal-close" onclick="document.getElementById('quickViewModal').style.display='none'"
           style="position:absolute;top:1rem;right:1.2rem;cursor:pointer;font-size:1.2rem;color:var(--text-secondary);z-index:5;"></i>
        <div class="qv-image">
            <img src="${p.img}" alt="${p.name}" style="max-height:240px;filter:drop-shadow(0 12px 24px rgba(108,92,231,0.25));">
        </div>
        <div class="qv-details">
            <div style="color:var(--accent-2);font-weight:700;text-transform:uppercase;letter-spacing:2px;font-size:0.7rem;">${p.brand}</div>
            <h2 style="font-size:1.6rem;margin:0.4rem 0;font-weight:800;">${p.name}</h2>
            <div style="margin:0.4rem 0;color:#fbbf24;">${renderStars(displayRating)} <span style="color:var(--text-secondary);font-size:0.8rem;">(${displayRating})</span></div>
            <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.6;margin:0.8rem 0;">${p.desc}</p>
            <p style="color:var(--text-secondary);font-size:0.85rem;"><i class="fas fa-ruler" style="margin-right:0.4rem;color:var(--accent-2);"></i>Sizes: EU ${p.size.join(', ')}</p>
            <div style="font-size:1.8rem;font-weight:900;margin:1rem 0;">${p.price}k RWF ${oldPriceHTML}</div>
            <div style="display:flex;gap:0.8rem;flex-wrap:wrap;margin-bottom:1rem;">
                <button class="add-to-cart" onclick="addToCart(${p.id});document.getElementById('quickViewModal').style.display='none'" style="flex:1;min-width:140px;"><i class="fas fa-cart-plus"></i> Add to Cart</button>
                <button class="cta-outline" onclick="toggleWishlist(${p.id})" style="padding:0.7rem 1.2rem;"><i class="fas fa-heart"></i></button>
            </div>
            <div class="rate-product">
                <div style="font-size:0.75rem;font-weight:700;color:var(--text-secondary);text-transform:uppercase;letter-spacing:1px;margin-bottom:0.4rem;">Rate this product</div>
                <div class="star-rater">
                    ${[1, 2, 3, 4, 5].map(n => `<i class="fas fa-star rate-star ${n <= (userRating || 0) ? 'active' : ''}" data-rating="${n}" onclick="rateProduct(${p.id},${n})"></i>`).join('')}
                </div>
            </div>
        </div>`;
    document.getElementById('quickViewModal').style.display = 'flex';
};

window.rateProduct = function (id, rating) {
    productRatings[id] = rating;
    saveState();
    // Update stars in modal
    document.querySelectorAll('.rate-star').forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.rating) <= rating);
    });
    showToast('Rating saved! Thanks for your feedback.', 'success');
    // Re-render product grids
    if (currentPage === 'catalog') renderProducts();
    renderNewArrivals();
};

// ===== COMPARISON =====
window.toggleCompare = function (id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const idx = comparison.indexOf(id);
    if (idx > -1) {
        comparison.splice(idx, 1);
    } else {
        if (comparison.length >= 3) { showToast('You can compare up to 3 products.', 'error'); return; }
        comparison.push(id);
        showToast(`${p.name} added to compare!`, 'info');
    }
    updateCompareBar();
    if (currentPage === 'catalog') renderProducts();
    renderNewArrivals();
};

function updateCompareBar() {
    const bar = document.getElementById('compareBar');
    const list = document.getElementById('compareList');
    const cnt = document.getElementById('compareCount');
    if (!bar) return;
    if (comparison.length === 0) { bar.classList.remove('active'); return; }
    bar.classList.add('active');
    if (cnt) cnt.textContent = comparison.length;
    if (list) {
        list.innerHTML = comparison.map(id => {
            const p = products.find(x => x.id === id);
            return `<div class="compare-chip"><img src="${p.img}" alt="${p.name}"><span>${p.name}</span><i class="fas fa-times" onclick="toggleCompare(${id})"></i></div>`;
        }).join('');
    }
}

window.openCompareModal = function () {
    if (comparison.length < 2) { showToast('Select at least 2 products to compare.', 'error'); return; }
    const cols = comparison.map(id => products.find(x => x.id === id));
    const fields = [
        { label: 'Image', render: p => `<img src="${p.img}" alt="${p.name}" style="max-height:120px;object-fit:contain;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.3));">` },
        { label: 'Brand', render: p => `<span style="font-weight:700;color:var(--accent-2);">${p.brand.toUpperCase()}</span>` },
        { label: 'Name', render: p => `<strong>${p.name}</strong>` },
        { label: 'Price', render: p => `<span style="font-weight:800;font-size:1.1rem;">RWF ${p.price}k</span>` },
        { label: 'Rating', render: p => renderStars(productRatings[p.id] || p.rating) },
        { label: 'Sizes (EU)', render: p => p.size.join(', ') },
        { label: 'Badge', render: p => p.badge ? `<span class="product-badge badge-${p.badge}" style="position:static;">${p.badge.toUpperCase()}</span>` : '—' },
        { label: 'Description', render: p => `<span style="font-size:0.8rem;color:var(--text-secondary);">${p.desc}</span>` },
        { label: '', render: p => `<button class="add-to-cart" onclick="addToCart(${p.id})" style="width:100%;"><i class="fas fa-cart-plus"></i> Add to Cart</button>` },
    ];
    document.getElementById('compareTableWrap').innerHTML = `
        <table class="compare-table">
            <thead><tr><th>Feature</th>${cols.map(p => `<th>${p.name}</th>`).join('')}</tr></thead>
            <tbody>${fields.map(f => `<tr><td class="compare-label">${f.label}</td>${cols.map(p => `<td>${f.render(p)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;
    document.getElementById('compareModal').style.display = 'flex';
};

window.clearComparison = function () {
    comparison = [];
    updateCompareBar();
    if (currentPage === 'catalog') renderProducts();
    renderNewArrivals();
};

// ===== CART =====
window.addToCart = function (id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, name: p.name, price: p.price, qty: 1, img: p.img, brand: p.brand });
    updateCartUI();
    saveState();
    showToast(`${p.name} added to cart!`, 'success');
};

window.updateCartQty = function (id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    updateCartUI();
    saveState();
};

window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
    saveState();
};

function updateCartUI() {
    const cartItemsDiv = document.getElementById('cartItems');
    const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
    const count = cart.reduce((a, i) => a + i.qty, 0);
    document.getElementById('cartTotal').innerText = total + 'k';
    document.getElementById('cartCount').innerText = count;
    if (cartItemsDiv) {
        cartItemsDiv.innerHTML = cart.length ? cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"></div>
                <div class="cart-item-info">
                    <div class="name">${item.name}</div>
                    <div class="details">${item.brand.toUpperCase()} · RWF ${item.price}k</div>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateCartQty(${item.id},-1)">−</button>
                    <span style="font-weight:700;min-width:18px;text-align:center;font-size:0.85rem;">${item.qty}</span>
                    <button class="qty-btn" onclick="updateCartQty(${item.id},1)">+</button>
                </div>
                <i class="fas fa-trash remove-btn" onclick="removeFromCart(${item.id})"></i>
            </div>`).join('')
            : '<div style="text-align:center;color:var(--text-secondary);padding:3rem;"><i class="fas fa-shopping-bag" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:0.2;"></i>Your cart is empty</div>';
    }
}

// ===== WISHLIST =====
window.toggleWishlist = function (id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const idx = wishlist.indexOf(id);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast(`${p.name} removed from wishlist`, 'info');
    } else {
        wishlist.push(id);
        showToast(`${p.name} added to wishlist!`, 'success');
    }
    updateWishlistBadge();
    updateWishlistUI();
    saveState();
    if (currentPage === 'catalog') renderProducts();
    renderNewArrivals();
};

function updateWishlistBadge() {
    document.getElementById('wishlistCount').innerText = wishlist.length;
}

function updateWishlistUI() {
    const container = document.getElementById('wishlistItems');
    if (!container) return;
    container.innerHTML = wishlist.length ? wishlist.map(id => {
        const p = products.find(x => x.id === id);
        return `<div class="wishlist-item">
            <div class="wishlist-item-img"><img src="${p.img}" alt="${p.name}"></div>
            <div class="wishlist-item-info"><div class="name">${p.name}</div><div class="price">RWF ${p.price}k</div></div>
            <div class="wishlist-actions">
                <button onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i></button>
                <button class="remove-wish" onclick="toggleWishlist(${p.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>`;
    }).join('')
        : '<div style="text-align:center;color:var(--text-secondary);padding:3rem;"><i class="fas fa-heart" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:0.2;"></i>Your wishlist is empty</div>';
}

// ===== NAVIGATION =====
function setupNavigation() {
    document.querySelectorAll('.nav-page').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(link.dataset.page);
            document.getElementById('navLinks')?.classList.remove('active');
            document.getElementById('hamburger')?.classList.remove('active');
        });
    });
    document.getElementById('hamburger')?.addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('active');
        document.getElementById('hamburger').classList.toggle('active');
    });
}

window.switchPage = function (pageId) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
    document.getElementById(pageId + '-page')?.classList.add('active-page');
    document.querySelectorAll('.nav-links a.nav-page').forEach(a => {
        a.classList.toggle('active', a.dataset.page === pageId);
    });
    currentPage = pageId;
    if (pageId === 'catalog') renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(triggerReveals, 100);
};

// ===== CART SIDEBAR =====
function setupCart() {
    const openCart = () => {
        document.getElementById('cartSidebar').classList.add('active');
        document.getElementById('cartOverlay').classList.add('active');
    };
    const closeCart = () => {
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('cartOverlay').classList.remove('active');
    };
    document.getElementById('cartIcon')?.addEventListener('click', openCart);
    document.getElementById('stickyCart')?.addEventListener('click', openCart);
    document.getElementById('closeCart')?.addEventListener('click', closeCart);
    document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
}

// ===== WISHLIST SIDEBAR =====
function setupWishlist() {
    const openWL = () => {
        document.getElementById('wishlistSidebar').classList.add('active');
        document.getElementById('wishlistOverlay').classList.add('active');
        updateWishlistUI();
    };
    const closeWL = () => {
        document.getElementById('wishlistSidebar').classList.remove('active');
        document.getElementById('wishlistOverlay').classList.remove('active');
    };
    document.getElementById('wishlistIcon')?.addEventListener('click', openWL);
    document.getElementById('closeWishlist')?.addEventListener('click', closeWL);
    document.getElementById('wishlistOverlay')?.addEventListener('click', closeWL);
}

// ===== THEME =====
function setupThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('jbcleats-theme');
    if (saved === 'light') { document.body.classList.add('light-mode'); if (toggle) toggle.innerHTML = '<i class="fas fa-sun"></i>'; }
    toggle?.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        toggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('jbcleats-theme', isLight ? 'light' : 'dark');
    });
}

// ===== SCROLL =====
function setupScrollEffects() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => { btn?.classList.toggle('visible', window.scrollY > 400); });
    btn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    triggerReveals();
}

function triggerReveals() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => obs.observe(el));
}

// ===== FILTERS =====
function setupFilters() {
    document.getElementById('brandFilter')?.addEventListener('change', renderProducts);
    document.getElementById('priceRange')?.addEventListener('input', renderProducts);
    document.getElementById('sizeFilter')?.addEventListener('change', renderProducts);
    document.getElementById('searchInput')?.addEventListener('input', renderProducts);
    document.getElementById('sortFilter')?.addEventListener('change', renderProducts);
}

// ===== CHECKOUT =====
function setupCheckout() {
    document.getElementById('openCheckoutBtn')?.addEventListener('click', () => {
        if (cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
        // populate order summary
        const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
        const summaryEl = document.getElementById('checkoutSummary');
        if (summaryEl) {
            summaryEl.innerHTML = cart.map(i => `
                <div class="checkout-item">
                    <span>${i.name} × ${i.qty}</span>
                    <span><strong>RWF ${i.price * i.qty}k</strong></span>
                </div>`).join('') +
                `<div class="checkout-total"><span>Total</span><span>RWF ${total}k</span></div>`;
        }
        document.getElementById('checkoutModal').style.display = 'flex';
    });
    document.getElementById('closeCheckout')?.addEventListener('click', () => {
        document.getElementById('checkoutModal').style.display = 'none';
    });
    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('ckName')?.value;
        const phone = document.getElementById('ckPhone')?.value;
        const address = document.getElementById('ckAddress')?.value;
        const payment = document.getElementById('ckPayment')?.value;
        if (!name || !phone || !address) { showToast('Please fill in all fields.', 'error'); return; }
        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('jbc-orders') || '[]');
        orders.push({ id: Date.now(), name, phone, address, payment, items: [...cart], total: cart.reduce((a, i) => a + i.price * i.qty, 0), date: new Date().toISOString() });
        localStorage.setItem('jbc-orders', JSON.stringify(orders));
        // Clear cart
        cart = [];
        updateCartUI();
        saveState();
        document.getElementById('checkoutModal').style.display = 'none';
        document.getElementById('cartSidebar')?.classList.remove('active');
        document.getElementById('cartOverlay')?.classList.remove('active');
        showToast(`🎉 Order placed! We'll contact you at ${phone} via ${payment}.`, 'success');
        e.target.reset();
    });
}

// ===== MODALS =====
window.openSizeGuide = () => { document.getElementById('sizeGuideModal').style.display = 'flex'; };
window.closeSizeGuide = () => { document.getElementById('sizeGuideModal').style.display = 'none'; };
window.onclick = (e) => {
    if (e.target.classList.contains('modal')) e.target.style.display = 'none';
};

// ===== FAQ =====
function renderFAQ() {
    const container = document.getElementById('faqContainer');
    if (!container) return;
    container.innerHTML = faqData.map((item, i) => `
        <div class="faq-item" id="faq-${i}">
            <div class="faq-question" onclick="toggleFAQ(${i})">
                <span>${item.q}</span>
                <i class="fas fa-chevron-down faq-icon"></i>
            </div>
            <div class="faq-answer">${item.a}</div>
        </div>`).join('');
}

window.toggleFAQ = function (idx) {
    const item = document.getElementById(`faq-${idx}`);
    if (!item) return;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
};

// ===== TESTIMONIALS =====
function renderTestimonials() {
    const carousel = document.getElementById('testimonialsCarousel');
    const dots = document.getElementById('carouselDots');
    if (!carousel || !dots) return;
    carousel.innerHTML = `<div class="testimonial-track" id="testimonialTrack">${testimonials.map(t => `
        <div class="testimonial-card">
            <div class="stars">${'<i class="fas fa-star"></i>'.repeat(t.stars)}${'<i class="far fa-star"></i>'.repeat(5 - t.stars)}</div>
            <blockquote>"${t.text}"</blockquote>
            <div class="author">${t.author}</div>
            <div class="role">${t.role}</div>
        </div>`).join('')}</div>`;
    dots.innerHTML = testimonials.map((_, i) => `<button class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goToTestimonial(${i})"></button>`).join('');
}

window.goToTestimonial = function (idx) {
    testimonialIndex = idx;
    const track = document.getElementById('testimonialTrack');
    if (track) track.style.transform = `translateX(-${idx * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
};

function autoRotateTestimonials() {
    setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % testimonials.length;
        goToTestimonial(testimonialIndex);
    }, 5000);
}

// ===== STATS =====
function startStatsAnimation() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-number').forEach(num => {
                    animateNumber(num, 0, parseInt(num.dataset.target), 1800);
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    const row = document.querySelector('.stats-row');
    if (row) obs.observe(row);
}

function animateNumber(el, start, end, duration) {
    const startTime = performance.now();
    function update(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(start + (end - start) * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== TOAST =====
window.showToast = function (msg, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    const icons = { success: 'fa-check-circle', info: 'fa-info-circle', error: 'fa-exclamation-circle' };
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${msg}`;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('toast-exit'), 2800);
    setTimeout(() => toast.remove(), 3200);
};

// ===== NEWSLETTER =====
window.subscribeNewsletter = function () {
    const email = document.getElementById('newsletterEmail');
    if (!email || !email.value || !email.value.includes('@')) {
        showToast('Please enter a valid email.', 'error'); return;
    }
    showToast('Subscribed! Check your inbox for exclusive deals.', 'success');
    email.value = '';
};

// ===== CONTACT =====
window.submitContact = function (e) {
    e.preventDefault();
    const n = document.getElementById('contactName');
    const em = document.getElementById('contactEmail');
    const msg = document.getElementById('contactMessage');
    if (!n.value || !em.value || !msg.value) { showToast('Please fill in all fields.', 'error'); return; }
    const waMsg = encodeURIComponent(`Hello JBcleats! My name is ${n.value}. ${msg.value}`);
    showToast("Message received! Redirecting to WhatsApp...", 'success');
    setTimeout(() => window.open(`https://wa.me/250793691223?text=${waMsg}`, '_blank'), 1000);
    n.value = ''; em.value = ''; msg.value = '';
    document.getElementById('contactForm').reset();
};
