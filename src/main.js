// Импорт стилей (Vite скомпилирует их сам)
import './scss/main.scss';

// Функция-дирижер
document.addEventListener('DOMContentLoaded', async () => {
  const path = window.location.pathname;

  // Проверяем: находимся ли мы на странице входа (корень или index.html)
  const isLoginPage = path === '/' || path.includes('index.html');
  const user = JSON.parse(localStorage.getItem('user'));

  if (isLoginPage) {
    // --- ЛОГИКА ДЛЯ СТРАНИЦЫ ВХОДА ---
    // Динамически подгружаем модуль авторизации
    const { initAuth } = await import('./js/modules/auth.js');
    initAuth();

  } else {
    // --- ЛОГИКА ДЛЯ ВНУТРЕННИХ СТРАНИЦ (7 штук) ---

    // 1. Защита: если данных о юзере нет в памяти — выкидываем на вход
    if (!user) {
      window.location.href = '/index.html';
      return;
    }

    // 2. Подгружаем общие компоненты (Header, Footer, Theme)
    const { initLayout } = await import('./js/modules/layout.js');
    const { initTheme } = await import('./js/modules/theme.js');

    initLayout(); // Отрисует шапку и подвал
    initTheme();  // Включит смену темы (через переменные в :root)

    // 3. Загружаем специфический код для текущей страницы
    if (path.includes('dashboard.html')) {
      const { initRandomQuote } = await import('./js/modules/quotes.js');
      initRandomQuote();
      const { loadFirstEvent } = await import('./js/modules/first-event.js');
      loadFirstEvent();
    }
    if (path.includes('dashboard.html')) {
      const { initDutyCard } = await import('./js/modules/duty.js');
      initDutyCard();
    }
    if (path.includes('dashboard.html')) {
      const { initSchedule } = await import('./js/modules/schedule.js');
      initSchedule();
    }
    if (path.includes('events.html')) {
      const { loadAllEvents } = await import('./js/modules/events.js');
      loadAllEvents();
    }
  }
});
