// ================= THEME TOGGLE (Dark/Light Mode) =================
(function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
  
  function updateThemeIcon(theme) {
    if (themeIcon) {
      // Use proper icon classes with fallback
      if (theme === 'dark') {
        themeIcon.className = 'ri-moon-line';
        themeIcon.setAttribute('aria-label', 'Switch to light mode');
      } else {
        themeIcon.className = 'ri-sun-line';
        themeIcon.setAttribute('aria-label', 'Switch to dark mode');
      }
    }
  }
  
  // Ensure icon loads properly
  if (themeIcon && !themeIcon.textContent) {
    const iconSpan = document.createElement('span');
    iconSpan.style.display = 'none';
    themeIcon.appendChild(iconSpan);
  }
})();

// ================= SMOOTH SCROLLING =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerHeight = document.querySelector('.site-header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      const navMenu = document.getElementById('navMenu');
      const navToggle = document.getElementById('navToggle');
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      }
    }
  });
});

// ================= HEADER SCROLL EFFECT =================
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
})();

// ================= MOBILE NAVIGATION TOGGLE =================
(function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
})();

// ================= SCROLL REVEAL ANIMATIONS =================
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  if (!reveals.length) return;
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });
})();

// ================= BACK TO TOP BUTTON =================
(function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) return;
  
  // Ensure icon is present
  if (!backToTopBtn.querySelector('i')) {
    const icon = document.createElement('i');
    icon.className = 'ri-arrow-up-line';
    backToTopBtn.appendChild(icon);
  }
  
  function handleScroll() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initial state
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();

// ================= READ MORE FUNCTIONALITY =================
(function initReadMore() {
  // About Biography
  const readMoreBtn = document.getElementById('readMoreBtn');
  const biographyFull = document.getElementById('biographyFull');
  
  if (readMoreBtn && biographyFull) {
    readMoreBtn.addEventListener('click', () => {
      const isExpanded = biographyFull.classList.toggle('expanded');
      readMoreBtn.classList.toggle('expanded');
      readMoreBtn.querySelector('span').textContent = isExpanded ? 'Read Less' : 'Read More';
    });
  }
  
  // Vision Section
  const readVisionBtn = document.getElementById('readVisionBtn');
  const visionFull = document.getElementById('visionFull');
  
  if (readVisionBtn && visionFull) {
    readVisionBtn.addEventListener('click', () => {
      const isExpanded = visionFull.classList.toggle('expanded');
      readVisionBtn.classList.toggle('expanded');
      readVisionBtn.querySelector('span').textContent = isExpanded ? 'Read Less' : 'Read More';
    });
  }
  
  // Mission Section
  const readMissionBtn = document.getElementById('readMissionBtn');
  const missionFull = document.getElementById('missionFull');
  
  if (readMissionBtn && missionFull) {
    readMissionBtn.addEventListener('click', () => {
      const isExpanded = missionFull.classList.toggle('expanded');
      readMissionBtn.classList.toggle('expanded');
      readMissionBtn.querySelector('span').textContent = isExpanded ? 'Read Less' : 'Read More';
    });
  }
  
  // Founder's Message
  const readFounderBtn = document.getElementById('readFounderBtn');
  const founderMessageFull = document.getElementById('founderMessageFull');
  
  if (readFounderBtn && founderMessageFull) {
    readFounderBtn.addEventListener('click', () => {
      const isExpanded = founderMessageFull.classList.toggle('expanded');
      readFounderBtn.classList.toggle('expanded');
      readFounderBtn.querySelector('span').textContent = isExpanded ? 'Read Less' : 'Read More';
    });
  }
})();

// ================= MEDIA CAROUSEL =================
(function initMediaCarousel() {
  const carousel = document.getElementById('mediaCarousel');
  const prevBtn = document.getElementById('mediaPrev');
  const nextBtn = document.getElementById('mediaNext');
  const indicatorsContainer = document.getElementById('mediaIndicators');
  
  if (!carousel) return;
  
  const slides = carousel.querySelectorAll('.media-slide');
  let currentSlide = 0;
  let autoplayInterval;
  
  // Create indicators
  if (indicatorsContainer) {
    slides.forEach((_, index) => {
      const indicator = document.createElement('div');
      indicator.className = 'carousel-indicator';
      if (index === 0) indicator.classList.add('active');
      indicator.addEventListener('click', () => goToSlide(index));
      indicatorsContainer.appendChild(indicator);
    });
  }
  
  const indicators = indicatorsContainer ? indicatorsContainer.querySelectorAll('.carousel-indicator') : [];
  
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
  }
  
  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }
  
  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }
  
  function goToSlide(index) {
    showSlide(index);
    resetAutoplay();
  }
  
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
    }
  }
  
  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }
  
  // Touch/swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  carousel.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      resetAutoplay();
    }
  }
  
  // Pause autoplay on hover
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  
  // Initialize
  showSlide(0);
  startAutoplay();
})();

// ================= GALLERY IMAGE SLIDER =================
(function initGallerySlider() {
  const slider = document.getElementById('gallerySlider');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const indicatorsContainer = document.getElementById('galleryIndicators');
  
  if (!slider) return;
  
  const slides = slider.querySelectorAll('.gallery-slide');
  let currentSlide = 0;
  let autoplayInterval;
  
  // Create indicators
  if (indicatorsContainer) {
    slides.forEach((_, index) => {
      const indicator = document.createElement('div');
      indicator.className = 'gallery-indicator';
      if (index === 0) indicator.classList.add('active');
      indicator.addEventListener('click', () => goToSlide(index));
      indicatorsContainer.appendChild(indicator);
    });
  }
  
  const indicators = indicatorsContainer ? indicatorsContainer.querySelectorAll('.gallery-indicator') : [];
  
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });
    
    currentSlide = index;
  }
  
  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }
  
  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }
  
  function goToSlide(index) {
    showSlide(index);
    resetAutoplay();
  }
  
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 2500);
  }
  
  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
    }
  }
  
  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }
  
  // Touch/swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  });
  
  slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoplay();
  });
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }
  
  // Pause autoplay on hover (desktop)
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoplay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoplay();
    }
  });
  
  // Initialize
  showSlide(0);
  startAutoplay();
})();

// ================= CSR SHOW MORE FUNCTIONALITY =================
(function initCSRShowMore() {
  const showMoreBtn = document.getElementById('showMoreCSR');
  const csrGrid = document.getElementById('csrGrid');
  
  if (!showMoreBtn || !csrGrid) return;
  
  // Additional CSR cards data (you can add more items here)
  const additionalCSRCards = [
    {
      image: 'photo1.jpg',
      title: 'Medical Education Programs',
      description: 'Supporting medical students and young professionals through scholarships, training programs, and mentorship opportunities.'
    },
    {
      image: 'photo1.jpg',
      title: 'Rural Healthcare Outreach',
      description: 'Extending healthcare services to remote and underserved rural communities through mobile clinics and telemedicine.'
    },
    {
      image: 'photo1.jpg',
      title: 'Disaster Relief Support',
      description: 'Providing emergency medical assistance and supplies during natural disasters and emergencies.'
    },
    {
      image: 'photo1.jpg',
      title: 'Health Awareness Campaigns',
      description: 'Organizing nationwide campaigns to raise awareness about preventive healthcare, vaccination, and healthy living.'
    }
  ];
  
  let cardsShown = 4; // Initial number of cards shown
  
  showMoreBtn.addEventListener('click', () => {
    if (cardsShown >= additionalCSRCards.length + 4) {
      // All cards shown, hide them
      const cardsToHide = csrGrid.querySelectorAll('.csr-card:nth-child(n+5)');
      cardsToHide.forEach(card => {
        card.style.display = 'none';
      });
      cardsShown = 4;
      showMoreBtn.querySelector('span').textContent = 'Show More';
      showMoreBtn.querySelector('i').className = 'ri-add-line';
    } else {
      // Show more cards
      const startIndex = cardsShown - 4;
      const endIndex = Math.min(startIndex + 4, additionalCSRCards.length);
      
      for (let i = startIndex; i < endIndex; i++) {
        const cardData = additionalCSRCards[i];
        const card = document.createElement('div');
        card.className = 'csr-card reveal';
        card.innerHTML = `
          <div class="csr-image">
            <img src="${cardData.image}" alt="${cardData.title}">
          </div>
          <div class="csr-content">
            <h3>${cardData.title}</h3>
            <p>${cardData.description}</p>
          </div>
        `;
        csrGrid.appendChild(card);
        
        // Trigger reveal animation
        setTimeout(() => {
          card.classList.add('in-view');
        }, 100);
      }
      
      cardsShown += (endIndex - startIndex);
      
      if (cardsShown >= additionalCSRCards.length + 4) {
        showMoreBtn.querySelector('span').textContent = 'Show Less';
        showMoreBtn.querySelector('i').className = 'ri-subtract-line';
      }
    }
  });
})();

// ================= PERFORMANCE OPTIMIZATION =================
// Lazy load images
(function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
})();

// ================= ENSURE ICONS LOAD PROPERLY =================
(function ensureIconsLoad() {
  // Check if RemixIcon is loaded, if not, try alternative CDN
  setTimeout(() => {
    const testIcon = document.createElement('i');
    testIcon.className = 'ri-check-line';
    testIcon.style.position = 'absolute';
    testIcon.style.visibility = 'hidden';
    document.body.appendChild(testIcon);
    
    const computedStyle = window.getComputedStyle(testIcon, ':before');
    const content = computedStyle.getPropertyValue('content');
    
    if (!content || content === 'none' || content === '') {
      // Icons not loading, add fallback
      console.warn('RemixIcon may not be loading properly. Using fallback.');
      const fallbackLink = document.createElement('link');
      fallbackLink.rel = 'stylesheet';
      fallbackLink.href = 'https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css';
      document.head.appendChild(fallbackLink);
    }
    
    document.body.removeChild(testIcon);
  }, 1000);
})();

// ================= INITIALIZE ON DOM LOAD =================
document.addEventListener('DOMContentLoaded', () => {
  // All initialization functions are called automatically via IIFEs above
  
  // Add stagger delay to grid items
  const businessCards = document.querySelectorAll('.business-card.reveal');
  businessCards.forEach((card, index) => {
    card.style.setProperty('--index', index);
  });
  
  const csrCards = document.querySelectorAll('.csr-card.reveal');
  csrCards.forEach((card, index) => {
    card.style.setProperty('--index', index);
  });
  
  console.log('Portfolio website initialized successfully');
});

