
// ДАННЫЕ ТОВАРОВ


const productsData = {



    1: {
        name: "Алые грёзы",
        price: 2599,
        category: "Цветочные букеты",
        image: "images/букет1.jpg",
        description: "Яркий букет из красных цветов. Прекрасный подарок для особенного момента."
    },

    2: {
        name: "Первый поцелуй",
        price: 3799,
        category: "Цветочные букеты",
        image: "images/букет2.jpg",
        description: "Нежность, от которой замирает сердце."
    },

    3: {
        name: "Розовый рассвет",
        price: 2699,
        category: "Цветочные букеты",
        image: "images/букет3.jpg",
        description: "Романтичный букет в розовых оттенках."
    },

    4: {
        name: "Белое облако",
        price: 4199,
        category: "Цветочные букеты",
        image: "images/букет4.png",
        description: "Воздушная композиция из нежных белых цветов."
    },

    5: {
        name: "Летнее настроение",
        price: 3499,
        category: "Цветочные букеты",
        image: "images/букет5.jpg",
        description: "Яркий и солнечный букет для хорошего настроения."
    },

    6: {
        name: "Красавица и чудовище",
        price: 699,
        category: "Цветочные букеты",
        image: "images/красавица_и_чудовище.jpg",
        description: "Кусочек любви, застывший в вечностиа."
    },




    7: {
        name: "Сладкий сюрприз",
        price: 1499,
        category: "Сладкие букеты",
        image: "images/сладкий букет.jpg",
        description: "Оригинальный сладкий букет для любителей вкусных подарков."
    },

    8: {
        name: "Сладкая фантазия",
        price: 2999,
        category: "Сладкие букеты",
        image: "images/сладкий букет2.jpg",
        description: "Необычная сладкая композиция, которая порадует близких."
    },

    9: {
        name: "Сладкое настроение",
        price: 3499,
        category: "Сладкие букеты",
        image: "images/сладкий букет3.jpg",
        description: "Красивый и вкусный подарок для любого праздника."
    },




    10: {
        name: "Клубничное сердце",
        price: 999,
        category: "Клубника в шоколаде",
        image: "images/клубника.jpg",
        description: "Сочная клубника в шоколаде — сладкий подарок для близких."
    },

    11: {
        name: "Шоколадная нежность",
        price: 1499,
        category: "Клубника в шоколаде",
        image: "images/клубника2.jpg",
        description: "Клубника в шоколаде с красивым оформлением."
    },

    12: {
        name: "Сладкая любовь",
        price: 1999,
        category: "Клубника в шоколаде",
        image: "images/клубника3.jpg",
        description: "Корзинка нежности с привкусом счастья."
    },


    // ПЛЮШЕВЫЕ ИГРУШКИ

    13: {
        name: "Плюшевое счастье",
        price: 1499,
        category: "Плюшевые игрушки",
        image: "images/плюшевый мишутка.jpg"

    },

    14: {
        name: "Обними меня",
        price: 4499,
        category: "Плюшевые игрушки",
        image: "images/плюшевый мишутка2.jpg"

    },

    15: {
        name: "Крошка-милашка",
        price: 999,
        category: "Плюшевые игрушки",
        image: "images/мишка.jpg"

    }

};


// Каталог


const catalogContainer = document.getElementById("catalog-container");

if (catalogContainer) {

    const categories = [
        "Цветочные букеты",
        "Сладкие букеты",
        "Клубника в шоколаде",
        "Плюшевые игрушки"
    ];

    categories.forEach(category => {


        const categoryProducts = Object.entries(productsData)
            .filter(([id, product]) => product.category === category);

        //  блок категории

        const categorySection = document.createElement("div");

        categorySection.className = "product-category";

        categorySection.innerHTML = `
            <h3>${category}</h3>
            <div class="products"></div>
        `;

        const productsGrid = categorySection.querySelector(".products");



        categoryProducts.forEach(([id, product]) => {

            const productCard = document.createElement("article");

            productCard.className = "product";

            productCard.innerHTML = `
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <h4>${product.name}</h4>

                    <p class="price">
                        ${product.price} ₽
                    </p>

                    <a
                        href="product.html?id=${id}"
                        class="product-link"
                    >
                        Подробнее
                    </a>

                </div>
            `;

            productsGrid.appendChild(productCard);

        });

        catalogContainer.appendChild(categorySection);

    });

}



// о товаре


const detailName = document.getElementById("detailName");

if (detailName) {


    const urlParams = new URLSearchParams(window.location.search);

    const productId = urlParams.get("id");

    const product = productsData[productId];

    if (product) {

        document.getElementById("detailName").textContent = product.name;

        document.getElementById("detailPrice").textContent =
            product.price + " ₽";

        document.getElementById("detailCategory").textContent =
            product.category;

        document.getElementById("detailDescription").textContent =
            product.description;

        document.getElementById("detailImage").src = product.image;

        document.getElementById("detailImage").alt = product.name;

        document.title = product.name + " — Dionis-flower";

    } else {

        detailName.textContent = "Товар не найден";

        document.getElementById("detailPrice").textContent = "";

        document.getElementById("detailCategory").textContent = "";

        document.getElementById("detailDescription").textContent =
            "К сожалению, такой товар не найден.";

        document.getElementById("detailImage").style.display = "none";

    }

}




const makeOrderButton = document.getElementById("makeOrder");

if (makeOrderButton) {

    makeOrderButton.addEventListener("click", () => {

        alert("Спасибо за интерес к нашему товару! Форма заказа скоро появится.");

    });

}



// профиль


const authModal = document.getElementById("authModal");

const openAuthButton = document.getElementById("openAuth");

const closeAuthButton = document.getElementById("closeAuth");


// Открытие окна

if (openAuthButton && authModal) {

    openAuthButton.addEventListener("click", () => {

        authModal.classList.add("active");

    });

}


// Закрытие окна

if (closeAuthButton && authModal) {

    closeAuthButton.addEventListener("click", () => {

        authModal.classList.remove("active");

    });

}


// Закрытие при нажатии на фон

if (authModal) {

    authModal.addEventListener("click", (event) => {

        if (event.target === authModal) {

            authModal.classList.remove("active");

        }

    });

}



// ПЕРЕКЛЮЧЕНИЕ ВХОДА И РЕГИСТРАЦИИ


const switchAuthButton = document.getElementById("switchAuth");

const authTitle = document.getElementById("authTitle");

const authSwitchText = document.getElementById("authSwitchText");

const authSubmitButton = document.querySelector(".auth-submit");

let isRegistration = false;


if (switchAuthButton) {

    switchAuthButton.addEventListener("click", () => {

        isRegistration = !isRegistration;

        if (isRegistration) {

            authTitle.textContent = "Регистрация";

            authSwitchText.textContent = "Уже есть аккаунт?";

            switchAuthButton.textContent = "Войти";

            authSubmitButton.textContent = "Зарегистрироваться";

        } else {

            authTitle.textContent = "Вход";

            authSwitchText.textContent = "Нет аккаунта?";

            switchAuthButton.textContent = "Зарегистрироваться";

            authSubmitButton.textContent = "Войти";

        }

    });

}



// ОТПРАВКА ФОРМЫ


const authForm = document.getElementById("authForm");

if (authForm) {

    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (isRegistration) {

            alert("Демонстрационная регистрация. Настоящий аккаунт пока не создаётся.");

        } else {

            alert("Демонстрационный вход. Авторизация пока не подключена.");

        }

        authForm.reset();

        authModal.classList.remove("active");

    });

}
