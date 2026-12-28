const previousPromotionButton = document.querySelector('.carousel__button--previous');
const nextPromotionButton = document.querySelector('.carousel__button--next');
const slides = document.querySelectorAll('.carousel__slide');
const indicators = document.querySelectorAll('.carousel__indicator');
const lastSlideIndex = slides.length - 1;
let currentSlideIndex = 0;

previousPromotionButton.addEventListener('click', () => {
  const previousIndex = currentSlideIndex === 0 ? lastSlideIndex : currentSlideIndex - 1;
  showSlide(previousIndex);
});

nextPromotionButton.addEventListener('click', () => {
  const nextIndex = currentSlideIndex === lastSlideIndex ? 0 : currentSlideIndex + 1;
  showSlide(nextIndex);
});

indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    showSlide(index);
  });
});

function showSlide(index) {
  removeClass(slides, currentSlideIndex, 'carousel__slide--active');
  removeClass(indicators, currentSlideIndex, 'carousel__indicator--active');
  indicators[currentSlideIndex].removeAttribute('aria-current');

  currentSlideIndex = index;

  addClass(slides, currentSlideIndex, 'carousel__slide--active');
  addClass(indicators, currentSlideIndex, 'carousel__indicator--active');
  indicators[currentSlideIndex].setAttribute('aria-current', 'true');
}

function removeClass(element, currentSlideIndex, className) {
  element[currentSlideIndex].classList.remove(className);
}

function addClass(element, currentSlideIndex, className) {
  element[currentSlideIndex].classList.add(className);
}
