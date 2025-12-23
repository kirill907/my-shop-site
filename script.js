// Мобильное меню
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    menuToggle.querySelector('i').classList.toggle('fa-bars');
    menuToggle.querySelector('i').classList.toggle('fa-times');
});

// Закрытие меню при клике на ссылку
const mobileLinks = document.querySelectorAll('.nav-mobile a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuToggle.querySelector('i').classList.add('fa-bars');
        menuToggle.querySelector('i').classList.remove('fa-times');
    });
});

// Имитация добавления товара в корзину
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        alert(`Товар "${productName}" добавлен в корзину!`);
        this.textContent = 'Добавлено';
        this.style.backgroundColor = '#27ae60';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = 'В корзину';
            this.style.backgroundColor = '#3498db';
            this.disabled = false;
        }, 2000);
    });
});

// Поиск
const searchIcon = document.querySelector('.fa-search');
searchIcon.addEventListener('click', () => {
    const searchQuery = prompt('Введите название товара для поиска:');
    if (searchQuery) {
        alert(`Ищем товары по запросу: "${searchQuery}"`);
    }
});

// Корзина
const cartIcon = document.querySelector('.fa-shopping-cart');
cartIcon.addEventListener('click', () => {
    alert('Переход в корзину покупок');
});

// Профиль пользователя
const userIcon = document.querySelector('.fa-user');
userIcon.addEventListener('click', () => {
    alert('Переход в личный кабинет');
});