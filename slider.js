// slider.js
let current = 0;
let total = 1;
const wrapperSelector = '#slides';
let problemAnimationsInit = null;
let metricAnimationsInit = null;

export function initSlider(slidesCount){
  total = slidesCount;
  current = 0;
  const left = document.getElementById('nav-left');
  const right = document.getElementById('nav-right');
  left.onclick = ()=> goToSlide(current-1);
  right.onclick = ()=> goToSlide(current+1);

  // keyboard
  window.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowRight') goToSlide(current+1);
    if(e.key === 'ArrowLeft') goToSlide(current-1);
  });

  // touch swipe
  let startX = 0;
  document.addEventListener('touchstart', e => startX = e.touches[0].clientX);
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if(dx < -60) goToSlide(current+1);
    if(dx > 60) goToSlide(current-1);
  });
}

export function goToSlide(n){
  if(n < 0) n = 0;
  if(n >= total) n = total - 1;
  
  // Remove animate class from previous slide
  const prevSlide = document.querySelectorAll('.slide')[current];
  if(prevSlide) {
    const prevAnimatedElements = prevSlide.querySelectorAll('.fade-in, .slide-in-left, .slide-in-up, .slide-in-right, .capability-item, .chart-bar-item, .scenario-item');
    prevAnimatedElements.forEach(el => el.classList.remove('animate'));
  }
  
  current = n;
  const wrapper = document.querySelector(wrapperSelector);
  wrapper.style.transform = `translateX(-${current * 100}vw)`;
  
  // Trigger animations on current slide
  setTimeout(() => {
    const currentSlide = document.querySelectorAll('.slide')[current];
    if(currentSlide) {
      const animatedElements = currentSlide.querySelectorAll('.fade-in, .slide-in-left, .slide-in-up, .slide-in-right, .capability-item, .chart-bar-item, .scenario-item');
      animatedElements.forEach((el, index) => {
        const delay = parseFloat(el.style.animationDelay) * 1000 || index * 50;
        setTimeout(() => {
          el.classList.add('animate');
        }, delay);
      });
    }
    
    // Trigger problem animations if on problem slide
    // Note: problem slide index depends on slides array order
    if(problemAnimationsInit) {
      const problemSlideIndex = 2; // Adjust based on your slides array
      if(n === problemSlideIndex) {
        setTimeout(() => {
          problemAnimationsInit();
        }, 300);
      }
    }
    
    // Trigger metric animations if on unit economics slide
    if(metricAnimationsInit) {
      const unitEconomicsSlideIndex = 6; // unitEconomics is at index 6 in slides array
      if(n === unitEconomicsSlideIndex) {
        setTimeout(() => {
          metricAnimationsInit();
        }, 300);
      }
    }
  }, 100);
}

export function setProblemAnimationsInit(fn) {
  problemAnimationsInit = fn;
}

export function setMetricAnimationsInit(fn) {
  metricAnimationsInit = fn;
}
