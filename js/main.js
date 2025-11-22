// ================================
// KHÔNG LOAD HEADER/FOOTER Ở ĐÂY!
// ================================
// Load header/footer đã được xử lý trong loadComponeents.js
// Nếu load ở đây nữa sẽ bị ghi đè DOM và phá search.


// ================================
// QUẢN LÝ USER ROLE
// ================================
document.addEventListener('DOMContentLoaded', function () {
    const defaultAdmin = {
        username: "admin",
        email: "admin@admin.com",
        password: "admin",
        userRole: "admin"
    };

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const adminExists = existingUsers.some(user => user.username === defaultAdmin.username);

    if (!adminExists) {
        existingUsers.push(defaultAdmin);
        localStorage.setItem("users", JSON.stringify(existingUsers));
        console.log("Default admin created:", defaultAdmin);
    } else {
        console.log("Default admin already exists.");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded and parsed");

    setTimeout(() => {
        const userRole = sessionStorage.getItem("userRole");
        console.log("User role:", userRole);

        const dropdownMenu = document.getElementById("dropdownMenu");
        const triggerButton = document.getElementById("triggerId");

        if (!dropdownMenu || !triggerButton) {
            console.warn("Dropdown menu or trigger button not found yet.");
            return;
        }

        if (userRole === "admin") {
            dropdownMenu.innerHTML = `
                <a class="dropdown-item" href="../html/admin-manage.html">Manage</a>
                <a class="dropdown-item" href="../html/logout.html">Logout</a>
            `;
            triggerButton.innerHTML = `<i class="fa-solid fa-user-shield"></i>`;
        } else if (userRole === "user") {
            dropdownMenu.innerHTML = `
                <a class="dropdown-item" href="../html/user-profile.html">User Profile</a>
                <a class="dropdown-item" href="../html/logout.html">Logout</a>
            `;
            triggerButton.innerHTML = `<i class="fa-solid fa-user"></i>`;
        } else {
            console.log("No user role found, default dropdown remains");
        }
    }, 200);
});


// ================================
// CATEGORY DROPDOWN NAVIGATION
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const dropdownItems = document.querySelectorAll('.dropdown-menu .nav-link');

    dropdownItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault();
            const filter = item.textContent.trim().toLowerCase();
            window.location.href = `../html/collection.html?filter=${filter}`;
        });
    });
});


// ================================
// CART / WISHLIST HELPERS
// ================================
function parsePrice(priceStr) {
    return typeof priceStr === 'number' ? priceStr : parseInt(priceStr.replace(/\./g, ''), 10);
}

function formatPrice(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}


// ================================
// CART FUNCTIONS
// ================================
function addToCart(product, size) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id && item.size === size);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            priceNumber: parsePrice(product.price),
            currency: product.currency,
            image: product.images[0],
            size: size,
            quantity: 1,
            code: `${product.id}/02`
        });
    }
    saveCart(cart);
    updateCartUI();
    alert(`${product.title} đã được thêm vào giỏ hàng!`);
}

function removeFromCart(productId, size) {
    const cart = getCart().filter(item => !(item.id === productId && item.size === size));
    saveCart(cart);
    updateCartUI();
}

function updateCartQuantity(productId, size, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId && item.size === size);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) removeFromCart(productId, size);
        else saveCart(cart);
        updateCartUI();
    }
}


// ================================
// CART UI UPDATE
// ================================
function updateCartUI() {
    const cart = getCart();
    const cartContainer = document.querySelector('#offcanvasCart .offcanvas-body');
    const counter = document.querySelector('[href="#offcanvasCart"] .counter');

    if (!cartContainer || !counter) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `<h2>Your order</h2><p>Giỏ hàng trống</p>`;
        counter.textContent = "0";
        return;
    }

    let total = 0;

    cartContainer.innerHTML = `
        <h2>Your order</h2>
        ${cart.map(item => {
            const itemTotal = item.priceNumber * item.quantity;
            total += itemTotal;
            return `
                <div class="product">
                    <div class="product-start">
                        <img src="${item.image}">
                        <div class="product-desc">
                            <a>${item.title}</a>
                            <p>Kích cỡ: ${item.size}</p>
                            <p class="product-code">${item.code}</p>
                        </div>
                    </div>

                    <div class="product-end">
                        <div class="quantity-controls">
                            <i class="fa fa-minus-circle" onclick="updateCartQuantity('${item.id}', '${item.size}', -1)"></i>
                            <span>${item.quantity}</span>
                            <i class="fa fa-plus-circle" onclick="updateCartQuantity('${item.id}', '${item.size}', 1)"></i>
                        </div>
                        <div class="product-price">${formatPrice(itemTotal)} ${item.currency}</div>
                        <i class="far fa-times-circle" onclick="removeFromCart('${item.id}', '${item.size}')"></i>
                    </div>
                </div>
            `;
        }).join("")}

        <div class="cart-total">
            <span>Total:</span>
            <span>${formatPrice(total)} đ</span>
        </div>
        <button id="checkoutButton" class="checkout-btn">Thanh toán</button>
    `;

    counter.textContent = cart.reduce((t, i) => t + i.quantity, 0);
}


// ================================
// WISHLIST FUNCTIONS
// ================================
function addToWishlist(product, size) {
    const wishlist = getWishlist();
    const exists = wishlist.find(item => item.id === product.id && item.size === size);

    if (!exists) {
        wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            priceNumber: parsePrice(product.price),
            currency: product.currency,
            image: product.images[0],
            size: size,
            code: `${product.id}/02`
        });
        saveWishlist(wishlist);
        updateWishlistUI();
        alert(`${product.title} đã được thêm vào danh sách yêu thích!`);
    } else {
        alert(`${product.title} đã có trong danh sách yêu thích!`);
    }
}

function removeFromWishlist(productId, size) {
    const wishlist = getWishlist().filter(item => !(item.id === productId && item.size === size));
    saveWishlist(wishlist);
    updateWishlistUI();
}


// ================================
// WISHLIST UI UPDATE
// ================================
function updateWishlistUI() {
    const wishlist = getWishlist();
    const wishlistContainer = document.querySelector('#offcanvasWishlist .offcanvas-body');
    const counter = document.querySelector('[href="#offcanvasWishlist"] .counter');

    if (!wishlistContainer || !counter) return;

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `<h2>Favorites</h2><p>Danh sách yêu thích trống</p>`;
        counter.textContent = "0";
        return;
    }

    wishlistContainer.innerHTML = `
        <h2>Favorites</h2>
        ${wishlist.map(item => `
            <div class="product">
                <div class="product-start">
                    <img src="${item.image}">
                    <div class="product-desc">
                        <a>${item.title}</a>
                        <p>Kích cỡ: ${item.size}</p>
                        <p class="product-code">${item.code}</p>
                    </div>
                </div>
                <div class="product-end">
                    <div class="product-price">${formatPrice(item.priceNumber)} ${item.currency}</div>
                    <i class="far fa-times-circle" onclick="removeFromWishlist('${item.id}', '${item.size}')"></i>
                </div>
            </div>
        `).join("")}
    `;

    counter.textContent = wishlist.length;
}


// ================================
// CHECKOUT REDIRECT
// ================================
document.addEventListener('click', function (event) {
    if (event.target && event.target.id === 'checkoutButton') {
        window.location.href = '../html/payment.html';
    }
});

