/* UWAIVIE Humanitarian Foundation — Main JS */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Header scroll shadow ---- */
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  /* ---- Mobile menu toggle ---- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    const open = mobileNav.classList.contains('active');
    hamburger.setAttribute('aria-expanded', open);
    const spans = hamburger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  /* ---- Smooth scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => observer.observe(el));

  /* ---- Donation Modal ---- */
  const overlay = document.querySelector('.modal-overlay');
  const donateForm = document.getElementById('donate-form');
  const confirmScreen = document.getElementById('confirmation-screen');

  const amountsNGN = [5000, 20000, 50000];
  const amountsUSD = [25, 50, 100];
  let currency = 'NGN';
  let frequency = 'one-time';
  let selectedAmount = null;

  function symbol() { return currency === 'NGN' ? '₦' : '$'; }

  function formatAmount(val) {
    return symbol() + val.toLocaleString();
  }

  function renderAmounts() {
    const list = currency === 'NGN' ? amountsNGN : amountsUSD;
    document.querySelectorAll('.amount-btn').forEach((btn, i) => {
      btn.textContent = formatAmount(list[i]);
      btn.dataset.value = list[i];
      btn.classList.remove('active');
    });
    document.querySelector('.custom-amount .symbol').textContent = symbol();
    document.getElementById('custom-input').value = '';
    selectedAmount = null;
  }

  // Open modal
  document.querySelectorAll('[data-donate]').forEach(btn => {
    btn.addEventListener('click', () => {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      donateForm.style.display = '';
      confirmScreen.classList.remove('active');
      renderAmounts();
    });
  });

  // Close modal
  document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target === el) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
  document.querySelector('.modal').addEventListener('click', e => e.stopPropagation());

  // Currency toggle
  document.querySelectorAll('.currency-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currency = btn.dataset.currency;
      renderAmounts();
    });
  });

  // Frequency toggle
  document.querySelectorAll('.freq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.freq-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      frequency = btn.dataset.freq;
    });
  });

  // Amount buttons
  document.querySelectorAll('.amount-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedAmount = Number(btn.dataset.value);
      document.getElementById('custom-input').value = '';
    });
  });

  document.getElementById('custom-input').addEventListener('input', function () {
    document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
    selectedAmount = Number(this.value) || null;
  });

  // Submit
  document.querySelector('.donate-submit').addEventListener('click', () => {
    if (!selectedAmount || selectedAmount <= 0) return;
    donateForm.style.display = 'none';
    confirmScreen.classList.add('active');
    document.getElementById('confirm-amount').textContent = formatAmount(selectedAmount);
    document.getElementById('confirm-freq').textContent = frequency === 'monthly' ? 'Monthly' : 'One-Time';
    document.getElementById('confirm-currency').textContent = currency;
  });

  /* ---- Live Field Log (data lives in js/updates.js) ---- */
  const logSection = document.getElementById('impact');
  const logGrid = logSection.querySelector('.fl-grid');
  const logFilters = logSection.querySelector('.fl-filters');
  const loadMoreBtn = document.getElementById('fl-load-more');
  const PAGE_SIZE = 3;
  const ALL = 'All Updates';
  let activeCategory = ALL;
  let shown = PAGE_SIZE;

  // Built with textContent (not innerHTML) so quotes and "&" in the data are safe.
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Shows the photo, or a clean placeholder when no image is set or the file is missing.
  function setPhoto(box, src, alt) {
    box.classList.remove('fl-media--empty');
    const old = box.querySelector('img');
    if (old) old.remove();
    if (!src) { box.classList.add('fl-media--empty'); return; }
    const img = document.createElement('img');
    img.alt = alt;
    img.loading = 'lazy';
    img.addEventListener('error', () => { img.remove(); box.classList.add('fl-media--empty'); });
    img.src = src;
    box.prepend(img);
  }

  function badgeFor(update, extraClass) {
    return el('span', 'fl-badge fl-badge--' + update.status.toLowerCase() + (extraClass ? ' ' + extraClass : ''), update.status);
  }

  function buildCard(update) {
    const card = el('article', 'fl-card');

    const media = el('div', 'fl-media');
    media.append(badgeFor(update));
    setPhoto(media, update.image, update.title);

    const meta = el('div', 'fl-meta');
    meta.append(el('span', 'fl-category', update.category));

    const body = el('div', 'fl-body');
    body.append(
      meta,
      el('h3', '', update.title),
      el('p', 'fl-where', update.date + ' · ' + update.location),
      el('p', 'fl-summary', update.summary),
      el('span', 'fl-metric', update.metrics)
    );
    const read = el('button', 'fl-read', 'Read Field Note →');
    read.type = 'button';
    read.addEventListener('click', () => openNote(update));
    body.append(read);

    card.append(media, body);
    return card;
  }

  function renderLog() {
    const matches = FIELD_UPDATES.filter(u => activeCategory === ALL || u.category === activeCategory);
    logGrid.replaceChildren(...matches.slice(0, shown).map(buildCard));
    loadMoreBtn.hidden = shown >= matches.length;
  }

  function renderFilters() {
    const categories = [ALL, ...new Set(FIELD_UPDATES.map(u => u.category))];
    logFilters.replaceChildren(...categories.map(name => {
      const pill = el('button', 'fl-pill', name);
      pill.type = 'button';
      pill.setAttribute('aria-pressed', name === activeCategory);
      pill.addEventListener('click', () => {
        activeCategory = name;
        shown = PAGE_SIZE;
        logFilters.querySelectorAll('.fl-pill').forEach(p => p.setAttribute('aria-pressed', p === pill));
        renderLog();
      });
      return pill;
    }));
  }

  loadMoreBtn.addEventListener('click', () => { shown += PAGE_SIZE; renderLog(); });

  /* ---- Field Note modal ---- */
  const noteOverlay = document.querySelector('.note-overlay');
  const noteClose = noteOverlay.querySelector('.note-close');
  let noteOpener = null;

  function openNote(update) {
    noteOpener = document.activeElement;
    setPhoto(noteOverlay.querySelector('.note-media'), update.image, update.title);
    const badge = noteOverlay.querySelector('.note-badge');
    badge.className = 'fl-badge note-badge fl-badge--' + update.status.toLowerCase();
    badge.textContent = update.status;
    noteOverlay.querySelector('.note-category').textContent = update.category;
    noteOverlay.querySelector('#note-title').textContent = update.title;
    noteOverlay.querySelector('.note-where').textContent = update.date + ' · ' + update.location;
    noteOverlay.querySelector('.note-story').textContent = update.story || update.summary;
    noteOverlay.querySelector('.note-metric').textContent = update.metrics;
    noteOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    noteClose.focus();
  }

  function closeNote() {
    noteOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (noteOpener) noteOpener.focus();
  }

  noteClose.addEventListener('click', closeNote);
  noteOverlay.addEventListener('click', e => { if (e.target === noteOverlay) closeNote(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && noteOverlay.classList.contains('active')) closeNote();
  });

  if (FIELD_UPDATES.length) {
    renderFilters();
    renderLog();
  } else {
    logSection.hidden = true;
  }

  /* ---- Logo fallback ---- */
  document.querySelectorAll('.logo-img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const fallback = img.parentElement.querySelector('.logo-fallback');
      if (fallback) fallback.style.display = 'inline';
    });
  });
});
