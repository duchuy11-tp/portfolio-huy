/* ══════════════════════════════════════════════
   NGUYỄN ĐỨC HUY — PORTFOLIO
   Premium Interactions & Animations
   ══════════════════════════════════════════════ */

(() => {
  'use strict';

  // ── Wait for DOM ──────────────────────────────
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initCursorGlow();
    initNavigation();
    initMobileMenu();
    initTypingEffect();
    initScrollReveals();
    initMagneticButtons();
    initCardTilt();
    initCountUp();
    initSmoothScroll();
    initParallaxOrbs();
  }

  // ══════════════════════════════════════════════
  // CURSOR GLOW
  // ══════════════════════════════════════════════
  function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow || matchMedia('(pointer: coarse)').matches) {
      if (glow) glow.style.display = 'none';
      return;
    }

    let mouseX = -500;
    let mouseY = -500;
    let glowX = -500;
    let glowY = -500;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }

  // ══════════════════════════════════════════════
  // NAVIGATION
  // ══════════════════════════════════════════════
  function initNavigation() {
    const nav = document.getElementById('main-nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 80) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ══════════════════════════════════════════════
  // MOBILE MENU
  // ══════════════════════════════════════════════
  function initMobileMenu() {
    const hamburger = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const links = mobileMenu.querySelectorAll('.mobile-menu__link');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ══════════════════════════════════════════════
  // TYPING EFFECT
  // ══════════════════════════════════════════════
  function initTypingEffect() {
    const element = document.getElementById('hero-typing');
    if (!element) return;

    const strings = [
      'Sinh viên Thương mại điện tử',
      'Host Livestream Chuyên nghiệp',
      'E-commerce Strategist',
      'Data-driven Marketer'
    ];

    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
      const currentString = strings[stringIndex];

      if (isDeleting) {
        element.textContent = currentString.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        element.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80 + Math.random() * 40;
      }

      if (!isDeleting && charIndex === currentString.length) {
        typeSpeed = 2500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        typeSpeed = 400;
      }

      setTimeout(type, typeSpeed);
    }

    // Start after a brief delay
    setTimeout(type, 1200);
  }

  // ══════════════════════════════════════════════
  // SCROLL REVEAL (GSAP + ScrollTrigger)
  // ══════════════════════════════════════════════
  function initScrollReveals() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // Fallback: simple IntersectionObserver
      initFallbackReveals();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Hero elements — staggered entrance
    const heroElements = document.querySelectorAll('.hero [data-reveal]');
    heroElements.forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.3 + i * 0.15,
          ease: 'expo.out'
        }
      );
    });

    // Hero name — letter reveal
    const nameLines = document.querySelectorAll('.hero__name-line');
    nameLines.forEach((line, i) => {
      gsap.fromTo(line,
        { opacity: 0, y: 80, skewY: 3 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1.2,
          delay: 0.2 + i * 0.12,
          ease: 'expo.out'
        }
      );
    });

    // Scroll-triggered sections
    const sectionReveals = document.querySelectorAll('.section [data-reveal]');
    sectionReveals.forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'top 50%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Expertise cards — staggered
    const expertiseCards = document.querySelectorAll('.expertise__grid .glass-card');
    expertiseCards.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: i * 0.12,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Achievement items — staggered slide
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, x: -30, y: 20 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.7,
          delay: i * 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Timeline line animation
    const timelineLines = document.querySelectorAll('.timeline__line');
    timelineLines.forEach(line => {
      gsap.fromTo(line,
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Contact section — special entrance
    const contactInner = document.querySelector('.contact__inner');
    if (contactInner) {
      gsap.fromTo(contactInner,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: contactInner,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  }

  function initFallbackReveals() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(el => {
      observer.observe(el);
    });
  }

  // ══════════════════════════════════════════════
  // MAGNETIC BUTTONS
  // ══════════════════════════════════════════════
  function initMagneticButtons() {
    if (matchMedia('(pointer: coarse)').matches) return;

    const magnetics = document.querySelectorAll('.magnetic');

    magnetics.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;

        const text = btn.querySelector('.btn__text');
        if (text) {
          text.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px)`;
        }
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        const text = btn.querySelector('.btn__text');
        if (text) text.style.transform = '';
      });
    });
  }

  // ══════════════════════════════════════════════
  // CARD TILT
  // ══════════════════════════════════════════════
  function initCardTilt() {
    if (matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const tiltX = (y - 0.5) * -6;
        const tiltY = (x - 0.5) * 6;

        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => {
          card.style.transition = '';
        }, 600);
      });
    });
  }

  // ══════════════════════════════════════════════
  // COUNT UP ANIMATION
  // ══════════════════════════════════════════════
  function initCountUp() {
    const counters = document.querySelectorAll('.revenue-num');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCount(element) {
    const target = parseInt(element.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  // ══════════════════════════════════════════════
  // SMOOTH SCROLL
  // ══════════════════════════════════════════════
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;

        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({
          top,
          behavior: 'smooth'
        });
      });
    });
  }

  // ══════════════════════════════════════════════
  // PARALLAX ORBS
  // ══════════════════════════════════════════════
  function initParallaxOrbs() {
    if (matchMedia('(pointer: coarse)').matches) return;

    const orbs = document.querySelectorAll('.bg-orb');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 0.03;
        orb.style.transform += '';
        gsap && gsap.to(orb, {
          y: scrollY * speed,
          duration: 0.5,
          ease: 'none',
          overwrite: 'auto'
        });
      });
    }, { passive: true });
  }

})();
