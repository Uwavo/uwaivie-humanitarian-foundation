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

  /* ---- Logo fallback ---- */
  document.querySelectorAll('.logo-img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const fallback = img.parentElement.querySelector('.logo-fallback');
      if (fallback) fallback.style.display = 'inline';
    });
  });
});
