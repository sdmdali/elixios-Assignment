/* ──────────────────────────────────────────────
   Elixios Labs — script.js
   Handles: scroll reveals, nav toggle, stat counters, smooth interactions
────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. NAV MENU TOGGLE ───────────────────
  const menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
    });
  }

  // ─── 2. SCROLL REVEAL ─────────────────────
  const revealTargets = [
    '.featured-card',
    '.program-section',
    '.agenda-item',
    '.mentor-card',
    '.program-card',
    '.stats-bar-item',
    '.detail-row',
    '.agenda-week-label',
  ];

  // Add reveal class to all target elements
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ─── 3. ANIMATED STAT COUNTERS ─────────────
  function animateCounter(el, target, suffix = '') {
    const duration = 1600;
    const startTime = performance.now();
    const start = 0;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (target - start) * eased);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const statNums = document.querySelectorAll('.stats-num');
  const statsBarObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const rawText = el.textContent.trim();
          const hasSuffix = rawText.endsWith('+');
          const numericVal = parseInt(rawText.replace('+', ''), 10);
          animateCounter(el, numericVal, hasSuffix ? '+' : '');
          statsBarObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(el => statsBarObserver.observe(el));

  // ─── 4. NAVBAR SCROLL SHADOW ───────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }, { passive: true });

  // ─── 5. HERO CIRCLES PARALLAX ──────────────
  const ctaGrid = document.querySelector('.hero-cta-grid');
  window.addEventListener('scroll', () => {
    if (!ctaGrid) return;
    const scrollY = window.scrollY;
    ctaGrid.style.transform = `translateY(${scrollY * 0.12}px)`;
  }, { passive: true });

  // ─── 6. AGENDA ITEM HOVER HIGHLIGHT ────────
  document.querySelectorAll('.agenda-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.paddingLeft = '16px';
      item.style.borderLeft = '3px solid #1db954';
      item.style.transition = 'all 0.2s ease';
    });
    item.addEventListener('mouseleave', () => {
      item.style.paddingLeft = '';
      item.style.borderLeft = '';
    });
  });

  // ─── 7. STAGGERED AGENDA REVEAL ────────────
  const agendaItems = document.querySelectorAll('.agenda-item');
  const agendaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          agendaObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  agendaItems.forEach(item => {
    // Only apply if not already made visible by general reveal
    if (!item.classList.contains('visible')) {
      agendaObserver.observe(item);
    }
  });

  // ─── 8. CTA CIRCLE — PULSE ANIMATION ───────
  const purpleCircle = document.querySelector('.purple-circle');
  if (purpleCircle) {
    setInterval(() => {
      purpleCircle.style.transform = 'scale(1.06)';
      setTimeout(() => {
        purpleCircle.style.transform = 'scale(1)';
      }, 400);
    }, 2800);
    purpleCircle.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
  }

  // ─── 9. SMOOTH ANCHOR SCROLL ───────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── 10. EXPERIMENT TEXT GLITCH EFFECT ─────
  const experimentText = document.querySelector('.experiment-text');
  if (experimentText) {
    const originalText = experimentText.innerHTML;
    experimentText.addEventListener('mouseenter', () => {
      experimentText.style.letterSpacing = '-0.01em';
      experimentText.style.transition = 'letter-spacing 0.4s ease';
    });
    experimentText.addEventListener('mouseleave', () => {
      experimentText.style.letterSpacing = '-0.03em';
    });
  }

  // ─── 11. PROGRAM CARD — TILT EFFECT ────────
  document.querySelectorAll('.program-card, .featured-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease';
    });
  });

});
