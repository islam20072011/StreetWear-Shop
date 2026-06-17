let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");

let total = 0;

if(cart.length === 0){

    cartItems.innerHTML = "<h2>Корзина пуста</h2>";

}
else{

    cart.forEach((item,index)=>{

        total += item.price;

        cartItems.innerHTML += `

        <div class="cart-card">

        <h2>${item.name}</h2>

        <h3>${item.price}€</h3>

        <button onclick="removeItem(${index})">

        Удалить

        </button>

        </div>

        `;

    });

}

document.getElementById("total").innerHTML =
"Общая сумма: " + total + "€";

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}