const GOOGLE_FORM_CATALOG = Object.assign({
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSezv8bDo25NNwaiJG61_NbVcL-v-tF2sZG2RBbT69QlIitIRw/formResponse',
  fields: {
    name: 'entry.379256972',
    email: 'entry.397614626',
    phone: 'entry.41542907',
    message: 'entry.1553886599'
  }
}, window.POSTAVKA_GOOGLE_FORM || {});

const CATEGORY_LABELS = {
  'single-mode': 'Одномодове (SMF)',
  multimode: 'Багатомодове (MMF)',
  specialty: 'Багатожильне (MCF)'
};

const FIBER_IMAGE = '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg';

const PRODUCTS = [
  {
    id: 'fh-g654e',
    sku: 'FH-G654E',
    category: 'single-mode',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.654.E (наднизьке згасання)',
    shortSpec: '≤ 0.17 дБ/км @ 1550 нм · ефективна площа ~125 мкм² · 400G/800G',
    description: 'Магістральне одномодове волокно FiberHome G.654.E з наднизьким загасанням та збільшеною ефективною площею (~125 мкм²). Мінімізує нелінійні ефекти, підвищує OSNR і подовжує безретрансляційну дальність передачі для ліній 400G/800G та ЦОД.',
    price: 26500,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: FIBER_IMAGE,
    focus: { x: '49%', y: '58%', scale: '1.95' },
    popularRank: 1,
    specs: [
      ['Стандарт', 'ITU-T G.654.E'],
      ['Згасання при 1550 нм', '≤ 0.17 дБ/км'],
      ['Ефективна площа (Aeff)', '~125 мкм²'],
      ['Застосування', 'Магістралі 400G/800G, міжрегіональні мережі, ЦОД'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om5',
    sku: 'FH-OM5-MMF',
    category: 'multimode',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM5 (A1-OM5 MMF широкосмугове)',
    shortSpec: '850–950 нм · SWDM мультиплексування · ЦОД та ШІ-кластери 400G/800G',
    description: 'Широкосмугове багатомодове волокно FiberHome OM5, оптимізоване для технології короткохвильового спектрального мультиплексування (SWDM) у діапазоні 850–950 нм. Дозволяє передавати кілька каналів одним волокном і знижувати вартість СКС.',
    price: 22400,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: FIBER_IMAGE,
    focus: { x: '81%', y: '50%', scale: '1.95' },
    popularRank: 2,
    specs: [
      ['Стандарт', 'A1-OM5 MMF (Wideband Multimode)'],
      ['Робочий діапазон EMB', '850 – 950 нм (SWDM)'],
      ['Швидкість передачі', '100G / 400G / 800G'],
      ['Застосування', 'Гіпермасштабні дата-центри, AI-кластери, СКС'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om4pro',
    sku: 'FH-OM4PRO',
    category: 'multimode',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM4 PRO (A1-OM4 PRO MMF)',
    shortSpec: 'Багатомодове OM4 PRO · 850 нм · висока смуга пропускання 100G/400G',
    description: 'Високопродуктивне багатомодове оптичне волокно FiberHome серії OM4 PRO для коротких і середніх високошвидкісних магістралей у дата-центрах та корпоративних мережах.',
    price: 18600,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: FIBER_IMAGE,
    focus: { x: '13%', y: '66%', scale: '1.95' },
    popularRank: 3,
    specs: [
      ['Стандарт', 'A1-OM4 PRO MMF'],
      ['Робоча довжина хвилі', '850 / 1300 нм'],
      ['Пропускна здатність', '10G / 40G / 100G / 400G'],
      ['Застосування', 'Дата-центри, кроси, магістралі будівель'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a2',
    sku: 'FH-G657A2',
    category: 'single-mode',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.657.A2 (стійке до вигинів)',
    shortSpec: 'Одномодове G.657.A2 · радіус вигину від 7.5 мм · FTTH / FTTB',
    description: 'Одномодове оптичне волокно FiberHome G.657.A2 зі зниженою чутливістю до макровигинів. Оптимальне рішення для абонентських підключень FTTH, FTTB та щільного монтажу всередині приміщень.',
    price: 10800,
    wholesaleNote: 'Котушка 25.2 км · опт від 10 котушок',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    image: FIBER_IMAGE,
    focus: { x: '45%', y: '20%', scale: '2.05' },
    popularRank: 4,
    specs: [
      ['Стандарт', 'ITU-T G.657.A2 (сумісне з G.652.D)'],
      ['Мін. радіус вигину', '7.5 мм'],
      ['Робочий діапазон', '1260 – 1625 нм'],
      ['Застосування', 'FTTH, FTTB, патч-корди, щільні муфти'],
      ['Мін. партія для імпорту', 'від 2 котушок (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a1-165',
    sku: 'FH-G657A1-165',
    category: 'single-mode',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome 165µm G.657.A1 (зменшений діаметр)',
    shortSpec: 'Покриття 165 мкм · G.657.A1 · висока щільність · FTTH та мікрокабель',
    description: 'Ультратонке одномодове волокно FiberHome G.657.A1 зі зменшеним діаметром захисного покриття 165 мкм. Дозволяє зменшити діаметр кабелю, збільшити місткість лотків і спростити прокладання «невидимих» ліній у приміщеннях.',
    price: 11400,
    wholesaleNote: 'Котушка 25.2 км · опт від 10 котушок',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    image: FIBER_IMAGE,
    focus: { x: '62%', y: '18%', scale: '2.05' },
    popularRank: 5,
    specs: [
      ['Стандарт', 'ITU-T G.657.A1 (покриття 165 мкм)'],
      ['Діаметр покриття', '165 мкм (компакт-серія)'],
      ['Переваги', 'Підвищена щільність кабелю, стійкість до вигину'],
      ['Застосування', 'FTTH, внутрішній «невидимий» кабель, мікротрубки'],
      ['Мін. партія для імпорту', 'від 2 котушок (авіа / море)']
    ]
  },
  {
    id: 'fh-mcf',
    sku: 'FH-MCF',
    category: 'specialty',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome Multi-Core Fiber (багатожильне)',
    shortSpec: 'Multi-Core · кілька сердечників в одному волокні · магістралі й ЦОД',
    description: 'Інноваційне багатожильне оптичне волокно FiberHome (Multi-Core Fiber), що об’єднує кілька незалежних оптичних сердечників в одній оболонці. Кратно збільшує ємність каналу та знижує витрати на кабельну каналізацію.',
    price: 34900,
    wholesaleNote: 'Котушка · оптова ціна за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 25–40 днів',
    image: FIBER_IMAGE,
    focus: { x: '19%', y: '22%', scale: '2.05' },
    popularRank: 6,
    specs: [
      ['Тип волокна', 'Multi-Core Fiber (багатосердечникове)'],
      ['Конструкція', 'Кілька незалежних сердечників у єдиній оболонці'],
      ['Ключовий ефект', 'Кратне зростання пропускної здатності в одному каналі'],
      ['Застосування', 'Дальні магістралі, підводні кабелі, високощільні ЦОД'],
      ['Мін. партія для імпорту', 'Індивідуальне узгодження з фабрикою']
    ]
  }
];

const CART_KEY = 'postavka_cart_v1';
const priceFormatter = new Intl.NumberFormat('uk-UA');

function formatPrice(val) {
  return `${priceFormatter.format(val)} ₴`;
}

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('380')) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith('80')) return `+3${digits}`;
  if (digits.length === 10 && digits.startsWith('0')) return `+38${digits}`;
  if (digits.length === 9) return `+380${digits}`;
  if (digits.length >= 10 && digits.length <= 15) return `+${digits}`;
  return '';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderProductMedia(product, focused = true) {
  if (focused && product.focus) {
    const style = `--fx:${product.focus.x};--fy:${product.focus.y};--fs:${product.focus.scale}`;
    return `<img class="is-focused" style="${style}" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
  }
  return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
}

(() => {
  const grid = document.querySelector('#catalog-grid');
  const emptyEl = document.querySelector('#catalog-empty');
  const countEl = document.querySelector('#catalog-count');
  const searchInput = document.querySelector('#catalog-search');
  const clearSearchBtn = document.querySelector('#catalog-search-clear');
  const sortSelect = document.querySelector('#catalog-sort');
  const categoryTabs = document.querySelector('#category-tabs');
  const resetFiltersBtn = document.querySelector('#reset-filters');

  const cartCountEl = document.querySelector('#cart-count');
  const openCartBtn = document.querySelector('#open-cart');
  const cartDrawer = document.querySelector('#cart-drawer');
  const cartCloseBtn = document.querySelector('#cart-close');
  const cartBody = document.querySelector('#cart-body');
  const cartCheckout = document.querySelector('#cart-checkout');
  const cartTotalEl = document.querySelector('#cart-total');
  const cartForm = document.querySelector('#cart-order-form');
  const cartSubmitBtn = document.querySelector('#cart-submit');
  const cartStatusEl = document.querySelector('#cart-status');

  const productModal = document.querySelector('#product-modal');
  const pmClose = document.querySelector('#pm-close');
  const pmMedia = document.querySelector('#pm-media');
  const pmSpecs = document.querySelector('#pm-specs');
  const pmKicker = document.querySelector('#pm-kicker');
  const pmTitle = document.querySelector('#pm-title');
  const pmStock = document.querySelector('#pm-stock');
  const pmDesc = document.querySelector('#pm-desc');
  const pmPrice = document.querySelector('#pm-price');
  const pmWholesale = document.querySelector('#pm-wholesale');
  const pmQty = document.querySelector('#pm-qty');
  const pmDec = document.querySelector('#pm-dec');
  const pmInc = document.querySelector('#pm-inc');
  const pmAdd = document.querySelector('#pm-add');
  const pmWholesaleLink = document.querySelector('#pm-wholesale-link');

  const toastEl = document.querySelector('#cart-toast');
  const toastTextEl = document.querySelector('#cart-toast-text');
  const toastOpenBtn = document.querySelector('#cart-toast-open');

  let state = {
    category: 'all',
    query: '',
    sort: 'popular'
  };

  let cart = loadCart();
  let activeModalProduct = null;
  let modalQty = 1;
  let toastTimer = null;

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => item && PRODUCTS.some(p => p.id === item.id) && item.qty > 0);
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getProductQtyInCart(productId) {
    const found = cart.find(item => item.id === productId);
    return found ? found.qty : 0;
  }

  function addToCart(productId, qtyToAdd = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      cart.push({ id: productId, qty: qtyToAdd });
    }
    saveCart();
    updateCartBadge();
    renderCatalog();
    showToast(`${product.name} додано у кошик`);
  }

  function updateCartBadge() {
    cartCountEl.textContent = String(getCartCount());
  }

  function showToast(text) {
    toastTextEl.textContent = text;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    const list = PRODUCTS.filter(p => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.sku} ${p.shortSpec} ${CATEGORY_LABELS[p.category]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => a.popularRank - b.popularRank);
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    countEl.textContent = `Показано ${filtered.length} з ${PRODUCTS.length} позицій`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    grid.hidden = false;
    emptyEl.hidden = true;

    grid.innerHTML = filtered.map(product => {
      const inCartQty = getProductQtyInCart(product.id);
      const stockClass = product.availability === 'in-stock' ? 'in-stock' : 'on-order';
      const addLabel = inCartQty > 0 ? `У кошику (${inCartQty})` : 'У кошик';
      const addClass = inCartQty > 0 ? 'button product-btn-add is-added' : 'button product-btn-add';

      return `
        <article class="product-card" data-product-id="${escapeHtml(product.id)}">
          <div class="product-media" data-open-product="${escapeHtml(product.id)}">
            ${renderProductMedia(product)}
          </div>
          <div class="product-body">
            <div class="product-kicker">${escapeHtml(CATEGORY_LABELS[product.category])} · ${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
            <h3 class="product-title" data-open-product="${escapeHtml(product.id)}">${escapeHtml(product.name)}</h3>
            <p class="product-specs">${escapeHtml(product.shortSpec)}</p>
            <p class="product-stock ${stockClass}">${escapeHtml(product.stockLabel)}</p>
            <div class="product-footer">
              <div class="product-price-block">
                <span class="product-price">${formatPrice(product.price)}</span>
                <span class="product-wholesale">${escapeHtml(product.wholesaleNote)}</span>
              </div>
              <div class="product-card-actions">
                <button type="button" class="product-btn-info" data-open-product="${escapeHtml(product.id)}">Детальніше</button>
                <button type="button" class="${addClass}" data-add-cart="${escapeHtml(product.id)}">${addLabel}</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    activeModalProduct = product;
    modalQty = 1;
    pmQty.textContent = '1';
    pmMedia.innerHTML = renderProductMedia(product);
    pmSpecs.innerHTML = product.specs.map(([label, value]) => `
      <div class="product-dialog-spec-row">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `).join('');
    pmKicker.textContent = `${CATEGORY_LABELS[product.category]} · ${product.brand} · Арт. ${product.sku}`;
    pmTitle.textContent = product.name;
    pmStock.textContent = product.stockLabel;
    pmStock.className = `product-stock ${product.availability === 'in-stock' ? 'in-stock' : 'on-order'}`;
    pmDesc.textContent = product.description;
    pmPrice.textContent = formatPrice(product.price);
    pmWholesale.textContent = product.wholesaleNote;
    updateWholesaleLink();
    productModal.hidden = false;
    document.body.style.overflow = 'hidden';
    pmClose.focus();
  }

  function updateWholesaleLink() {
    if (!activeModalProduct) return;
    const text = `Опт / під замовлення: ${activeModalProduct.name} (${activeModalProduct.sku}), кількість: ${modalQty} шт.`;
    pmWholesaleLink.href = `../?mode=${encodeURIComponent('Збірна партія')}&product=${encodeURIComponent(text)}#quote`;
  }

  function closeProductModal() {
    productModal.hidden = true;
    document.body.style.overflow = '';
    activeModalProduct = null;
  }

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div style="text-align:center;padding:34px 12px;color:var(--muted)">
          <p style="font-family:var(--font-display);font-weight:700;color:var(--ink);margin-bottom:6px">Кошик порожній</p>
          <p style="margin:0;font-size:.9rem">Додайте позиції оптоволокна з каталогу, щоб оформити замовлення або оптовий запит.</p>
        </div>`;
      cartTotalEl.textContent = '0 ₴';
      cartCheckout.hidden = true;
      return;
    }

    let total = 0;
    cartBody.innerHTML = cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';
      const lineTotal = product.price * item.qty;
      total += lineTotal;
      return `
        <div class="cart-item" data-cart-id="${escapeHtml(product.id)}">
          <div class="cart-item-thumb">${renderProductMedia(product)}</div>
          <div>
            <div class="cart-item-title">${escapeHtml(product.name)}</div>
            <div class="cart-item-sku">${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
            <div class="cart-item-row">
              <div class="cart-qty">
                <button type="button" data-cart-dec="${escapeHtml(product.id)}" aria-label="Зменшити">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${escapeHtml(product.id)}" aria-label="Збільшити">+</button>
              </div>
              <span class="cart-item-price">${formatPrice(lineTotal)}</span>
              <button type="button" class="cart-remove" data-cart-del="${escapeHtml(product.id)}">Видалити</button>
            </div>
          </div>
        </div>`;
    }).join('');

    cartTotalEl.textContent = formatPrice(total);
    cartCheckout.hidden = false;
  }

  function openCartDrawer() {
    cartStatusEl.hidden = true;
    renderCart();
    cartDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
    cartCloseBtn.focus();
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  categoryTabs.addEventListener('click', event => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    for (const tab of categoryTabs.querySelectorAll('.filter-tab')) {
      tab.classList.toggle('is-active', tab === btn);
    }
    renderCatalog();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    clearSearchBtn.hidden = !state.query;
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    clearSearchBtn.hidden = true;
    renderCatalog();
    searchInput.focus();
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderCatalog();
  });

  resetFiltersBtn.addEventListener('click', () => {
    state = { category: 'all', query: '', sort: 'popular' };
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    sortSelect.value = 'popular';
    for (const tab of categoryTabs.querySelectorAll('.filter-tab')) {
      tab.classList.toggle('is-active', tab.dataset.category === 'all');
    }
    renderCatalog();
  });

  grid.addEventListener('click', event => {
    const addBtn = event.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1);
      return;
    }
    const openTrigger = event.target.closest('[data-open-product]');
    if (openTrigger) {
      openProductModal(openTrigger.dataset.openProduct);
    }
  });

  pmClose.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', event => {
    if (event.target === productModal) closeProductModal();
  });
  pmDec.addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      pmQty.textContent = String(modalQty);
      updateWholesaleLink();
    }
  });
  pmInc.addEventListener('click', () => {
    modalQty += 1;
    pmQty.textContent = String(modalQty);
    updateWholesaleLink();
  });
  pmAdd.addEventListener('click', () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct.id, modalQty);
    closeProductModal();
  });

  openCartBtn.addEventListener('click', openCartDrawer);
  toastOpenBtn.addEventListener('click', () => {
    toastEl.hidden = true;
    openCartDrawer();
  });
  cartCloseBtn.addEventListener('click', closeCartDrawer);
  cartDrawer.addEventListener('click', event => {
    if (event.target === cartDrawer) closeCartDrawer();
  });

  cartBody.addEventListener('click', event => {
    const dec = event.target.closest('[data-cart-dec]');
    if (dec) {
      const item = cart.find(i => i.id === dec.dataset.cartDec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== dec.dataset.cartDec);
        saveCart();
        updateCartBadge();
        renderCart();
        renderCatalog();
      }
      return;
    }
    const inc = event.target.closest('[data-cart-inc]');
    if (inc) {
      const item = cart.find(i => i.id === inc.dataset.cartInc);
      if (item) {
        item.qty += 1;
        saveCart();
        updateCartBadge();
        renderCart();
        renderCatalog();
      }
      return;
    }
    const del = event.target.closest('[data-cart-del]');
    if (del) {
      cart = cart.filter(i => i.id !== del.dataset.cartDel);
      saveCart();
      updateCartBadge();
      renderCart();
      renderCatalog();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!productModal.hidden) closeProductModal();
      if (!cartDrawer.hidden) closeCartDrawer();
    }
  });

  for (const field of [cartForm.elements.name, cartForm.elements.phone, cartForm.elements.city]) {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      cartStatusEl.hidden = true;
    });
  }

  cartForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (cart.length === 0) return;

    const name = cartForm.elements.name.value.trim();
    const phone = normalizePhone(cartForm.elements.phone.value.trim());
    const city = cartForm.elements.city.value.trim();
    const comment = cartForm.elements.comment.value.trim();

    cartForm.elements.name.setCustomValidity(name ? '' : 'Вкажіть ваше ім’я.');
    cartForm.elements.phone.setCustomValidity(phone ? '' : 'Вкажіть коректний номер телефону.');
    cartForm.elements.city.setCustomValidity(city ? '' : 'Вкажіть місто або відділення Нової Пошти.');
    if (!cartForm.reportValidity()) return;

    let total = 0;
    const itemLines = cart.map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return '';
      const sum = p.price * item.qty;
      total += sum;
      return `• ${p.name} (${p.sku}) × ${item.qty} шт. = ${formatPrice(sum)}`;
    }).filter(Boolean);

    const messageLines = [
      'Замовлення з каталогу Postavka',
      ...itemLines,
      `Разом: ${formatPrice(total)}`,
      `Доставка: ${city}`,
      `Телефон: ${phone}`
    ];
    if (comment) messageLines.push(`Коментар: ${comment}`);
    const orderText = messageLines.join('\n');

    cartSubmitBtn.disabled = true;
    cartSubmitBtn.textContent = 'Надсилаємо…';
    cartStatusEl.hidden = true;

    try {
      const body = new URLSearchParams();
      body.append(GOOGLE_FORM_CATALOG.fields.name, name);
      body.append(GOOGLE_FORM_CATALOG.fields.email, '');
      body.append(GOOGLE_FORM_CATALOG.fields.phone, phone);
      body.append(GOOGLE_FORM_CATALOG.fields.message, orderText);

      await fetch(GOOGLE_FORM_CATALOG.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body
      });

      cart = [];
      saveCart();
      updateCartBadge();
      renderCatalog();
      cartForm.reset();

      cartBody.innerHTML = `
        <div style="border:1px solid #b8dfcb;background:#f0faf5;border-radius:14px;padding:22px">
          <p style="font-family:var(--font-display);font-weight:800;font-size:1.1rem;color:#1b6d49;margin-bottom:8px">Замовлення прийнято</p>
          <p style="margin:0 0 14px;color:var(--ink);font-size:.94rem">Дякуємо, ${escapeHtml(name)}! Менеджер отримав перелік товарів і зв’яжеться з вами за номером ${escapeHtml(phone)} найближчим часом.</p>
          <a class="button" href="https://wa.me/380660647854?text=${encodeURIComponent(orderText)}" target="_blank" rel="noopener noreferrer">Надіслати деталі у WhatsApp</a>
        </div>`;
      cartCheckout.hidden = true;
    } catch {
      cartStatusEl.textContent = 'Не вдалося надіслати автоматично. Зв’яжіться з менеджером за номером +38 066 064 78 54.';
      cartStatusEl.style.color = '#b33a3a';
      cartStatusEl.hidden = false;
    } finally {
      cartSubmitBtn.disabled = false;
      cartSubmitBtn.textContent = 'Оформити замовлення';
    }
  });

  updateCartBadge();
  renderCatalog();
})();
