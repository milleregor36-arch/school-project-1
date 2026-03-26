import express from 'express';
import cors from 'cors';
const app = express();

app.use(cors());
app.use(express.json());
const users = [
  {
    login: "teacher1",
    password: "123",
    role: "teacher",
    firstName: "Иван",
    lastName: "Петров",
  },
  {
    login: "student3",
    password: "qwerty",
    role: "student",
    firstName: "Анастасия",
    lastName: "Петровна",
  },
  {
    login: "student4",
    password: "qwerty",
    role: "student",
    firstName: "Никита",
    lastName: "Морозов",
  },
  {
    login: "student1",
    password: "qwerty",
    role: "student",
    firstName: "Виталий",
    lastName: "Иванов",
  },
  {
    login: "student2",
    password: "qwerty",
    role: "student",
    firstName: "Егор",
    lastName: "Миллер",
  },
];

// Эндпоинт для входа
app.post('/api/login', (req, res) => {
  const { login, password } = req.body;

  // Ищем пользователя в массиве
  const user = users.find(u => u.login === login && u.password === password);

  if (user) {
    // Если нашли — отправляем успех и данные (БЕЗ пароля для безопасности)
    const { password, ...userData } = user;
    res.json({
      success: true,
      user: userData
    });
  } else {
    // Если не нашли — отправляем ошибку
    res.status(401).json({
      success: false,
      message: "Неверный логин или пароль"
    });
  }
});

const quotes = [
  {
    text: " - Программирование — это не то, что ты знаешь, а то, о чем ты можешь догадаться.",
    author: "Крис Пайн",
    img: "/quote-images/image-quote2.png"
  },
  {
    text: " - Жизнь похожа на езду на велосипеде. Чтобы сохранить равновесие, ты должен продолжать двигаться.",
    author: "Альберт Эйнштейн",
    img: "/quote-images/image-quote1.png"
  }
];

const events = [
  {
    id: 1,
    title: "Фестиваль ярмарка",
    imgUrl: "/events-images/event1.jpg",
    shortDesc: "Семейные традиции начинаются здесь: с общего смеха, ароматной выпечки и выбранного вместе сувенир.",
    fullDesc: "   Семейные традиции начинаются здесь: с общего смеха, ароматной выпечки и выбранного вместе сувенира. На нашем фестивале-ярмарке вас ждут уникальные изделия ручной работы, творческие мастер-классы и уютная атмосфера для самых близких. Приходите за вдохновением и моментами, из которых складывается история вашей семьи!",
    externalLink: "https://example.com"
  },
];

const schedule = {
  today: [
    { name: "Математика", room: "301" },
    { name: "Физика", room: "205" },
    { name: "Информатика", room: "215" }
  ],
  tomorrow: [
    { name: "История", room: "102" },
    { name: "Литература", room: "404" },
    { name: "Английский", room: "305" }
  ]
};

// Эндпоинт для получения расписания
app.get('/api/schedule', (req, res) => {
  res.json(schedule);
});

// Эндпоинт для всех мероприятий
app.get('/api/events', (req, res) => {
  res.json(events);
});

// Эндпоинт для ПЕРВОГО мероприятия (для карточки на дашборде)
app.get('/api/events/first', (req, res) => {
  if (events.length > 0) {
    res.json(events[0]);
  } else {
    res.status(404).json({ message: "Мероприятия не найдены" });
  }
});

// Эндпоинт для получения случайной цитаты
app.get('/api/random-quote', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json(quotes[randomIndex]);
});

app.get('/api/duty', (req, res) => {
  // Выбираем только учеников из общего массива пользователей
  const students = users.filter(u => u.role === 'student');

  if (students.length < 2) return res.json({ dutyToday: [], nextDuty: "Мало учеников" });

  // Считаем количество дней с начала эпохи Unix
  const now = new Date();
  const dayTimestamp = Math.floor(now / (1000 * 60 * 60 * 24));

  // Вычисляем индекс первой пары (умножаем на 2, так как дежурят по двое)
  const index1 = (dayTimestamp * 2) % students.length;
  const index2 = (dayTimestamp * 2 + 1) % students.length;

  const dutyToday = [students[index1], students[index2]];

  res.json({
    dutyToday: dutyToday.map(s => `${s.firstName[0]}. ${s.lastName}`), // Формат "И. Иванов"
    rawToday: dutyToday.map(s => s.login) // Для проверки "Вы дежурите"
  });
});

// Запуск
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Бэкенд запущен на http://localhost:${PORT}`);
});
