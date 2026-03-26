import {initTypewriter} from "./typewriter.js";

export async function initRandomQuote() {
  const quoteContainer = document.querySelector('#quote-section');
  if (!quoteContainer) return;

  try {
    const response = await fetch('http://localhost:3000/api/random-quote');
    const data = await response.json();

    quoteContainer.innerHTML = `
            <div class="quote-content">
              <blockquote class="quote-content__text">
                  <cite>${data.author}</cite>
                  <p id="typewriter-target" >“${data.text}”</p>
              </blockquote>
              <div class="quote-content__image">
                <img src="${data.img}" alt="Author Image">
              </div>
              
            </div>
        `;

        const target = document.querySelector('#typewriter-target');
        initTypewriter(target, data.text);
  } catch (err) {
    console.error("Ошибка загрузки цитаты:", err);
    quoteContainer.style.display = 'none'; // Скрываем секцию, если сервер упал
  }
}