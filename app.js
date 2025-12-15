// app.js
import { initSlider, goToSlide, setProblemAnimationsInit, setMetricAnimationsInit } from './slider.js';
import { initTyping } from './typing.js';
import { initProblemAnimations, initMetricAnimations } from './counter-animations.js';
import { initMonetizationConfigurator } from './monetization-configurator.js';

// импорт компонентов
import intro from './components/intro.js';
import market from './components/market.js';
import problem from './components/problem.js';
import solution from './components/solution.js';
import demo from './components/demo.js';
import competitors from './components/competitors.js';
import model from './components/model.js';
import unitEconomics from './components/unit-economics.js';
import monetization from './components/monetization.js';
import roadmap from './components/roadmap.js';
import team from './components/team.js';
import vision from './components/vision.js';

const THEME_STORAGE_KEY = 'airexa-theme';
const initialTheme = localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';

const slides = [
  intro,
  market,
  problem,
  solution,
  competitors,
  monetization,
  unitEconomics,
  model,
  demo,
  roadmap,
  team,
  vision
];

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('theme-light', isLight);
  document.documentElement.style.colorScheme = isLight ? 'light' : 'dark';
}

function createThemeToggle(currentTheme) {
  const toggle = document.createElement('label');
  toggle.className = 'theme-toggle';
  toggle.title = 'Переключить тему';
  toggle.innerHTML = `
    <input type="checkbox" aria-label="Переключить тему">
    <div class="toggle-track">
      <div class="toggle-icon">🌙</div>
      <div class="toggle-icon">☀️</div>
      <div class="toggle-thumb"></div>
    </div>
  `;

  const checkbox = toggle.querySelector('input');
  checkbox.checked = currentTheme === 'light';
  checkbox.addEventListener('change', () => {
    const nextTheme = checkbox.checked ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });

  return toggle;
}

function createSlidesContainer() {
  const wrapper = document.createElement('div');
  wrapper.id = 'slides';
  slides.forEach((comp, idx) => {
    const slideEl = document.createElement('section');
    slideEl.className = 'slide';
    slideEl.innerHTML = `<div class="container-card">${comp()}</div>`;
    wrapper.appendChild(slideEl);
  });
  return wrapper;
}

function render() {
  applyTheme(initialTheme);
  const app = document.getElementById('app');
  app.innerHTML = '';
  const slidesContainer = createSlidesContainer();
  app.appendChild(slidesContainer);

  // nav
  const left = document.createElement('div'); left.id = 'nav-left'; left.className = 'nav-arrow'; left.innerText = '❮';
  const right = document.createElement('div'); right.id = 'nav-right'; right.className = 'nav-arrow'; right.innerText = '❯';
  app.appendChild(left); app.appendChild(right);

  // hint
  const hint = document.createElement('div'); hint.className = 'hint'; hint.innerText = '← → Перелистнуть';
  app.appendChild(hint);

  // brand name
  const brandName = document.createElement('div');
  brandName.className = 'brand-name-footer';
  brandName.innerHTML = 'AIREXA™';
  app.appendChild(brandName);

  // theme switcher
  const themeToggle = createThemeToggle(initialTheme);
  app.appendChild(themeToggle);

  // init slider and typing
  initSlider(slides.length);
  initTyping(); // typing will find its target in intro component
  initMonetizationConfigurator();

  // Setup problem animations to trigger on slide change
  setProblemAnimationsInit(initProblemAnimations);
  
  // Setup metric animations to trigger on slide change
  setMetricAnimationsInit(initMetricAnimations);

  // Trigger animations on initial slide (index 0)
  setTimeout(() => {
    const firstSlide = document.querySelectorAll('.slide')[0];
    if (firstSlide) {
      const animatedElements = firstSlide.querySelectorAll('.fade-in, .slide-in-left, .slide-in-up, .slide-in-right, .capability-item, .chart-bar-item');
      animatedElements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add('animate');
        }, index * 50);
      });
    }
  }, 300);
}

render();
window.goToSlide = (n) => { goToSlide(n); };
