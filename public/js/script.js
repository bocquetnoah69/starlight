/* ==============================================
   KyzoDev Portfolio — JavaScript
   Interactivity, animations, and form handling
   ============================================== */

(function () {
  'use strict';

  /* --- Loader --- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    if (loader) {
      document.body.classList.remove('loading');
      loader.classList.add('hidden');
    }
  });
  document.body.classList.add('loading');

  /* --- Theme Management --- */
  var themeToggle = document.getElementById('themeToggle');
  var root = document.documentElement;

  function getPreferredTheme() {
    var saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    document.querySelector('meta[name="theme-color"]').setAttribute(
      'content',
      theme === 'dark' ? '#0a0a0f' : '#f8f9fc'
    );
  }

  setTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  /* --- Navigation --- */
  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  var navLinks = document.querySelectorAll('.nav-link');

  // Sticky nav on scroll
  var lastScroll = 0;
  window.addEventListener('scroll', function () {
    var currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isActive = navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isActive);
      document.body.style.overflow = isActive ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll (scroll spy)
  var sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    var scrollY = window.pageYOffset + 100;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.nav-link[href="#' + id + '"]');
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* --- Typing Animation --- */
  var typedEl = document.getElementById('typedText');
  var words = [
    'Développeur Full Stack',
    'Créateur d\'Expériences Web',
    'Passionné de Code',
    'Designer d\'Interfaces'
  ];
  var wordIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typeSpeed = 80;

  function typeEffect() {
    if (!typedEl) return;
    var currentWord = words[wordIndex];
    if (isDeleting) {
      typedEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typedEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }
  setTimeout(typeEffect, 1000);

  /* --- Counter Animation --- */
  function animateCounters() {
    var counters = document.querySelectorAll('[data-count]');
    counters.forEach(function (counter) {
      if (counter.dataset.animated) return;
      var target = parseInt(counter.dataset.count, 10);
      var duration = 2000;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = target;
        }
      }

      counter.dataset.animated = 'true';
      requestAnimationFrame(step);
    });
  }

  /* --- Scroll Reveal (Intersection Observer) --- */
  var animatedElements = document.querySelectorAll('[data-animate]');
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* --- Skill Bar Animation --- */
  var skillBars = document.querySelectorAll('.skill-progress');
  var skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var progress = entry.target.dataset.progress;
        entry.target.style.setProperty('--progress', progress);
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
  });

  /* --- Counter Observer --- */
  var statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(statsSection);
  }

  /* --- Project Filtering --- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      // Filter projects
      projectCards.forEach(function (card) {
        var category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden-card');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });

  /* --- Form Validation & Submission --- */
  var contactForm = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var formStatus = document.getElementById('formStatus');

  function validateField(input) {
    var name = input.name;
    var value = input.value.trim();
    var errorEl = document.getElementById(name + 'Error');

    if (!value) {
      input.classList.add('error');
      if (errorEl) errorEl.textContent = 'Ce champ est requis';
      return false;
    }

    if (name === 'email') {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        input.classList.add('error');
        if (errorEl) errorEl.textContent = 'Veuillez entrer un email valide';
        return false;
      }
    }

    input.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  if (contactForm) {
    // Live validation
    contactForm.querySelectorAll('.form-input').forEach(function (input) {
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.classList.contains('error')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var inputs = contactForm.querySelectorAll('.form-input[required]');
      var isValid = true;
      inputs.forEach(function (input) {
        if (!validateField(input)) isValid = false;
      });

      if (!isValid) return;

      // Show loading state
      var btnText = submitBtn.querySelector('.btn-text');
      var btnLoading = submitBtn.querySelector('.btn-loading');
      btnText.style.display = 'none';
      btnLoading.style.display = 'inline-flex';
      submitBtn.disabled = true;

      // Submit via Netlify Forms (fetch)
      var formData = new FormData(contactForm);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
        .then(function (response) {
          if (response.ok) {
            formStatus.textContent = 'Message envoyé avec succès !';
            formStatus.className = 'form-status success';
            contactForm.reset();
          } else {
            throw new Error('Erreur serveur');
          }
        })
        .catch(function () {
          formStatus.textContent = 'Erreur lors de l\'envoi. Veuillez réessayer.';
          formStatus.className = 'form-status error';
        })
        .finally(function () {
          btnText.style.display = 'inline';
          btnLoading.style.display = 'none';
          submitBtn.disabled = false;
          setTimeout(function () {
            formStatus.textContent = '';
            formStatus.className = 'form-status';
          }, 5000);
        });
    });
  }

  /* --- Back to Top --- */
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Hero Particles --- */
  var particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (var i = 0; i < 30; i++) {
      var particle = document.createElement('div');
      particle.classList.add('particle');
      var size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
      particle.style.animationDelay = (Math.random() * 5) + 's';
      if (Math.random() > 0.5) {
        particle.style.background = '#f72585';
      }
      particlesContainer.appendChild(particle);
    }
  }

  /* --- Parallax Effect --- */
  var parallaxElements = document.querySelectorAll('[data-parallax]');
  if (parallaxElements.length > 0) {
    window.addEventListener('scroll', function () {
      var scrollY = window.pageYOffset;
      parallaxElements.forEach(function (el) {
        var speed = parseFloat(el.dataset.speed || 0.3);
        var offset = scrollY * speed;
        el.style.transform = 'translateY(' + offset + 'px)';
      });
    }, { passive: true });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10) || 72;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --- CSS Animation keyframe for filter --- */
  var style = document.createElement('style');
  style.textContent = '@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }';
  document.head.appendChild(style);

})();
