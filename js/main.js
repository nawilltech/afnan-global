/* =========================================================
   Afnan Global Imports LLC — Site behavior
   Navbar scroll state, scroll-spy, smooth scroll, scroll-reveal,
   contact form.
   ========================================================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initNavbarScroll();
    initSmoothScroll();
    initScrollSpy();
    initScrollReveal();
    initBackToTop();
    initContactForm();
  });

  /* ---------- Navbar solid background on scroll ---------- */
  function initNavbarScroll() {
    var navbar = document.getElementById('mainNavbar');
    if (!navbar) return;
    function update() {
      if (window.scrollY > 40) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href');
        if (targetId.length < 2) return;
        var target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        var navbar = document.getElementById('mainNavbar');
        var offset = navbar ? navbar.offsetHeight + 10 : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });

        var collapse = document.getElementById('navMenu');
        if (collapse && collapse.classList.contains('show') && window.bootstrap) {
          var bsCollapse = window.bootstrap.Collapse.getInstance(collapse) || new window.bootstrap.Collapse(collapse);
          bsCollapse.hide();
        }
      });
    });
  }

  /* ---------- Scroll-spy active nav link ---------- */
  function initScrollSpy() {
    var sections = document.querySelectorAll('section[id], header[id]');
    var navLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- Scroll-reveal animations ---------- */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Back to top button ---------- */
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Contact form (Web3Forms) ---------- */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var submitBtn = document.getElementById('submitBtn');
    var submitBtnText = document.getElementById('submitBtnText');
    var submitSpinner = document.getElementById('submitSpinner');
    var successBox = document.getElementById('formSuccess');
    var errorBox = document.getElementById('formError');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successBox.classList.add('d-none');
      errorBox.classList.add('d-none');

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      // Honeypot: if filled, silently drop the submission (bot behavior).
      var honeypot = form.querySelector('input[name="botcheck"]');
      if (honeypot && honeypot.value) {
        return;
      }

      var accessKey = form.querySelector('input[name="access_key"]').value;
      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
        errorBox.classList.remove('d-none');
        console.warn('Web3Forms access_key is not configured. See README for setup instructions.');
        return;
      }

      setLoading(true);

      var formData = new FormData(form);
      var payload = Object.fromEntries(formData.entries());

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          setLoading(false);
          if (data.success) {
            successBox.classList.remove('d-none');
            form.reset();
            form.classList.remove('was-validated');
          } else {
            errorBox.classList.remove('d-none');
          }
        })
        .catch(function () {
          setLoading(false);
          errorBox.classList.remove('d-none');
        });
    });

    function setLoading(isLoading) {
      submitBtn.disabled = isLoading;
      submitSpinner.classList.toggle('d-none', !isLoading);
      submitBtnText.classList.toggle('d-none', isLoading);
    }
  }
})();
