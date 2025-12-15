export default function monetization() {
  return `
      <div class="monetization-slide">
        <div class="monetization-header">
          <h2 class="monetization-title">Монетизация</h2>
          <p class="monetization-subtitle">
            Гибкая подписка на <strong>AIREXA™</strong> с оплатой за выбранные продукты Autodesk и прозрачными скидками.
          </p>
        </div>

        <div class="monetization-content">
          <div class="pricing-products">
            <h3 class="pricing-products-title">Выберите продукты Autodesk</h3>
            <div class="pricing-products-list">
              <button class="product-toggle selected" data-product="autocad" type="button">AutoCAD</button>
              <button class="product-toggle" data-product="revit" type="button">Revit</button>
              <button class="product-toggle" data-product="c3d" type="button">Civil 3D</button>
              <button class="product-toggle" data-product="navisworks" type="button">Navisworks</button>
            </div>
          </div>

          <div class="pricing-grid">
            <div class="plan-card fade-in" data-plan="basic" style="animation-delay: 0.2s">
              <div class="plan-header">
                <h3 class="plan-name">Basic</h3>
                <span class="plan-badge">Для малого офиса</span>
              </div>
              <div class="plan-price-row">
                <span class="plan-price-value">$35</span>
                <span class="plan-price-period">/ мес</span>
              </div>
              <p class="plan-selected-products">Для: AutoCAD</p>
              <ul class="plan-features">
                <li>Команды на естественном языке</li>
                <li>Автоматизация рутинных операций</li>
                <li>Готовые сценарии и решения из библиотеки AIREXA™</li>
              </ul>
            </div>

            <div class="plan-card featured fade-in" data-plan="pro" style="animation-delay: 0.3s">
              <div class="plan-header">
                <h3 class="plan-name">Pro</h3>
                <span class="plan-badge">Популярный</span>
              </div>
              <div class="plan-price-row">
                <span class="plan-price-value">$55</span>
                <span class="plan-price-period">/ мес</span>
              </div>
              <p class="plan-selected-products">Для: AutoCAD</p>
              <ul class="plan-features">
                <li>Все из Basic и Students</li>
                <li>Соблюдение строительных норм и стандартов</li>
                <li>Формирование базы с помощью машинного обучения</li>
              </ul>
            </div>

            <div class="plan-card fade-in" data-plan="students" style="animation-delay: 0.4s">
              <div class="plan-header">
                <h3 class="plan-name">Students</h3>
                <span class="plan-badge">Для обучения</span>
              </div>
              <div class="plan-price-row">
                <span class="plan-price-value">$5</span>
                <span class="plan-price-period">/ мес</span>
              </div>
              <p class="plan-selected-products">Для: AutoCAD</p>
              <ul class="plan-features">
                <li>Режим обучения и подсказок</li>
                <li>Персональный AI-наставник</li>
                <li>Доступ к основным сценариям AIREXA™</li>
              </ul>
            </div>
          </div>

          <div class="pricing-summary">
            <div class="pricing-summary-item" data-plan="basic">
              <div class="summary-plan-name">Basic</div>
              <div class="summary-line">
                <span class="summary-label">Без скидки:</span>
                <span class="summary-original">$35</span>
              </div>
              <div class="summary-line">
                <span class="summary-label">Экономия:</span>
                <span class="summary-savings">$0</span>
              </div>
            </div>

            <div class="pricing-summary-item" data-plan="pro">
              <div class="summary-plan-name">Pro</div>
              <div class="summary-line">
                <span class="summary-label">Без скидки:</span>
                <span class="summary-original">$55</span>
              </div>
              <div class="summary-line">
                <span class="summary-label">Экономия:</span>
                <span class="summary-savings">$0</span>
              </div>
            </div>

            <div class="pricing-summary-item" data-plan="students">
              <div class="summary-plan-name">Students</div>
              <div class="summary-line">
                <span class="summary-label">Без скидки:</span>
                <span class="summary-original">$5</span>
              </div>
              <div class="summary-line">
                <span class="summary-label">Экономия:</span>
                <span class="summary-savings">$0</span>
              </div>
            </div>
          </div>

          <div class="monetization-footer">
            <p class="monetization-footer-note fade-in" style="animation-delay: 0.9s">
              Цены и скидки носят ориентировочный характер. Гибкая модель подписки позволяет выбрать только нужные продукты Autodesk 
              и получить максимальную выгоду от <strong>AIREXA™</strong> для автоматизации workflow и обучения.
            </p>
          </div>
        </div>
      </div>
    `;
}
