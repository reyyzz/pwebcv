(function () {
  'use strict';

  function initExperienceFilter() {
    var group = document.querySelector('[data-filter-group]');
    var items = document.querySelectorAll('[data-experience-item]');
    var count = document.querySelector('[data-experience-count]');
    if (!group || !items.length) return;

    var buttons = group.querySelectorAll('[data-filter]');

    function apply(filter) {
      var visible = 0;
      items.forEach(function (item) {
        var cats = (item.getAttribute('data-categories') || '').split(/\s+/);
        var show = filter === 'all' || cats.indexOf(filter) !== -1;
        item.hidden = !show;
        if (show) visible += 1;
      });
      buttons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === filter));
      });
      if (count) {
        count.textContent = 'Showing ' + visible + ' of ' + items.length + ' roles';
      }
    }

    group.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-filter]');
      if (btn && group.contains(btn)) apply(btn.getAttribute('data-filter'));
    });
  }

  function initCopyEmail() {
    var btn = document.querySelector('[data-copy-email]');
    var status = document.querySelector('[data-copy-status]');
    if (!btn) return;

    var email = btn.getAttribute('data-email') || '';
    var timer;

    function announce(message) {
      if (!status) return;
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 3000);
    }

    function legacyCopy() {
      var field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(field);
      return ok;
    }

    function done(ok) {
      announce(ok ? 'Email copied' : 'Copy failed. Select the address manually: ' + email);
    }

    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { done(legacyCopy()); }
        );
      } else {
        done(legacyCopy());
      }
    });
  }

  function initPrintButton() {
    var btn = document.querySelector('[data-print-cv]');
    if (btn) btn.addEventListener('click', function () { window.print(); });
  }

  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll('.stats, .section .opens, .section--ink .container, .site-footer .opens');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!targets.length || reduce || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    targets.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  initReveal();
  initExperienceFilter();
  initCopyEmail();
  initPrintButton();
  initMobileNav();
})();
