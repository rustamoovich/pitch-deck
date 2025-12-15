export default function problem(){
    return `
      <div class="problem-slide">
        <div class="problem-header">
          <h2 class="problem-title">Проблема</h2>
        </div>
        
        <div class="problem-content">
          <div class="problem-stats">
            <div class="stat-item">
              <div class="stat-number" data-target="60">0</div>
              <div class="stat-label">% времени на рутину</div>
            </div>
            <div class="stat-item">
              <div class="stat-number" data-target="40">0</div>
              <div class="stat-label">% ошибок из-за ручной работы</div>
            </div>
            <div class="stat-item">
              <div class="stat-number" data-target="3">0</div>
              <div class="stat-label">часа в день на поиск</div>
            </div>
          </div>
          <div>
            <p class="problem-intro">
              Профессионалы BIM и CAD тратят <strong>до 60% рабочего времени</strong> на рутинные операции: 
              параметризация, создание спецификаций, поиск коллизий и правки чертежей.
            </p>
          </div>
          <div class="problem-cards">
            <div class="problem-card fade-in" style="animation-delay: 0.1s">
              <div class="problem-icon">⏱️</div>
              <h3>Рутинные операции</h3>
              <p>Повторяющиеся задачи отнимают время от творческой работы и анализа проектов</p>
            </div>
            
            <div class="problem-card fade-in" style="animation-delay: 0.3s">
              <div class="problem-icon">❌</div>
              <h3>Ошибки из-за ручной работы</h3>
              <p>Человеческий фактор приводит к дорогостоящим ошибкам и переделкам</p>
            </div>
            
            <div class="problem-card fade-in" style="animation-delay: 0.5s">
              <div class="problem-icon">🔄</div>
              <h3>Долгая передача данных</h3>
              <p>Медленный обмен информацией между дисциплинами замедляет весь проект</p>
            </div>
            
            <div class="problem-card fade-in" style="animation-delay: 0.7s">
              <div class="problem-icon">📊</div>
              <h3>Сложная аналитика</h3>
              <p>Ручной сбор и анализ данных занимает дни вместо минут</p>
            </div>
            
            <div class="problem-card fade-in" style="animation-delay: 0.9s">
              <div class="problem-icon">📐</div>
              <h3>Сложность с нормативами</h3>
              <p>Ручная проверка соответствия нормам и стандартам отнимает много времени и часто приводит к пропускам нарушений</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  