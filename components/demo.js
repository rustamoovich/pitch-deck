export default function demo() {
  return `
      <div class="demo-slide">
        <div class="demo-header">
          <h2 class="demo-title">Демонстрация продукта</h2>
          <p class="demo-subtitle">Увидите, как <strong>AIREXA™</strong> преобразует ваши команды в готовые проекты за секунды</p>
        </div>
        
        <div class="demo-content">
          <div class="demo-video-container fade-in" style="animation-delay: 0.2s">
            <div class="video-wrapper">
              <div class="video-placeholder">
                <div class="play-button">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="30" cy="30" r="30" fill="rgba(74, 213, 255, 0.2)"/>
                    <path d="M25 20L25 40L40 30L25 20Z" fill="var(--accent)"/>
                  </svg>
                </div>
                <p class="video-hint">Видео или GIF демонстрации</p>
                <p class="video-description">Вставьте видео/GIF сюда для демонстрации работы AIREXA™</p>
              </div>
              <!-- Для вставки видео раскомментируйте и используйте:
              <video controls class="demo-video">
                <source src="./assets/video/demo.mp4" type="video/mp4">
                Ваш браузер не поддерживает видео.
              </video>
              -->
            </div>
          </div>
        </div>
      </div>
    `;
}
