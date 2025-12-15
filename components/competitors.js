export default function competitors() {
  return `
      <div class="competitors-slide">
        <div class="competitors-header">
          <h2 class="competitors-title">Преимущества перед конкурентами</h2>
          <p class="competitors-subtitle">
            На рынке уже есть инструменты <strong>Dynamo, PyRevit, DiRoots, BIM One, ModPlus, BimStep, MagiCAD, VetCAD, Iteris</strong> и
            AI-решения вроде <strong>ArchiLabs AI</strong>, но ни одно из них не объединяет <strong>многопродуктовый Autodesk‑стек</strong>,
            <strong>AI‑ассистента</strong> и <strong>режим обучения</strong> в одном решении.
          </p>
        </div>

        <div class="competitors-content">
          <div class="competitors-table-wrapper">
            <div class="competitors-table-grid">
              <!-- header row -->
              <div class="competitors-cell competitors-head">Критерий</div>
              <div class="competitors-cell competitors-head competitors-col-airexa">
                <div class="competitors-head-title">AIREXA™</div>
                <div class="competitors-head-caption">Интегрированный AI‑ассистент</div>
              </div>
              <div class="competitors-cell competitors-head">
                <div class="competitors-head-title">Скриптовые / плагины</div>
                <div class="competitors-head-caption">Dynamo, PyRevit, DiRoots, BIM One, ModPlus, BimStep</div>
              </div>
              <div class="competitors-cell competitors-head">
                <div class="competitors-head-title">Вертикальные решения</div>
                <div class="competitors-head-caption">MagiCAD, VetCAD, Iteris</div>
              </div>
              <div class="competitors-cell competitors-head">
                <div class="competitors-head-title">ArchiLabs AI</div>
                <div class="competitors-head-caption">AI‑помощник для проектировщиков</div>
              </div>

              <!-- row 1 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.1s">
                Поддержка ключевых продуктов Autodesk (Revit, AutoCAD, Civil 3D, Navisworks)
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.1s">
                <span>✅</span><span>Полный стек Autodesk</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.1s">
                <span>◐</span><span>Отдельные продукты, часто только Revit / AutoCAD</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.1s">
                <span>◐</span><span>Узкие ниши (MEP, дороги и т.п.)</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.1s">
                <span>◐</span><span>Фокус на отдельных сценариях</span>
              </div>

              <!-- row 2 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.2s">
                AI‑ассистент с естественным языком прямо в BIM/CAD
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.2s">
                <span>✅</span><span>Команды на естественном языке → действия в Autodesk</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.2s">
                <span>✖</span><span>Нужны скрипты и программирование</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.2s">
                <span>✖</span><span>Классический UI без AI‑диалога</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.2s">
                <span>◐</span><span>AI‑подсказки без единого протокола с плагинами</span>
              </div>

              <!-- row 3 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.3s">
                Единый протокол AI → плагины и сценарии
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.3s">
                <span>✅</span><span>Унифицированные команды для всего стека</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.3s">
                <span>◐</span><span>Разрозненные скрипты и надстройки</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.3s">
                <span>◐</span><span>Свои форматы для каждого продукта</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.3s">
                <span>◐</span><span>Фокус на отдельных процессах</span>
              </div>

              <!-- row 4 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.4s">
                Режим обучения и подсказок для студентов и junior‑специалистов
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.4s">
                <span>✅</span><span>Специальный Students‑тариф с AI‑наставником</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.4s">
                <span>✖</span><span>Ориентированы на опытных пользователей</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.4s">
                <span>◐</span><span>Отдельные учебные модули</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.4s">
                <span>✖</span><span>Фокус на экспертах‑проектировщиках</span>
              </div>

              <!-- row 5 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.5s">
                Автоматизация рутинных workflow «под ключ» (от команды до отчета)
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.5s">
                <span>✅</span><span>Сценарии от команды до спецификаций и отчетов</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.5s">
                <span>◐</span><span>Нужно собирать свой стек из скриптов</span>
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.5s">
                <span>✅</span><span>Готовые цепочки, но только в своей нише</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.5s">
                <span>◐</span><span>Часть цепочки, без полного цикла</span>
              </div>

              <!-- row 6 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.6s">
                Проверка соответствия нормативам (СНиП) и стандартам (ГОСТ)
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.6s">
                <span>✅</span><span>Автоматическая проверка по СНиП и ГОСТ встроена в Pro</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.6s">
                <span>✖</span><span>Нужны отдельные скрипты и ручная проверка</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.6s">
                <span>◐</span><span>Частичная поддержка в узких нишах</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.6s">
                <span>◐</span><span>Ограниченная поддержка нормативов</span>
              </div>

              <!-- row 7 -->
              <div class="competitors-cell competitors-crit fade-in" style="animation-delay: 0.7s">
                Трехмерная визуализация и рендеринг проектов
              </div>
              <div class="competitors-cell competitors-val positive fade-in" style="animation-delay: 0.7s">
                <span>✅</span><span>Встроенная визуализация по Render-пресеттам в Pro (Revit)</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.7s">
                <span>◐</span><span>Нужны отдельные плагины для рендеринга</span>
              </div>
              <div class="competitors-cell competitors-val neutral fade-in" style="animation-delay: 0.7s">
                <span>◐</span><span>Ограниченная поддержка визуализации</span>
              </div>
              <div class="competitors-cell competitors-val negative fade-in" style="animation-delay: 0.7s">
                <span>✖</span><span>Фокус на проектировании, не на визуализации</span>
              </div>
            </div>
          </div>

          <div class="competitors-footer">
            <p class="competitors-footer-note fade-in" style="animation-delay: 0.9s">
              Таблица носит ориентировочный характер и показывает стратегические отличия: единый AI‑уровень для всего
              стека Autodesk, фокус на реальной автоматизации workflow и обучении следующего поколения инженеров.
            </p>
          </div>
        </div>

      </div>
    `;
}