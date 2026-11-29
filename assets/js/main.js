/* ===================================================================
   Harsh Saxena Portfolio - Main JavaScript
   Theme Management, Navigation, Counters, and UI Interactions
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initCounters();
  initClipboardHelpers();
});

/* -------------------------------------------------------------------
   Theme Toggle (Dark / Light)
   ------------------------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem('hs_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('hs_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  });
}

function updateThemeIcon(theme) {
  const icons = document.querySelectorAll('.theme-toggle-btn i');
  icons.forEach(icon => {
    if (theme === 'light') {
      icon.className = 'fas fa-moon';
      icon.title = 'Switch to Dark Mode';
    } else {
      icon.className = 'fas fa-sun';
      icon.title = 'Switch to Light Mode';
    }
  });
}

/* -------------------------------------------------------------------
   Mobile Navigation & Active Links
   ------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('show')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // Highlight active link based on current path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* -------------------------------------------------------------------
   Animated Number Counters
   ------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseFloat(target.getAttribute('data-count'));
        const suffix = target.getAttribute('data-suffix') || '';
        const prefix = target.getAttribute('data-prefix') || '';
        const decimals = parseInt(target.getAttribute('data-decimals') || '0', 10);
        let start = 0;
        const duration = 1500;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = countTo / steps;

        const timer = setInterval(() => {
          start += increment;
          if (start >= countTo) {
            target.textContent = prefix + (decimals > 0 ? countTo.toFixed(decimals) : Math.round(countTo)) + suffix;
            clearInterval(timer);
          } else {
            target.textContent = prefix + (decimals > 0 ? start.toFixed(decimals) : Math.round(start)) + suffix;
          }
        }, stepTime);

        obs.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* -------------------------------------------------------------------
   Copy to Clipboard Helpers
   ------------------------------------------------------------------- */
function initClipboardHelpers() {
  window.copyTextToClipboard = function(text, btnElement) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showCopyToast(btnElement));
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        showCopyToast(btnElement);
      } catch (err) {
        console.error('Copy failed', err);
      }
      document.body.removeChild(textArea);
    }
  };
}

function showCopyToast(btnElement) {
  if (!btnElement) return;
  const originalHtml = btnElement.innerHTML;
  btnElement.innerHTML = '<i class="fas fa-check"></i> Copied!';
  btnElement.style.color = '#10b981';
  setTimeout(() => {
    btnElement.innerHTML = originalHtml;
    btnElement.style.color = '';
  }, 2000);
}
