function openCart() {
  document.getElementById("cartSidebar").classList.add("active");
}

function closeCart() {
  document.getElementById("cartSidebar").classList.remove("active");
}

let quantity = 1;
let price = 135;

function increaseQty() {

  quantity++;

  document.getElementById("qty").innerHTML = quantity;

  updateSubtotal();
}

function decreaseQty() {

  if(quantity > 1){

    quantity--;

    document.getElementById("qty").innerHTML = quantity;

    updateSubtotal();
  }
}

function updateSubtotal(){

  let total = quantity * price;

  document.getElementById("subtotal").innerHTML =
  "Rs. " + total + ".00";
}

