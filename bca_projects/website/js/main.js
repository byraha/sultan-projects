/**
 * BCA Project Hub - Main JavaScript
 * For HKBK / KGN / Yenepoya Colleges, Bangalore
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initAccordions();
  initTabs();
  initBackToTop();
  initSmoothScroll();
  initProjectFilters();
  initModals();
  initCopyButtons();
  initActiveNavHighlight();
});

/* ========== Mobile Menu Toggle ========== */
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav-links');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('show');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
      nav.classList.remove('show');
    }
  });
}

/* ========== Accordions ========== */
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isOpen = body.classList.contains('open');

      // Close all in same accordion
      const accordion = header.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));
        accordion.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      }

      // Toggle current
      if (!isOpen) {
        header.classList.add('active');
        body.classList.add('open');
      }
    });
  });
}

/* ========== Tabs ========== */
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabContainer => {
    const buttons = tabContainer.querySelectorAll('.tab-btn');
    const contentParent = tabContainer.nextElementSibling;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (contentParent) {
          contentParent.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
          });
          const targetContent = contentParent.querySelector(`#${target}`);
          if (targetContent) targetContent.classList.add('active');
        }
      });
    });
  });
}

/* ========== Back to Top ========== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ========== Smooth Scroll for Anchor Links ========== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ========== Project Filters ========== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const searchInput = document.querySelector('.filter-search');
  const noResults = document.getElementById('noResults');
  const resultCount = document.getElementById('resultCount');

  if (!filterBtns.length || !projectCards.length) return;

  let activeFilter = 'all';
  let searchQuery = '';

  function applyFilters() {
    let visibleCount = 0;

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const title = (card.dataset.title || '').toLowerCase();
      const categoryMatch = activeFilter === 'all' || category === activeFilter;
      const searchMatch = !searchQuery || title.includes(searchQuery.toLowerCase());

      if (categoryMatch && searchMatch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    if (resultCount) {
      resultCount.textContent = visibleCount;
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }
}

/* ========== Modal ========== */
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.dataset.modal;
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add('show');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('show');
      }
    });
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('show');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.show').forEach(m => m.classList.remove('show'));
    }
  });
}

/* ========== Copy to Clipboard ========== */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = document.querySelector(btn.dataset.copy);
      if (!target) return;

      try {
        await navigator.clipboard.writeText(target.textContent || target.value);
        btn.textContent = 'Copied!';
        btn.style.background = '#dcfce7';
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.style.background = '';
        }, 2000);
      } catch {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = target.textContent || target.value;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }
    });
  });
}

/* ========== Active Nav Highlight ========== */
function initActiveNavHighlight() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ========== Print Page ========== */
function printPage() {
  window.print();
}

/* ========== Download File Helper ========== */
function downloadFile(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
