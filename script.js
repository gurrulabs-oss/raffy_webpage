const ROUTE_MAP = {
  home: {
    en: "/en/",
    es: "/es/",
    fr: "/fr/",
    pt: "/pt/",
    it: "/it/",
    de: "/de/"
  },
  library: {
    en: "/en/articles/",
    es: "/es/articulos/",
    fr: "/fr/articles/",
    pt: "/pt/artigos/"
  },
  article_sleep_routine: {
    en: "/en/articles/baby-sleep-routine-by-age.html",
    es: "/es/articulos/rutina-sueno-bebe-por-edad.html",
    fr: "/fr/articles/routine-sommeil-bebe-par-age.html",
    pt: "/pt/artigos/rotina-sono-bebe-por-idade.html"
  },
  article_naps_transitions_sleep_0_2: {
    en: "/en/articles/baby-naps-transitions-and-sleep-0-2-years.html"
  },
  article_solids_guide: {
    en: "/en/articles/baby-solids-guide-blw-purees.html",
    es: "/es/articulos/guia-alimentacion-complementaria-blw.html",
    fr: "/fr/articles/guide-diversification-bebe-blw.html",
    pt: "/pt/artigos/guia-introducao-alimentar-bebe-blw.html"
  },
  article_weekly_menu_9_months: {
    en: "/en/articles/weekly-menu-9-month-old-baby.html",
    es: "/es/articulos/menu-semanal-bebe-9-meses.html",
    fr: "/fr/articles/menu-hebdomadaire-bebe-9-mois.html",
    pt: "/pt/artigos/cardapio-semanal-bebe-9-meses.html"
  },
  article_android_tracker: {
    en: "/en/articles/android-baby-tracker-app-guide.html",
    es: "/es/articulos/app-android-seguimiento-bebe-guia.html",
    fr: "/fr/articles/application-android-suivi-bebe-guide.html",
    pt: "/pt/artigos/app-android-acompanhamento-bebe-guia.html"
  },
  article_growth_percentiles: {
    en: "/en/articles/baby-weight-height-percentiles-guide.html",
    es: "/es/articulos/percentiles-peso-talla-bebe.html",
    fr: "/fr/articles/percentiles-poids-taille-bebe.html",
    pt: "/pt/artigos/percentis-peso-altura-bebe.html"
  },
  tool_growth_percentiles: {
    en: "/en/tools/baby-growth-percentile-calculator-who.html",
    es: "/es/herramientas/calculadora-percentiles-bebe-oms.html",
    fr: "/fr/outils/calculateur-percentiles-bebe-oms.html",
    pt: "/pt/ferramentas/calculadora-percentis-bebe-oms.html"
  },
  tool_library: {
    en: "/en/tools/",
    es: "/es/herramientas/",
    fr: "/fr/outils/",
    pt: "/pt/ferramentas/"
  },
  tool_weekly_meal_planner: {
    en: "/en/tools/weekly-meal-planner-12-23-months.html",
    es: "/es/herramientas/planificador-comidas-semanal-12-23-meses.html",
    fr: "/fr/outils/planificateur-repas-hebdomadaire-12-23-mois.html",
    pt: "/pt/ferramentas/planejador-cardapio-semanal-12-23-meses.html"
  },
  article_newborn_routine: {
    en: "/en/articles/newborn-daily-routine-guide.html",
    es: "/es/articulos/rutina-diaria-recien-nacido.html",
    fr: "/fr/articles/routine-quotidienne-nouveau-ne.html",
    pt: "/pt/artigos/rotina-diaria-recem-nascido.html"
  },
  article_milestones_year_one: {
    en: "/en/articles/first-year-baby-milestones-guide.html",
    es: "/es/articulos/hitos-desarrollo-primer-ano-bebe.html",
    fr: "/fr/articles/etapes-developpement-premiere-annee-bebe.html",
    pt: "/pt/artigos/marcos-desenvolvimento-primeiro-ano-bebe.html"
  },
  article_parenting_confidence: {
    en: "/en/articles/parenting-with-confidence-guide.html",
    es: "/es/articulos/criar-con-confianza-y-sin-culpa.html",
    fr: "/fr/articles/eduquer-avec-confiance-sans-culpabilite.html",
    pt: "/pt/artigos/criar-com-confianca-sem-culpa.html"
  },
  article_first_vaccine: {
    en: "/en/articles/first-baby-vaccine-what-i-learned.html",
    es: "/es/articulos/primera-vacuna-bebe-lo-que-aprendi.html",
    fr: "/fr/articles/premier-vaccin-bebe-ce-que-jai-appris.html",
    pt: "/pt/artigos/primeira-vacina-bebe-o-que-aprendi.html"
  },
  about: {
    en: "/en/about.html",
    es: "/es/sobre.html",
    fr: "/fr/a-propos.html",
    pt: "/pt/sobre.html"
  },
  editorial_policy: {
    en: "/en/editorial-policy.html",
    es: "/es/politica-editorial.html",
    fr: "/fr/politique-editoriale.html",
    pt: "/pt/politica-editorial.html"
  },
  privacy: {
    en: "/en/privacy.html",
    es: "/es/privacidad.html",
    fr: "/fr/confidentialite.html",
    pt: "/pt/privacidade.html",
    it: "/it/privacy.html",
    de: "/de/datenschutz.html"
  },
  data_deletion: {
    en: "/en/data-deletion.html",
    es: "/es/eliminacion-datos.html",
    fr: "/fr/suppression-donnees.html",
    pt: "/pt/exclusao-dados.html"
  },
  terms: {
    en: "/en/terms.html",
    es: "/es/terminos.html",
    fr: "/fr/conditions.html",
    pt: "/pt/termos.html"
  },
  contact: {
    en: "/en/contact.html",
    es: "/es/contacto.html",
    fr: "/fr/contact.html",
    pt: "/pt/contato.html"
  }
};

const LOCALE_CODES = ["en", "es", "fr", "pt", "it", "de"];
const STORAGE_KEY = "raffy_locale";
const MIXPANEL_TOKEN = "20a6baa8d266700297f9b0b16efc0a13";
const PAGE_LABELS = {
  home: "Main Page",
  library: "Articles",
  tool_library: "Tools",
  tool_growth_percentiles: "Growth Tool",
  tool_weekly_meal_planner: "Meal Planner Tool",
  about: "About",
  contact: "Contact",
  privacy: "Privacy",
  terms: "Terms",
  data_deletion: "Data Deletion",
  editorial_policy: "Editorial Policy"
};

const year = document.getElementById("year");
const toTop = document.getElementById("toTop");
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const languageSelector = document.querySelector("[data-language-selector]");
const featureShots = document.querySelectorAll(".feature-showcase .feature-shot");
const clickableCards = document.querySelectorAll(".article-grid .article-card");
const body = document.body;

function initMixpanel() {
  // Only production tracks; localhost, file:// and previews must not skew real metrics.
  if (!/^(www\.)?raffyparenting\.com$/.test(location.hostname)) return;
  (function mixpanelBootstrap(documentRef, mixpanelRef) {
    if (mixpanelRef.__SV) return;

    let script;
    let firstScript;
    let index;

    window.mixpanel = mixpanelRef;
    mixpanelRef._i = [];
    mixpanelRef.init = function init(token, config, name) {
      function setStub(target, method) {
        const parts = method.split(".");
        if (parts.length === 2) {
          target = target[parts[0]];
          method = parts[1];
        }
        target[method] = function stubbedMethod() {
          target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
        };
      }

      let instance = mixpanelRef;
      if (typeof name !== "undefined") {
        instance = mixpanelRef[name] = [];
      } else {
        name = "mixpanel";
      }

      instance.people = instance.people || [];
      instance.toString = function toString(debug) {
        let value = "mixpanel";
        if (name !== "mixpanel") value += `.${name}`;
        if (!debug) value += " (stub)";
        return value;
      };
      instance.people.toString = function peopleToString() {
        return `${instance.toString(1)}.people (stub)`;
      };

      const methods = "disable time_event track track_pageview track_links track_forms register register_once alias unregister identify name_tag set_config reset people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user".split(" ");
      for (index = 0; index < methods.length; index += 1) {
        setStub(instance, methods[index]);
      }
      mixpanelRef._i.push([token, config, name]);
    };

    mixpanelRef.__SV = 1.2;
    script = documentRef.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js";
    firstScript = documentRef.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(script, firstScript);
  })(document, window.mixpanel || []);

  window.mixpanel.init(MIXPANEL_TOKEN, {
    persistence: "localStorage",
    ip: true,
    api_host: "https://api-eu.mixpanel.com"
  });
}

function getTrackingContext() {
  const pageKey = body?.dataset.pageKey || "unknown";
  const language = LOCALE_CODES.includes(body?.dataset.locale) ? body.dataset.locale : "en";
  let page = PAGE_LABELS[pageKey] || "Main Page";
  let articleId;

  if (pageKey.startsWith("article_")) {
    page = "Articles";
    const englishRoute = ROUTE_MAP[pageKey]?.en || "";
    articleId = englishRoute.split("/").pop()?.replace(/\.html$/, "");
  }

  return {
    pageKey,
    page,
    language,
    articleId
  };
}

function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || ""
  };
}

function detectAiReferrer() {
  const referrer = (document.referrer || "").toLowerCase();
  if (!referrer) {
    return { ai_referral: false, ai_referrer_source: "unknown" };
  }

  const knownSources = [
    { source: "chatgpt", patterns: ["chatgpt.com", "chat.openai.com"] },
    { source: "perplexity", patterns: ["perplexity.ai"] },
    { source: "gemini", patterns: ["gemini.google.com"] },
    { source: "copilot", patterns: ["copilot.microsoft.com", "bing.com/chat"] },
    { source: "claude", patterns: ["claude.ai"] }
  ];

  for (const known of knownSources) {
    if (known.patterns.some((pattern) => referrer.includes(pattern))) {
      return { ai_referral: true, ai_referrer_source: known.source };
    }
  }

  const otherAiPatterns = [
    "you.com",
    "phind.com",
    "poe.com",
    "meta.ai",
    "mistral.ai",
    "grok.com"
  ];

  if (otherAiPatterns.some((pattern) => referrer.includes(pattern))) {
    return { ai_referral: true, ai_referrer_source: "other" };
  }

  return { ai_referral: false, ai_referrer_source: "unknown" };
}

function buildTrackingPayload(includeReferrer = false) {
  const context = getTrackingContext();
  const payload = {
    language: context.language,
    page: context.page,
    page_key: context.pageKey,
    path: window.location.pathname,
    url: window.location.href,
    ...getUtmParams(),
    ...detectAiReferrer()
  };

  if (context.articleId) {
    payload.article_id = context.articleId;
  }

  if (includeReferrer) {
    payload.referrer = document.referrer || "";
  }

  return payload;
}

function trackPageView() {
  const context = getTrackingContext();
  const payload = buildTrackingPayload(true);
  const eventName = `Raffy Webpage - ${context.page}`;

  if (window.mixpanel && typeof window.mixpanel.track === "function") {
    window.mixpanel.track(eventName, payload);
  }
}

if (year) year.textContent = new Date().getFullYear();

function initFeatureShotZoom() {
  if (!featureShots.length || !body) return;

  const locale = body.dataset.locale || "en";
  const labels = {
    en: { close: "Close", closeAria: "Close enlarged feature image" },
    es: { close: "Cerrar", closeAria: "Cerrar imagen ampliada de la funcionalidad" },
    fr: { close: "Fermer", closeAria: "Fermer l'image agrandie de la fonctionnalite" },
    pt: { close: "Fechar", closeAria: "Fechar imagem ampliada da funcionalidade" },
    it: { close: "Chiudi", closeAria: "Chiudi l'immagine ingrandita della funzionalità" },
    de: { close: "Schließen", closeAria: "Vergrößertes Funktionsbild schließen" }
  };
  const ui = labels[locale] || labels.en;

  const viewer = document.createElement("aside");
  viewer.className = "feature-zoom-viewer";
  viewer.setAttribute("hidden", "");
  viewer.setAttribute("aria-live", "polite");
  viewer.innerHTML = `<button class="feature-zoom-close" type="button" aria-label="${ui.closeAria}">${ui.close}</button><img class="feature-zoom-image" alt="">`;
  document.body.appendChild(viewer);

  const viewerImage = viewer.querySelector(".feature-zoom-image");
  const closeButton = viewer.querySelector(".feature-zoom-close");
  let activeShot = null;

  const closeViewer = () => {
    if (!activeShot) return;
    viewer.classList.remove("is-open");
    viewer.setAttribute("hidden", "");
    activeShot.classList.remove("is-zoom-source");
    activeShot.setAttribute("aria-expanded", "false");
    activeShot = null;
  };

  const openViewer = (shot) => {
    if (activeShot === shot && viewer.classList.contains("is-open")) {
      closeViewer();
      return;
    }

    if (activeShot) {
      activeShot.classList.remove("is-zoom-source");
      activeShot.setAttribute("aria-expanded", "false");
    }

    viewerImage.src = shot.currentSrc || shot.src;
    viewerImage.alt = shot.alt || "";
    viewerImage.classList.toggle("is-contain", shot.classList.contains("feature-shot-contain"));

    viewer.removeAttribute("hidden");
    viewer.classList.add("is-open");

    shot.classList.add("is-zoom-source");
    shot.setAttribute("aria-expanded", "true");
    activeShot = shot;
  };

  closeButton?.addEventListener("click", closeViewer);

  featureShots.forEach((shot) => {
    shot.classList.add("feature-shot-zoomable");
    shot.setAttribute("role", "button");
    shot.setAttribute("tabindex", "0");
    shot.setAttribute("aria-expanded", "false");

    shot.addEventListener("click", () => openViewer(shot));
    shot.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openViewer(shot);
      }
      if (event.key === "Escape") {
        closeViewer();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeViewer();
    }
  });
}

initFeatureShotZoom();

function initClickableArticleCards() {
  if (!clickableCards.length) return;

  const interactiveSelector = "a, button, input, select, textarea, label";

  clickableCards.forEach((card) => {
    const primaryLink = card.querySelector(":scope > .article-link");
    if (!primaryLink) return;

    card.classList.add("article-card-clickable");
    if (!card.hasAttribute("tabindex")) card.tabIndex = 0;
    if (!card.hasAttribute("role")) card.setAttribute("role", "link");

    const cardTitle = card.querySelector("h3")?.textContent?.trim();
    if (cardTitle) {
      card.setAttribute("aria-label", cardTitle);
    }

    card.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(interactiveSelector)) return;
      primaryLink.click();
    });

    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      primaryLink.click();
    });
  });
}

initClickableArticleCards();

function initFooterPlayBadge() {
  const footer = document.querySelector("footer.footer");
  if (!footer || footer.querySelector(".footer-play-store")) return;

  const locale = body?.dataset.locale || "en";
  const labels = {
    en: { aria: "Get it on Google Play", alt: "Get it on Google Play" },
    es: { aria: "Descargar en Google Play", alt: "Disponible en Google Play" },
    fr: { aria: "Télécharger sur Google Play", alt: "Disponible sur Google Play" },
    pt: { aria: "Baixar no Google Play", alt: "Disponível no Google Play" },
    it: { aria: "Scarica su Google Play", alt: "Disponibile su Google Play" },
    de: { aria: "Jetzt bei Google Play", alt: "Jetzt bei Google Play" }
  };
  const copy = labels[locale] || labels.en;

  const pageKey = body?.dataset.pageKey || "";
  const pageType = pageKey === "home" ? "home" : pageKey === "library" ? "library" : pageKey.startsWith("article_") ? "article" : pageKey.startsWith("tool_") ? "tool" : "trust";
  const articleSlug = pageType === "article" ? window.location.pathname.split("/").pop()?.replace(/\.html$/, "") || "" : "";

  const link = document.createElement("a");
  link.className = "play-store-badge-link footer-play-store";
  link.href = "https://play.google.com/store/apps/details?id=com.gurrulabs.raffy";
  link.setAttribute("aria-label", copy.aria);
  link.dataset.trackDownload = "true";
  link.dataset.pageType = pageType;
  link.dataset.ctaLocation = "footer";
  if (articleSlug) link.dataset.articleSlug = articleSlug;

  const image = document.createElement("img");
  image.decoding = "async";
  image.loading = "lazy";
  image.className = "play-store-badge";
  image.src = "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png";
  image.alt = copy.alt;

  link.appendChild(image);
  footer.appendChild(link);
}

initFooterPlayBadge();

window.addEventListener("scroll", () => {
  if (!toTop) return;
  if (window.scrollY > 320) toTop.classList.add("show");
  else toTop.classList.remove("show");
});

toTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Play Install Referrer: the app reads this into its Mixpanel, so installs trace back to page + CTA.
const PLAY_LINK_SELECTOR = 'a[href*="play.google.com/store/apps/details"]';

function withPlayReferrer(link) {
  const { pageKey, language } = getTrackingContext();
  const referrer = new URLSearchParams({
    utm_source: "raffy_webpage",
    utm_medium: "web",
    utm_campaign: pageKey,
    utm_content: link.dataset.ctaLocation || "unknown",
    utm_term: language
  });
  Object.entries(getUtmParams()).forEach(([key, value]) => {
    if (value) referrer.set(`src_${key}`, value);
  });
  const url = new URL(link.href);
  url.searchParams.set("referrer", referrer.toString());
  link.href = url.toString();
}

document.querySelectorAll(PLAY_LINK_SELECTOR).forEach(withPlayReferrer);

// Links inserted after load (tool result card, sticky bar) get tagged on press, before navigation.
document.addEventListener("pointerdown", (event) => {
  const link = event.target instanceof Element && event.target.closest(PLAY_LINK_SELECTOR);
  if (link) withPlayReferrer(link);
});

function trackDownloadClick(link) {
  const payload = {
    ...buildTrackingPayload(false),
    cta_location: link.dataset.ctaLocation || "unknown",
    target_url: link.href || ""
  };

  if (window.mixpanel && typeof window.mixpanel.track === "function") {
    window.mixpanel.track("Raffy Webpage - Download Button Clicked", payload);
  }
}

// Delegated, so Play links inserted later (tool result card, sticky bar) are tracked too.
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const playLink = target.closest(PLAY_LINK_SELECTOR);
  if (playLink) withPlayReferrer(playLink);
  const link = target.closest('[data-track-download="true"]');
  if (link) trackDownloadClick(link);
});

function trackPlannerLinkClick(link) {
  const payload = {
    location: link.dataset.trackPlanner || "unknown",
    locale: getTrackingContext().language,
    page: window.location.pathname
  };

  if (window.mixpanel && typeof window.mixpanel.track === "function") {
    window.mixpanel.track("Raffy Webpage - Meal Planner Link Clicked", payload);
  }
}

// Links from articles to the weekly meal planner: <a data-track-planner="bridge|faq|closing|...">.
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("[data-track-planner]");
  if (link) trackPlannerLinkClick(link);
});

function trackAmazonLinkClick(link) {
  let store = "";
  try { store = new URL(link.href).hostname; } catch (error) {}
  const payload = {
    cta_location: link.dataset.trackAmazon || "unknown",
    store,
    locale: getTrackingContext().language,
    page: window.location.pathname
  };

  if (window.mixpanel && typeof window.mixpanel.track === "function") {
    window.mixpanel.track("Raffy Webpage - Amazon Link Clicked", payload);
  }
}

// Amazon product cards in articles: <a data-track-amazon="age-0-6m|...">.
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("a[data-track-amazon]");
  if (link) trackAmazonLinkClick(link);
});

// Analytics consent (GDPR/ePrivacy): Mixpanel stores an id on the device, so it only starts after "Accept".
// The choice itself is strictly necessary storage. A footer "Cookies" link reopens the banner to change it.
const CONSENT_KEY = "raffy_analytics_consent";
const CONSENT_COPY = {
  en: { text: "We use cookies to see which parts of the site are useful. They only turn on if you accept.", accept: "Accept", reject: "Reject", more: "Privacy policy", link: "Cookies" },
  es: { text: "Usamos cookies para saber qué partes de la web son útiles. Solo se activan si aceptas.", accept: "Aceptar", reject: "Rechazar", more: "Política de privacidad", link: "Cookies" },
  fr: { text: "Nous utilisons des cookies pour savoir quelles parties du site sont utiles. Ils ne s’activent que si vous acceptez.", accept: "Accepter", reject: "Refuser", more: "Politique de confidentialité", link: "Cookies" },
  pt: { text: "Usamos cookies para saber quais partes do site são úteis. Eles só são ativados se você aceitar.", accept: "Aceitar", reject: "Recusar", more: "Política de privacidade", link: "Cookies" },
  it: { text: "Usiamo i cookie per capire quali parti del sito sono utili. Si attivano solo se accetti.", accept: "Accetta", reject: "Rifiuta", more: "Privacy", link: "Cookie" },
  de: { text: "Wir nutzen Cookies, um zu sehen, welche Teile der Website nützlich sind. Sie werden nur aktiviert, wenn du zustimmst.", accept: "Akzeptieren", reject: "Ablehnen", more: "Datenschutz", link: "Cookies" }
};

function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch (error) {
    return null;
  }
}

function setConsent(value) {
  const previous = getConsent();
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch (error) {
    // Ignore storage restrictions; the choice then only lasts for this page.
  }
  if (value === "granted" && previous !== "granted") {
    initMixpanel();
    trackPageView();
  } else if (value === "denied" && previous === "granted") {
    // Withdrawal: drop Mixpanel's stored id and reload so the library is no longer running.
    try {
      Object.keys(localStorage).filter((key) => key.startsWith("mp_")).forEach((key) => localStorage.removeItem(key));
    } catch (error) {
      // Ignore storage restrictions.
    }
    window.location.reload();
  }
}

function showConsentBanner() {
  if (document.querySelector(".consent-banner")) return;
  const locale = CONSENT_COPY[body?.dataset.locale] ? body.dataset.locale : "en";
  const copy = CONSENT_COPY[locale];
  const privacyHref = `${getBasePrefix()}${ROUTE_MAP.privacy[locale]}`;
  const banner = document.createElement("div");
  banner.className = "consent-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-label", copy.link);
  banner.innerHTML = `<p>${copy.text} <a href="${privacyHref}">${copy.more}</a></p>`
    + `<div class="consent-actions"><button type="button" class="btn btn-sm btn-secondary" data-consent="denied">${copy.reject}</button>`
    + `<button type="button" class="btn btn-sm" data-consent="granted">${copy.accept}</button></div>`;
  banner.addEventListener("click", (event) => {
    const button = event.target instanceof Element && event.target.closest("[data-consent]");
    if (!button) return;
    banner.remove();
    body.classList.remove("consent-open");
    setConsent(button.dataset.consent);
  });
  document.body.appendChild(banner);
  body.classList.add("consent-open");
}

function initConsent() {
  const locale = CONSENT_COPY[body?.dataset.locale] ? body.dataset.locale : "en";
  const footerLinks = document.querySelector(".footer-links");
  if (footerLinks) {
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = CONSENT_COPY[locale].link;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showConsentBanner();
    });
    footerLinks.appendChild(link);
  }

  const consent = getConsent();
  if (consent === "granted") {
    initMixpanel();
    trackPageView();
  } else if (consent !== "denied") {
    showConsentBanner();
  }
}

initConsent();

function getBasePrefix() {
  const segments = window.location.pathname.split("/").filter(Boolean);
  const localeIndex = segments.findIndex((segment) => LOCALE_CODES.includes(segment));
  if (localeIndex === -1) return "";

  const rawPrefix = `/${segments.slice(0, localeIndex).join("/")}`;
  return rawPrefix === "/" ? "" : rawPrefix;
}

function getRouteForLocale(pageKey, nextLocale) {
  const pageRoutes = ROUTE_MAP[pageKey];
  if (pageRoutes && pageRoutes[nextLocale]) {
    return pageRoutes[nextLocale];
  }

  const hreflangByLocale = {
    en: "en-US",
    es: "es-ES",
    fr: "fr-FR",
    pt: "pt-BR",
    it: "it-IT",
    de: "de-DE"
  };
  const targetHreflang = hreflangByLocale[nextLocale];
  if (targetHreflang) {
    const link = document.querySelector(`link[rel="alternate"][hreflang="${targetHreflang}"]`);
    if (link && link.href) {
      try {
        return new URL(link.href).pathname;
      } catch (error) {
        // Ignore malformed URLs and fallback to home.
      }
    }
  }

  return ROUTE_MAP.home[nextLocale] || ROUTE_MAP.home.en;
}

function handleLanguageSelector() {
  if (!languageSelector || !body) return;

  const pageKey = body.dataset.pageKey || "home";
  const currentLocale = body.dataset.locale || "en";

  languageSelector.value = currentLocale;

  try {
    localStorage.setItem(STORAGE_KEY, currentLocale);
  } catch (error) {
    // Ignore storage restrictions.
  }

  languageSelector.addEventListener("change", () => {
    const nextLocale = languageSelector.value;

    try {
      localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch (error) {
      // Ignore storage restrictions.
    }

    const target = getRouteForLocale(pageKey, nextLocale);
    const basePrefix = getBasePrefix();
    window.location.href = `${basePrefix}${target}`;
  });
}

handleLanguageSelector();

// Official Google Play logo (multicolour triangle), injected into the header and sticky-bar "Get the app"
// buttons so every page (including legal pages whose markup we do not touch) gets the same navy Play button.
const GP_LOGO_SVG = '<svg class="gp-logo" viewBox="30 336.7 120.9 129.2" aria-hidden="true" focusable="false">'
  + '<path fill="#FFD400" d="M119.2,421.2c15.3-8.4,27-14.8,28-15.3c3.2-1.7,6.5-6.2,0-9.7c-2.1-1.1-13.4-7.3-28-15.3l-20.1,20.2L119.2,421.2z"/>'
  + '<path fill="#FF3333" d="M99.1,401.1l-64.2,64.7c1.5,0.2,3.2-0.2,5.2-1.3c4.2-2.3,48.8-26.7,79.1-43.3L99.1,401.1L99.1,401.1z"/>'
  + '<path fill="#48FF48" d="M99.1,401.1l20.1-20.2c0,0-74.6-40.7-79.1-43.1c-1.7-1-3.6-1.3-5.3-1L99.1,401.1z"/>'
  + '<path fill="#3BCCFF" d="M99.1,401.1l-64.3-64.3c-2.6,0.6-4.8,2.9-4.8,7.6c0,7.5,0,107.5,0,113.8c0,4.3,1.7,7.4,4.9,7.7L99.1,401.1z"/></svg>';

function initPlayButtons() {
  document.querySelectorAll('.site-header .btn[data-track-download], .sticky-cta .btn[data-track-download]').forEach((button) => {
    if (button.querySelector(".gp-logo")) return;
    // Replace the old outline play-arrow icon (if any) with the real Play logo; href and data-* are untouched.
    button.querySelectorAll(":scope > svg").forEach((icon) => icon.remove());
    button.insertAdjacentHTML("afterbegin", GP_LOGO_SVG);
  });
}

initPlayButtons();

// Header language pill: built from the existing select.lang, which stays in the DOM as the no-JS fallback.
// Menu items are real links to exactly the targets the select navigates to.
function initLanguagePill() {
  if (!languageSelector || !body) return;
  const wrapper = languageSelector.closest(".lang-switch");
  if (!wrapper || wrapper.querySelector(".lang-pill")) return;

  const pageKey = body.dataset.pageKey || "home";
  const currentLocale = LOCALE_CODES.includes(body.dataset.locale) ? body.dataset.locale : "en";
  const basePrefix = getBasePrefix();
  const groupLabel = languageSelector.getAttribute("aria-label") || "Language";
  const langAttr = { en: "en", es: "es", fr: "fr", pt: "pt-BR", it: "it", de: "de" };

  const options = [...languageSelector.options].filter((option) => LOCALE_CODES.includes(option.value));
  if (!options.length) return;
  const items = options.map((option) => ({
    locale: option.value,
    code: option.value.toUpperCase(),
    name: option.textContent.trim(),
    href: `${basePrefix}${getRouteForLocale(pageKey, option.value)}`,
    current: option.value === currentLocale
  }));
  const current = items.find((item) => item.current) || items[0];

  const ICON_GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></svg>';
  const ICON_CHEV = '<svg class="chev" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M1 1.5l5 5 5-5"/></svg>';
  const ICON_TICK = '<svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12 4.5 4.5L19 7"/></svg>';

  const menuId = "lang-menu";
  const wrap = document.createElement("div");
  wrap.className = "lang-pill-wrap";

  const pill = document.createElement("button");
  pill.type = "button";
  pill.className = "lang-pill";
  pill.setAttribute("aria-haspopup", "menu");
  pill.setAttribute("aria-expanded", "false");
  pill.setAttribute("aria-controls", menuId);
  pill.setAttribute("aria-label", `${groupLabel}: ${current.name} (${current.code})`);
  pill.innerHTML = `${ICON_GLOBE}${current.code}${ICON_CHEV}`;

  const menu = document.createElement("ul");
  menu.className = "lang-menu";
  menu.id = menuId;
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", groupLabel);
  menu.hidden = true;
  const links = items.map((item) => {
    const li = document.createElement("li");
    li.setAttribute("role", "none");
    const a = document.createElement("a");
    a.href = item.href;
    a.setAttribute("role", "menuitem");
    a.setAttribute("lang", langAttr[item.locale]);
    if (item.current) a.setAttribute("aria-current", "true");
    a.innerHTML = `<span class="code">${item.code}</span>${item.name}${item.current ? ICON_TICK : ""}`;
    li.appendChild(a);
    menu.appendChild(li);
    return a;
  });
  wrap.append(pill, menu);

  // Phone chips (shown inside the open mobile menu via CSS)
  const seg = document.createElement("div");
  seg.className = "lang-seg";
  seg.setAttribute("role", "group");
  seg.setAttribute("aria-label", groupLabel);
  items.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.code;
    a.setAttribute("lang", langAttr[item.locale]);
    a.setAttribute("aria-label", item.name);
    if (item.current) a.setAttribute("aria-current", "true");
    seg.appendChild(a);
  });

  const remember = (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[lang]") : null;
    const item = link ? items.find((candidate) => candidate.href === link.getAttribute("href")) : null;
    if (!item) return;
    try {
      localStorage.setItem(STORAGE_KEY, item.locale);
    } catch (error) {
      // Ignore storage restrictions.
    }
  };
  menu.addEventListener("click", remember);
  seg.addEventListener("click", remember);

  const isOpen = () => !menu.hidden;
  const setOpen = (open, focusIndex) => {
    menu.hidden = !open;
    pill.setAttribute("aria-expanded", String(open));
    if (open) {
      const index = focusIndex === "last" ? links.length - 1 : 0;
      links[index].focus({ preventScroll: true });
    }
  };

  pill.addEventListener("click", () => setOpen(!isOpen(), 0));
  pill.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true, 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true, "last");
    }
  });

  wrap.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    const index = links.indexOf(document.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      pill.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      links[(index + 1) % links.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      links[(index - 1 + links.length) % links.length].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      links[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      links[links.length - 1].focus();
    } else if (event.key === " " && index >= 0) {
      event.preventDefault();
      links[index].click();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (isOpen() && event.target instanceof Node && !wrap.contains(event.target)) setOpen(false);
  });
  document.addEventListener("focusin", (event) => {
    if (isOpen() && event.target instanceof Node && !wrap.contains(event.target)) setOpen(false);
  });

  wrapper.append(wrap, seg);
  wrapper.classList.add("is-enhanced");
}

initLanguagePill();

function initMobileNav() {
  const header = document.querySelector(".site-header");
  const button = header?.querySelector(".menu-btn");
  if (!header || !button) return;

  const desktopQuery = window.matchMedia("(min-width: 981px)");
  const isOpen = () => header.classList.contains("is-open");
  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
  };

  setOpen(false);
  button.addEventListener("click", () => setOpen(!isOpen()));

  // Capture phase: collapse the menu before in-page anchor scrolling measures the layout.
  header.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest(".navlinks a")) setOpen(false);
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    button.focus();
  });

  desktopQuery.addEventListener?.("change", (event) => {
    if (event.matches) setOpen(false);
  });
}

initMobileNav();

// Sticky mobile app bar (.sticky-cta). Shown on mobile widths when the page opts in with
// data-sticky="scroll" (on <body> or the bar) and the reader passed ~40% of the page, or when a
// tool calls window.RaffyStickyCta.show() after a result. Dismissal is remembered per session.
function initStickyCta() {
  const DISMISS_KEY = "raffy_sticky_cta_dismissed";
  const SCROLL_RATIO = 0.4;
  const mobileQuery = window.matchMedia("(max-width: 720px)");
  let requested = false;
  let suppressed = false;
  let scrolledPast = false;
  let dismissedInMemory = false;
  let ticking = false;

  const getBar = () => document.querySelector(".sticky-cta");
  const isDismissed = () => {
    if (dismissedInMemory) return true;
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch (error) {
      return false;
    }
  };
  const wantsScroll = (bar) => body?.dataset.sticky === "scroll" || bar.dataset.sticky === "scroll";

  function update() {
    const bar = getBar();
    if (!bar) return;
    const visible = mobileQuery.matches && !isDismissed() && !suppressed
      && (requested || (wantsScroll(bar) && scrolledPast));
    bar.classList.toggle("is-visible", visible);
    // The consent banner (styles.css) sits above the bar, whose height depends on its text.
    if (visible) body.style.setProperty("--sticky-h", `${bar.offsetHeight}px`);
  }

  function onScroll() {
    ticking = false;
    if (scrolledPast) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable > 0 && window.scrollY / scrollable >= SCROLL_RATIO) {
      scrolledPast = true;
      update();
    }
  }

  window.addEventListener("scroll", () => {
    if (ticking || scrolledPast) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });

  mobileQuery.addEventListener?.("change", update);

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const close = target.closest(".sticky-cta .x, .sticky-cta [data-sticky-close]");
    if (!close) return;
    dismissedInMemory = true;
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch (error) {
      // Ignore storage restrictions; the in-memory flag still hides the bar.
    }
    update();
  });

  window.RaffyStickyCta = {
    show() {
      requested = true;
      suppressed = false;
      update();
    },
    hide() {
      requested = false;
      suppressed = true;
      update();
    }
  };

  onScroll();
  update();
}

initStickyCta();
