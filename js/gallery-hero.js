// gallery-hero.js
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dots .dot");
  const prevBtn = document.querySelector(".hero-prev");
  const nextBtn = document.querySelector(".hero-next");

  let currentSlide = 0;
  const totalSlides = slides.length;
  const intervalTime = 5000; // 5 seconds
  let slideTimer;

  function showSlide(index) {
    // wrap around
    if (index < 0) {
      index = totalSlides - 1;
    } else if (index >= totalSlides) {
      index = 0;
    }

    // remove active from all
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    // add active to current
    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    slideTimer = setInterval(nextSlide, intervalTime);
  }

  function resetTimer() {
    clearInterval(slideTimer);
    startAutoSlide();
  }

  // Button events
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide();
      resetTimer();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide();
      resetTimer();
    });
  }

  // Dot events
  dots.forEach(dot => {
    dot.addEventListener("click", function () {
      const slideIndex = parseInt(this.getAttribute("data-slide"), 10);
      showSlide(slideIndex);
      resetTimer();
    });
  });

  // Initial setup
  showSlide(currentSlide);
  startAutoSlide();
});
