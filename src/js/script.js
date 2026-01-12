document.addEventListener("DOMContentLoaded", function () {
  const navElement = document.querySelector('nav');
  const headerElement = document.querySelector('header');
  const layer = document.querySelector('.logo-image');
  const elem = document.querySelector(".main");

  // Проверка наличия элементов
  if (!navElement || !headerElement || !layer || !elem) return;

  // Для производительности добавляем will-change
  layer.style.willChange = 'transform';

  // Ограничим частоту перерисовки на каждое движение мыши
  let lastMouseMoveTime = Date.now();
  const MOUSE_MOVE_THROTTLE_MS = 16; // Примерно 60 кадров/сек

  document.addEventListener('mousemove', (event) => {
    const now = Date.now();
    if (now - lastMouseMoveTime >= MOUSE_MOVE_THROTTLE_MS) {
      lastMouseMoveTime = now;
      const dx = event.clientX * 0.3 / 4;
      const dy = event.clientY * 0.3 / 4;
      layer.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;
    }
  });

  // Ограничим частоту перерисовки при прокрутке
  let lastScrollTime = Date.now();
  const SCROLL_THROTTLE_MS = 16; // Примерно 60 кадров/сек

  document.addEventListener('scroll', () => {
    const now = Date.now();
    if (now - lastScrollTime >= SCROLL_THROTTLE_MS) {
      lastScrollTime = now;

      const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

      // Скрываем nav при прокрутке больше 50px
      if (scrollPosition > 50) {
        navElement.classList.add('nav-disappear');
      } else {
        navElement.classList.remove('nav-disappear');
      }

      // Фиксируем header при прокрутке больше 100px
      if (scrollPosition > 100) {
        headerElement.classList.add('stick-on-scroll');
      } else {
        headerElement.classList.remove('stick-on-scroll');
      }

      // Меняем фоновое позиционирование
      elem.style.backgroundPositionX = `${0.3 * scrollPosition}px`;
    }
  });
});