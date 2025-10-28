// Select all needed elements
const plusButtons = document.querySelectorAll(".fa-plus-circle");
const minusButtons = document.querySelectorAll(".fa-minus-circle");
const deleteButtons = document.querySelectorAll(".fa-trash-alt");
const heartButtons = document.querySelectorAll(".fa-heart");

// Function to update total price
function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  document.querySelector(".total").textContent = `${total} $`;
}

// Increase quantity
plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });
});

// Decrease quantity
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });
});

// Delete item
deleteButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.closest(".card-body");
    card.remove();
    updateTotal();
  });
});

// Like (toggle heart color)
heartButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.classList.toggle("liked");
    this.style.color = this.classList.contains("liked") ? "red" : "black";
  });
});

// Initialize total
updateTotal();
