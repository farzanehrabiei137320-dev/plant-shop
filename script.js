```javascript
// مدیریت سبد خرید
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// به روز رسانی شمارش سبد خرید
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// ذخیره سبد خرید در localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// اضافه کردن محصول به سبد خرید
function addToCart(productId, quantity = 1) {
    // یافتن محصول در آرایه محصولات
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        alert('محصول یافت نشد!');
        return;
    }
    
    // بررسی وجود محصول در سبد خرید
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    
    if (existingItemIndex !== -1) {
        // اگر محصول قبلاً در سبد خرید است، تعداد آن را افزایش می‌دهیم
        cart[existingItemIndex].quantity += quantity;
    } else {
        // اگر محصول در سبد خرید نیست، آن را اضافه می‌کنیم
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            shortDescription: product.shortDescription,
            quantity: quantity
        });
    }
    
    // ذخیره سبد خرید و به روز رسانی شمارشگر
    saveCartToStorage();
    updateCartCount();
    
    // نمایش پیام موفقیت
    alert("${product.name} به سبد خرید اضافه شد!");
}

// حذف محصول از سبد خرید
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    displayCartItems(); // اگر در صفحه سبد خرید هستیم، لیست را به روز می‌کنیم
}

// تغییر تعداد محصول در سبد خرید
function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity = newQuantity;
        saveCartToStorage();
        updateCartCount();
        displayCartItems(); // اگر در صفحه سبد خرید هستیم، لیست را به روز می‌کنیم
    }
}

// نمایش محصولات در صفحه اصلی
function displayProducts() {
    const productsContainer = document.getElementById('products-container');
    
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.shortDescription}</p>
                <div class="product-price">${product.price.toLocaleString()} تومان</div>
                <div class="product-actions">
                    <a href="product.html?id=${product.id}" class="view-details">مشاهده جزئیات</a>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> افزودن به سبد
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
}

// نمایش جزئیات محصول
function displayProductDetails() {
    // دریافت ID محصول از URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    // یافتن محصول
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    // پر کردن اطلاعات محصول
    document.title = `${product.name} - گلدانک`;
    
    const productContainer = document.querySelector('.product-detail-container');
    if (productContainer) {
        productContainer.innerHTML = `
            <div class="product-gallery">
                <img id="main-image" src="${product.images[0]}" alt="${product.name}" class="main-image">
                <div class="thumbnail-container">
                    ${product.images.map((img, index) => `
                        <img src="${img}" alt="${product.name} - تصویر ${index + 1}" 
                             class="thumbnail ${index === 0 ? 'active' : ''}" 
                             onclick="changeMainImage('${img}', this)">
                    `).join('')}
                </div>
            </div>
            <div class="product-details">
                <h1>${product.name}</h1>
                <p class="full-description">${product.fullDescription}</p>
                
                <div class="specs">
                    <h3>مشخصات گیاه</h3>
                    <div class="spec-item">
                        <span class="spec-label">دسته‌بندی:</span>
                        <span class="spec-value">${product.category}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">سطح نگهداری:</span>
                        <span class="spec-value">${product.careLevel}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">نیاز نوری:</span>
                        <span class="spec-value">${product.light}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">آبیاری:</span>
                        <span class="spec-value">${product.watering}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">ارتفاع:</span>
                        <span class="spec-value">${product.height}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">سایز گلدان:</span>
                        <span class="spec-value">${product.potSize}</span>
                    </div>
                </div>
                
                <div class="detail-price">${product.price.toLocaleString()} تومان</div>
                
                <div class="quantity-selector">
                    <label for="quantity">تعداد:</label>
                    <button class="quantity-btn" onclick="decreaseQuantity()">-</button>
                    <input type="number" id="quantity" class="quantity-input" value="1" min="1" max="10">
                    <button class="quantity-btn" onclick="increaseQuantity()">+</button>
                </div>
                
                <div class="detail-actions">
                    <button class="btn" onclick="addToCartFromDetail(${product.id})">افزودن به سبد خرید</button>
                    <a href="index.html" class="back-to-products">بازگشت به محصولات</a>
                </div>
            </div>
        `;
    }
}

// تغییر تصویر اصلی در صفحه جزئیات محصول
function changeMainImage(src, element) {
    document.getElementById('main-image').src = src;
    
    // حذف کلاس active از همه thumbnailها
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    
    // اضافه کردن کلاس active به thumbnail کلیک شده
    element.classList.add('active');
}

// مدیریت تعداد در صفحه جزئیات محصول
function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let value = parseInt(quantityInput.value);
    if (value > 1) {
        quantityInput.value = value - 1;
    }
}

function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let value = parseInt(quantityInput.value);
    if (value < 10) {
        quantityInput.value = value + 1;
    }
}

// اضافه کردن به سبد خرید از صفحه جزئیات
function addToCartFromDetail(productId) {
    const quantityInput = document.getElementById('quantity');
    const quantity = parseInt(quantityInput.value);
    addToCart(productId, quantity);
}

// نمایش آیتم‌های سبد خرید
function displayCartItems() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartSummaryContainer = document.querySelector('.cart-summary');
    const emptyCartContainer = document.querySelector('.empty-cart');
    
    if (cart.length === 0) {
        // سبد خرید خالی است
        if (cartItemsContainer) cartItemsContainer.innerHTML = '';
        if (cartSummaryContainer) cartSummaryContainer.innerHTML = '';
        if (emptyCartContainer) emptyCartContainer.style.display = 'block';
        return;
    }
    
    // پنهان کردن پیام سبد خرید خالی
    if (emptyCartContainer) emptyCartContainer.style.display = 'none';
    
    // نمایش آیتم‌های سبد خرید
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        
        cart.forEach(item => {
            const totalPrice = item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-description">${item.shortDescription}</p>
                    <div class="cart-item-price">${item.price.toLocaleString()} تومان</div>
                    <div class="cart-item-controls">
                        <div class="cart-quantity">
                            <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span class="quantity-input">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">حذف</button>
                    </div>
                </div>
                <div class="cart-item-total">
                    <div class="total-price">${totalPrice.toLocaleString()} تومان</div>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    // نمایش خلاصه سبد خرید
    if (cartSummaryContainer) {
        const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const shipping = subtotal > 200000 ? 0 : 25000;
        const total = subtotal + shipping;
        
        cartSummaryContainer.innerHTML = `
            <h3>خلاصه سفارش</h3>
            <div class="summary-item">
                <span>جمع کل:</span>
                <span>${subtotal.toLocaleString()} تومان</span>
            </div>
            <div class="summary-item">
                <span>هزینه ارسال:</span>
                <span>${shipping === 0 ? 'رایگان' : shipping.toLocaleString() + ' تومان'}</span>
            </div>
            <div class="summary-item total">
                <span>مبلغ قابل پرداخت:</span>
                <span>${total.toLocaleString()} تومان</span>
            </div>
            <button class="btn" style="width: 100%; margin-top: 20px;" onclick="checkout()">تأیید و پرداخت</button>
            <a href="index.html" class="back-to-products" style="display: block; text-align: center; margin-top: 15px;">ادامه خرید</a>
        `;
    }
}

// پرداخت
function checkout() {
    if (cart.length === 0) {
        alert('سبد خرید شما خالی است!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`سفارش شما با مبلغ ${total.toLocaleString()} تومان ثبت شد. پرداخت در این نسخه نمایشی پیاده‌سازی نشده است.`);
    
    // خالی کردن سبد خرید پس از ثبت سفارش
    cart = [];
    saveCartToStorage();
    updateCartCount();
    displayCartItems();
}

// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', function() {
    // به روز رسانی شمارشگر سبد خرید
    updateCartCount();
    
    // بررسی صفحه فعلی و اجرای تابع مناسب
    if (window.location.pathname.includes('product.html')) {
        displayProductDetails();
    } else if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    } else {
        displayProducts();
    }
});
```

5. فایل product.html - صفحه جزئیات محصول:

```html
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>جزئیات محصول - گلدانک</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;700&display=swap" rel="stylesheet">
</head>
<body>
    <!-- هدر -->
    <header>
        <div class="container">
            <nav>
                <div class="logo">
                    <i class="fas fa-leaf"></i>
                    <h1>گلدانک</h1>
                </div>
                <ul class="nav-links">
                    <li><a href="index.html">خانه</a></li>
                    <li><a href="index.html#products">محصولات</a></li>
                    <li><a href="index.html#about">درباره ما</a></li>
                    <li><a href="index.html#contact">تماس با ما</a></li>
                </ul>
                <div class="cart-icon">
                    <a href="cart.html" id="cart-link">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-count">0</span>
                    </a>
                </div>
            </nav>
        </div>
    </header>

    <!-- بخش جزئیات محصول -->
    <main class="container">
        <section class="product-detail">
            <div class="product-detail-container">
                <!-- محتوای این بخش توسط JavaScript پر می‌شود -->
            </div>
        </section>
    </main>

    <!-- فوتر -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>گلدانک</h3>
                    <p>فروشگاه تخصصی گیاهان آپارتمانی</p>
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-telegram"></i></a>
                        <a href="#"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h3>لینک‌های مفید</h3>
                    <ul>
                        <li><a href="index.html">خانه</a></li>
                        <li><a href="index.html#products">محصولات</a></li>
                        <li><a href="index.html#about">درباره ما</a></li>
                        <li><a href="cart.html">سبد خرید</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>تماس با ما</h3>
                    <p><i class="fas fa-phone"></i> ۰۲۱-۱۲۳۴۵۶۷۸</p>
                    <p><i class="fas fa-envelope"></i> info@goldanak.ir</p>
                    <p><i class="fas fa-map-marker-alt"></i> تهران، خیابان ولیعصر</p>
                </div>
            </div>
            <div class="copyright">
                <p>© ۲۰۲۳ گلدانک. تمامی حقوق محفوظ است.</p>
            </div>
        </div>
    </footer>

    <script src="products.js"></script>
    <script src="script.js"></script>
</body>
</html>
```

6. فایل cart.html - صفحه سبد خرید:

```html
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>سبد خرید - گلدانک</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;700&display=swap" rel="stylesheet">
</head>
<body>
    <!-- هدر -->
    <header>
        <div class="container">
            <nav>
                <div class="logo">
                    <i class="fas fa-leaf"></i>
                    <h1>گلدانک</h1>
                </div>
                <ul class="nav-links">
                    <li><a href="index.html">خانه</a></li>
                    <li><a href="index.html#products">محصولات</a></li>
                    <li><a href="index.html#about">درباره ما</a></li>
                    <li><a href="index.html#contact">تماس با ما</a></li>
                </ul>
                <div class="cart-icon">
                    <a href="cart.html" id="cart-link">
                        <i class="fas fa-shopping-cart"></i>
                        <span id="cart-count">0</span>
                    </a>
                </div>
            </nav>
        </div>
    </header>

    <!-- بخش سبد خرید -->
    <main class="container">
        <section class="cart-page">
            <h1 class="cart-title">سبد خرید شما</h1>
            
            <div class="empty-cart" id="empty-cart-message">
                <i class="fas fa-shopping-cart"></i>
                <h3>سبد خرید شما خالی است</h3>
                <p>می‌توانید از صفحه محصولات، گیاهان مورد علاقه خود را به سبد خرید اضافه کنید.</p>
                <a href="index.html" class="btn continue-shopping">مشاهده محصولات</a>
            </div>
            
            <div class="cart-container">
                <div class="cart-items">
                    <!-- آیتم‌های سبد خرید توسط JavaScript به اینجا اضافه می‌شوند -->
                </div>
                <div class="cart-summary">
                    <!-- خلاصه سفارش توسط JavaScript به اینجا اضافه می‌شود -->
                </div>
            </div>
        </section>
    </main>

    <!-- فوتر -->
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>گلدانک</h3>
                    <p>فروشگاه تخصصی گیاهان آپارتمانی</p>
                    <div class="social-icons">
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-telegram"></i></a>
                        <a href="#"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
                <div class="footer-section">
                    <h3>لینک‌های مفید</h3>
                    <ul>
                        <li><a href="index.html">خانه</a></li>
                        <li><a href="index.html#products">محصولات</a></li>
                        <li><a href="index.html#about">درباره ما</a></li>
                        <li><a href="cart.html">سبد خرید</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>تماس با ما</h3>
                    <p><i class="fas fa-phone"></i> ۰۲۱-۱۲۳۴۵۶۷۸</p>
                    <p><i class="fas fa-envelope"></i> info@goldanak.ir</p>
                    <p><i class="fas fa-map-marker-alt"></i> تهران، خیابان ولیعصر</p>
                </div>
            </div>
            <div class="copyright">
                <p>© ۲۰۲۳ گلدانک. تمامی حقوق محفوظ است.</p>
            </div>
        </div>
    </footer>

    <script src="products.js"></script>
    <script src="script.js"></script>
</body>
</html>

```
