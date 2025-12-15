export default function unitEconomics(){
    return `
      <div class="unit-economics-slide">
        <div class="unit-economics-header">
          <h2 class="unit-economics-title">Юнит экономика</h2>
          <p class="unit-economics-subtitle">
            Финансовая модель <strong>AIREXA™</strong> с расчетом ключевых метрик и прогнозами роста
          </p>
        </div>
        
        <div class="unit-economics-content">
          <div class="unit-distribution fade-in" style="animation-delay: 0.1s">
            <h3 class="unit-section-title">Распределение по тарифам</h3>
            <div class="distribution-cards">
              <div class="distribution-card">
                <div class="distribution-plan">Basic</div>
                <div class="distribution-percent">50%</div>
                <div class="distribution-price">$60/мес</div>
              </div>
              <div class="distribution-card featured">
                <div class="distribution-plan">Pro</div>
                <div class="distribution-percent">35%</div>
                <div class="distribution-price">$100/мес</div>
              </div>
              <div class="distribution-card">
                <div class="distribution-plan">Students</div>
                <div class="distribution-percent">15%</div>
                <div class="distribution-price">$8/мес</div>
              </div>
            </div>
          </div>
          
          <div class="unit-metrics fade-in" style="animation-delay: 0.3s">
            <h3 class="unit-section-title">Ключевые метрики</h3>
            <div class="metrics-grid">
              <div class="metric-card">
                <div class="metric-icon">💰</div>
                <div class="metric-label">ARPU</div>
                <div class="metric-value">$66.20</div>
                <div class="metric-description">Средний доход на пользователя в месяц</div>
              </div>
              
              <div class="metric-card">
                <div class="metric-icon">📊</div>
                <div class="metric-label">ARR</div>
                <div class="metric-value">$794</div>
                <div class="metric-description">Годовой доход на пользователя</div>
              </div>
              
              <div class="metric-card">
                <div class="metric-icon">🎯</div>
                <div class="metric-label">CAC</div>
                <div class="metric-value">$175</div>
                <div class="metric-description">Стоимость привлечения клиента</div>
              </div>
              
              <div class="metric-card">
                <div class="metric-icon">💎</div>
                <div class="metric-label">LTV</div>
                <div class="metric-value">$1,324</div>
                <div class="metric-description">Пожизненная ценность клиента</div>
              </div>
              
              <div class="metric-card highlight">
                <div class="metric-icon">⚡</div>
                <div class="metric-label">LTV/CAC</div>
                <div class="metric-value">7.6x</div>
                <div class="metric-description">Отличное соотношение (>3x)</div>
              </div>
              
              <div class="metric-card">
                <div class="metric-icon">⏱️</div>
                <div class="metric-label">Payback</div>
                <div class="metric-value">2.6 мес</div>
                <div class="metric-description">Срок окупаемости CAC</div>
              </div>
              
            </div>
          </div>
          
          <div class="unit-calculations" style="animation-delay: 0.5s">
            <h3 class="unit-section-title">Расчеты</h3>
            <div class="calculations-grid">
              <div class="calculation-item">
                <div class="calc-label">ARPU =</div>
                <div class="calc-formula">(50% × $60) + (35% × $100) + (15% × $8)</div>
                <div class="calc-result">= $66.20/мес</div>
              </div>
              <div class="calculation-item">
                <div class="calc-label">LTV =</div>
                <div class="calc-formula">ARPU × (1 / Churn Rate)</div>
                <div class="calc-result">= $66.20 × 20 = $1,324</div>
              </div>
              <div class="calculation-item">
                <div class="calc-label">Payback =</div>
                <div class="calc-formula">CAC / ARPU</div>
                <div class="calc-result">= $175 / $66.20 = 2.6 месяца</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  