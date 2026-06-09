/* ==========================================================================
   PRODUCT DATA
   ========================================================================== */
const DEFAULT_PRODUCTS = [
    {
        id: 1,
        category: "madeira",
        title: "Arco-Íris de Madeira Waldorf",
        price: 49.00,
        image: "images/wooden_rainbow.png",
        description: "Um maravilhoso arco-íris Waldorf esculpido à mão em madeira de tília maciça. Composto por 6 arcos de tamanhos e cores progressivos, estimula a criatividade e a coordenação motora.",
        specs: {
            "Material": "Madeira de Tília Maciça",
            "Dimensões": "30cm (Comprimento) x 15cm (Altura) x 7cm (Espessura)",
            "Acabamento": "Tintas à base de água não tóxicas (norma EN 71.3)",
            "Origem": "Fabricado artesanalmente na Europa"
        }
    },
    {
        id: 2,
        category: "educativo",
        title: "Jogo de Encaixe Geométrico",
        price: 35.00,
        image: "images/montessori_shapes.png",
        description: "Jogo de encaixe Montessori premium com base em madeira de faia e três blocos geométricos principais. Ideal para as primeiras aprendizagens de formas, tamanhos e desenvolvimento cognitivo.",
        specs: {
            "Material": "Madeira de Faia & Tintas Orgânicas",
            "Dimensões": "28cm (Comprimento) x 10cm (Largura) x 8cm (Altura)",
            "Idade Recomendada": "A partir dos 12 meses",
            "Limpeza": "Limpar com pano húmido"
        }
    },
    {
        id: 3,
        category: "mobilidade",
        title: "Bicicleta de Equilíbrio em Madeira",
        price: 89.00,
        image: "images/balance_bike.png",
        description: "Bicicleta de equilíbrio sem pedais construída em madeira de bétula resistente com selim ajustável em pele ecológica. Projetada para desenvolver o equilíbrio natural e a autoconfiança antes da transição para a bicicleta convencional.",
        specs: {
            "Material": "Madeira de Bétula Multicamadas & Couro Sintético",
            "Pneus": "12 polegadas com câmara de ar macia",
            "Idade Recomendada": "2 a 5 anos (altura do selim ajustável de 35 a 42cm)",
            "Peso Máximo": "Até 30 kg"
        }
    },
    {
        id: 4,
        category: "texteis",
        title: "Peluche Urso em Algodão Orgânico",
        price: 22.00,
        image: "images/bear_plush.png",
        description: "Um adorável urso de peluche confecionado à mão em malha waffle de algodão 100% orgânico com enchimento hipoalergénico. O companheiro perfeito e seguro para as sestas do seu bebé.",
        specs: {
            "Material": "100% Algodão Orgânico GOTS",
            "Dimensões": "32cm (Altura)",
            "Enchimento": "Fibras de garrafas PET recicladas (hipoalergénico)",
            "Certificação": "OEKO-TEX® Standard 100 (Livre de químicos)"
        }
    },
    {
        id: 5,
        category: "madeira",
        title: "Blocos de Construção Geométricos",
        price: 24.00,
        image: "images/wooden_blocks.png",
        description: "Conjunto premium de 20 blocos de construção geométricos em tons pastel mates e terra. Estimula a perceção espacial, a resolução de problemas e o pensamento criativo na infância.",
        specs: {
            "Material": "Madeira de Pinho Sustentável",
            "Quantidade": "20 peças de formatos variados com saco de linho incluído",
            "Acabamento": "Óleo protetor natural ecológico",
            "Origem": "Fabricado em Portugal"
        }
    },
    {
        id: 6,
        category: "educativo",
        title: "Puzzle de Encaixe Numérico",
        price: 18.00,
        image: "images/number_puzzle.png",
        description: "Tabuleiro didático de encaixe numérico esculpido em bétula macia. Apresenta números de 1 a 9 com ranhuras táteis e grafismos delicados para ensinar a contagem inicial.",
        specs: {
            "Material": "Madeira de Bétula Natural",
            "Dimensões": "25cm x 25cm x 1.5cm",
            "Padrões de Contagem": "Ilustrações gravadas a laser por baixo de cada número",
            "Idade Recomendada": "A partir dos 18 meses"
        }
    },
    {
        id: 7,
        category: "mobilidade",
        title: "Tenda Cabana Tipí em Linho",
        price: 110.00,
        image: "images/teepee_tent.png",
        description: "Uma cabana tipí infantil elegante com estrutura de suportes em madeira de pinho e cobertura de linho e algodão premium. Cria um refúgio acolhedor no quarto das crianças para brincar e ler.",
        specs: {
            "Material": "60% Linho, 40% Algodão & Suportes em Pinho Natural",
            "Dimensões": "120cm (Largura) x 120cm (Comprimento) x 150cm (Altura montada)",
            "Acessórios": "Tapete acolchoado para o chão incluído",
            "Instalação": "Fácil montagem com cordão de fixação incluído"
        }
    },
    {
        id: 8,
        category: "madeira",
        title: "Comboio de Madeira Clássico",
        price: 45.00,
        image: "images/wooden_train.png",
        description: "Comboio de madeira clássico composto por uma locomotiva e 3 carruagens de carga conectáveis com rodas funcionais e blocos de carga de madeira empilháveis.",
        specs: {
            "Material": "Madeira de Faia Maciça",
            "Dimensões": "45cm (Comprimento total montado) x 10cm (Altura)",
            "Peças": "Locomotiva + 3 carruagens + 8 blocos de carga",
            "Rodas": "Revestimento em borracha silenciosa"
        }
    }
];

/* =========================================================================
   APP STATE
   ========================================================================== */
let cart = [];
let currentCategory = 'all';
const SHIPPING_COST = 4.90;
const FREE_SHIPPING_THRESHOLD = 50.00;
const DEFAULT_STOCK = 10;
let PRODUCTS = loadProductsFromStorage();
const CATEGORIES = [
    { id: "all", name: "Todos" },
    { id: "madeira", name: "Madeira" },
    { id: "educativo", name: "Educativos" },
    { id: "texteis", name: "Têxteis & Peluches" },
    { id: "mobilidade", name: "Mobilidade & Quarto" }
];

function loadProductsFromStorage() {
    try {
        const stored = localStorage.getItem('bambini_products');
        if (stored) {
            const parsed = JSON.parse(stored);
            const isValidProduct = (p) =>
                p && typeof p === 'object' &&
                typeof p.id !== 'undefined' &&
                typeof p.title === 'string' && p.title.trim() !== '' &&
                typeof p.price === 'number' && !isNaN(p.price) &&
                typeof p.image === 'string' && p.image.trim() !== '' &&
                p.specs && typeof p.specs === 'object';
            if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(isValidProduct)) {
                return parsed.map(p => ({ ...p, stock: typeof p.stock === 'number' ? p.stock : DEFAULT_STOCK }));
            }
            console.warn('bambini_products no localStorage inválido/incompleto — a usar catálogo predefinido.');
        }
    } catch (e) {
        console.error('Erro a carregar produtos do localStorage', e);
    }
    return DEFAULT_PRODUCTS.map(p => ({ ...p, stock: DEFAULT_STOCK }));
}

function saveProductsToStorage() {
    try {
        localStorage.setItem('bambini_products', JSON.stringify(PRODUCTS));
    } catch (e) {
        console.error('Erro a guardar produtos no localStorage', e);
    }
}

/* ==========================================================================
   DOM ELEMENTS
   ========================================================================== */
// Nav buttons
const logoBtn = document.getElementById('logo-btn');
const navShop = document.getElementById('nav-shop');
const navPolicies = document.getElementById('nav-policies');
const navContacts = document.getElementById('nav-contacts');

// Footer links
const footNavShop = document.getElementById('foot-nav-shop');
const footNavContacts = document.getElementById('foot-nav-contacts');
const footNavTerms = document.getElementById('foot-nav-terms');
const footNavPrivacy = document.getElementById('foot-nav-privacy');
const footNavShipping = document.getElementById('foot-nav-shipping');
const footNavReturns = document.getElementById('foot-nav-returns');
const footNavDisputes = document.getElementById('foot-nav-disputes');

// Views
const viewShop = document.getElementById('view-shop');
const viewCheckout = document.getElementById('view-checkout');
const viewOrderSuccess = document.getElementById('view-order-success');
const viewPolicies = document.getElementById('view-policies');
const viewContacts = document.getElementById('view-contacts');
const allViews = [viewShop, viewCheckout, viewOrderSuccess, viewPolicies, viewContacts];

// Policy Tabs
const policyTabBtns = document.querySelectorAll('.policy-tab-btn');
const policyTabPanes = document.querySelectorAll('.policy-tab-pane');

// Cart Drawer
const cartTriggerBtn = document.getElementById('cart-trigger-btn');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const cartDrawerAside = document.getElementById('cart-drawer-aside');
const cartDrawerCloseBtn = document.getElementById('cart-drawer-close-btn');
const cartDrawerCount = document.getElementById('cart-drawer-count');
const cartBadgeCount = document.getElementById('cart-badge-count');
const cartDrawerItemsList = document.getElementById('cart-drawer-items-list');
const cartEmptyMessage = document.getElementById('cart-empty-message');
const cartEmptyShopBtn = document.getElementById('cart-empty-shop-btn');
const cartDrawerFooterBox = document.getElementById('cart-drawer-footer-box');
const cartSubtotalVal = document.getElementById('cart-subtotal-val');
const cartShippingVal = document.getElementById('cart-shipping-val');
const cartTotalVal = document.getElementById('cart-total-val');
const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

// Checkout View
const checkoutForm = document.getElementById('checkout-form');
const checkoutSummaryItems = document.getElementById('checkout-summary-items');
const checkoutSubtotal = document.getElementById('checkout-subtotal');
const checkoutShipping = document.getElementById('checkout-shipping');
const checkoutVat = document.getElementById('checkout-vat');
const checkoutTotal = document.getElementById('checkout-total');
const paymentOptions = document.querySelectorAll('.payment-option');
const subformMbway = document.getElementById('subform-mbway');
const subformCard = document.getElementById('subform-card');
const linkTermsChk = document.getElementById('link-terms-chk');
const linkPrivacyChk = document.getElementById('link-privacy-chk');

// Order Success View
const successOrderId = document.getElementById('success-order-id');
const successOrderTotal = document.getElementById('success-order-total');
const successPaymentInstructions = document.getElementById('success-payment-instructions');
const successCustomerEmail = document.getElementById('success-customer-email');

// Contacts Form
const contactForm = document.getElementById('contact-form');
const contactSuccessMsg = document.getElementById('contact-success-msg');

// Product Detail Modal
const productModalOverlay = document.getElementById('product-modal-overlay');
const productModalContent = document.getElementById('product-modal-content');

// Compliance elements
const footNavComprovativo = document.getElementById('foot-nav-comprovativo');
const docModalOverlay = document.getElementById('doc-modal-overlay');
const docModalCloseBtn = document.getElementById('doc-modal-close-btn');
const btnViewComprovativo = document.getElementById('btn-view-comprovativo');
const linkGoComprovativo = document.getElementById('link-go-comprovativo');

// Mobile Navigation
const mobNavShop = document.getElementById('mob-nav-shop');
const mobNavPolicies = document.getElementById('mob-nav-policies');
const mobNavContacts = document.getElementById('mob-nav-contacts');
const mobNavCart = document.getElementById('mob-nav-cart');
const mobCartBadgeCount = document.getElementById('mob-cart-badge-count');

/* ==========================================================================
   INITIALIZATION & ROUTING
   ========================================================================== */
// Defensive feather wrapper — CDN may be blocked / slow / failed
function safeFeatherReplace() {
    try {
        if (typeof feather !== 'undefined' && feather && typeof feather.replace === 'function') {
            feather.replace();
        }
    } catch (e) {
        console.warn('feather.replace falhou', e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Recuperação rápida: abrir com ?reset=1 limpa storage local e recarrega.
    try {
        if (new URLSearchParams(window.location.search).get('reset') === '1') {
            ['bambini_cart', 'bambini_products'].forEach(k => localStorage.removeItem(k));
            const url = new URL(window.location.href);
            url.searchParams.delete('reset');
            window.location.replace(url.toString());
            return;
        }
    } catch (e) { console.warn('reset flag', e); }

    // Diagnóstico de boot — facilita identificar a causa quando algo não aparece.
    try {
        console.info('[BAM] boot', {
            productsCount: Array.isArray(PRODUCTS) ? PRODUCTS.length : 'n/a',
            firstImage: PRODUCTS && PRODUCTS[0] ? PRODUCTS[0].image : null,
            featherLoaded: typeof feather !== 'undefined',
            storageHasProducts: !!localStorage.getItem('bambini_products')
        });
    } catch (e) { /* noop */ }

    try {
        loadCartFromStorage();
    } catch (e) { console.error('loadCartFromStorage', e); }

    try {
        renderShopGrid();
    } catch (e) { console.error('renderShopGrid', e); }

    try {
        setupEventListeners();
    } catch (e) { console.error('setupEventListeners', e); }

    try {
        handleHashRouting();
    } catch (e) { console.error('handleHashRouting', e); }

    safeFeatherReplace();
});

// Event Listeners Setup
function setupEventListeners() {
    // Navigation Toggles
    logoBtn.addEventListener('click', (e) => { e.preventDefault(); switchView(viewShop); window.location.hash = ''; });
    navShop.addEventListener('click', (e) => { e.preventDefault(); switchView(viewShop); window.location.hash = ''; });
    navPolicies.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('terms'); });
    navContacts.addEventListener('click', (e) => { e.preventDefault(); switchView(viewContacts); window.location.hash = 'contacts'; });

    // Footer Navigation
    footNavShop.addEventListener('click', (e) => { e.preventDefault(); switchView(viewShop); window.location.hash = ''; });
    footNavContacts.addEventListener('click', (e) => { e.preventDefault(); switchView(viewContacts); window.location.hash = 'contacts'; });
    footNavTerms.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('terms'); });
    footNavPrivacy.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('privacy'); });
    footNavShipping.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('shipping'); });
    footNavReturns.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('returns'); });
    footNavDisputes.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('disputes'); });

    if (footNavComprovativo) {
        footNavComprovativo.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(viewContacts);
            window.location.hash = 'comprovativo';
            setTimeout(() => {
                const section = document.getElementById('comprovativo-section');
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 150);
        });
    }

    // Checkout link checkboxes
    linkTermsChk.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('terms'); });
    linkPrivacyChk.addEventListener('click', (e) => { e.preventDefault(); switchView(viewPolicies); switchPolicyTab('privacy'); });

    // Cart Drawer Toggle
    cartTriggerBtn.addEventListener('click', openCartDrawer);
    cartDrawerCloseBtn.addEventListener('click', closeCartDrawer);
    cartDrawerOverlay.addEventListener('click', closeCartDrawer);
    cartEmptyShopBtn.addEventListener('click', () => { closeCartDrawer(); switchView(viewShop); });
    cartCheckoutBtn.addEventListener('click', () => { closeCartDrawer(); switchView(viewCheckout); populateCheckoutSummary(); });

    // Product Modal Toggle
    const productModalCloseBtn = document.getElementById('product-modal-close-btn');
    if (productModalCloseBtn) {
        productModalCloseBtn.addEventListener('click', () => productModalOverlay.classList.remove('active'));
    }
    productModalOverlay.addEventListener('click', (e) => {
        if (e.target === productModalOverlay) productModalOverlay.classList.remove('active');
    });

    // Document Lightbox Modal Toggle
    if (btnViewComprovativo) {
        btnViewComprovativo.addEventListener('click', () => {
            docModalOverlay.classList.add('active');
        });
    }
    if (docModalCloseBtn) {
        docModalCloseBtn.addEventListener('click', () => {
            docModalOverlay.classList.remove('active');
        });
    }
    if (docModalOverlay) {
        docModalOverlay.addEventListener('click', (e) => {
            if (e.target === docModalOverlay) docModalOverlay.classList.remove('active');
        });
    }

    // Scroll to comprovativo from info card link
    if (linkGoComprovativo) {
        linkGoComprovativo.addEventListener('click', (e) => {
            e.preventDefault();
            const section = document.getElementById('comprovativo-section');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // Policy Tab Toggles
    policyTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            switchPolicyTab(tabName);
        });
    });

    // Payment method choices inside checkout
    paymentOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            const radio = opt.querySelector('input[type="radio"]');
            if (radio && e.target !== radio) {
                radio.checked = true;
            }
            updatePaymentSubforms(radio.value);
            
            paymentOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });

    // Checkout form validation and submit
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    // Order success — back to shop button
    const successBackShop = document.getElementById('success-back-shop');
    if (successBackShop) {
        successBackShop.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(viewShop);
            window.location.hash = '';
        });
    }

    // Contact form submit
    contactForm.addEventListener('submit', handleContactSubmit);

    // Category Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderShopGrid();
        });
    });

    // Mobile Navigation Click Listeners
    if (mobNavShop) {
        mobNavShop.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(viewShop);
            window.location.hash = '';
            updateMobileNavActiveState(mobNavShop);
        });
    }
    if (mobNavPolicies) {
        mobNavPolicies.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(viewPolicies);
            switchPolicyTab('terms');
            updateMobileNavActiveState(mobNavPolicies);
        });
    }
    if (mobNavContacts) {
        mobNavContacts.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(viewContacts);
            window.location.hash = 'contacts';
            updateMobileNavActiveState(mobNavContacts);
        });
    }
    if (mobNavCart) {
        mobNavCart.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    }
}

function updateMobileNavActiveState(activeItem) {
    const mobItems = [mobNavShop, mobNavPolicies, mobNavContacts];
    mobItems.forEach(item => {
        if (item) item.classList.remove('active');
    });
    if (activeItem) activeItem.classList.add('active');
}

// Router Switch Function
function switchView(targetView) {
    allViews.forEach(view => {
        view.classList.remove('active');
    });
    targetView.classList.add('active');
    
    // Active Nav State update
    navShop.classList.remove('active');
    navPolicies.classList.remove('active');
    navContacts.classList.remove('active');

    // Reset mobile active states
    if (mobNavShop) mobNavShop.classList.remove('active');
    if (mobNavPolicies) mobNavPolicies.classList.remove('active');
    if (mobNavContacts) mobNavContacts.classList.remove('active');

    if (targetView === viewShop) {
        navShop.classList.add('active');
        if (mobNavShop) mobNavShop.classList.add('active');
        // Reset category filter when navigating back to shop
        currentCategory = 'all';
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === 'all') btn.classList.add('active');
        });
        renderShopGrid();
    } else if (targetView === viewPolicies) {
        navPolicies.classList.add('active');
        if (mobNavPolicies) mobNavPolicies.classList.add('active');
    } else if (targetView === viewContacts) {
        navContacts.classList.add('active');
        if (mobNavContacts) mobNavContacts.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
}

// Sub-router for policy tabs
function switchPolicyTab(tabName) {
    policyTabBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) btn.classList.add('active');
    });

    policyTabPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `pane-${tabName}`) pane.classList.add('active');
    });

    window.location.hash = `politicas-${tabName}`;
}

// URL hash router (allows deep linking for footers, external links)
function handleHashRouting() {
    const hash = window.location.hash;
    if (!hash) return;

    if (hash === '#contacts') {
        switchView(viewContacts);
    } else if (hash === '#comprovativo') {
        switchView(viewContacts);
        setTimeout(() => {
            const section = document.getElementById('comprovativo-section');
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 150);
    } else if (hash.startsWith('#politicas-')) {
        const tabName = hash.replace('#politicas-', '');
        switchView(viewPolicies);
        switchPolicyTab(tabName);
    }
}

/* ==========================================================================
   PRODUCT CATALOG & SHOP RENDER
   ========================================================================== */
function renderShopGrid() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = '';
    
    // Filter products based on current category selection
    const filteredProducts = currentCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(product => product.category === currentCategory);

    if (filteredProducts.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--color-text-muted); padding: 40px 0;">Sem produtos disponíveis nesta categoria.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const isOutOfStock = typeof product.stock === 'number' && product.stock <= 0;
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-card-img-wrap">
                <img src="${product.image}" alt="${product.title}" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');">
                ${isOutOfStock ? '<span class="product-card-badge">Esgotado</span>' : ''}
            </div>
            <div class="product-card-info">
                <h3 class="product-card-title">${product.title}</h3>
                <span class="product-card-price">${formatCurrency(product.price)}</span>
                <div class="product-card-actions">
                    <button class="btn btn-primary btn-add-cart" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                        ${isOutOfStock ? 'Indisponível' : 'Adicionar'}
                    </button>
                    <button class="btn-view-details" data-id="${product.id}" title="Ver detalhes do produto">
                        <i data-feather="eye"></i>
                    </button>
                </div>
            </div>
        `;

        // Add events to this specific card's buttons
        if (!isOutOfStock) {
            card.querySelector('.btn-add-cart').addEventListener('click', () => {
                addToCart(product.id);
                openCartDrawer();
            });
        }

        card.querySelector('.btn-view-details').addEventListener('click', () => {
            openProductModal(product.id);
        });

        grid.appendChild(card);
    });
}

/* ==========================================================================
   PRODUCT MODAL DETAILS
   ========================================================================== */
function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Build specifications table list
    let specsHtml = '';
    for (const [key, value] of Object.entries(product.specs)) {
        specsHtml += `<p><strong>${key}:</strong> ${value}</p>`;
    }

    productModalContent.innerHTML = `
        <div class="modal-img-wrap">
            <img src="${product.image}" alt="${product.title}" onerror="this.style.display='none'; this.parentElement.classList.add('img-fallback');">
        </div>
        <div class="modal-info-wrap">
            <h2 class="modal-title">${product.title}</h2>
            <span class="modal-price">${formatCurrency(product.price)}</span>
            <p class="modal-desc">${product.description}</p>
            <div class="modal-meta">
                ${specsHtml}
            </div>
            <div class="modal-actions">
                <button class="btn btn-primary btn-block btn-large btn-modal-add" data-id="${product.id}">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `;

    // Add event listener to the modal add button
    productModalContent.querySelector('.btn-modal-add').addEventListener('click', () => {
        addToCart(product.id);
        productModalOverlay.classList.remove('active');
        openCartDrawer();
    });

    productModalOverlay.classList.add('active');
    safeFeatherReplace();
}

/* ==========================================================================
   CART SYSTEM (STATE & STORAGE)
   ========================================================================== */
function loadCartFromStorage() {
    try {
        const stored = localStorage.getItem('bambini_cart');
        if (stored) {
            cart = JSON.parse(stored);
            updateCartUI();
        }
    } catch (e) {
        console.error("Erro a carregar carrinho do localStorage", e);
        cart = [];
    }
}

function saveCartToStorage() {
    localStorage.setItem('bambini_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    if (typeof product.stock === 'number' && product.stock <= 0) return;

    const existingIndex = cart.findIndex(item => item.product.id === productId);
    if (existingIndex > -1) {
        if (typeof product.stock === 'number' && cart[existingIndex].quantity >= product.stock) {
            return;
        }
        cart[existingIndex].quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    saveCartToStorage();
}

function updateQuantity(productId, delta) {
    const index = cart.findIndex(item => item.product.id === productId);
    if (index > -1) {
        const product = PRODUCTS.find(p => p.id === productId);
        const newQty = cart[index].quantity + delta;
        if (delta > 0 && product && typeof product.stock === 'number' && newQty > product.stock) {
            return;
        }
        cart[index].quantity = newQty;
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        saveCartToStorage();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    saveCartToStorage();
}

function clearCart() {
    cart = [];
    saveCartToStorage();
}

/* ==========================================================================
   CART DRAWER RENDER
   ========================================================================== */
function openCartDrawer() {
    cartDrawerOverlay.classList.add('active');
    cartDrawerAside.classList.add('active');
}

// Rename closed function for toggle consistency
function closeCartDrawer() {
    cartDrawerOverlay.classList.remove('active');
    cartDrawerAside.classList.remove('active');
}

function updateCartUI() {
    // 1. Quantities counts
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartDrawerCount.textContent = totalQty;
    cartBadgeCount.textContent = totalQty;
    if (mobCartBadgeCount) mobCartBadgeCount.textContent = totalQty;

    // If empty
    if (cart.length === 0) {
        cartEmptyMessage.style.display = 'flex';
        cartDrawerFooterBox.style.display = 'none';
        
        // Remove existing items rendered
        const existingItems = cartDrawerItemsList.querySelectorAll('.cart-item');
        existingItems.forEach(el => el.remove());
        return;
    }

    cartEmptyMessage.style.display = 'none';
    cartDrawerFooterBox.style.display = 'block';

    // 2. Calculations
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;

    cartSubtotalVal.textContent = formatCurrency(subtotal);
    cartShippingVal.textContent = shipping === 0 ? "Grátis" : formatCurrency(shipping);
    cartTotalVal.textContent = formatCurrency(total);

    // 3. Render Cart Item Cards
    // Clear items but keep the empty message placeholder structure
    const existingItems = cartDrawerItemsList.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());

    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img" onerror="this.style.visibility='hidden';">
            <div class="cart-item-details">
                <h3 class="cart-item-title">${item.product.title}</h3>
                <p class="cart-item-price">${formatCurrency(item.product.price)}</p>
                <div class="cart-item-actions">
                    <div class="quantity-controller">
                        <button class="quantity-btn btn-minus" data-id="${item.product.id}">-</button>
                        <span class="quantity-val">${item.quantity}</span>
                        <button class="quantity-btn btn-plus" data-id="${item.product.id}">+</button>
                    </div>
                    <button class="btn-remove-item" data-id="${item.product.id}">
                        <i data-feather="trash-2"></i> Remover
                    </button>
                </div>
            </div>
        `;

        // Event hooks
        itemEl.querySelector('.btn-minus').addEventListener('click', () => updateQuantity(item.product.id, -1));
        itemEl.querySelector('.btn-plus').addEventListener('click', () => updateQuantity(item.product.id, 1));
        itemEl.querySelector('.btn-remove-item').addEventListener('click', () => removeFromCart(item.product.id));

        cartDrawerItemsList.appendChild(itemEl);
    });

    safeFeatherReplace();
}

/* ==========================================================================
   CHECKOUT FLOW (VALIDATION & ACTIONS)
   ========================================================================== */
function populateCheckoutSummary() {
    if (cart.length === 0) {
        switchView(viewShop);
        return;
    }

    checkoutSummaryItems.innerHTML = '';
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'summary-item-row';
        row.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.title}" class="summary-item-img">
            <div class="summary-item-info">
                <h4 class="summary-item-name">${item.product.title}</h4>
                <span class="summary-item-qty">Qtd: ${item.quantity}</span>
            </div>
            <span class="summary-item-price">${formatCurrency(item.product.price * item.quantity)}</span>
        `;
        checkoutSummaryItems.appendChild(row);
    });

    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;
    
    // PT compliance: VAT display
    const vatAmount = total - (total / 1.23); // 23% VAT calculation

    checkoutSubtotal.textContent = formatCurrency(subtotal);
    checkoutShipping.textContent = shipping === 0 ? "Grátis" : formatCurrency(shipping);
    checkoutVat.textContent = formatCurrency(vatAmount);
    checkoutTotal.textContent = formatCurrency(total);
}

// Payment Choice Subforms display toggle
function updatePaymentSubforms(method) {
    // Hide all first
    subformMbway.style.display = 'none';
    subformCard.style.display = 'none';

    // Remove required attributes to prevent validation issues on hidden inputs
    document.getElementById('mbway-phone').removeAttribute('required');
    document.getElementById('card-number').removeAttribute('required');
    document.getElementById('card-expiry').removeAttribute('required');
    document.getElementById('card-cvc').removeAttribute('required');

    if (method === 'mbway') {
        subformMbway.style.display = 'block';
        document.getElementById('mbway-phone').setAttribute('required', '');
    } else if (method === 'card') {
        subformCard.style.display = 'block';
        document.getElementById('card-number').setAttribute('required', '');
        document.getElementById('card-expiry').setAttribute('required', '');
        document.getElementById('card-cvc').setAttribute('required', '');
    }
}

// Checkout Submit Form handler
function handleCheckoutSubmit(e) {
    e.preventDefault();

    // 1. Custom validation
    let isFormValid = true;

    // Inputs to check
    const inputsToValidate = checkoutForm.querySelectorAll('[required]');
    inputsToValidate.forEach(input => {
        // Handle hidden fields inside inactive payment methods (they won't have the 'required' attribute anyway now)
        if (input.closest('.payment-subform') && input.closest('.payment-subform').style.display === 'none') {
            return;
        }

        let isFieldValid = true;
        if (input.type === 'checkbox') {
            isFieldValid = input.checked;
        } else if (input.pattern) {
            const regex = new RegExp(input.pattern);
            isFieldValid = regex.test(input.value.trim());
        } else {
            isFieldValid = input.value.trim() !== '';
        }

        const formGroup = input.closest('.form-group') || input.closest('.checkbox-label') || input.closest('.payment-subform');
        if (!isFieldValid) {
            input.classList.add('invalid');
            if (formGroup) formGroup.classList.add('invalid');
            isFormValid = false;
        } else {
            input.classList.remove('invalid');
            if (formGroup) formGroup.classList.remove('invalid');
        }
    });

    if (!isFormValid) {
        // Find first invalid input and focus it
        const firstInvalid = checkoutForm.querySelector('.invalid, :invalid');
        if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalid.focus();
        }
        return;
    }

    // 2. Form is Valid -> Process Order
    const email = document.getElementById('checkout-email').value.trim();
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;
    const vatAmount = total - (total / 1.23);

    const paymentMethod = checkoutForm.querySelector('input[name="payment-method"]:checked').value;

    // Generate order metadata
    const orderId = `BAM-${Math.floor(100000 + Math.random() * 900000)}`;

    // Persist order + decrement stock
    const orderItems = cart.map(item => ({
        productId: item.product.id,
        title: item.product.title,
        image: item.product.image,
        price: item.product.price,
        quantity: item.quantity
    }));

    const order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        status: paymentMethod === 'multibanco' ? 'pending_payment' : 'paid',
        paymentMethod,
        customer: {
            name: document.getElementById('checkout-name').value.trim(),
            email,
            phone: document.getElementById('checkout-phone').value.trim(),
            nif: document.getElementById('checkout-nif').value.trim() || null
        },
        shipping: {
            address: document.getElementById('checkout-address').value.trim(),
            zip: document.getElementById('checkout-zip').value.trim(),
            city: document.getElementById('checkout-city').value.trim()
        },
        items: orderItems,
        subtotal,
        shippingCost: shipping,
        vat: vatAmount,
        total
    };
    saveOrderToStorage(order);

    orderItems.forEach(it => {
        const p = PRODUCTS.find(pp => pp.id === it.productId);
        if (p && typeof p.stock === 'number') {
            p.stock = Math.max(0, p.stock - it.quantity);
        }
    });
    saveProductsToStorage();

    // Fill success view basic data
    successOrderId.textContent = `#${orderId}`;
    successOrderTotal.textContent = formatCurrency(total);
    successCustomerEmail.textContent = email;

    // Build Instructions for SIBS auditors review
    let instructionsHtml = '';
    
    if (paymentMethod === 'mbway') {
        const mbwayPhone = document.getElementById('mbway-phone').value;
        instructionsHtml = `
            <h3>Instruções de Pagamento MB WAY</h3>
            <p>Enviámos um pedido de pagamento para o telemóvel associado: <strong>${mbwayPhone}</strong>.</p>
            <div class="mbway-loading-status" id="mbway-timer-box">
                <div class="spinner"></div>
                <div>
                    <p style="margin: 0; font-weight: 500; color: var(--color-text);">A aguardar confirmação na App...</p>
                    <small style="color: var(--color-text-muted);">Tempo restante para expirar: <span id="mbway-timer-val">4:59</span></small>
                </div>
            </div>
        `;
        
        // Start simulated timer logic for visual polish
        startMBWayTimer();

    } else if (paymentMethod === 'multibanco') {
        instructionsHtml = `
            <h3>Dados de Pagamento Multibanco</h3>
            <p>Utilize os dados abaixo para efetuar o pagamento num terminal Multibanco (caixa ATM) ou através do seu serviço de Homebanking (opção "Pagamento de Serviços/Compras"):</p>
            
            <div class="mb-receipt-grid">
                <div class="mb-receipt-header">
                    <span>Pagamento de Serviços</span>
                    <img src="https://static.paymentwall.com/images/ps/multibanco.png" alt="Multibanco">
                </div>
                <div class="mb-receipt-body">
                    <div class="mb-receipt-row">
                        <span>Entidade:</span>
                        <strong>21898</strong>
                    </div>
                    <div class="mb-receipt-row">
                        <span>Referência:</span>
                        <strong>${generateMultibancoReference()}</strong>
                    </div>
                    <div class="mb-receipt-row">
                        <span>Montante:</span>
                        <strong>${formatCurrency(total)}</strong>
                    </div>
                    <div class="mb-receipt-row">
                        <span>Validade:</span>
                        <strong>24 Horas</strong>
                    </div>
                </div>
            </div>
        `;
    } else if (paymentMethod === 'card') {
        const cardNum = document.getElementById('card-number').value.replace(/\s+/g, '');
        const last4 = cardNum.substring(cardNum.length - 4) || 'xxxx';
        instructionsHtml = `
            <h3>Pagamento Processado com Sucesso</h3>
            <p>O seu pagamento foi autorizado de forma segura através do Gateway de Pagamentos <strong>SIBS / Visa-Mastercard</strong>.</p>
            <div class="mbway-loading-status" style="background-color: var(--color-primary-light); border-color: rgba(142, 117, 93, 0.3);">
                <i data-feather="shield" style="color: var(--color-primary);"></i>
                <div>
                    <p style="margin: 0; font-weight: 500; color: var(--color-text);">Transação Autorizada</p>
                    <small style="color: var(--color-text-muted);">Cartão com finalidade *${last4} debitado no montante de ${formatCurrency(total)}.</small>
                </div>
            </div>
        `;
    }

    successPaymentInstructions.innerHTML = instructionsHtml;

    // Reset Form
    checkoutForm.reset();
    updatePaymentSubforms('mbway'); // Reset defaults

    // Clear state & redirect
    clearCart();
    switchView(viewOrderSuccess);
    safeFeatherReplace();
}

// Simulated active timer for MB Way
let mbwayIntervalId = null;
function startMBWayTimer() {
    if (mbwayIntervalId) clearInterval(mbwayIntervalId);

    let totalSeconds = 299; // 5 minutes
    const timerVal = document.getElementById('mbway-timer-val');
    
    mbwayIntervalId = setInterval(() => {
        if (!timerVal || !document.getElementById('mbway-timer-box')) {
            clearInterval(mbwayIntervalId);
            return;
        }

        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        timerVal.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

        // Simulated auto-approval after 10 seconds for premium interactivity demo!
        if (totalSeconds === 285) {
            clearInterval(mbwayIntervalId);
            
            const timerBox = document.getElementById('mbway-timer-box');
            if (timerBox) {
                timerBox.style.backgroundColor = 'var(--color-primary-light)';
                timerBox.style.borderColor = 'rgba(142, 117, 93, 0.3)';
                timerBox.innerHTML = `
                    <i data-feather="check-circle" style="color: var(--color-primary); width: 24px; height: 24px; margin-top: 0;"></i>
                    <div>
                        <p style="margin: 0; font-weight: 500; color: var(--color-text);">Pagamento Confirmado!</p>
                        <small style="color: var(--color-text-muted);">Transação MB WAY aprovada com sucesso às ${new Date().toLocaleTimeString('pt-PT')}.</small>
                    </div>
                `;
                safeFeatherReplace();
            }
        }

        totalSeconds--;
        if (totalSeconds < 0) {
            clearInterval(mbwayIntervalId);
        }
    }, 1000);
}

// Generate typical Multibanco reference block: 123 456 789
function generateMultibancoReference() {
    const chunk1 = Math.floor(100 + Math.random() * 900);
    const chunk2 = Math.floor(100 + Math.random() * 900);
    const chunk3 = Math.floor(100 + Math.random() * 900);
    return `${chunk1} ${chunk2} ${chunk3}`;
}

/* ==========================================================================
   ORDER / MESSAGE PERSISTENCE
   ========================================================================== */
function saveOrderToStorage(order) {
    try {
        const all = JSON.parse(localStorage.getItem('bambini_orders') || '[]');
        all.unshift(order);
        localStorage.setItem('bambini_orders', JSON.stringify(all));
    } catch (e) {
        console.error('Erro a guardar encomenda', e);
    }
}

function saveMessageToStorage(message) {
    try {
        const all = JSON.parse(localStorage.getItem('bambini_messages') || '[]');
        all.unshift(message);
        localStorage.setItem('bambini_messages', JSON.stringify(all));
    } catch (e) {
        console.error('Erro a guardar mensagem', e);
    }
}

/* ==========================================================================
   CONTACT FORM SUBMIT
   ========================================================================== */
function handleContactSubmit(e) {
    e.preventDefault();

    const message = {
        id: 'MSG-' + Date.now(),
        createdAt: new Date().toISOString(),
        name: document.getElementById('contact-name').value.trim(),
        email: document.getElementById('contact-email').value.trim(),
        subject: document.getElementById('contact-subject').value.trim(),
        message: document.getElementById('contact-message').value.trim(),
        read: false
    };
    saveMessageToStorage(message);

    contactForm.reset();
    contactForm.style.display = 'none';
    contactSuccessMsg.style.display = 'flex';
    safeFeatherReplace();
}

/* ==========================================================================
   HELPERS & FORMATTING
   ========================================================================== */
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-PT', {
        style: 'currency',
        currency: 'EUR'
    }).format(value);
}



