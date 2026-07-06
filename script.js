// ============================================================
// S. VASANTHKUMAR — PORTFOLIO
// ============================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------
   Footer year
--------------------------------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   Nav: condense + blur on scroll
--------------------------------------------------------- */
const nav = document.getElementById('nav');
const onScrollNav = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 40);
};
onScrollNav();
window.addEventListener('scroll', onScrollNav, { passive: true });

/* ---------------------------------------------------------
   Mobile menu
--------------------------------------------------------- */
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', isOpen);
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------------------------------------------------
   Cursor glow (desktop only)
--------------------------------------------------------- */
const cursorGlow = document.querySelector('.cursor-glow');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let raf = null;
  window.addEventListener('mousemove', (e) => {
    cursorGlow.classList.add('is-active');
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
  });
  window.addEventListener('mouseleave', () => cursorGlow.classList.remove('is-active'));
}

/* ---------------------------------------------------------
   Scroll reveal (IntersectionObserver)
--------------------------------------------------------- */
const revealEls = document.querySelectorAll('[data-reveal]');

if (prefersReducedMotion) {
  revealEls.forEach(el => el.classList.add('is-visible'));
} else {
  // Stagger hero elements immediately on load
  const heroReveals = document.querySelectorAll('.hero [data-reveal]');
  heroReveals.forEach((el, i) => {
    el.style.setProperty('--d', `${0.15 + i * 0.1}s`);
  });

  requestAnimationFrame(() => {
    setTimeout(() => {
      heroReveals.forEach(el => el.classList.add('is-visible'));
    }, 50);
  });

  const otherReveals = document.querySelectorAll('[data-reveal]:not(.hero [data-reveal])');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const siblings = Array.from(el.parentElement.children).filter(c => c.hasAttribute('data-reveal'));
        const order = siblings.indexOf(el);
        el.style.transitionDelay = `${Math.min(order * 0.08, 0.4)}s`;
        el.classList.add('is-visible');
        io.unobserve(el);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  otherReveals.forEach(el => io.observe(el));
}

/* ---------------------------------------------------------
   Card tilt on project media (desktop only, subtle)
--------------------------------------------------------- */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion) {
  document.querySelectorAll('.mock').forEach(mock => {
    const parent = mock.closest('.feature-project__media');
    if (!parent) return;
    parent.addEventListener('mousemove', (e) => {
      const rect = parent.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mock.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    });
    parent.addEventListener('mouseleave', () => {
      mock.style.transform = 'rotateY(0) rotateX(0)';
    });
  });
}

/* ---------------------------------------------------------
   Resume button — friendly placeholder until a real file exists
--------------------------------------------------------- */
document.getElementById('resumeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  alert('Add your resume PDF to the project and link it here — e.g. href="/resume.pdf" download.');
});

/* ---------------------------------------------------------
   Hero neural network canvas — the signature moment
   Nodes drift gently and connect when close, evoking a
   thinking system resolving into form.
--------------------------------------------------------- */
(function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  const ctx = canvas.getContext('2d');
  const hero = document.getElementById('hero');
  let width, height, dpr;
  let nodes = [];
  let animId = null;
  let running = true;

  const ACCENT = '123, 97, 255';
  const NODE_COLOR = '245, 245, 247';

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
  }

  function initNodes() {
    const density = Math.min(width, 1400) / 22000;
    const count = Math.max(24, Math.min(60, Math.floor(width * height * density / 1000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.4 + 0.6,
    }));
  }

  let mouseX = null, mouseY = null;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });
  hero.addEventListener('mouseleave', () => { mouseX = null; mouseY = null; });

  function step() {
    ctx.clearRect(0, 0, width, height);

    // update
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      // gentle attraction toward cursor
      if (mouseX !== null) {
        const dx = mouseX - n.x, dy = mouseY - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 0) {
          n.x += (dx / dist) * 0.12;
          n.y += (dy / dist) * 0.12;
        }
      }
    });

    // connections
    const maxDist = Math.min(width, height) * 0.14 + 60;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.35;
          ctx.strokeStyle = `rgba(${ACCENT}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${NODE_COLOR}, 0.55)`;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (running) animId = requestAnimationFrame(step);
  }

  function drawStaticFrame() {
    // one calm frame for reduced-motion users
    ctx.clearRect(0, 0, width, height);
    const maxDist = Math.min(width, height) * 0.14 + 60;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxDist) {
          const opacity = (1 - dist / maxDist) * 0.3;
          ctx.strokeStyle = `rgba(${ACCENT}, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${NODE_COLOR}, 0.5)`;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Pause animation when hero is off-screen for performance
  const visObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      running = entry.isIntersecting && !prefersReducedMotion;
      if (running && !animId) step();
      if (!running && animId) { cancelAnimationFrame(animId); animId = null; }
    });
  }, { threshold: 0 });

  window.addEventListener('resize', () => {
    resize();
    if (prefersReducedMotion) drawStaticFrame();
  });

  resize();
  if (prefersReducedMotion) {
    drawStaticFrame();
  } else {
    visObserver.observe(hero);
    step();
  }
})();

/* ---------------------------------------------------------
   Graceful image fallbacks
   Until real photos/screenshots are added to /images, hide
   the broken <img> and let the placeholder beneath show through.
--------------------------------------------------------- */
function handleImageFallback(img) {
  img.addEventListener('error', () => {
    img.style.display = 'none';
  }, { once: true });
}

document.querySelectorAll('.pcard__img, .feature-project__img, .about__photo-img').forEach(handleImageFallback);
