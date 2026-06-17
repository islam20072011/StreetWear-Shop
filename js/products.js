function buyProduct(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCounter();

    alert("Товар добавлен в корзину!");
}

function updateCartCounter() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let counter = document.getElementById("cartCounter");

    if (counter) {

        counter.innerHTML = cart.length;

    }

}

function searchProducts() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let title = card.querySelector("h2").innerText.toLowerCase();

        if (title.includes(input)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

window.onload = function () {

    updateCartCounter();

}