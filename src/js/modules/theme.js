export function initTheme() {
  const input = document.querySelector('#theme-toggle');

  if (!input) return;

  // 1. Проверяем память
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    input.checked = true; // Чтобы ползунок был в правильном положении
  }

  // 2. Вешаем событие
  input.addEventListener('change', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}