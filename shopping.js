
/* =================================
   REWEAR - MEMBER 3 SHOPPING JS
================================= */

// PRODUCT INFORMATION

const product = {
    id: 1,
    name: "Brown Handbag",
    price: 1800
};


// GET CART DATA

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}


// GET WISHLIST DATA

function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
}


// ADD PRODUCT TO CART

const addCartButton = document.getElementById("add-cart");

if (addCartButton) {
    addCartButton.addEventListener("click", function () {

        const quantityInput = document.getElementById("quantity");
        const quantity = Number(quantityInput.value);
        const message = document.getElementById("product-message");

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
            message.textContent = "Please select a quantity between 1 and 5.";
            return;
        }

        let cart = getCart();

        let existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {

            if (existingProduct.quantity + quantity > 5) {
                message.textContent = "Maximum quantity allowed is 5.";
                return;
            }

            existingProduct.quantity += quantity;

        } else {

            cart.push({
                ...product,
                quantity: quantity
            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        message.textContent = "Product added to cart successfully!";
    });
}


// ADD PRODUCT TO WISHLIST

const addWishlistButton = document.getElementById("add-wishlist");

if (addWishlistButton) {
    addWishlistButton.addEventListener("click", function () {

        let wishlist = getWishlist();

        let alreadyExists = wishlist.some(item => item.id === product.id);

        if (!alreadyExists) {

            wishlist.push(product);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            document.getElementById("product-message").textContent =
                "Product added to wishlist!";

        } else {

            document.getElementById("product-message").textContent =
                "Product is already in your wishlist.";

        }

    });
}


// DISPLAY CART PRODUCTS

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    let cart = getCart();

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';

    }

    let total = 0;

    cart.forEach(function (item) {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Price: Rs. ${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: Rs. ${subtotal}</p>
            </div>

            <button class="remove-btn" data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

    document.getElementById("cart-total").textContent =
        "Total: Rs. " + total;


    // REMOVE CART PRODUCT

    cartItems.querySelectorAll(".remove-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            let id = Number(this.dataset.id);

            cart = cart.filter(item => item.id !== id);

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

        });

    });

}


// DISPLAY WISHLIST PRODUCTS

function displayWishlist() {

    const wishlistItems = document.getElementById("wishlist-items");

    if (!wishlistItems) return;

    let wishlist = getWishlist();

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistItems.innerHTML =
            '<p class="empty-message">Your wishlist is empty.</p>';

        return;
    }

    wishlist.forEach(function (item) {

        let div = document.createElement("div");

        div.className = "wishlist-item";

        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Price: Rs. ${item.price}</p>
            </div>

            <button class="remove-btn" data-id="${item.id}">
                Remove
            </button>
        `;

        wishlistItems.appendChild(div);

    });


    // REMOVE WISHLIST PRODUCT

    wishlistItems.querySelectorAll(".remove-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            let id = Number(this.dataset.id);

            wishlist = wishlist.filter(item => item.id !== id);

            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            displayWishlist();

        });

    });

}


// CHECKOUT FORM

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let cart = getCart();

        const message = document.getElementById("checkout-message");

        if (cart.length === 0) {

            message.textContent = "Your cart is empty. Add products first.";

            return;
        }

        message.textContent = "Your order has been placed successfully!";

        localStorage.removeItem("cart");

        checkoutForm.reset();

    });

}


// DISPLAY DATA WHEN PAGE LOADS

displayCart();
displayWishlist();
