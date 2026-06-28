// ===== script.js =====
(function() {
    // --- Product Data ---
    const perfumes = [
        { name: "Noir Absolu", desc: "Bergamot · Black Pepper · Oud", price: "€78", emoji: "🖤" },
        { name: "Rose Royale", desc: "Damask Rose · Saffron · Amber", price: "€82", emoji: "🌹" },
        { name: "Santal Sacré", desc: "Sandalwood · Iris · Vanilla", price: "€95", emoji: "🌿" },
        { name: "Cèdre Blanc", desc: "Cedar · Elemi · Musk", price: "€65", emoji: "🤍" },
    ];

    const skincare = [
        { name: "Retinal Serum", desc: "Retinal 0.2% · Squalane", price: "€52", emoji: "✨" },
        { name: "Hydra-B5", desc: "Hyaluronic Acid · Panthenol", price: "€46", emoji: "💧" },
        { name: "Cica Balm", desc: "Centella · Ceramides", price: "€42", emoji: "🧴" },
        { name: "AHA Lotion", desc: "Glycolic & Lactic Acids", price: "€38", emoji: "🍊" },
    ];

    // --- Render Products ---
    function renderProducts(products, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        products.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image">${p.emoji}</div>
                <div class="product-name">${p.name}</div>
                <div class="rating"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i></div>
                <div class="product-desc">${p.desc}</div>
                <div class="product-price">
                    <span>${p.price}</span>
                    <i class="fas fa-plus-circle" aria-label="Add to cart"></i>
                </div>
            `;
            container.appendChild(card);
        });
    }

    renderProducts(perfumes, 'productGrid');
    renderProducts(skincare, 'skinGrid');

    // --- Add to Cart ---
    document.addEventListener('click', function(e) {
        const target = e.target.closest('.product-price i');
        if (target) {
            const productName = target.closest('.product-card')?.querySelector('.product-name')?.innerText || 'item';
            alert(`✨ "${productName}" has been added to your cart. A free sample is included!`);
        }
    });

    // --- Hero Slider (auto + dots) ---
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let current = 0;
    let interval;

    function goToSlide(index) {
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        current = index;
    }

    function nextSlide() {
        goToSlide((current + 1) % slides.length);
    }

    function startAutoSlide() {
        if (interval) clearInterval(interval);
        interval = setInterval(nextSlide, 5000);
    }

    // Dot clicks
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', function() {
            goToSlide(idx);
            startAutoSlide(); // reset timer
        });
    });

    // Start autoplay
    goToSlide(0);
    startAutoSlide();

    // --- CTAs ---
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('🌟 Welcome to OKESS. Discover our exclusive world.');
        });
    });

    // --- Search icon (both desktop and mobile) ---
    document.querySelectorAll('.search-icon').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.closest('.search-bar').querySelector('input');
            alert(`🔍 Searching for: "${input.value || 'perfumes'}"`);
        });
    });

    // --- Login Modal ---
    const modal = document.getElementById('authModal');
    const loginTexts = document.querySelectorAll('.login-text');
    const closeBtn = modal.querySelector('.modal-close');
    const tabBtns = modal.querySelectorAll('.tab-btn');
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // default to login tab
        switchTab('login');
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function switchTab(tab) {
        tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
        loginTab.style.display = (tab === 'login') ? 'block' : 'none';
        signupTab.style.display = (tab === 'signup') ? 'block' : 'none';
    }

    // Open modal on login click
    loginTexts.forEach(el => {
        el.addEventListener('click', openModal);
    });

    // Close modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        if (email && password) {
            alert(`✅ Logged in as ${email} (demo).`);
            closeModal();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Signup form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        if (name && email && password) {
            alert(`🎉 Welcome ${name}! Your account has been created.`);
            closeModal();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // --- Cart icon ---
    document.querySelectorAll('.nav-actions .fa-shopping-bag').forEach(el => {
        el.addEventListener('click', () => alert('🛒 Your cart: 3 items. A gift is waiting!'));
    });

    // --- Social icons ---
    document.querySelectorAll('.social i').forEach(icon => {
        icon.addEventListener('click', () => alert('✨ Follow OKESS for fragrant inspiration.'));
    });
})();