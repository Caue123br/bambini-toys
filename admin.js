/* ==========================================================================
   Bambini Toys — Painel de Administração
   Vanilla JS · armazenamento via localStorage (sem backend)
   ========================================================================== */

const STORAGE_KEYS = {
    products: 'bambini_products',
    orders: 'bambini_orders',
    messages: 'bambini_messages',
    auth: 'bambini_admin_auth',
    password: 'bambini_admin_password'
};

const DEFAULT_PASSWORD = 'admin123';
const LOW_STOCK_THRESHOLD = 3;

const CATEGORIES = {
    madeira: 'Madeira',
    educativo: 'Educativos',
    texteis: 'Têxteis & Peluches',
    mobilidade: 'Mobilidade & Quarto'
};

const PAYMENT_LABELS = {
    mbway: 'MB WAY',
    multibanco: 'Multibanco',
    card: 'Cartão'
};

const STATUS_LABELS = {
    paid: 'Pago',
    pending_payment: 'A aguardar'
};

/* Default products — kept in sync with the storefront so a reset works
   even if the user never visited index.html first. */
const DEFAULT_PRODUCTS = [
    { id: 1, category: "madeira", title: "Arco-Íris de Madeira Waldorf", price: 49.00, image: "images/wooden_rainbow.png", description: "Um maravilhoso arco-íris Waldorf esculpido à mão em madeira de tília maciça.", specs: { "Material": "Madeira de Tília Maciça", "Dimensões": "30cm x 15cm x 7cm", "Acabamento": "Tintas à base de água não tóxicas", "Origem": "Europa" }, stock: 10 },
    { id: 2, category: "educativo", title: "Jogo de Encaixe Geométrico", price: 35.00, image: "images/montessori_shapes.png", description: "Jogo de encaixe Montessori premium com base em madeira de faia e três blocos geométricos.", specs: { "Material": "Madeira de Faia & Tintas Orgânicas", "Dimensões": "28cm x 10cm x 8cm", "Idade": "A partir dos 12 meses" }, stock: 10 },
    { id: 3, category: "mobilidade", title: "Bicicleta de Equilíbrio em Madeira", price: 89.00, image: "images/balance_bike.png", description: "Bicicleta de equilíbrio sem pedais construída em madeira de bétula resistente com selim ajustável em pele.", specs: { "Material": "Madeira de Bétula & Couro Sintético", "Pneus": "12 polegadas com ar", "Idade": "2 a 5 anos" }, stock: 10 },
    { id: 4, category: "texteis", title: "Peluche Urso em Algodão Orgânico", price: 22.00, image: "images/bear_plush.png", description: "Urso de peluche confecionado à mão em malha waffle de algodão 100% orgânico.", specs: { "Material": "100% Algodão Orgânico GOTS", "Dimensões": "32cm de altura", "Certificação": "OEKO-TEX® 100" }, stock: 10 },
    { id: 5, category: "madeira", title: "Blocos de Construção Geométricos", price: 24.00, image: "images/wooden_blocks.png", description: "Conjunto premium de 20 blocos de construção geométricos em tons pastel mates e terra.", specs: { "Material": "Madeira de Pinho Sustentável", "Quantidade": "20 peças", "Origem": "Portugal" }, stock: 10 },
    { id: 6, category: "educativo", title: "Puzzle de Encaixe Numérico", price: 18.00, image: "images/number_puzzle.png", description: "Tabuleiro didático de encaixe numérico esculpido em bétula macia.", specs: { "Material": "Madeira de Bétula Natural", "Dimensões": "25cm x 25cm x 1.5cm", "Idade": "A partir dos 18 meses" }, stock: 10 },
    { id: 7, category: "mobilidade", title: "Tenda Cabana Tipí em Linho", price: 110.00, image: "images/teepee_tent.png", description: "Cabana tipí infantil elegante com estrutura de suportes em madeira de pinho e cobertura de linho.", specs: { "Material": "60% Linho & 40% Algodão", "Dimensões": "120cm x 120cm x 150cm", "Acessórios": "Tapete acolchoado incluído" }, stock: 10 },
    { id: 8, category: "madeira", title: "Comboio de Madeira Clássico", price: 45.00, image: "images/wooden_train.png", description: "Comboio de madeira clássico composto por uma locomotiva e 3 carruagens de carga conectáveis.", specs: { "Material": "Madeira de Faia Maciça", "Dimensões": "45cm de comprimento", "Peças": "Locomotiva + 3 carruagens + 8 blocos" }, stock: 10 }
];

/* ==========================================================================
   STATE
   ========================================================================== */
let products = [];
let orders = [];
let messages = [];
let editingProductId = null;
let confirmCallback = null;
let currentOrderFilter = 'all';

/* ==========================================================================
   STORAGE HELPERS
   ========================================================================== */
function loadAll() {
    products = loadJSON(STORAGE_KEYS.products, null);
    if (!Array.isArray(products) || products.length === 0) {
        products = DEFAULT_PRODUCTS.map(p => ({ ...p }));
        persistProducts();
    } else {
        products = products.map(p => ({ ...p, stock: typeof p.stock === 'number' ? p.stock : 10 }));
    }
    orders = loadJSON(STORAGE_KEYS.orders, []) || [];
    messages = loadJSON(STORAGE_KEYS.messages, []) || [];
}

function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw == null) return fallback;
        return JSON.parse(raw);
    } catch (e) {
        console.error('Erro a ler', key, e);
        return fallback;
    }
}

function persistProducts() { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); }
function persistOrders() { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); }
function persistMessages() { localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages)); }

/* ==========================================================================
   AUTH
   ========================================================================== */
function getStoredPassword() {
    return localStorage.getItem(STORAGE_KEYS.password) || DEFAULT_PASSWORD;
}
function setStoredPassword(pw) {
    localStorage.setItem(STORAGE_KEYS.password, pw);
}
function isAuthenticated() {
    return sessionStorage.getItem(STORAGE_KEYS.auth) === '1';
}
function setAuthenticated(v) {
    if (v) sessionStorage.setItem(STORAGE_KEYS.auth, '1');
    else sessionStorage.removeItem(STORAGE_KEYS.auth);
}

function handleLogin(e) {
    e.preventDefault();
    const input = document.getElementById('login-password');
    const errorEl = document.getElementById('login-error');
    if (input.value === getStoredPassword()) {
        setAuthenticated(true);
        errorEl.style.display = 'none';
        input.value = '';
        showApp();
    } else {
        errorEl.style.display = 'block';
        input.value = '';
        input.focus();
    }
}

function handleLogout() {
    setAuthenticated(false);
    document.getElementById('admin-app').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('login-password').focus();
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    loadAll();
    setupLogin();
    setupAppListeners();

    if (isAuthenticated()) {
        showApp();
    } else {
        document.getElementById('login-screen').style.display = 'flex';
        setTimeout(() => document.getElementById('login-password').focus(), 80);
    }

    feather.replace();
});

function setupLogin() {
    document.getElementById('login-form').addEventListener('submit', handleLogin);
}

function showApp() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('admin-app').style.display = 'grid';
    switchView('dashboard');
    refreshBadges();
    feather.replace();
}

/* ==========================================================================
   ROUTING / VIEW SWITCH
   ========================================================================== */
function switchView(viewName) {
    document.querySelectorAll('.admin-view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));

    const view = document.getElementById('view-' + viewName);
    if (view) view.classList.add('active');
    const link = document.querySelector(`.sidebar-link[data-view="${viewName}"]`);
    if (link) link.classList.add('active');

    if (viewName === 'dashboard') renderDashboard();
    else if (viewName === 'produtos') renderProductsTable();
    else if (viewName === 'encomendas') renderOrdersTable();
    else if (viewName === 'mensagens') renderMessages();

    window.scrollTo({ top: 0, behavior: 'instant' });
    feather.replace();
}

function setupAppListeners() {
    // Sidebar
    document.querySelectorAll('.sidebar-link').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('logout-btn').addEventListener('click', handleLogout);

    // Dashboard "Ver todas" / "Gerir produtos" links
    document.querySelectorAll('[data-view-link]').forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.dataset.viewLink));
    });

    // Products
    document.getElementById('btn-new-product').addEventListener('click', () => openProductModal());
    document.getElementById('product-form').addEventListener('submit', saveProduct);

    // Orders filter
    document.querySelectorAll('#orders-filter .pill').forEach(p => {
        p.addEventListener('click', () => {
            document.querySelectorAll('#orders-filter .pill').forEach(x => x.classList.remove('active'));
            p.classList.add('active');
            currentOrderFilter = p.dataset.filter;
            renderOrdersTable();
        });
    });

    // Settings — password
    document.getElementById('password-form').addEventListener('submit', handlePasswordUpdate);

    // Settings — data ops
    document.getElementById('btn-export').addEventListener('click', exportData);
    document.getElementById('btn-reset-products').addEventListener('click', () => {
        askConfirm(
            'Restaurar produtos',
            'Isto vai substituir o catálogo atual pelos 8 produtos por defeito. As encomendas e mensagens não serão afetadas.',
            () => {
                products = DEFAULT_PRODUCTS.map(p => ({ ...p }));
                persistProducts();
                renderProductsTable();
                refreshBadges();
                toast('Catálogo restaurado.', 'success');
            }
        );
    });
    document.getElementById('btn-clear-orders').addEventListener('click', () => {
        askConfirm(
            'Limpar encomendas',
            'Vai eliminar TODAS as encomendas registadas. Esta ação é irreversível.',
            () => {
                orders = [];
                persistOrders();
                renderOrdersTable();
                renderDashboard();
                refreshBadges();
                toast('Encomendas eliminadas.', 'success');
            }
        );
    });
    document.getElementById('btn-clear-messages').addEventListener('click', () => {
        askConfirm(
            'Limpar mensagens',
            'Vai eliminar TODAS as mensagens recebidas. Esta ação é irreversível.',
            () => {
                messages = [];
                persistMessages();
                renderMessages();
                refreshBadges();
                toast('Mensagens eliminadas.', 'success');
            }
        );
    });

    // Modal close buttons + overlay click
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.admin-modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay.id);
        });
    });

    // Confirm modal OK
    document.getElementById('confirm-ok').addEventListener('click', () => {
        if (typeof confirmCallback === 'function') {
            const cb = confirmCallback;
            confirmCallback = null;
            closeModal('confirm-modal');
            cb();
        }
    });

    // ESC closes any open modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.admin-modal-overlay.active').forEach(m => m.classList.remove('active'));
        }
    });
}

/* ==========================================================================
   DASHBOARD
   ========================================================================== */
function renderDashboard() {
    const totalRevenue = orders
        .filter(o => o.status === 'paid')
        .reduce((sum, o) => sum + (o.total || 0), 0);
    const unreadMessages = messages.filter(m => !m.read).length;

    document.getElementById('kpi-products').textContent = products.length;
    document.getElementById('kpi-products-meta').textContent =
        products.filter(p => p.stock <= 0).length + ' esgotados';

    document.getElementById('kpi-orders').textContent = orders.length;
    document.getElementById('kpi-orders-meta').textContent =
        orders.filter(o => o.status === 'pending_payment').length + ' a aguardar pagamento';

    document.getElementById('kpi-revenue').textContent = formatCurrency(totalRevenue);

    document.getElementById('kpi-messages').textContent = messages.length;
    document.getElementById('kpi-messages-meta').textContent = unreadMessages + ' por ler';

    // Latest orders
    const dashOrders = document.getElementById('dash-orders-list');
    dashOrders.innerHTML = '';
    orders.slice(0, 5).forEach(o => {
        const row = document.createElement('div');
        row.className = 'panel-list-row';
        row.innerHTML = `
            <div class="row-main">
                <strong>#${o.id}</strong>
                <small>${o.customer?.name || '—'} · ${formatDate(o.createdAt)}</small>
            </div>
            <span class="status-pill ${o.status}">${STATUS_LABELS[o.status] || o.status}</span>
            <span class="row-value">${formatCurrency(o.total || 0)}</span>
        `;
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => { switchView('encomendas'); setTimeout(() => openOrderModal(o.id), 50); });
        dashOrders.appendChild(row);
    });

    // Low stock
    const lowStock = document.getElementById('dash-low-stock');
    lowStock.innerHTML = '';
    const lowItems = products
        .filter(p => typeof p.stock === 'number' && p.stock <= LOW_STOCK_THRESHOLD)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5);
    lowItems.forEach(p => {
        const row = document.createElement('div');
        row.className = 'panel-list-row';
        const pillClass = p.stock <= 0 ? 'out' : 'low';
        const pillText = p.stock <= 0 ? 'Esgotado' : `${p.stock} restantes`;
        row.innerHTML = `
            <img src="${escapeHtml(p.image)}" alt="" class="cell-img" onerror="this.style.visibility='hidden'">
            <div class="row-main">
                <strong>${escapeHtml(p.title)}</strong>
                <small>${CATEGORIES[p.category] || p.category}</small>
            </div>
            <span class="stock-pill ${pillClass}">${pillText}</span>
        `;
        lowStock.appendChild(row);
    });
}

/* ==========================================================================
   PRODUCTS — CRUD
   ========================================================================== */
function renderProductsTable() {
    const tbody = document.getElementById('products-tbody');
    tbody.innerHTML = '';

    if (products.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state">Sem produtos. Clique em "Novo Produto" para começar.</td></tr>`;
        return;
    }

    products.forEach(p => {
        const tr = document.createElement('tr');
        let stockClass = 'ok', stockLabel = `${p.stock} em stock`;
        if (p.stock <= 0) { stockClass = 'out'; stockLabel = 'Esgotado'; }
        else if (p.stock <= LOW_STOCK_THRESHOLD) { stockClass = 'low'; stockLabel = `${p.stock} restantes`; }

        tr.innerHTML = `
            <td><img src="${escapeHtml(p.image)}" alt="" class="cell-img" onerror="this.style.visibility='hidden'"></td>
            <td class="cell-title"><strong>${escapeHtml(p.title)}</strong><small>ID #${p.id}</small></td>
            <td>${CATEGORIES[p.category] || p.category}</td>
            <td>${formatCurrency(p.price)}</td>
            <td><span class="stock-pill ${stockClass}">${stockLabel}</span></td>
            <td>
                <div class="row-actions">
                    <button class="btn-icon" data-edit="${p.id}" title="Editar"><i data-feather="edit-2"></i></button>
                    <button class="btn-icon danger" data-delete="${p.id}" title="Remover"><i data-feather="trash-2"></i></button>
                </div>
            </td>
        `;
        tr.querySelector('[data-edit]').addEventListener('click', () => openProductModal(p.id));
        tr.querySelector('[data-delete]').addEventListener('click', () => deleteProduct(p.id));
        tbody.appendChild(tr);
    });

    feather.replace();
}

function openProductModal(productId) {
    const form = document.getElementById('product-form');
    form.reset();
    editingProductId = productId || null;

    if (productId) {
        const p = products.find(x => x.id === productId);
        if (!p) return;
        document.getElementById('product-modal-title').textContent = 'Editar Produto';
        document.getElementById('product-id').value = p.id;
        document.getElementById('product-title').value = p.title;
        document.getElementById('product-category').value = p.category;
        document.getElementById('product-price').value = p.price;
        document.getElementById('product-stock').value = p.stock;
        document.getElementById('product-image').value = p.image;
        document.getElementById('product-description').value = p.description;
        document.getElementById('product-specs').value = specsToText(p.specs || {});
    } else {
        document.getElementById('product-modal-title').textContent = 'Novo Produto';
        document.getElementById('product-id').value = '';
        document.getElementById('product-stock').value = '10';
    }

    openModal('product-modal');
    setTimeout(() => document.getElementById('product-title').focus(), 80);
}

function saveProduct(e) {
    e.preventDefault();
    const idStr = document.getElementById('product-id').value;
    const id = idStr ? Number(idStr) : nextProductId();

    const title = document.getElementById('product-title').value.trim();
    const category = document.getElementById('product-category').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value, 10);
    const image = document.getElementById('product-image').value.trim();
    const description = document.getElementById('product-description').value.trim();
    const specs = parseSpecs(document.getElementById('product-specs').value);

    if (!title || !category || isNaN(price) || isNaN(stock) || !image || !description) {
        toast('Preencha todos os campos obrigatórios.', 'error');
        return;
    }

    const payload = { id, title, category, price, stock, image, description, specs };
    const idx = products.findIndex(p => p.id === id);
    if (idx > -1) products[idx] = { ...products[idx], ...payload };
    else products.push(payload);

    persistProducts();
    renderProductsTable();
    refreshBadges();
    closeModal('product-modal');
    toast(idx > -1 ? 'Produto atualizado.' : 'Produto criado.', 'success');
}

function deleteProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    askConfirm(
        'Remover produto',
        `Tem a certeza que pretende remover "${p.title}"? Esta ação é irreversível.`,
        () => {
            products = products.filter(x => x.id !== id);
            persistProducts();
            renderProductsTable();
            renderDashboard();
            refreshBadges();
            toast('Produto removido.', 'success');
        }
    );
}

function nextProductId() {
    return products.reduce((max, p) => Math.max(max, p.id || 0), 0) + 1;
}

function specsToText(specs) {
    return Object.entries(specs).map(([k, v]) => `${k}: ${v}`).join('\n');
}
function parseSpecs(text) {
    const out = {};
    text.split('\n').forEach(line => {
        const idx = line.indexOf(':');
        if (idx === -1) return;
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim();
        if (k && v) out[k] = v;
    });
    return out;
}

/* ==========================================================================
   ORDERS
   ========================================================================== */
function renderOrdersTable() {
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = '';

    let list = orders;
    if (currentOrderFilter !== 'all') {
        list = orders.filter(o => o.status === currentOrderFilter);
    }

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Sem encomendas para mostrar.</td></tr>`;
        return;
    }

    list.forEach(o => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>#${o.id}</strong></td>
            <td>${formatDate(o.createdAt)}</td>
            <td><strong>${escapeHtml(o.customer?.name || '—')}</strong><br><small style="color:var(--color-text-muted);">${escapeHtml(o.customer?.email || '')}</small></td>
            <td>${PAYMENT_LABELS[o.paymentMethod] || o.paymentMethod}</td>
            <td><strong>${formatCurrency(o.total || 0)}</strong></td>
            <td><span class="status-pill ${o.status}">${STATUS_LABELS[o.status] || o.status}</span></td>
            <td>
                <div class="row-actions">
                    <button class="btn-icon" data-view-order="${o.id}" title="Ver detalhe"><i data-feather="eye"></i></button>
                    ${o.status === 'pending_payment' ? `<button class="btn-icon" data-mark-paid="${o.id}" title="Marcar como paga"><i data-feather="check"></i></button>` : ''}
                </div>
            </td>
        `;
        tr.querySelector('[data-view-order]').addEventListener('click', () => openOrderModal(o.id));
        const markBtn = tr.querySelector('[data-mark-paid]');
        if (markBtn) markBtn.addEventListener('click', () => markOrderPaid(o.id));
        tbody.appendChild(tr);
    });

    feather.replace();
}

function openOrderModal(orderId) {
    const o = orders.find(x => x.id === orderId);
    if (!o) return;

    document.getElementById('order-modal-title').textContent = `Encomenda #${o.id}`;

    const itemsHtml = (o.items || []).map(it => `
        <div class="order-item-row">
            <img src="${escapeHtml(it.image || '')}" alt="" onerror="this.style.visibility='hidden'">
            <div class="item-info">
                <strong>${escapeHtml(it.title)}</strong>
                <small>${it.quantity} × ${formatCurrency(it.price)}</small>
            </div>
            <span class="item-price">${formatCurrency((it.price || 0) * (it.quantity || 0))}</span>
        </div>
    `).join('');

    const c = o.customer || {};
    const s = o.shipping || {};

    document.getElementById('order-modal-body').innerHTML = `
        <div class="order-detail-grid">
            <div class="order-detail-block">
                <h4>Cliente</h4>
                <p><strong>${escapeHtml(c.name || '—')}</strong></p>
                <p>${escapeHtml(c.email || '')}</p>
                <p>${escapeHtml(c.phone || '')}</p>
                ${c.nif ? `<p>NIF: ${escapeHtml(c.nif)}</p>` : ''}
            </div>
            <div class="order-detail-block">
                <h4>Envio</h4>
                <p>${escapeHtml(s.address || '—')}</p>
                <p>${escapeHtml(s.zip || '')} ${escapeHtml(s.city || '')}</p>
                <p style="margin-top:8px;"><strong>Pagamento:</strong> ${PAYMENT_LABELS[o.paymentMethod] || o.paymentMethod}</p>
                <p><strong>Estado:</strong> <span class="status-pill ${o.status}">${STATUS_LABELS[o.status] || o.status}</span></p>
                <p><strong>Data:</strong> ${formatDate(o.createdAt, true)}</p>
            </div>
        </div>

        <h4 style="font-family:var(--font-heading); font-size:.78rem; text-transform:uppercase; letter-spacing:.08em; color:var(--color-text-muted); margin-bottom:8px;">Artigos</h4>
        <div class="order-items-list">${itemsHtml || '<div class="empty-state">Sem artigos.</div>'}</div>

        <div class="order-totals">
            <div class="order-totals-row"><span>Subtotal</span><span>${formatCurrency(o.subtotal || 0)}</span></div>
            <div class="order-totals-row"><span>Envio</span><span>${o.shippingCost === 0 ? 'Grátis' : formatCurrency(o.shippingCost || 0)}</span></div>
            <div class="order-totals-row"><span>IVA (incluído)</span><span>${formatCurrency(o.vat || 0)}</span></div>
            <div class="order-totals-row total"><span>Total</span><span>${formatCurrency(o.total || 0)}</span></div>
        </div>

        <div class="modal-actions" style="justify-content:space-between; margin-top:18px;">
            <button type="button" class="btn btn-danger" id="order-delete-btn"><i data-feather="trash-2"></i> Eliminar</button>
            <div style="display:flex; gap:8px;">
                ${o.status === 'pending_payment' ? `<button type="button" class="btn btn-primary" id="order-pay-btn"><i data-feather="check"></i> Marcar como paga</button>` : ''}
                <button type="button" class="btn btn-secondary" data-close-modal="order-modal">Fechar</button>
            </div>
        </div>
    `;

    document.querySelectorAll('#order-modal-body [data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    const payBtn = document.getElementById('order-pay-btn');
    if (payBtn) payBtn.addEventListener('click', () => markOrderPaid(o.id));
    document.getElementById('order-delete-btn').addEventListener('click', () => {
        askConfirm(
            'Eliminar encomenda',
            `Eliminar a encomenda #${o.id} permanentemente?`,
            () => {
                orders = orders.filter(x => x.id !== o.id);
                persistOrders();
                closeModal('order-modal');
                renderOrdersTable();
                renderDashboard();
                refreshBadges();
                toast('Encomenda eliminada.', 'success');
            }
        );
    });

    openModal('order-modal');
    feather.replace();
}

function markOrderPaid(orderId) {
    const o = orders.find(x => x.id === orderId);
    if (!o) return;
    o.status = 'paid';
    persistOrders();
    renderOrdersTable();
    renderDashboard();
    refreshBadges();
    if (document.getElementById('order-modal').classList.contains('active')) {
        openOrderModal(orderId);
    }
    toast('Encomenda marcada como paga.', 'success');
}

/* ==========================================================================
   MESSAGES
   ========================================================================== */
function renderMessages() {
    const list = document.getElementById('messages-list');
    list.innerHTML = '';

    if (messages.length === 0) {
        list.innerHTML = `<div class="empty-state" style="background:var(--color-surface); border:1px solid var(--color-border); border-radius:var(--radius);">Sem mensagens recebidas.</div>`;
        return;
    }

    messages.forEach(m => {
        const card = document.createElement('div');
        card.className = 'message-card' + (m.read ? '' : ' unread');
        card.innerHTML = `
            <div>
                <div class="message-subject">${escapeHtml(m.subject || '(sem assunto)')}</div>
            </div>
            <div class="message-actions">
                ${!m.read ? `<button class="btn-icon" data-mark-read="${m.id}" title="Marcar como lida"><i data-feather="check"></i></button>` : ''}
                <button class="btn-icon danger" data-delete-msg="${m.id}" title="Eliminar"><i data-feather="trash-2"></i></button>
            </div>
            <div class="message-body">${escapeHtml(m.message || '')}</div>
            <div class="message-meta">
                <span><strong>De:</strong> ${escapeHtml(m.name || '')}</span>
                <span><strong>Email:</strong> <a href="mailto:${escapeHtml(m.email || '')}" class="text-link">${escapeHtml(m.email || '')}</a></span>
                <span><strong>Recebida:</strong> ${formatDate(m.createdAt, true)}</span>
            </div>
        `;
        const markBtn = card.querySelector('[data-mark-read]');
        if (markBtn) markBtn.addEventListener('click', () => {
            m.read = true;
            persistMessages();
            renderMessages();
            refreshBadges();
        });
        card.querySelector('[data-delete-msg]').addEventListener('click', () => {
            askConfirm(
                'Eliminar mensagem',
                `Eliminar a mensagem de "${m.name}"?`,
                () => {
                    messages = messages.filter(x => x.id !== m.id);
                    persistMessages();
                    renderMessages();
                    refreshBadges();
                    toast('Mensagem eliminada.', 'success');
                }
            );
        });
        list.appendChild(card);
    });

    feather.replace();
}

/* ==========================================================================
   SETTINGS — PASSWORD
   ========================================================================== */
function handlePasswordUpdate(e) {
    e.preventDefault();
    const current = document.getElementById('current-pw').value;
    const next = document.getElementById('new-pw').value;
    const confirm = document.getElementById('confirm-pw').value;
    const feedback = document.getElementById('pw-feedback');
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    if (current !== getStoredPassword()) {
        feedback.classList.add('error');
        feedback.textContent = 'A palavra-passe atual não corresponde.';
        return;
    }
    if (next.length < 6) {
        feedback.classList.add('error');
        feedback.textContent = 'A nova palavra-passe deve ter pelo menos 6 caracteres.';
        return;
    }
    if (next !== confirm) {
        feedback.classList.add('error');
        feedback.textContent = 'A confirmação não corresponde à nova palavra-passe.';
        return;
    }

    setStoredPassword(next);
    document.getElementById('password-form').reset();
    feedback.classList.add('success');
    feedback.textContent = 'Palavra-passe atualizada com sucesso.';
    toast('Palavra-passe atualizada.', 'success');
}

function exportData() {
    const payload = {
        exportedAt: new Date().toISOString(),
        products,
        orders,
        messages
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bambini-export-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('Exportação concluída.', 'success');
}

/* ==========================================================================
   BADGES / UI HELPERS
   ========================================================================== */
function refreshBadges() {
    const pending = orders.filter(o => o.status === 'pending_payment').length;
    const unread = messages.filter(m => !m.read).length;

    const obadge = document.getElementById('badge-orders');
    obadge.textContent = pending;
    obadge.style.display = pending > 0 ? 'inline-block' : 'none';

    const mbadge = document.getElementById('badge-messages');
    mbadge.textContent = unread;
    mbadge.style.display = unread > 0 ? 'inline-block' : 'none';
}

function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function askConfirm(title, text, onOk) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-text').textContent = text;
    confirmCallback = onOk;
    openModal('confirm-modal');
}

let toastTimer = null;
function toast(message, kind) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.className = 'toast show' + (kind ? ' ' + kind : '');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.remove('show');
    }, 2600);
}

/* ==========================================================================
   FORMATTING
   ========================================================================== */
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(value || 0);
}
function formatDate(iso, withTime) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    if (withTime) {
        return d.toLocaleString('pt-PT', { dateStyle: 'medium', timeStyle: 'short' });
    }
    return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
}
function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
