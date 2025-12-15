export default function market() {
    return `
      <div class="market-slide">
        <div class="market-header">
          <h2 class="market-title">Обзор рынка</h2>
          <p class="market-subtitle">Глобальный рынок BIM и CAD-инструментов оценивается в <strong>$8.5 млрд</strong> и ежегодно растет на <strong>15–20%</strong></p>
          <p class="market-note fade-in" style="animation-delay: 0.2s">Главный игрок на рынке — <strong>Autodesk</strong> (Revit, AutoCAD, Civil3D, Navisworks)</p>
        </div>
        
        <div class="market-content">
          <div class="market-stats">
            <div class="market-stat-card fade-in" style="animation-delay: 0.1s">
              <div class="stat-icon">🌍</div>
              <div class="stat-value">$8.5 млрд</div>
              <div class="stat-label">Глобальный рынок BIM/CAD</div>
            </div>
            <div class="market-stat-card fade-in" style="animation-delay: 0.3s">
              <div class="stat-icon">📈</div>
              <div class="stat-value">15-20%</div>
              <div class="stat-label">Рост в год</div>
            </div>
            <div class="market-stat-card fade-in" style="animation-delay: 0.5s">
              <div class="stat-icon">👥</div>
              <div class="stat-value">10M+</div>
              <div class="stat-label">Потенциальных пользователей</div>
            </div>
            <div class="market-stat-card fade-in" style="animation-delay: 0.7s">
              <div class="stat-icon">🤖</div>
              <div class="stat-value">85%</div>
              <div class="stat-label">Интерес к AI-автоматизации</div>
            </div>
            <div class="market-stat-card fade-in" style="animation-delay: 0.9s">
              <div class="stat-icon">📚</div>
              <div class="stat-value">Высокий</div>
              <div class="stat-label">Спрос на обучение BIM/CAD</div>
            </div>
          </div>
          
          <div class="market-charts">
            <h3 class="charts-main-title">Количество пользователей</h3>
            <div class="charts-split">
              <div class="chart-section chart-section-local">
                <h4 class="chart-caption">Локальный рынок</h4>
                <div class="chart-container">
                  <div class="chart-bar-wrapper">
                    <div class="chart-bar-item" style="animation-delay: 0.9s; --bar-width: 20%">
                      <div class="chart-bar" data-value="20">
                        <div class="bar-fill" style="width: 20%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">20%</span>
                        </div>
                      </div>
                      <div class="bar-name">Revit</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 1.1s; --bar-width: 55%">
                      <div class="chart-bar" data-value="55">
                        <div class="bar-fill" style="width: 55%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">55%</span>
                        </div>
                      </div>
                      <div class="bar-name">AutoCAD</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 1.3s; --bar-width: 15%">
                      <div class="chart-bar" data-value="15">
                        <div class="bar-fill" style="width: 15%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">15%</span>
                        </div>
                      </div>
                      <div class="bar-name">Civil 3D</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 1.5s; --bar-width: 10%">
                      <div class="chart-bar" data-value="10">
                        <div class="bar-fill" style="width: 10%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">10%</span>
                        </div>
                      </div>
                      <div class="bar-name">Navisworks</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="chart-section chart-section-global">
                <h4 class="chart-caption">Зарубежный рынок</h4>
                <div class="chart-container">
                  <div class="chart-bar-wrapper">
                    <div class="chart-bar-item" style="animation-delay: 1.7s; --bar-width: 30%">
                      <div class="chart-bar" data-value="30">
                        <div class="bar-fill" style="width: 30%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">30%</span>
                        </div>
                      </div>
                      <div class="bar-name">Revit</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 1.9s; --bar-width: 35%">
                      <div class="chart-bar" data-value="35">
                        <div class="bar-fill" style="width: 35%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">35%</span>
                        </div>
                      </div>
                      <div class="bar-name">AutoCAD</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 2.1s; --bar-width: 20%">
                      <div class="chart-bar" data-value="20">
                        <div class="bar-fill" style="width: 20%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">20%</span>
                        </div>
                      </div>
                      <div class="bar-name">Civil 3D</div>
                    </div>
                    <div class="chart-bar-item" style="animation-delay: 2.3s; --bar-width: 15%">
                      <div class="chart-bar" data-value="15">
                        <div class="bar-fill" style="width: 15%"></div>
                        <div class="bar-label">
                          <span class="bar-percent">15%</span>
                        </div>
                      </div>
                      <div class="bar-name">Navisworks</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  