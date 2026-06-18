/* ============================================================
   RIGHT IN TIME TOWING — Interactive JS
   ============================================================ */

// ---- TYPING EFFECT ----
const phrases = [
  '24/7 Fast Towing ⚡',
  'Emergency Roadside Help 🔧',
  'Flatbed & All Vehicles 🛻',
  '25–35 Min Response 🚨',
];
let pIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  if (!typingEl) return;
  const phrase = phrases[pIdx];
  if (!deleting) {
    typingEl.innerHTML = phrase.slice(0, cIdx + 1) + '<span class="typing-cursor"></span>';
    cIdx++;
    if (cIdx === phrase.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
    setTimeout(type, 65);
  } else {
    typingEl.innerHTML = phrase.slice(0, cIdx - 1) + '<span class="typing-cursor"></span>';
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(type, 300);
      return;
    }
    setTimeout(type, 35);
  }
}
setTimeout(type, 600);

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .animate-fade-up').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
  revealObserver.observe(el);
});

// ---- COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  if (!target) return;
  const duration = 1600;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) counterObserver.observe(statsBar);

// ---- STICKY HEADER ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
}, { passive: true });

// ---- STICKY MOBILE CTA ----
const stickyCta = document.getElementById('stickyCta');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) stickyCta.classList.add('visible');
  else stickyCta.classList.remove('visible');
}, { passive: true });

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = answer.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(b => b.classList.remove('active'));

    if (!isOpen) {
      answer.classList.add('open');
      btn.classList.add('active');
    }
  });
});

// ---- CONTACT FORM SUBMIT ----
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const form = this;
  const btn = form.querySelector('[type=submit]');
  btn.textContent = '⏳ Sending...';
  btn.disabled = true;

  setTimeout(() => {
    form.closest('.contact-right').innerHTML = `
      <div class="form-success">
        <div class="form-success-icon">✅</div>
        <h3>Request Received!</h3>
        <p>A dispatcher will call you back within <strong>2 minutes</strong>.<br>
        For urgent help call us directly: <a href="tel:7273420828" style="color:var(--orange);font-weight:700">(727) 342-0828</a></p>
      </div>
    `;
  }, 1200);
});

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- HERO PARALLAX ----
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const scroll = window.scrollY;
  if (scroll < window.innerHeight) {
    heroImg.style.transform = `scale(1.05) translateY(${scroll * 0.25}px)`;
  }
}, { passive: true });

// ---- SERVICE CARD STAGGER ----
const serviceCards = document.querySelectorAll('.service-card');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.service-card');
      cards.forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 100);
      });
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const servicesGrid = document.querySelector('.services-grid');
if (servicesGrid) cardObserver.observe(servicesGrid);

// ---- WHY CARD STAGGER ----
const whyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.why-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 120);
      });
      whyObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const whyGrid = document.querySelector('.why-grid');
if (whyGrid) whyObserver.observe(whyGrid);

// ---- ICON FLOAT VARIATION ----
document.querySelectorAll('.service-icon-badge').forEach((icon, i) => {
  icon.style.animationDelay = (i * 0.4) + 's';
});

// ---- PAGE LOAD ENTRANCE ----
window.addEventListener('load', () => {
  document.querySelectorAll('.animate-fade-up').forEach(el => {
    el.classList.add('visible');
  });
});
