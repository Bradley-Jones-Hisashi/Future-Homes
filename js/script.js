// ---------------------------
// SMOOTH SCROLL FOR #LINKS
// ---------------------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ---------------------------
// SCROLL REVEAL ANIMATION
// ---------------------------
const revealEls = document.querySelectorAll('.section, .card');

revealEls.forEach(el => {
  el.classList.add('reveal');
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealEls.forEach(el => observer.observe(el));

// ---------------------------
// CONTACT FORM HANDLING
// (works on both index.html and contact.html)
// ---------------------------
const contactForm = document.querySelector('.contact form');
if (contactForm) {
  const messageBox = document.querySelector('#form-message');

  contactForm.addEventListener('submit', event => {
    // If this form sends to the hidden iframe (contact.html)
    const hasIframeTarget =
      contactForm.getAttribute('target') === 'contact-target';

    // On pages WITHOUT the iframe target, prevent reload (index.html)
    if (!hasIframeTarget) {
      event.preventDefault();
    }

    const nameInput = contactForm.querySelector('input[name="name"]');
    const name = nameInput ? nameInput.value.trim() : '';

    if (messageBox) {
      messageBox.textContent = name
        ? `Thanks, ${name}! Your message has been received.`
        : 'Thanks! Your message has been received.';
      messageBox.classList.add('show');
    }

    contactForm.reset();
  });
}

// ---------------------------
// THEME TOGGLE (DARK / LIGHT)
// ---------------------------
const themeToggleBtn = document.querySelector('#theme-toggle');

if (themeToggleBtn) {
  // 1. Apply saved theme when page loads
  const savedTheme = localStorage.getItem('theme'); // "light" or "dark"

  if (savedTheme === 'light') {
    document.body.classList.add('theme-light');
    themeToggleBtn.textContent = '☀️';
  } else {
    // default is dark
    themeToggleBtn.textContent = '🌙';
  }

  // 2. Toggle on click
  themeToggleBtn.addEventListener('click', () => {
    const isNowLight = document.body.classList.toggle('theme-light');

    themeToggleBtn.textContent = isNowLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isNowLight ? 'light' : 'dark');
  });
}

// ---------------------------
// HERO SLIDESHOW (AUTO + ARROWS + DOTS + SWIPE)
// ---------------------------
const slider = document.querySelector('.hero-slider');
const slideElems = document.querySelectorAll('.hero-slider .slide');
const prevBtn = document.querySelector('.hero-arrow-left');
const nextBtn = document.querySelector('.hero-arrow-right');
const dotsContainer = document.querySelector('.hero-dots');

let currentSlideIndex = 0;
let sliderTimer = null;

if (slider && slideElems.length > 0) {
  // Create dots
  slideElems.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-dot');
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index, true));
    dotsContainer.appendChild(dot);
  });

  const dotElems = dotsContainer.querySelectorAll('.hero-dot');

  function updateSlides() {
    slideElems.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlideIndex);
    });
    dotElems.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlideIndex);
    });
  }

  function goToSlide(index, fromUser = false) {
    currentSlideIndex = (index + slideElems.length) % slideElems.length;
    updateSlides();

    if (fromUser) {
      resetSliderTimer();
    }
  }

  function nextSlide(fromUser = false) {
    goToSlide(currentSlideIndex + 1, fromUser);
  }

  function prevSlide(fromUser = false) {
    goToSlide(currentSlideIndex - 1, fromUser);
  }

  function startSliderTimer() {
    sliderTimer = setInterval(() => {
      nextSlide(false);
    }, 5000); // 5 seconds
  }

  function resetSliderTimer() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
    }
    startSliderTimer();
  }

  // Arrow events
  if (nextBtn) {
    nextBtn.addEventListener('click', () => nextSlide(true));
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => prevSlide(true));
  }

  // Swipe on mobile
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  });

  slider.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartX;

    if (Math.abs(diff) > 50) {
      if (diff < 0) {
        nextSlide(true); // swipe left = next
      } else {
        prevSlide(true); // swipe right = previous
      }
    }
  });

  // Start auto slide
  startSliderTimer();
}

// Scroll fade-in for elements with .scroll-fade
document.addEventListener('DOMContentLoaded', () => {
  const fadeEls = document.querySelectorAll('.scroll-fade');

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show them
    fadeEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => fadeObserver.observe(el));
});
