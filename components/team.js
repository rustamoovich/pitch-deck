export default function team() {
  return `
      <div class="team-slide">
        <div class="team-header">
          <h2 class="team-title">Наша команда</h2>
          <p class="team-subtitle">Опытные профессионалы, объединенные общей целью</p>
        </div>
        
        <div class="team-grid">
          <div class="team-member fade-in" style="animation-delay: 0.1s">
            <div class="member-avatar">
              <img src="./assets/img/CEO.jpg" alt="Основатель" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">👔</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Руслан</h3>
              <p class="member-role">CEO • Основатель и генеральный директор</p>
              <p class="member-description">Стратегическое видение и управление проектом</p>
              <div class="member-experience">
                <span class="experience-years">12+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">Стратегия</span>
                  <span class="expertise-tag">Управление</span>
                  <span class="expertise-tag">Бизнес-развитие</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="team-member fade-in" style="animation-delay: 0.3s">
            <div class="member-avatar">
              <img src="./assets/img/COO.jpg" alt="Операционный директор" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">🔧</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Сайфулло</h3>
              <p class="member-role">COO • Операционный директор</p>
              <p class="member-description">Операционное управление и координация бизнес-процессов</p>
              <div class="member-experience">
                <span class="experience-years">10+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">Операции</span>
                  <span class="expertise-tag">Процессы</span>
                  <span class="expertise-tag">Координация</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="team-member fade-in" style="animation-delay: 0.5s">
            <div class="member-avatar">
              <img src="./assets/img/CMO.jpg" alt="Маркетинг" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">📢</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Нусратулло</h3>
              <p class="member-role">CMO • Руководитель маркетинга</p>
              <p class="member-description">Продвижение продукта и коммуникации с рынком</p>
              <div class="member-experience">
                <span class="experience-years">8+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">Маркетинг</span>
                  <span class="expertise-tag">Брендинг</span>
                  <span class="expertise-tag">Коммуникации</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="team-member fade-in" style="animation-delay: 0.7s">
            <div class="member-avatar">
              <img src="./assets/img/AEC.jpg" alt="Специалист по продуктам Autodesk" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">💼</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Аъло</h3>
              <p class="member-role">AEC Engineer • Специалист по Autodesk</p>
              <p class="member-description">Глубокое понимание продуктов Autodesk и их возможностей</p>
              <div class="member-experience">
                <span class="experience-years">15+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">Revit</span>
                  <span class="expertise-tag">AutoCAD</span>
                  <span class="expertise-tag">BIM</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="team-member fade-in" style="animation-delay: 0.9s">
            <div class="member-avatar">
              <img src="./assets/img/DEV.jpg" alt="Backend специалист" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">⚙️</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Сардор</h3>
              <p class="member-role">Backend developer • Разработка архитектуры</p>
              <p class="member-description">Разработка серверной части и интеграция с AI</p>
              <div class="member-experience">
                <span class="experience-years">7+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">Backend</span>
                  <span class="expertise-tag">AI/ML</span>
                  <span class="expertise-tag">Архитектура</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="team-member fade-in" style="animation-delay: 1.1s">
            <div class="member-avatar">
              <img src="./assets/img/UIUX.jpg" alt="UI/UX специалист" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
              <div class="avatar-placeholder" style="display:none;">🎨</div>
            </div>
            <div class="member-info">
              <h3 class="member-person-name">Хаким</h3>
              <p class="member-role">UI/UX дизайнер • Разработка интерфейсов</p>
              <p class="member-description">Создание интуитивных и удобных интерфейсов</p>
              <div class="member-experience">
                <span class="experience-years">6+ лет опыта</span>
                <div class="member-expertise">
                  <span class="expertise-tag">UI/UX</span>
                  <span class="expertise-tag">Дизайн</span>
                  <span class="expertise-tag">Прототипирование</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="team-footer">
          <div class="team-stats">
            <div class="team-stat-item fade-in" style="animation-delay: 1.3s">
              <div class="team-stat-number">10+</div>
              <div class="team-stat-label">лет опыта</div>
            </div>
            <div class="team-stat-item fade-in" style="animation-delay: 1.5s">
              <div class="team-stat-number">100+</div>
              <div class="team-stat-label">проектов</div>
            </div>
            <div class="team-stat-item fade-in" style="animation-delay: 1.7s">
              <div class="team-stat-number">100%</div>
              <div class="team-stat-label">преданность делу</div>
            </div>
          </div>
        </div>
      </div>
    `;
}
