(function () {
  'use strict';

  // 1. Theme toggle with localStorage persistence
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  // 2. One-click copy email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    const label = copyBtn.querySelector('.copy-label');
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'hongzewang@zju.edu.cn';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        copyBtn.classList.add('copied');
        if (label) label.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.classList.remove('copied');
          if (label) label.textContent = 'Copy';
        }, 1800);
      } catch (err) {
        // Fallback: open mailto if clipboard fails
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 3. Highlight active navigation link on scroll & click
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.site-nav .nav-link');

  if (sections.length && navLinks.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const match = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', match);
      });
    };

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          setActive(href.slice(1));
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-25% 0px -60% 0px',
          threshold: 0.01,
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    // Ensure the last section activates when scrolled to the bottom of the page
    window.addEventListener(
      'scroll',
      () => {
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        if (nearBottom) {
          setActive(sections[sections.length - 1].id);
        }
      },
      { passive: true }
    );
  }

  // 4. Keep copyright year up to date
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }
})();
