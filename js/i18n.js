/* =========================================================
   Afnan Global Imports LLC — Lightweight i18n engine
   Supported languages: en (default), de, zh
   Translatable elements use data-i18n="section.key" (textContent)
   or data-i18n-placeholder="section.key" (input/textarea placeholder)
   ========================================================= */
(function () {
  'use strict';

  var SUPPORTED_LANGS = ['en', 'de', 'zh'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'afnan_lang';
  var cache = {};

  function resolveKey(dict, key) {
    var parts = key.split('.');
    var value = dict;
    for (var i = 0; i < parts.length; i++) {
      if (value == null) return null;
      value = value[parts[i]];
    }
    return typeof value === 'string' ? value : null;
  }

  function detectBrowserLang() {
    var nav = window.navigator.language || window.navigator.userLanguage || DEFAULT_LANG;
    var short = nav.slice(0, 2).toLowerCase();
    return SUPPORTED_LANGS.indexOf(short) !== -1 ? short : DEFAULT_LANG;
  }

  function getInitialLang() {
    var stored = null;
    try { stored = window.localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (stored && SUPPORTED_LANGS.indexOf(stored) !== -1) return stored;
    return detectBrowserLang();
  }

  function loadLang(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch('lang/' + lang + '.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load ' + lang + '.json');
        return res.json();
      })
      .then(function (dict) {
        cache[lang] = dict;
        return dict;
      });
  }

  function applyTranslations(dict, lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = resolveKey(dict, key);
      if (value !== null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var value = resolveKey(dict, key);
      if (value !== null) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-meta]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-meta');
      var value = resolveKey(dict, key);
      if (value !== null) el.setAttribute('content', value);
    });

    var titleKey = 'meta.title';
    var titleValue = resolveKey(dict, titleKey);
    if (titleValue) document.title = titleValue;

    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    document.body.classList.toggle('lang-zh', lang === 'zh');

    // On Chinese, prioritize WeChat over WhatsApp per market preference.
    reorderContactChannels(lang);

    document.dispatchEvent(new CustomEvent('afnan:langchange', { detail: { lang: lang } }));
  }

  function reorderContactChannels(lang) {
    var heroGroup = document.getElementById('heroCtaGroup');
    var heroWechat = document.getElementById('heroWechat');
    var heroWhatsapp = document.getElementById('heroWhatsapp');
    if (heroGroup && heroWechat && heroWhatsapp) {
      if (lang === 'zh') {
        heroGroup.insertBefore(heroWechat, heroWhatsapp);
      } else {
        heroGroup.insertBefore(heroWhatsapp, heroWechat);
      }
    }

    var contactButtons = document.getElementById('contactButtons');
    var contactWechat = document.getElementById('contactWechat');
    var contactWhatsapp = document.getElementById('contactWhatsapp');
    if (contactButtons && contactWechat && contactWhatsapp) {
      if (lang === 'zh') {
        contactButtons.insertBefore(contactWechat, contactWhatsapp);
      } else {
        contactButtons.insertBefore(contactWhatsapp, contactWechat);
      }
    }
  }

  function setLang(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = DEFAULT_LANG;
    return loadLang(lang).then(function (dict) {
      applyTranslations(dict, lang);
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      window.AfnanI18n.currentLang = lang;
    }).catch(function (err) {
      console.error('i18n error:', err);
    });
  }

  window.AfnanI18n = {
    currentLang: DEFAULT_LANG,
    setLang: setLang,
    t: function (key) {
      var dict = cache[window.AfnanI18n.currentLang];
      return dict ? resolveKey(dict, key) : null;
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang'));
      });
    });

    setLang(getInitialLang());
  });
})();
