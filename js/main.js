/**
 * Main Application Logic
 * - Preloader with smooth 0→100% counter
 * - Desktop custom cursor (dot + lerped glowing ring)
 * - Hero 3D interactive tilt portrait card
 * - Typing role cycler ("Graphic Designer", "Video Editor", "Thumbnail Artist")
 * - Sticky glass navbar with active section highlight & mobile hamburger
 * - Certificate modal integration
 * - Contact mailto form handler with toast feedback
 * - Scroll reveal animations
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.PORTFOLIO_CONFIG || {};

  // 1. PRELOADER COUNTER
  const preloader = document.getElementById('preloader');
  const preloaderPercent = document.getElementById('preloader-percent');
  const preloaderBar = document.getElementById('preloader-bar');

  if (preloader && preloaderPercent) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        preloaderPercent.textContent = '100%';
        if (preloaderBar) preloaderBar.style.width = '100%';

        setTimeout(() => {
          preloader.classList.add('preloader-fade-out');
          document.body.classList.add('loaded');
          setTimeout(() => {
            preloader.remove();
          }, 600);
        }, 300);
      } else {
        preloaderPercent.textContent = `${progress}%`;
        if (preloaderBar) preloaderBar.style.width = `${progress}%`;
      }
    }, 40);
  }

  // 2. CUSTOM CURSOR (Desktop only)
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (isFinePointer && cursorDot && cursorRing) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    }, { passive: true });

    // Smooth lerp loop for the trailing ring
    function cursorLoop() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(cursorLoop);
    }
    cursorLoop();

    // Hover expand states for interactive elements
    const interactiveSelectors = 'a, button, [role="button"], input, textarea, select, .tilt-element, .orbit-chip, .video-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelectors)) {
        cursorRing.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelectors)) {
        cursorRing.classList.remove('cursor-hover');
      }
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  // 3. HERO TYPING ROLE CYCLER
  const typingRoleEl = document.getElementById('hero-typing-role');
  if (typingRoleEl) {
    const roles = (config.personal && config.personal.roleCycle) || [
      'Graphic Designer',
      'Video Editor',
      'Thumbnail Artist'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeRole() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingRoleEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingRoleEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 110;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before typing next
      }

      setTimeout(typeRole, typingSpeed);
    }

    setTimeout(typeRole, 800);
  }

  // 4. HERO 3D PORTRAIT CARD TILT
  const portraitCard = document.getElementById('hero-portrait-card');
  if (portraitCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cardInner = portraitCard.querySelector('.portrait-card-inner');

    portraitCard.addEventListener('mousemove', (e) => {
      const rect = portraitCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotX = ((y - centerY) / centerY) * -16;
      const rotY = ((x - centerX) / centerX) * 16;

      if (cardInner) {
        cardInner.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(12px) scale3d(1.02, 1.02, 1.02)`;
      }
    });

    portraitCard.addEventListener('mouseleave', () => {
      if (cardInner) {
        cardInner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)';
      }
    });
  }

  // 5. STICKY GLASS NAVBAR & ACTIVE HIGHLIGHT
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
      }
    }

    // Active link highlighting
    let currentSectionId = '';
    const scrollPos = window.scrollY + 180;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });

    // Back to top button visibility
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });

  // Mobile hamburger menu
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.classList.toggle('mobile-menu-open');
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.classList.remove('mobile-menu-open');
      });
    });
  }

  // 6. CERTIFICATE BUTTON TRIGGER
  const certBtn = document.getElementById('btn-view-certificate');
  if (certBtn) {
    certBtn.addEventListener('click', () => {
      const certPath = certBtn.dataset.certPath || 'assets/certificate.jpg';
      if (typeof window.openCertificateModal === 'function') {
        window.openCertificateModal(certPath);
      }
    });
  }

  // 7. CONTACT FORM (MAILTO INTEGRATION)
  const contactForm = document.getElementById('contact-form');
  const contactToast = document.getElementById('contact-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const categorySelect = document.getElementById('contact-category');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const category = categorySelect ? categorySelect.value : 'General Inquiry';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !message) {
        showToast('Please fill in your name and project details.');
        return;
      }

      const recipient = (config.personal && config.personal.email) || 'ajit38323@gmail.com';
      const subject = encodeURIComponent(`Portfolio Inquiry: ${category} — ${name}`);
      const body = encodeURIComponent(
        `Hi Ajit,\n\n${message}\n\n---\nSender Name: ${name}\nSender Email: ${email || 'Not provided'}\nCategory: ${category}`
      );

      // Open mail client
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      showToast('Opening your email client to send message...');
      contactForm.reset();
    });
  }

  function showToast(msg) {
    if (!contactToast) return;
    contactToast.textContent = msg;
    contactToast.classList.add('show');
    setTimeout(() => {
      contactToast.classList.remove('show');
    }, 4500);
  }

  // 8. BACK TO TOP SMOOTH SCROLL
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 9. SCROLL REVEAL OBSERVER
  if ('IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '50px 0px 0px 0px',
      threshold: 0.02
    });

    revealElements.forEach((el) => observer.observe(el));

    // Safety fallback: ensure all elements become visible after page load
    setTimeout(() => {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }, 1200);
  } else {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-revealed'));
  }

  // 10. SOCIAL LINKS VISIBILITY CHECK
  // Hide empty social links as required
  const socialLinksObj = (config && config.socialLinks) || {};
  document.querySelectorAll('[data-social-key]').forEach((btn) => {
    const key = btn.dataset.socialKey;
    const url = socialLinksObj[key];
    if (!url || url.trim() === '') {
      btn.style.display = 'none';
    } else {
      btn.href = url;
    }
  });
});
