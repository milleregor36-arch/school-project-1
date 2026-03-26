export async function loadFirstEvent() {
  const container = document.querySelector('#first-event-card');
  if (!container) return;

  try {
    const response = await fetch('http://localhost:3000/api/events');
    const events = await response.json();

    // ПРОВЕРКА: Если в массиве есть хотя бы одно событие
    if (events && events.length > 0) {
      const event = events[0]; // Берем самое первое

      container.innerHTML = `
                <events class="first-event__title">${event.title}</events>
                <div class="first-event__img-wrapper" style="--event-img: url('${event.imgUrl}')"></div>
                <p class="first-event__about">${event.shortDesc}</p>    
            `;
    } else {
      // ЕСЛИ МАССИВ ПУСТОЙ (или сервер прислал [])
      renderEmptyState(container);
    }
  } catch (err) {
    // ЕСЛИ СЕРВЕР ВЫКЛЮЧЕН
    renderEmptyState(container);
  }
}

// Функция для отрисовки "Ничего не нашли"
function renderEmptyState(container) {
  container.innerHTML = `
        <div class="empty-state">
            <img
                 class="empty-state__image"
                src="/public/icon-empty-state.png"
                alt=""
                width=""
                height=""
                loading="lazy"
            />
            <h3 class="empty-state__text">Мероприятий пока нет, загляните позже!</h3>
        </div>
    `;
}
