/**
 * Portfolio — script.js
 * Vanilla JavaScript interactions:
 *  1. Navbar: scroll state + hamburger menu toggle
 *  2. Active nav link on scroll (Intersection Observer)
 *  3. Project filter tabs
 *  4. Scroll-reveal animations
 *  5. Contact form validation
 *  6. Back-to-top button
 *  7. Smooth close of mobile menu on link click
 */

(function () {
  'use strict';

  /* ============================================================
     1. NAVBAR — SCROLL STATE
     ============================================================ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load

  /* ============================================================
     2. HAMBURGER MENU TOGGLE
     ============================================================ */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function openMenu() {
    hamburger.classList.add('navbar__hamburger--open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('navbar__mobile--open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeMenu() {
    hamburger.classList.remove('navbar__hamburger--open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('navbar__mobile--open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.contains('navbar__hamburger--open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when a mobile nav link is clicked
  const mobileLinks = mobileMenu.querySelectorAll('.navbar__mobile-link, .navbar__mobile-cta');
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (
      mobileMenu.classList.contains('navbar__mobile--open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ============================================================
     3. ACTIVE NAV LINK ON SCROLL
     ============================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.navbar__link');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('navbar__link--active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('navbar__link--active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ============================================================
     4. PROJECT FILTER TABS
     ============================================================ */
  const filterBtns   = document.querySelectorAll('.work__filter');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Update active state
      filterBtns.forEach(function (b) {
        b.classList.remove('work__filter--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('work__filter--active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(function (card) {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.classList.remove('project-card--hidden');
          // Animate in
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('project-card--hidden');
        }
      });
    });
  });

  /* ============================================================
     5. SCROLL-REVEAL ANIMATIONS
     ============================================================ */
  // Add reveal class to elements we want to animate
  const revealTargets = [
    '.hero__content',
    '.hero__visual',
    '.about__image-wrap',
    '.about__content',
    '.services__header',
    '.service-card',
    '.work__header',
    '.work__filters',
    '.project-card',
    '.testimonials__header',
    '.testimonial-card',
    '.contact__info',
    '.contact__form-wrap',
  ];

  revealTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.classList.add('reveal');
      // Stagger delay for grid items
      if (i > 0 && i <= 5) {
        el.classList.add('reveal--delay-' + i);
      }
    });
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ============================================================
     6. CONTACT FORM VALIDATION
     ============================================================ */
  const contactForm  = document.getElementById('contact-form');
  const formSuccess  = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;

      // Name
      const nameInput = document.getElementById('name');
      const nameError = document.getElementById('name-error');
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your name.';
        nameInput.focus();
        isValid = false;
      } else {
        nameError.textContent = '';
      }

      // Email
      const emailInput = document.getElementById('email');
      const emailError = document.getElementById('email-error');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        emailError.textContent = 'Please enter your email address.';
        if (isValid) emailInput.focus();
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        if (isValid) emailInput.focus();
        isValid = false;
      } else {
        emailError.textContent = '';
      }

      // Message
      const messageInput = document.getElementById('message');
      const messageError = document.getElementById('message-error');
      if (!messageInput.value.trim()) {
        messageError.textContent = 'Please enter your message.';
        if (isValid) messageInput.focus();
        isValid = false;
      } else {
        messageError.textContent = '';
      }

      if (!isValid) return;

      // Simulate form submission
      const submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(function () {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <svg class="btn__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        formSuccess.hidden = false;

        // Hide success message after 5 seconds
        setTimeout(function () {
          formSuccess.hidden = true;
        }, 5000);
      }, 1200);
    });

    // Clear errors on input
    contactForm.querySelectorAll('.form-input').forEach(function (input) {
      input.addEventListener('input', function () {
        const errorEl = document.getElementById(input.id + '-error');
        if (errorEl) errorEl.textContent = '';
      });
    });
  }

  /* ============================================================
     7. BACK-TO-TOP BUTTON
     ============================================================ */
  const backToTop = document.getElementById('back-to-top');

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('back-to-top--visible');
    } else {
      backToTop.classList.remove('back-to-top--visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     8. INJECT FADE-IN KEYFRAME (for filter animation)
     ============================================================ */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

})();
