/* Generic bilingual template logic (EN/AR) */

const I18N = {
  en: {
    dir: "ltr",
    lang: "en",
    skip: "Skip to content",
    brand: "Luxury Store",
    navCategories: "Categories",
    navProducts: "Products",
    navTrust: "Why Us",
    heroKicker: "PREMIUM PERFUMES • OUD • INCENSE",
    heroTitle: "The Essence of Luxury",
    heroSubtitle:
      "Curated aromas, refined notes, and timeless oriental elegance — fully customizable template text.",
    heroCta: "Shop Collection",
    heroSecondary: "Explore Categories",
    heroBadge: "Limited Edition",
    metric1: "Fast dispatch",
    metric2: "Premium rated",
    metric3: "Secure checkout",
    catTitle: "Categories",
    cat1: "Perfumes",
    cat2: "Incense",
    cat3: "Essential Oils",
    cat1Aria: "Perfumes category",
    cat2Aria: "Incense category",
    cat3Aria: "Essential oils category",
    prodTitle: "Featured Products",
    prodSubtitle: "Generic items with dynamic prices and luxurious micro-interactions.",
    add: "Add to Cart",
    productDesc: "Generic product description — replace freely.",
    trust1Title: "Fast Delivery",
    trust1Sub: "Reliable, trackable shipping.",
    trust2Title: "High Quality",
    trust2Sub: "Premium-grade ingredients.",
    trust3Title: "Secure Payment",
    trust3Sub: "Protected checkout flow.",
    trust4Title: "Multiple Methods",
    trust4Sub: "Cards, wallets, and more.",
    footerNote: "Generic luxury landing page template — replace text, images, and products easily.",
    footerLink1: "Privacy",
    footerLink2: "Terms",
    footerLink3: "Support",
    currency: "SAR",
  },
  ar: {
    dir: "rtl",
    lang: "ar",
    skip: "تخطي إلى المحتوى",
    brand: "متجر فاخر",
    navCategories: "الأقسام",
    navProducts: "المنتجات",
    navTrust: "لماذا نحن",
    heroKicker: "عطور فاخرة • عود • بخور",
    heroTitle: "العبق يبدأ من هنا",
    heroSubtitle:
      "روائح مختارة بعناية، لمسات شرقية راقية، ونصوص قابلة للتخصيص بالكامل كقالب عام.",
    heroCta: "تسوق المجموعة",
    heroSecondary: "استكشف الأقسام",
    heroBadge: "إصدار محدود",
    metric1: "شحن سريع",
    metric2: "تقييم فاخر",
    metric3: "دفع آمن",
    catTitle: "الأقسام",
    cat1: "العطور",
    cat2: "البخور",
    cat3: "الدهن",
    cat1Aria: "قسم العطور",
    cat2Aria: "قسم البخور",
    cat3Aria: "قسم الدهن",
    prodTitle: "منتجات مختارة",
    prodSubtitle: "عناصر عامة بأسعار ديناميكية وتفاعل أنيق.",
    add: "أضف للسلة",
    productDesc: "وصف عام للمنتج — غيّره كما تريد.",
    trust1Title: "توصيل سريع",
    trust1Sub: "شحن موثوق مع تتبع.",
    trust2Title: "جودة عالية",
    trust2Sub: "مكونات بدرجة ممتازة.",
    trust3Title: "دفع آمن",
    trust3Sub: "إجراءات دفع محمية.",
    trust4Title: "طرق متعددة",
    trust4Sub: "بطاقات ومحافظ وأكثر.",
    footerNote: "قالب صفحة هبوط فاخر — استبدل النصوص والصور والمنتجات بسهولة.",
    footerLink1: "الخصوصية",
    footerLink2: "الشروط",
    footerLink3: "الدعم",
    currency: "ر.س",
  },
};

const PRODUCTS = [
  {
    id: "p1",
    name: { en: "Amber & Rose", ar: "عنبر وورد" },
    price: 289,
  },
  {
    id: "p2",
    name: { en: "Oud Signature", ar: "عود سيجنتشر" },
    price: 349,
  },
  {
    id: "p3",
    name: { en: "Incense Noir", ar: "بخور نوار" },
    price: 159,
  },
  {
    id: "p4",
    name: { en: "Musk Elixir", ar: "إكسير المسك" },
    price: 229,
  },
  {
    id: "p5",
    name: { en: "Saffron Breeze", ar: "نسيم الزعفران" },
    price: 319,
  },
  {
    id: "p6",
    name: { en: "Essential Oil Blend", ar: "خلطة دهن" },
    price: 179,
  },
];

function productAssetSvg() {
  // Generic, unbranded, purely inline SVG "3D glass" asset (no external images).
  return `
    <svg class="prod-asset__svg" viewBox="0 0 320 240" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="pBg" cx="30%" cy="25%" r="85%">
          <stop offset="0" stop-color="#FFFFFF" stop-opacity=".90" />
          <stop offset=".5" stop-color="#F3EFE6" stop-opacity=".65" />
          <stop offset="1" stop-color="#58181A" stop-opacity=".12" />
        </radialGradient>
        <linearGradient id="pCap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6B1E21" stop-opacity=".96" />
          <stop offset="1" stop-color="#3A0D0F" stop-opacity=".92" />
        </linearGradient>
        <linearGradient id="pGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFFFFF" stop-opacity=".55" />
          <stop offset=".45" stop-color="#FFFFFF" stop-opacity=".20" />
          <stop offset="1" stop-color="#FFFFFF" stop-opacity=".10" />
        </linearGradient>
        <filter id="pShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#222222" flood-opacity="0.14" />
        </filter>
      </defs>

      <rect x="16" y="16" width="288" height="208" rx="28" fill="url(#pBg)" />
      <g filter="url(#pShadow)">
        <rect x="136" y="42" width="48" height="34" rx="12" fill="url(#pCap)" />
        <rect x="124" y="78" width="72" height="14" rx="7" fill="#FFFFFF" opacity=".18" />

        <rect x="106" y="94" width="108" height="120" rx="30" fill="url(#pGlass)" />
        <rect x="106" y="94" width="108" height="120" rx="30" fill="none" stroke="#58181A" opacity=".14" />
        <rect x="120" y="110" width="14" height="92" rx="7" fill="#FFFFFF" opacity=".22" />
        <rect x="140" y="110" width="6" height="92" rx="3" fill="#FFFFFF" opacity=".10" />
        <path d="M122 146c18 10 58 10 76 0v44c-18 10-58 10-76 0v-44z" fill="#58181A" opacity=".14" />
      </g>
    </svg>
  `;
}

function formatPrice(value, lang) {
  try {
    const currency = I18N[lang].currency;
    const locale = lang === "ar" ? "ar-SA" : "en-US";
    // Keep it generic (not tied to a specific storefront backend)
    const num = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value);
    return lang === "ar" ? `${num} ${currency}` : `${currency} ${num}`;
  } catch {
    return `${value}`;
  }
}

function renderProducts(lang) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  // Keep DOM stable: same number of cards, same structure, only text changes.
  grid.innerHTML = "";

  PRODUCTS.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", String(70 * (idx % 6)));
    card.setAttribute("data-aos-duration", "650");

    const title = p.name[lang] ?? p.name.en;

    card.innerHTML = `
      <div class="card__media">
        <div class="prod-asset" aria-hidden="true">
          ${productAssetSvg()}
        </div>
      </div>
      <div class="card__body">
        <h3 class="card__title">${escapeHtml(title)}</h3>
        <p class="card__desc" data-i18n="productDesc">${escapeHtml(I18N[lang].productDesc)}</p>
        <div class="card__row">
          <div class="price">${escapeHtml(formatPrice(p.price, lang))}</div>
          <button class="add" type="button" aria-label="${escapeHtml(I18N[lang].add)}">
            ${escapeHtml(I18N[lang].add)}
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function applyLanguage(lang) {
  const html = document.documentElement;
  const dict = I18N[lang] ?? I18N.en;

  // Stability: change attributes first; avoid toggling classes all over DOM.
  html.setAttribute("data-lang", lang);
  html.setAttribute("lang", dict.lang);
  html.setAttribute("dir", dict.dir);

  // Translate text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;
    const val = dict[key];
    if (typeof val === "string") el.textContent = val;
  });

  // Translate aria-labels (keeps layout identical)
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (!key) return;
    const val = dict[key];
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });

  renderProducts(lang);

  // Refresh AOS to recalc positions after RTL/LTR (prevent weird offsets)
  if (window.AOS && typeof window.AOS.refreshHard === "function") {
    window.AOS.refreshHard();
  } else if (window.AOS && typeof window.AOS.refresh === "function") {
    window.AOS.refresh();
  }
}

function initAos() {
  if (!window.AOS) return;
  window.AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
    delay: 0,
  });
}

function init() {
  initAos();

  const toggle = document.getElementById("langToggle");
  const saved = localStorage.getItem("tpl_lang");
  const initial = saved === "ar" ? "ar" : "en";
  applyLanguage(initial);

  toggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-lang") === "ar" ? "ar" : "en";
    const next = current === "ar" ? "en" : "ar";
    localStorage.setItem("tpl_lang", next);
    applyLanguage(next);
  });
}

document.addEventListener("DOMContentLoaded", init);

