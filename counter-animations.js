// counter-animations.js
export function initProblemAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

export function initMetricAnimations() {
    const metricValues = document.querySelectorAll('.metric-value');
    if (metricValues.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const originalText = element.textContent.trim();
                const target = parseMetricValue(originalText);

                if (target !== null) {
                    animateMetricValue(element, target, originalText);
                    observer.unobserve(element);
                }
            }
        });
    }, { threshold: 0.5 });

    metricValues.forEach(metric => observer.observe(metric));
}

function parseMetricValue(text) {
    // Извлекаем число из текста (поддерживает десятичные числа и запятые)
    // Сначала убираем все нецифровые символы кроме точки и запятой
    let cleaned = text.replace(/[^\d.,]/g, '');
    // Заменяем запятые на пустую строку (они используются только для форматирования)
    cleaned = cleaned.replace(/,/g, '');

    const numberMatch = cleaned.match(/(\d+\.?\d*)/);
    if (numberMatch) {
        return parseFloat(numberMatch[1]);
    }

    return null;
}

function animateMetricValue(element, target, originalText) {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    // Определяем формат оригинального текста
    const hasDecimal = originalText.includes('.');
    const hasCurrency = originalText.includes('$');
    const hasPercent = originalText.includes('%');
    const hasX = originalText.includes('x');
    const hasComma = originalText.includes(',');
    const hasText = originalText.includes('мес');

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = originalText;
            clearInterval(timer);
        } else {
            let numValue = hasDecimal ? parseFloat(current.toFixed(2)) : Math.floor(current);
            let value = hasDecimal ? current.toFixed(2) : numValue.toString();

            // Форматируем с запятыми для больших чисел (>= 1000)
            if (hasComma && numValue >= 1000) {
                // Убираем десятичные знаки для форматирования с запятыми, если это целое число
                if (numValue % 1 === 0) {
                    value = numValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                } else {
                    // Для десятичных чисел сначала форматируем целую часть
                    const parts = value.split('.');
                    const intPart = parseInt(parts[0]);
                    const formattedInt = intPart.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    value = formattedInt + '.' + parts[1];
                }
            }

            // Добавляем префиксы/суффиксы
            if (hasCurrency) {
                element.textContent = `$${value}`;
            } else if (hasPercent) {
                element.textContent = `${value}%`;
            } else if (hasX) {
                element.textContent = `${value}x`;
            } else if (hasText) {
                element.textContent = `${value} мес`;
            } else {
                element.textContent = value;
            }
        }
    }, 16);
}

function animateNumber(element, target) {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

