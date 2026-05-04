/* ========================================================================
   DAJAJ AL-SA'ADA — App
   ======================================================================== */

/* ---------- Cart (localStorage) ---------- */
const Cart = {
  KEY: "dajaj_cart_v1",
  items: [],

  load() {
    try {
      this.items = JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch (_) { this.items = []; }
  },
  save() { localStorage.setItem(this.KEY, JSON.stringify(this.items)); },

  add(productId, price, unit) {
    const existing = this.items.find(i => i.id === productId);
    if (existing) existing.qty++;
    else this.items.push({ id: productId, price, unit, qty: 1 });
    this.save();
  },
  remove(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this.save();
  },
  changeQty(productId, delta) {
    const it = this.items.find(i => i.id === productId);
    if (!it) return;
    it.qty += delta;
    if (it.qty <= 0) this.remove(productId);
    else this.save();
  },
  clear() { this.items = []; this.save(); },
  total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); }
};

/* ---------- Helpers ---------- */
function formatPrice(amount) {
  const cur = I18N.t("units.currency");
  if (I18N.current === "ar") {
    return `${amount.toLocaleString("ar-MA")} ${cur}`;
  }
  return `${amount.toLocaleString(I18N.current === "fr" ? "fr-FR" : "en-US")} ${cur}`;
}

function art(key) {
  return (window.SVG_ART && window.SVG_ART[key]) ? window.SVG_ART[key]() : "";
}

/* ---------- Renderers ---------- */
function cardHTML(p) {
  const name = I18N.t(`products.${p.id}.name`);
  const desc = I18N.t(`products.${p.id}.desc`);
  const unit = I18N.t(`units.${p.unit}`);
  return `
    <article class="card" data-category="${p.category}">
      <div class="card__media">${art(p.media)}</div>
      <div class="card__body">
        <h3 class="card__title">${name}</h3>
        <p class="card__desc">${desc}</p>
        <div class="card__bottom">
          <div class="card__price">${formatPrice(p.price)} <small>${unit}</small></div>
          <button class="card__btn" data-add="${p.id}" data-price="${p.price}" data-unit="${p.unit}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            <span>${I18N.t("actions.add_to_cart")}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function feedCardHTML(p) {
  const name = I18N.t(`products.${p.id}.name`);
  const desc = I18N.t(`products.${p.id}.desc`);
  const unit = I18N.t(`units.${p.unit}`);
  return `
    <article class="feed-card" data-category="${p.category}">
      <div class="feed-card__media">${art(p.media)}</div>
      <div class="feed-card__body">
        <h3 class="feed-card__title">${name}</h3>
        <p class="feed-card__desc">${desc}</p>
        <div class="feed-card__bottom">
          <div class="card__price">${formatPrice(p.price)} <small>${unit}</small></div>
          <button class="card__btn" data-add="${p.id}" data-price="${p.price}" data-unit="${p.unit}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
            <span>${I18N.t("actions.add_to_cart")}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function toolCardHTML(p) {
  const name = I18N.t(`products.${p.id}.name`);
  return `
    <article class="tool-card" data-category="${p.category}" data-add="${p.id}" data-price="${p.price}" data-unit="${p.unit}">
      <div class="tool-card__media">${art(p.media)}</div>
      <h3 class="tool-card__title">${name}</h3>
      <div class="tool-card__price">${formatPrice(p.price)}</div>
    </article>
  `;
}

function renderProducts() {
  document.getElementById("poultry-grid").innerHTML =
    PRODUCTS.poultry.map(cardHTML).join("");
  document.getElementById("eggs-grid").innerHTML =
    PRODUCTS.eggs.map(cardHTML).join("");
  document.getElementById("feed-grid").innerHTML =
    PRODUCTS.feed.map(feedCardHTML).join("");
  document.getElementById("tools-grid").innerHTML =
    PRODUCTS.tools.map(toolCardHTML).join("");
}

function renderCart() {
  const body = document.getElementById("cart-body");
  const foot = document.getElementById("cart-foot");
  const badge = document.getElementById("cart-badge");
  const count = Cart.count();

  badge.textContent = count;
  badge.style.display = count > 0 ? "grid" : "none";

  if (Cart.items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="9" cy="21" r="1.5"/><circle cx="18" cy="21" r="1.5"/>
            <path d="M3 3h2l3 12h12l2-8H6"/>
          </svg>
        </div>
        <h3 class="cart-empty__title">${I18N.t("cart.empty")}</h3>
        <p>${I18N.t("cart.empty_sub")}</p>
      </div>`;
    foot.style.display = "none";
    return;
  }
  foot.style.display = "block";

  body.innerHTML = Cart.items.map(it => {
    const product = [...PRODUCTS.poultry, ...PRODUCTS.eggs, ...PRODUCTS.feed, ...PRODUCTS.tools]
      .find(p => p.id === it.id);
    const name = I18N.t(`products.${it.id}.name`);
    const unit = I18N.t(`units.${it.unit}`);
    return `
      <div class="cart-item">
        <div class="cart-item__media">${art(product?.media || "")}</div>
        <div>
          <p class="cart-item__name">${name}</p>
          <p class="cart-item__price">${formatPrice(it.price)} <small>${unit}</small></p>
          <div class="cart-item__qty">
            <button data-qty="-" data-id="${it.id}" aria-label="-">−</button>
            <span>${it.qty}</span>
            <button data-qty="+" data-id="${it.id}" aria-label="+">+</button>
          </div>
          <a class="cart-item__remove" data-remove="${it.id}">${I18N.t("actions.remove")}</a>
        </div>
        <div class="cart-item__total">${formatPrice(it.price * it.qty)}</div>
      </div>
    `;
  }).join("");

  document.getElementById("cart-subtotal").textContent = formatPrice(Cart.total());
  document.getElementById("cart-total").textContent = formatPrice(Cart.total());
}

/* ---------- UI behaviour ---------- */
function openCart() {
  document.getElementById("cart-drawer").classList.add("is-open");
  document.getElementById("cart-overlay").classList.add("is-open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cart-drawer").classList.remove("is-open");
  document.getElementById("cart-overlay").classList.remove("is-open");
  document.body.style.overflow = "";
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.querySelector(".toast__msg").textContent = msg;
  t.classList.add("is-visible");
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove("is-visible"), 2000);
}

function applyFilter(filterKey) {
  document.querySelectorAll(".chip").forEach(c => {
    c.classList.toggle("is-active", c.dataset.filter === filterKey);
  });
  document.querySelectorAll("[data-category]").forEach(card => {
    if (filterKey === "all") {
      card.style.display = "";
    } else {
      card.style.display = card.dataset.category === filterKey ? "" : "none";
    }
  });
}

/* ---------- Event delegation ---------- */
function attachEvents() {
  document.body.addEventListener("click", (e) => {
    // Add to cart
    const addEl = e.target.closest("[data-add]");
    if (addEl) {
      const id = addEl.dataset.add;
      const price = parseFloat(addEl.dataset.price);
      const unit = addEl.dataset.unit;
      Cart.add(id, price, unit);
      renderCart();
      showToast(I18N.t("actions.added") + " — " + I18N.t(`products.${id}.name`));
      // micro feedback
      if (addEl.classList.contains("card__btn")) {
        addEl.classList.add("is-added");
        const original = addEl.querySelector("span").textContent;
        addEl.querySelector("span").textContent = I18N.t("actions.added");
        setTimeout(() => {
          addEl.classList.remove("is-added");
          addEl.querySelector("span").textContent = original;
        }, 1200);
      }
      return;
    }
    // Cart open
    if (e.target.closest("#cart-trigger")) { openCart(); return; }
    // Cart close
    if (e.target.closest("#cart-close") || e.target.closest("#cart-overlay")) { closeCart(); return; }
    // Qty +/-
    const qtyEl = e.target.closest("[data-qty]");
    if (qtyEl) {
      Cart.changeQty(qtyEl.dataset.id, qtyEl.dataset.qty === "+" ? 1 : -1);
      renderCart();
      return;
    }
    // Remove
    const rmEl = e.target.closest("[data-remove]");
    if (rmEl) { Cart.remove(rmEl.dataset.remove); renderCart(); return; }
    // Clear cart
    if (e.target.closest("#cart-clear")) { Cart.clear(); renderCart(); return; }
    // Checkout (placeholder)
    if (e.target.closest("#cart-checkout")) {
      showToast("✓ Demo — Checkout flow will be wired to a real backend.");
      return;
    }
    // Filters
    const chip = e.target.closest(".chip");
    if (chip) { applyFilter(chip.dataset.filter); return; }
    // Lang switch
    const lang = e.target.closest("[data-lang]");
    if (lang) { switchLang(lang.dataset.lang); return; }
    // Hero CTA scroll
    const heroBtn = e.target.closest("#hero-cta");
    if (heroBtn) {
      document.getElementById("section-poultry").scrollIntoView({ behavior: "smooth" });
      return;
    }
  });

  // ESC to close cart
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
}

/* ---------- Lang switch ---------- */
async function switchLang(lang) {
  if (lang === I18N.current) return;
  await I18N.load(lang);
  I18N.setDir(lang);
  I18N.apply();
  renderProducts();
  renderCart();
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("is-active", b.dataset.lang === lang);
  });
  localStorage.setItem("dajaj_lang", lang);
}

/* ---------- Boot ---------- */
async function boot() {
  Cart.load();
  const saved = localStorage.getItem("dajaj_lang");
  const initial = saved && I18N.supported.includes(saved) ? saved : "fr";
  await I18N.load(initial);
  I18N.setDir(initial);
  I18N.apply();
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("is-active", b.dataset.lang === initial);
  });
  renderProducts();
  renderCart();
  attachEvents();
}

document.addEventListener("DOMContentLoaded", boot);
