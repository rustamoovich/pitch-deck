export function initMonetizationConfigurator() {
  const slide = document.querySelector('.monetization-slide');
  if (!slide) return;

  const productButtons = Array.from(slide.querySelectorAll('.product-toggle'));
  if (!productButtons.length) return;

  // Price table depending on number of selected products
  const tierPrices = {
    1: { basic: 35, pro: 55, students: 5 },
    2: { basic: 60, pro: 100, students: 8 },
    3: { basic: 85, pro: 140, students: 10 },
    4: { basic: 105, pro: 175, students: 12 },
  };

  // Base per‑product prices for "no discount" calculation
  const basePerProduct = {
    basic: 35,
    pro: 55,
    students: 5,
  };

  // Default features captured from DOM (для состояния без наведения)
  const defaultFeatures = {
    basic: [],
    pro: [],
    students: [],
  };

  // Наборы фич для каждого продукта и тарифа (при наведении)
  const productFeatures = {
    autocad: {
      basic: [
        'Команды для архитектурно-планировочных работ',
        'Автоматическое оформление слоев и блоков',
        'Подготовка чертежей к печати по текстовым запросам',
      ],
      pro: [
        'Все для AutoCAD из Basic и Students',
        'Команды для инженерно-технических работ',
        'Пакетная генерация спецификаций и листов',
      ],
      students: [
        'Учебные сценарии по работе в AutoCAD',
        'Пошаговые подсказки по основным командам',
        'Разбор типичных ошибок в учебных чертежах',
      ],
    },
    revit: {
      basic: [
        'Создание типовых семейств и видов в Revit',
        'Автоматизация рутинных BIM‑операций',
        'Готовые сценарии моделирования из библиотеки',
      ],
      pro: [
        'Координация MEP-систем в одном Revit‑проекте',
        'Проверка коллизий и параметров по нормам',
        'Трехмерная визуализация по Render-пресеттам',
      ],
      students: [
        'Режим обучения основам BIM‑моделирования',
        'AI‑наставник по созданию семейств и видов',
        'Практические задания с разбором решений',
      ],
    },
    c3d: {
      basic: [
        'Помощь в создании трасс и профилей в Civil 3D',
        'Автоматизация типовых строительных операций',
        'Шаблоны проектов линейных объектов',
      ],
      pro: [
        'Оптимизация продольных и поперечных профилей',
        'Проверка соответствия проектным нормативам',
        'Генерация отчётов по объемам и спецификациям',
      ],
      students: [
        'Учебные сценарии по трассированию и профилям',
        'Подсказки по работе с поверхностями и коридорами',
        'Разбор учебных проектов по Civil 3D',
      ],
    },
    navisworks: {
      basic: [
        'Настройка базовых проверок коллизий в Navisworks',
        'Просмотр комплексных моделей с подсказками',
        'Готовые сценарии обзора и навигации по модели',
      ],
      pro: [
        'Продвинутые сценарии координации и проверки',
        'Политики проверки по нормам и стандартам',
        'Автоматизированная подготовка отчетов по коллизиям',
      ],
      students: [
        'Режим обучения просмотру BIM‑моделей',
        'Интерактивные подсказки по инструментам Navisworks',
        'Учебные кейсы по коллизиям и координации',
      ],
    },
  };

  let currentHoveredProduct = null;
  let currentHoveredPlan = null;

  let selected = new Set(
    productButtons
      .filter((btn) => btn.classList.contains('selected'))
      .map((btn) => btn.dataset.product)
  );

  if (!selected.size && productButtons[0]) {
    // Ensure at least one product (AutoCAD) is selected
    selected.add(productButtons[0].dataset.product);
    productButtons[0].classList.add('selected');
  }

  // Считываем дефолтные фичи из разметки (по 3 пункта для каждого тарифа)
  ['basic', 'pro', 'students'].forEach((plan) => {
    const card = slide.querySelector(`.plan-card[data-plan="${plan}"]`);
    if (!card) return;
    const items = Array.from(card.querySelectorAll('.plan-features li'));
    defaultFeatures[plan] = items.map((li) => li.textContent.trim());
  });

  function formatProduct(code) {
    switch (code) {
      case 'autocad':
        return 'AutoCAD';
      case 'revit':
        return 'Revit';
      case 'c3d':
        return 'Civil 3D';
      case 'navisworks':
        return 'Navisworks';
      default:
        return code;
    }
  }

  function renderFeatures() {
    ['basic', 'pro', 'students'].forEach((plan) => {
      const card = slide.querySelector(`.plan-card[data-plan="${plan}"]`);
      if (!card) return;
      const listEl = card.querySelector('.plan-features');
      if (!listEl) return;

      let items = defaultFeatures[plan] || [];
      if (
        currentHoveredProduct &&
        currentHoveredPlan === plan &&
        productFeatures[currentHoveredProduct] &&
        productFeatures[currentHoveredProduct][plan]
      ) {
        items = productFeatures[currentHoveredProduct][plan];
      }

      if (!items.length) return;

      listEl.innerHTML = '';
      items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        listEl.appendChild(li);
      });
    });
  }

  function updateUI() {
    const count = Math.min(Math.max(selected.size, 1), 4);
    const prices = tierPrices[count] || tierPrices[1];
    const selectedCodes = Array.from(selected);
    const hasSelection = selected.size > 0;

    ['basic', 'pro', 'students'].forEach((plan) => {
      const planCard = slide.querySelector(`.plan-card[data-plan="${plan}"]`);
      if (!planCard) return;

      const priceValueEl = planCard.querySelector('.plan-price-value');
      const productsEl = planCard.querySelector('.plan-selected-products');

      const price = prices[plan];
      if (priceValueEl) {
        priceValueEl.textContent = hasSelection ? `$${price}` : '$0';
      }

      if (productsEl) {
        if (!hasSelection) {
          productsEl.textContent = 'Нет выбранных продуктов';
        } else {
          const parts = selectedCodes.map((code) => {
            const label = formatProduct(code);
            return `<span class="plan-product-tag" data-product="${code}">${label}</span>`;
          });
          productsEl.innerHTML = `Для: ${parts.join(', ')}`;
        }
      }

      // Summary section
      const summaryItem = slide.querySelector(
        `.pricing-summary-item[data-plan="${plan}"]`
      );
      if (summaryItem) {
        const originalEl = summaryItem.querySelector('.summary-original');
        const savingsEl = summaryItem.querySelector('.summary-savings');

        const original = basePerProduct[plan] * count;
        const savings = original - price;

        if (originalEl) {
          originalEl.textContent = hasSelection ? `$${original}` : '$0';
        }
        if (savingsEl) {
          savingsEl.textContent = hasSelection && savings > 0 ? `$${savings}` : '$0';
        }
      }
    });

    // Повесить hover‑обработчики на теги выбранных продуктов
    const tags = slide.querySelectorAll('.plan-product-tag');
    tags.forEach((tag) => {
      const code = tag.dataset.product;
      if (!code) return;

      const card = tag.closest('.plan-card');
      const plan = card ? card.dataset.plan : null;
      if (!plan) return;

      tag.addEventListener('mouseenter', () => {
        currentHoveredProduct = code;
        currentHoveredPlan = plan;
        renderFeatures();
      });

      tag.addEventListener('mouseleave', () => {
        // Сбрасываем только если уходим именно с активного тега
        if (currentHoveredProduct === code && currentHoveredPlan === plan) {
          currentHoveredProduct = null;
          currentHoveredPlan = null;
        }
        renderFeatures();
      });
    });

    // Обновляем список фич с учётом текущего состояния (hover / нет hover)
    renderFeatures();
  }

  function toggleProduct(btn) {
    const code = btn.dataset.product;
    if (!code) return;

    if (selected.has(code)) {
      // Do not allow deselecting the last product
      if (selected.size === 1) return;
      selected.delete(code);
      btn.classList.remove('selected');
    } else {
      selected.add(code);
      btn.classList.add('selected');
    }

    updateUI();
  }

  productButtons.forEach((btn) => {
    btn.addEventListener('click', () => toggleProduct(btn));
  });

  updateUI();
}


