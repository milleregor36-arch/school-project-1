export async function initSchedule() {
  const todayList = document.querySelector('#schedule-today');
  const tomorrowList = document.querySelector('#schedule-tomorrow');
  if (!todayList || !tomorrowList) return;

  try {
    const response = await fetch('http://localhost:3000/api/schedule');
    const data = await response.json();

    // Функция-помощник для создания HTML списка
    const createListHTML = (lessons) => {
      return lessons.map(lesson => `
                <li>
                    <span class="lesson-name">${lesson.name}</span>
                    <span class="lesson-room">${lesson.room}</span>
                </li>
            `).join('');
    };

    todayList.innerHTML = createListHTML(data.today);
    tomorrowList.innerHTML = createListHTML(data.tomorrow);

  } catch (err) {
    console.error("Ошибка загрузки расписания:", err);
  }
}