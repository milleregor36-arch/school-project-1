export function initAuth() {
  const loginForm = document.querySelector('#login-form');

  // Если формы нет на странице (защита от ошибок), выходим
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Чтобы страница не перезагрузилась

    const loginVal = document.querySelector('#login').value;
    const passVal = document.querySelector('#password').value;
    const errorEl = document.querySelector('#error-msg');

    // Сбрасываем текст ошибки
    if (errorEl) errorEl.textContent = "";

    try {
      // Отправляем данные на Node.js (порт 3000)
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: loginVal, password: passVal })
      });

      const data = await response.json();

      if (data.success) {
        // Сохраняем объект пользователя (роль, имя и т.д.)
        localStorage.setItem('user', JSON.stringify(data.user));

        // Редирект в зависимости от роли из твоего массива на сервере
        if (data.user.role === 'teacher') {
          window.location.href = '/pages/teacher/dashboard.html';
        } else {
          window.location.href = '/pages/student/dashboard.html';
        }
      } else {
        // Выводим ошибку, если логин/пароль не подошли
        if (errorEl) errorEl.textContent = data.message;
      }
    } catch (err) {
      if (errorEl) errorEl.textContent = "Сервер не отвечает. Проверь терминал!";
      console.error("Login Error:", err);
    }
  });
}