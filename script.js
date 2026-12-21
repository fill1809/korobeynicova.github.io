// Данные разделов сайта.
const works = {
    weddings: { title: "Свадьбы", image: "images/weddings.png" },
    theatre: { title: "Кино и театр", image: "images/theatre.png" },
    interior: { title: "Интерьер", image: "images/interior.png" }
};
// Фотографии используются как визуальные референсы учебного проекта.
// Изображения хранятся локально в папке images/.
const weddingExamples = [
    {
        title: "Церемония в цветочной арке",
        price: "от 15 000 ₽",
        image: "images/свадьба1.jpg",
        alt: "Свадебная церемония с белой цветочной аркой и золотыми стульями",
    },
    {
        title: "Оформление банкетного стола",
        price: "от 10 000 ₽",
        image: "images/свадьба2.jpg",
        alt: "Сервировка свадебного стола с цветами и свечами",
    },
    {
        title: "Выездная свадебная церемония",
        price: "от 35 000 ₽",
        image: "images/свадьба3.jpg",
        alt: "Цветочная арка и стулья для выездной церемонии",
    },
    {
        title: "Цветочная композиция для зала",
        price: "от 17 000 ₽",
        image: "images/свадьба4.jpg",
        alt: "Круглая цветочная арка в банкетном зале",
    },
    {
        title: "Романтическая сервировка",
        price: "от 9 000 ₽",
        image: "images/свадьба5.jpg",
        alt: "Праздничный свадебный стол с цветами и декором",
    },
];
const theatreExamples = [
    { title: "Декорация для театральной сцены", price: "от 45 000 ₽",
        image: "images/кино1.jpg", alt: "Театральная сценография" },
    { title: "Оформление съёмочного пространства", price: "от 55 000 ₽",
        image: "images/кино2.jpg", alt: "Декорация для съёмочной площадки" },
    { title: "Декор для камерного спектакля", price: "от 40 000 ₽",
        image: "images/кино3.jpg", alt: "Камерная театральная декорация" },
    { title: "Художественное оформление сцены", price: "от 60 000 ₽",
        image: "images/кино4.jpg", alt: "Художественное оформление сцены" },
];
const interiorExamples = [
    { title: "Декоративное оформление гостиной", price: "от 14 000 ₽",
        image: "images/интерьер1.jpg", alt: "Декоративное оформление интерьера" },
    { title: "Оформление фотозоны", price: "от 12 000 ₽",
        image: "images/интерьер2.jpg", alt: "Декоративная фотозона" },
    { title: "Сезонное оформление интерьера", price: "от 10 000 ₽",
        image: "images/интерьер3.jpg", alt: "Сезонное декоративное оформление" },
    { title: "Оформление витрины", price: "от 28 000 ₽",
        image: "images/интерьер4.jpg", alt: "Декоративное оформление витрины" },
];
const params = new URLSearchParams(window.location.search);
const workKey = params.get("work");
const detailPage = document.getElementById("detailPage");
if (workKey && works[workKey]) {
    const work = works[workKey];
    document.getElementById("homePage").hidden = true;
    detailPage.hidden = false;
    document.title = work.title + " — korobeynikova";
    document.getElementById("simpleDetail").hidden = true;
    if (workKey === "weddings") {
        document.getElementById("weddingGallery").hidden = false;
        initGallery(weddingExamples, "weddingTrack", "weddingPagination", "weddingGallery");
    }
    else if (workKey === "theatre") {
        document.getElementById("theatreGallery").hidden = false;
        initGallery(theatreExamples, "theatreTrack", "theatrePagination", "theatreGallery");
    }
    else if (workKey === "interior") {
        document.getElementById("interiorGallery").hidden = false;
        initGallery(interiorExamples, "interiorTrack", "interiorPagination", "interiorGallery");
    }
}
function initGallery(examples, trackId, paginationId, galleryId) {
    const gallery = document.getElementById(galleryId);
    const track = document.getElementById(trackId);
    const pagination = document.getElementById(paginationId);
    const previous = gallery.querySelector(".gallery-prev");
    const next = gallery.querySelector(".gallery-next");
    let currentIndex = 0;
    let visibleCount = getVisibleCount();
    track.innerHTML = examples.map((item, index) => `
    <article class="wedding-card">
      <div class="wedding-photo-link">
        <img src="${item.image}" alt="${item.alt}" loading="${index < 3 ? "eager" : "lazy"}" decoding="async">
      </div>
      <div class="wedding-card-caption">
        <p class="wedding-price">${item.price}</p>
        <h2>${item.title}</h2>
      </div>
    </article>
  `).join("");
    function getVisibleCount() {
        if (window.innerWidth <= 620)
            return 1;
        if (window.innerWidth <= 920)
            return 2;
        return 3;
    }
    function maxIndex() {
        return Math.max(0, examples.length - visibleCount);
    }
    function renderPagination() {
        const pages = maxIndex() + 1;
        pagination.innerHTML = Array.from(
          { length: pages },
          (_, index) => `
            <button
              class="gallery-dot${index === currentIndex ? " is-active" : ""}"
              type="button"
              aria-label="Показать набор ${index + 1}"
              aria-current="${index === currentIndex ? "true" : "false"}"
              data-index="${index}"
            ></button>
          `
        ).join("");
        pagination.querySelectorAll("button").forEach(button => {
            button.addEventListener("click", () => {
                currentIndex = Number(button.dataset.index);
                update();
            });
        });
    }
    function update() {
        currentIndex = Math.min(currentIndex, maxIndex());
        const card = track.querySelector(".wedding-card");
        const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
        const distance = card ? card.getBoundingClientRect().width + gap : 0;
        track.style.transform = `translateX(${-currentIndex * distance}px)`;
        previous.disabled = currentIndex === 0;
        next.disabled = currentIndex === maxIndex();
        renderPagination();
    }
    previous.addEventListener("click", () => {
        currentIndex = Math.max(0, currentIndex - 1);
        update();
    });
    next.addEventListener("click", () => {
        currentIndex = Math.min(maxIndex(), currentIndex + 1);
        update();
    });
    let resizeTimer;
    window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            const nextVisibleCount = getVisibleCount();
            if (nextVisibleCount !== visibleCount) {
                visibleCount = nextVisibleCount;
                currentIndex = Math.min(currentIndex, maxIndex());
            }
            update();
        }, 120);
    });
    update();
}
document.getElementById("currentYear").textContent = new Date().getFullYear();

