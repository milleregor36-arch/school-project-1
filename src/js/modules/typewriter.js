export function initTypewriter(element, text) {
  if (!element || !text) return;

  let index = 0;
  const speed = 50;
  element.innerHTML = ""; // Очищаем перед началом

  function type() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(type, speed);
    }
  }
  type();
}
