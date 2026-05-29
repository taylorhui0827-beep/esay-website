const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const button = item.querySelector('button');
  button.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.12 });
reveals.forEach((el) => observer.observe(el));


const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('#navMenu');
if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕ 關閉' : '☰ 目錄';
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰ 目錄';
    });
  });
}


// Review carousel with arrows, dots and mobile swipe
const reviewTrack = document.querySelector('.review-track');
const reviewSlides = Array.from(document.querySelectorAll('.review-slide'));
const reviewDots = Array.from(document.querySelectorAll('.review-dot'));
const reviewPrev = document.querySelector('.review-prev');
const reviewNext = document.querySelector('.review-next');
let reviewIndex = 0;
let reviewStartX = 0;
let reviewEndX = 0;

function updateReviewCarousel(index) {
  if (!reviewTrack || reviewSlides.length === 0) return;
  reviewIndex = (index + reviewSlides.length) % reviewSlides.length;
  reviewTrack.style.transform = `translateX(-${reviewIndex * 100}%)`;
  reviewSlides.forEach((slide, i) => slide.classList.toggle('active', i === reviewIndex));
  reviewDots.forEach((dot, i) => dot.classList.toggle('active', i === reviewIndex));
}

if (reviewTrack && reviewSlides.length > 0) {
  reviewPrev?.addEventListener('click', () => updateReviewCarousel(reviewIndex - 1));
  reviewNext?.addEventListener('click', () => updateReviewCarousel(reviewIndex + 1));
  reviewDots.forEach((dot, i) => {
    dot.addEventListener('click', () => updateReviewCarousel(i));
  });

  reviewTrack.addEventListener('touchstart', (event) => {
    reviewStartX = event.touches[0].clientX;
  }, { passive: true });

  reviewTrack.addEventListener('touchend', (event) => {
    reviewEndX = event.changedTouches[0].clientX;
    const distance = reviewStartX - reviewEndX;
    if (Math.abs(distance) > 45) {
      updateReviewCarousel(distance > 0 ? reviewIndex + 1 : reviewIndex - 1);
    }
  }, { passive: true });

  updateReviewCarousel(0);
}
