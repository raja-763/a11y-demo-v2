// Theme toggle
(function () {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', function () {
  // Theme toggle
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    const updateLabel = (theme) => {
      themeBtn.textContent = theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    };
    updateLabel(document.documentElement.getAttribute('data-theme'));
    themeBtn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateLabel(next);
    });
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      const open = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  // Accordion
  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(this.getAttribute('aria-controls'));
      this.setAttribute('aria-expanded', String(!expanded));
      if (!expanded) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        panel.style.maxHeight = '0';
      }
    });
  });

  // Tabs
  document.querySelectorAll('.tab-list').forEach(function (tabList) {
    const tabs = Array.from(tabList.querySelectorAll('.tab-btn'));
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const panel = document.getElementById(this.getAttribute('aria-controls'));
        tabs.forEach(t => {
          t.setAttribute('aria-selected', 'false');
          t.setAttribute('tabindex', '-1');
          const p = document.getElementById(t.getAttribute('aria-controls'));
          if (p) p.classList.remove('active');
        });
        this.setAttribute('aria-selected', 'true');
        this.removeAttribute('tabindex');
        if (panel) panel.classList.add('active');
      });
      tab.addEventListener('keydown', function (e) {
        let idx = tabs.indexOf(this);
        if (e.key === 'ArrowRight') { tabs[(idx + 1) % tabs.length].focus(); tabs[(idx + 1) % tabs.length].click(); }
        if (e.key === 'ArrowLeft') { tabs[(idx - 1 + tabs.length) % tabs.length].focus(); tabs[(idx - 1 + tabs.length) % tabs.length].click(); }
        if (e.key === 'Home') { tabs[0].focus(); tabs[0].click(); }
        if (e.key === 'End') { tabs[tabs.length - 1].focus(); tabs[tabs.length - 1].click(); }
      });
    });
  });

  // Modal
  document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const overlay = document.getElementById(this.dataset.modalOpen);
      if (overlay) openModal(overlay);
    });
  });
  document.querySelectorAll('.modal-close, [data-modal-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const overlay = this.closest('.modal-overlay');
      if (overlay) closeModal(overlay);
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === this) closeModal(this);
    });
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal(this);
    });
  });

  function openModal(overlay) {
    overlay.classList.add('open');
    overlay.removeAttribute('hidden');
    const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusable[0]) focusable[0].focus();
    overlay._opener = document.activeElement;
    trapFocus(overlay);
  }
  function closeModal(overlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('hidden', '');
    if (overlay._opener) overlay._opener.focus();
  }
  function trapFocus(el) {
    el.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(el.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus(); } }
      else { if (document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
  }
});
