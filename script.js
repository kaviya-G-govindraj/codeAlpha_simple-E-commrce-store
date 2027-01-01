
let cart = JSON.parse(localStorage.getItem("cart")) || []

function addToCart(name, price) {

    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();

    alert(name + " added to cart!");
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        cartTotal.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <h3>₹${item.price * item.quantity}</h3>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent = total.toLocaleString("en-IN");
}


function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();
    displayCart();
}


function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEase!");

    cart = [];

    saveCart();
    displayCart();
}


document.addEventListener("DOMContentLoaded", displayCart);