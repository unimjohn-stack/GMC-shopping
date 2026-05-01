// SELECT ELEMENTS
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// FUNCTION TO UPDATE TOTAL PRICE
function updateTotal() {
  let total = 0;

  const products = document.querySelectorAll(".card");

  products.forEach(product => {
    const price = parseInt(product.querySelector(".unit-price").innerText);
    const quantity = parseInt(product.querySelector(".quantity").innerText);

    total += price * quantity;
  });

  totalDisplay.innerText = total + " $";
}

// ➕ INCREASE QUANTITY
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.innerText++;

    updateTotal();
  });
});

// ➖ DECREASE QUANTITY
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;

    if (quantitySpan.innerText > 0) {
      quantitySpan.innerText--;
    }

    updateTotal();
  });
});

// 🗑️ DELETE PRODUCT
deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const cardBody = btn.closest(".card-body");
    cardBody.remove();

    updateTotal();
  });
});

// ❤️ LIKE BUTTON
likeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger");
  });
});