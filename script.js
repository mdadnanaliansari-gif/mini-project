// Shopping Cart

let cart = [];

let orders = [];

let total = 0;

let tokenNumber = 1000;


// Add Food to Cart

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total += price;

    document.getElementById("count").innerText =
        cart.length;

    displayCart();

}


// Display Cart

function displayCart() {

    let cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">
                ${item.name} - ₹${item.price}

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

    });

    document.getElementById("total").innerText =
        total;

}


// Remove Food from Cart

function removeItem(index) {

    total -= cart[index].price;

    cart.splice(index, 1);

    document.getElementById("count").innerText =
        cart.length;

    displayCart();

}


// Show Cart

function showCart() {

    document.getElementById("cart")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// Place Order

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food to your cart!");

        return;

    }

    tokenNumber++;

    let order = {

        token: "SC" + tokenNumber,

        items: [...cart],

        total: total,

        status: "Preparing"

    };

    orders.push(order);

    alert(
        "Order Placed Successfully!\nYour Token: "
        + order.token
    );

    cart = [];

    total = 0;

    document.getElementById("count").innerText = 0;

    displayCart();

}


// Track Order

function trackOrder() {

    let token = document
        .getElementById("tokenInput")
        .value.trim().toUpperCase();

    let order = orders.find(
        item => item.token === token
    );

    let status = document.getElementById("status");

    if (order) {

        status.innerHTML =
            "✅ Order Found!<br>" +
            "Token: " + order.token +
            "<br>Status: " + order.status +
            "<br>Total: ₹" + order.total;

    }

    else {

        status.innerHTML =
            "❌ Invalid Token Number!";

    }

}