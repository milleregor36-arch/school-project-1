export async function loadAllEvents() {
  const grid = document.querySelector('#events-all');
  if (!grid) return;

  try {
    const response = await fetch('http://localhost:3000/api/events');
    const events = await response.json();

    if (events && events.length > 0) {
      grid.innerHTML = events.map(event => `
                <div class="event-body">
                    <div class="event-body__image" style="--event-img: url('${event.imgUrl}')"></div>
                    <div class="event-body__info">
                        <h2 class="info-title">${event.title}</h2>
                        <p class="info-desc">${event.fullDesc}</p>
                        <a href="${event.externalLink}" target="_blank" class="event-button-link">
                            Cтраница события
                        </a>
                    </div>
                </div>
            `).join('');
    } else {
      // Твоя функция заглушки, если массив пуст
      renderEmptyState(grid);
    }
  } catch (err) {
    console.error("Ошибка загрузки мероприятий:", err);
    renderEmptyState(grid);
  }
}