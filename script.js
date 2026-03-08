let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product){

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

alert(product + " added to cart");

}

if(document.getElementById("cart-items")){

let cartItems=document.getElementById("cart-items");

cart.forEach(item=>{

let li=document.createElement("li");

li.textContent=item;

cartItems.appendChild(li);

});

}