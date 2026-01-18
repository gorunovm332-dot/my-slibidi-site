
    let cart = [];
    
    // Элементы DOM
    const cartBtn = document.querySelector('.cart-btn');
    const cartModal = document.getElementById('cartModal');
    const closeCartBtn = document.querySelector('.close-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalElement = document.querySelector('.total-price');
    const cartCountElement = document.querySelector('.cart-count');
    const cartEmptyElement = document.querySelector('.cart-empty');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    // Данные товаров
    const products = [
        { id: 1, name: 'Мармелад "Фруктовый микс"', price: 450, image: 'https://via.placeholder.com/100x100/ffcccc/333333?text=Мармелад' },
        { id: 2, name: 'Зефир "Ванильное облако"', price: 380, image: 'https://via.placeholder.com/100x100/ccffcc/333333?text=Зефир' },
        { id: 3, name: 'Печенье "Овсяное с клюквой"', price: 320, image: 'https://via.placeholder.com/100x100/ffcc99/333333?text=Печенье' },
        { id: 4, name: 'Шоколад "Молочный с фундуком"', price: 280, image: 'https://via.placeholder.com/100x100/ccccff/333333?text=Шоколад' }
    ];
    
    // Открытие/закрытие корзины
    cartBtn.addEventListener('click', function() {
        cartModal.classList.add('active');
        updateCartDisplay();
    });
    
    closeCartBtn.addEventListener('click', function() {
        cartModal.classList.remove('active');
    });
    
    // Закрытие корзины при клике вне её области
    document.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Добавление товара в корзину
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            const product = products.find(p => p.id === productId);
            
            if (product) {
                addToCart(product);
                showNotification(`${product.name} добавлен в корзину!`);
            }
        });
    });
    
    // Функция добавления в корзину
    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartCount();
        updateCartDisplay();
        saveCartToLocalStorage();
    }
    
    // Обновление счетчика корзины
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }