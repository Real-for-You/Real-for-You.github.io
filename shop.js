// ===== НАСТРОЙКИ =====
const ITEM_COUNT = 120;          // сколько товаров в магазине
const ITEMS_FOLDER = "assets/shop/";
const ITEM_EXTENSION = "webp";

// ===== ЭЛЕМЕНТЫ =====
let scrollPosition = 0;

const gallery = document.getElementById("gallery");
const overlay = document.getElementById("itemOverlay");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.getElementById("closeModal");

// ===== СОЗДАНИЕ ГАЛЕРЕИ =====
// item01 … item99, затем item100 … item120
const fragment = document.createDocumentFragment();

for (let i = 1; i <= ITEM_COUNT; i++) {
  const number = String(i).padStart(2, "0");

  const img = document.createElement("img");
  img.src = `${ITEMS_FOLDER}item${number}.${ITEM_EXTENSION}`;
  img.alt = `Товар ${i}`;
  img.loading = "lazy";
  img.decoding = "async";

  // если файла нет, картинка просто убирается из галереи
  img.addEventListener("error", () => img.remove());

  fragment.appendChild(img);
}

gallery.appendChild(fragment);

// ===== ОТКРЫТИЕ ТОВАРА =====
gallery.addEventListener("click", (e) => {
  const img = e.target.closest("img");
  if (!img) return;

  // запоминаем позицию скролла
  scrollPosition = window.scrollY;

  // подставляем картинку
  modalImage.src = img.src;

  // показываем overlay
  overlay.classList.add("active");

  // фиксируем страницу
  document.body.classList.add("no-scroll");
  document.body.style.top = `-${scrollPosition}px`;
});

// ===== ЗАКРЫТИЕ =====
// Через крестик
closeBtn.addEventListener("click", closeOverlay);

// По клику на фон
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    closeOverlay();
  }
});

// Функция закрытия
function closeOverlay() {
  overlay.classList.remove("active");

  document.body.classList.remove("no-scroll");
  document.body.style.top = "";

  window.scrollTo(0, scrollPosition);
}
