const GOOGLE_FORM = Object.assign({
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSezv8bDo25NNwaiJG61_NbVcL-v-tF2sZG2RBbT69QlIitIRw/formResponse',
  fields: {
    name: 'entry.379256972',
    email: 'entry.397614626',
    phone: 'entry.41542907',
    message: 'entry.1553886599'
  }
}, window.POSTAVKA_GOOGLE_FORM || {});

(() => {
  const modal = document.createElement('div');
  modal.id = 'lead-modal';
  modal.className = 'lead-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'lead-modal-title');

  modal.innerHTML = `
    <div class="lead-dialog">
      <button type="button" class="lead-close" aria-label="Закрити форму">&times;</button>
      <h2 id="lead-modal-title">Залишити заявку</h2>
      <p class="lead-subtitle">Заповніть форму — менеджер зв’яжеться з вами щодо доставки та розрахунку.</p>
      <form id="lead-popup-form" novalidate>
        <label>Ваше ім’я
          <input type="text" name="name" required maxlength="100" autocomplete="name" placeholder="Ім’я або компанія">
        </label>
        <label>Ваш e-mail
          <input type="email" name="email" required maxlength="120" autocomplete="email" placeholder="name@company.com">
        </label>
        <div class="lead-field-group">
          <span class="lead-field-label">Телефон</span>
          <div class="phone-input">
            <span class="dial-prefix" aria-hidden="true">
              <svg width="20" height="14" viewBox="0 0 20 14"><rect width="20" height="7" fill="#0057b7"/><rect y="7" width="20" height="7" fill="#ffd700"/></svg>
              <span>+38</span>
            </span>
            <input type="tel" name="phone" required maxlength="20" inputmode="tel" autocomplete="tel-national" placeholder="0000000000">
          </div>
        </div>
        <label>Повідомлення
          <textarea name="message" required rows="4" maxlength="1500" placeholder="Опишіть товар, орієнтовну вагу або запитання"></textarea>
        </label>
        <label class="lead-consent">
          <input type="checkbox" name="consent" required>
          <span>Натискаючи кнопку, Ви погоджуєтесь із <a href="/polityka-konfidentsiynosti/">політикою конфіденційності</a></span>
        </label>
        <div class="lead-actions">
          <button type="submit" class="button lead-submit">Надіслати</button>
          <a class="button lead-wa" id="lead-wa" href="https://wa.me/380660647854" target="_blank" rel="noopener noreferrer">Надіслати у WhatsApp</a>
        </div>
        <p class="lead-status" id="lead-status" role="status" hidden></p>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const form = modal.querySelector('#lead-popup-form');
  const closeBtn = modal.querySelector('.lead-close');
  const submitBtn = modal.querySelector('.lead-submit');
  const statusEl = modal.querySelector('#lead-status');
  const waBtn = modal.querySelector('#lead-wa');
  let lastTrigger = null;
  let lastSummary = '';

  function normalizePhoneDigits(raw) {
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('380')) digits = digits.slice(2);
    return digits;
  }

  function buildWhatsAppText() {
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const digits = normalizePhoneDigits(form.elements.phone.value.trim());
    const message = form.elements.message.value.trim();
    if (!name && !email && !digits && !message) {
      return lastSummary || 'Вітаю! Хочу проконсультуватися щодо доставки з Китаю.';
    }
    const lines = ['Нова заявка з сайту Postavka'];
    if (name) lines.push(`Ім’я: ${name}`);
    if (email) lines.push(`E-mail: ${email}`);
    if (digits) lines.push(`Телефон: +38${digits}`);
    if (message) lines.push(`Повідомлення: ${message}`);
    return lines.join('\n');
  }

  waBtn.addEventListener('click', () => {
    waBtn.href = 'https://wa.me/380660647854?text=' + encodeURIComponent(buildWhatsAppText());
  });

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const firstInput = form.elements.name;
    requestAnimationFrame(() => firstInput.focus());
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-open-lead]');
    if (trigger) {
      event.preventDefault();
      openModal(trigger);
    }
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  for (const field of [form.elements.name, form.elements.email, form.elements.phone, form.elements.message, form.elements.consent]) {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      statusEl.hidden = true;
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const digits = normalizePhoneDigits(form.elements.phone.value.trim());
    const message = form.elements.message.value.trim();
    const consent = form.elements.consent.checked;

    form.elements.name.setCustomValidity(name ? '' : 'Вкажіть ваше ім’я.');
    form.elements.email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Вкажіть коректний e-mail.');
    form.elements.phone.setCustomValidity(digits.length >= 9 ? '' : 'Вкажіть коректний номер телефону.');
    form.elements.message.setCustomValidity(message ? '' : 'Введіть повідомлення.');
    form.elements.consent.setCustomValidity(consent ? '' : 'Підтвердіть згоду з політикою конфіденційності.');

    if (!form.reportValidity()) return;

    const fullPhone = `+38${digits}`;
    lastSummary = [
      'Нова заявка з сайту Postavka',
      `Ім’я: ${name}`,
      `E-mail: ${email}`,
      `Телефон: ${fullPhone}`,
      `Повідомлення: ${message}`
    ].join('\n');

    if (GOOGLE_FORM.actionUrl) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Надсилаємо…';
      statusEl.hidden = true;
      try {
        const body = new URLSearchParams();
        body.append(GOOGLE_FORM.fields.name, name);
        body.append(GOOGLE_FORM.fields.email, email);
        body.append(GOOGLE_FORM.fields.phone, fullPhone);
        body.append(GOOGLE_FORM.fields.message, message);
        await fetch(GOOGLE_FORM.actionUrl, {
          method: 'POST',
          mode: 'no-cors',
          body
        });
        statusEl.textContent = 'Дякуємо! Заявку успішно надіслано. Менеджер зв’яжеться з вами найближчим часом.';
        statusEl.className = 'lead-status is-success';
        statusEl.hidden = false;
        form.reset();
      } catch {
        statusEl.textContent = 'Не вдалося автоматично надіслати форму. Надішліть заявку у WhatsApp.';
        statusEl.className = 'lead-status is-error';
        statusEl.hidden = false;
        waBtn.href = 'https://wa.me/380660647854?text=' + encodeURIComponent(lastSummary);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Надіслати';
      }
      return;
    }

    waBtn.href = 'https://wa.me/380660647854?text=' + encodeURIComponent(lastSummary);
    statusEl.textContent = 'Заявку сформовано! Надішліть її у WhatsApp для менеджера.';
    statusEl.className = 'lead-status is-success';
    statusEl.hidden = false;
  });
})();

// Interactive Two-Pane Split Mega-Menu & Mobile Navigation
(() => {
  const isRoot = window.location.pathname === '/' || (window.location.pathname.endsWith('/index.html') && window.location.pathname.split('/').length <= 2);
  const catalogBase = window.location.pathname.includes('/katalog/') ? './' : (isRoot ? 'katalog/' : '../katalog/');

  function buildMegaMenuHTML() {
    return `
      <div class="mega-menu-wrapper" id="nav-catalog-dropdown">
        <a href="${catalogBase}" class="mega-menu-trigger" id="nav-catalog-trigger" data-cat-link="all" data-sub-link="all">
          <span class="grid-icon">⊞</span> Каталог товарів <span class="chevron">▾</span>
        </a>
        <div class="mega-menu-dropdown">
          <div class="mega-menu-container">
            <div class="mega-menu-sidebar">
              <a href="${catalogBase}" class="mega-sidebar-item" data-cat="all" data-cat-link="all" data-sub-link="all">
                <span class="item-icon">📋</span> Усі позиції каталогу <span class="arrow">›</span>
              </a>
              <div class="mega-sidebar-item is-active" data-cat="fiber" data-cat-link="fiber" data-sub-link="all">
                <span class="item-icon">🧵</span> Оптоволокно <span class="arrow">›</span>
              </div>
              <div class="mega-sidebar-item" data-cat="batteries" data-cat-link="batteries" data-sub-link="all">
                <span class="item-icon">🔋</span> Акумулятори <span class="arrow">›</span>
              </div>
              <div class="mega-sidebar-item" data-cat="metals" data-cat-link="metals" data-sub-link="all">
                <span class="item-icon">⚙️</span> Промислові метали <span class="arrow">›</span>
              </div>
            </div>
            <div class="mega-menu-content">
              <div class="mega-content-pane is-active" data-pane="fiber">
                <div class="mega-content-title">Оптоволокно FiberHome</div>
                <div class="mega-subgrid">
                  <a href="${catalogBase}?category=fiber&subcategory=smf" class="mega-subcard" data-cat-link="fiber" data-sub-link="smf">
                    <div class="mega-subthumb"><img src="${catalogBase}images/products/fiber_g654e_spool_1796223204389.jpg" alt="Одномодове (SMF)" loading="lazy"></div>
                    <span>Одномодове (SMF)</span>
                  </a>
                  <a href="${catalogBase}?category=fiber&subcategory=mmf" class="mega-subcard" data-cat-link="fiber" data-sub-link="mmf">
                    <div class="mega-subthumb"><img src="${catalogBase}images/products/fiber_om5_spool_1796223204992.jpg" alt="Багатомодове (MMF)" loading="lazy"></div>
                    <span>Багатомодове (MMF)</span>
                  </a>
                  <a href="${catalogBase}?category=fiber&subcategory=multicore" class="mega-subcard" data-cat-link="fiber" data-sub-link="multicore">
                    <div class="mega-subthumb"><img src="${catalogBase}images/products/fiber_mcf_spool_1796223207205.jpg" alt="Багатожильне (Multi-Core)" loading="lazy"></div>
                    <span>Багатожильне (Multi-Core)</span>
                  </a>
                </div>
              </div>

              <div class="mega-content-pane" data-pane="batteries">
                <div class="mega-content-title">Акумулятори EVE Energy</div>
                <div class="mega-subgrid">
                  <a href="${catalogBase}?category=batteries&subcategory=eve" class="mega-subcard" data-cat-link="batteries" data-sub-link="eve">
                    <div class="mega-subthumb"><img src="${catalogBase}images/products/battery_eve.png" alt="Акумулятори EVE" loading="lazy"></div>
                    <span>Акумулятори EVE</span>
                  </a>
                </div>
              </div>

              <div class="mega-content-pane" data-pane="metals">
                <div class="mega-content-title">Промислові метали та сплави</div>
                <div class="mega-subgrid">
                  <a href="${catalogBase}?category=metals&subcategory=lead" class="mega-subcard" data-cat-link="metals" data-sub-link="lead">
                    <div class="mega-subthumb"><img src="${catalogBase}images/products/Gemini_Generated_Image_438ccc1c505c0b66.jpeg" alt="Свинець та сплави" loading="lazy"></div>
                    <span>Свинець та сплави</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const navs = document.querySelectorAll('nav[aria-label="Навігація"]');
    navs.forEach(nav => {
      const links = nav.querySelectorAll('a');
      links.forEach(link => {
        if (link.textContent.trim().toLowerCase().includes('каталог')) {
          const wrapper = document.createElement('div');
          wrapper.innerHTML = buildMegaMenuHTML();
          link.replaceWith(wrapper.firstElementChild);
        }
      });
    });

    const headerWrap = document.querySelector('header .header');
    if (headerWrap && !headerWrap.querySelector('.mobile-burger')) {
      const burger = document.createElement('button');
      burger.type = 'button';
      burger.className = 'mobile-burger';
      burger.setAttribute('aria-label', 'Відкрити меню');
      burger.innerHTML = '<span></span><span></span><span></span>';
      
      const navEl = headerWrap.querySelector('nav');
      if (navEl) {
        headerWrap.insertBefore(burger, navEl);
        burger.addEventListener('click', () => {
          navEl.classList.toggle('is-open');
          burger.classList.toggle('is-active');
        });
      }
    }

    // Sidebar hover pane switching
    document.addEventListener('mouseover', e => {
      const item = e.target.closest('.mega-sidebar-item[data-cat]');
      if (!item) return;
      const cat = item.getAttribute('data-cat');
      if (cat === 'all') return;

      const sidebar = item.closest('.mega-menu-sidebar');
      if (!sidebar) return;

      sidebar.querySelectorAll('.mega-sidebar-item').forEach(el => el.classList.remove('is-active'));
      item.classList.add('is-active');

      const container = sidebar.closest('.mega-menu-container');
      if (!container) return;

      container.querySelectorAll('.mega-content-pane').forEach(pane => {
        pane.classList.toggle('is-active', pane.getAttribute('data-pane') === cat);
      });
    });

    // Instant filter switching on /katalog/
    document.addEventListener('click', e => {
      const target = e.target.closest('[data-cat-link]');
      if (!target) return;

      // If clicking main sidebar item that isn't subcategory, also allow navigation or filtering
      const cat = target.getAttribute('data-cat-link') || 'all';
      const sub = target.getAttribute('data-sub-link') || 'all';

      const isKatalogPage = window.location.pathname.includes('/katalog');
      if (isKatalogPage && typeof window.applyCatalogFilter === 'function') {
        e.preventDefault();
        window.applyCatalogFilter(cat, sub);

        const dropdown = document.querySelector('#nav-catalog-dropdown');
        if (dropdown) dropdown.classList.remove('is-open');
        const navEl = document.querySelector('header nav');
        if (navEl) {
          navEl.classList.remove('is-open');
          const burger = document.querySelector('.mobile-burger');
          if (burger) burger.classList.remove('is-active');
        }
      } else if (!isKatalogPage && target.classList.contains('mega-sidebar-item') && cat !== 'all') {
        // Navigate to category page
        window.location.href = `${catalogBase}?category=${cat}`;
      }
    });

    // Touch click toggle for dropdown on mobile/tablet
    document.addEventListener('click', e => {
      const trigger = e.target.closest('#nav-catalog-trigger');
      const dropdown = e.target.closest('#nav-catalog-dropdown');
      if (trigger) {
        if (window.innerWidth <= 1024) {
          e.preventDefault();
          dropdown.classList.toggle('is-open');
        }
      } else if (!dropdown) {
        document.querySelectorAll('.mega-menu-wrapper.is-open').forEach(el => {
          el.classList.remove('is-open');
        });
      }
    });
  });
})();


