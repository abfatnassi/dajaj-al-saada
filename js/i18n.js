/* ========================================================================
   i18n — chargement et application des traductions
   ======================================================================== */

const I18N = {
  current: "fr",
  data: {},
  supported: ["fr", "ar", "en"],

  async load(lang) {
    if (!this.supported.includes(lang)) lang = "fr";
    if (this.data[lang]) {
      this.current = lang;
      return this.data[lang];
    }
    const res = await fetch(`./locales/${lang}.json`);
    if (!res.ok) throw new Error(`Cannot load locale ${lang}`);
    this.data[lang] = await res.json();
    this.current = lang;
    return this.data[lang];
  },

  /** Get a value via a dot-path key, e.g. "nav.home" */
  t(path) {
    const parts = path.split(".");
    let cur = this.data[this.current];
    for (const p of parts) {
      if (cur && typeof cur === "object" && p in cur) cur = cur[p];
      else return path;
    }
    return cur;
  },

  /** Apply translations to all [data-i18n] elements */
  apply() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = this.t(key);
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      // Format: "attribute:key,attribute2:key2"
      const pairs = el.getAttribute("data-i18n-attr").split(",");
      pairs.forEach(pair => {
        const [attr, key] = pair.split(":").map(s => s.trim());
        const val = this.t(key);
        if (typeof val === "string") el.setAttribute(attr, val);
      });
    });
    // <title> + meta description
    document.title = this.t("meta.title");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", this.t("meta.description"));
  },

  setDir(lang) {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", dir);
  }
};

window.I18N = I18N;
