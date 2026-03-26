export async function initDutyCard() {
  const container = document.querySelector('#duty-card');
  const currentUser = JSON.parse(localStorage.getItem('user'));
  if (!container || !currentUser) return;

  try {
    const response = await fetch('http://localhost:3000/api/duty');
    const data = await response.json();

    // Проверяем, дежурит ли текущий пользователь сегодня
    const isMeDuty = data.rawToday.includes(currentUser.login);

    // Формируем список имен для вывода
    let dutyDisplay = data.dutyToday;
    if (isMeDuty) {
      // Заменяем свое имя на "Вы"
      dutyDisplay = data.dutyToday.map(name => {
        const myShortName = `${currentUser.firstName[0]}. ${currentUser.lastName}`;
        return name === myShortName ? "Вы" : name;
      });
    }

    container.innerHTML = `
              <div class="class-information-duty">
                <h3 class="class-information-duty__title"><span>Дежурные</span><span>на сегодня:</span></h3>
                <p class="class-information-duty__names">${dutyDisplay[0]}</p>
                <p class="class-information-duty__names">${dutyDisplay[1]}</p>
              </div>
              <div class="person-information-duty">
                <div class="person-information-duty__status ${isMeDuty ? 'active' : ''}">
                  ${isMeDuty ? 'Сегодня ваша очередь!' : 'Сегодня вы не дежурите'}
                </div>
                <div class="person-information-duty__pass">0</div>
              </div>
        `;
  } catch (err) {
    console.error("Ошибка загрузки дежурств", err);
  }
}
