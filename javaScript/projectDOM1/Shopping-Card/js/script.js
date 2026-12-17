const plusBtnList = document.querySelectorAll(".fa-plus-circle");
const minusBtnList = document.querySelectorAll(".fa-minus-circle");
const trashBtnList = document.querySelectorAll(".fa-trash-alt");
const heartBtnList = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

// 1. Recalculate total across all remaining cards
function updateCartTotal() {
  let sum = 0;
  const allCards = document.querySelectorAll(".card");

  console.log(allCards);

  for (const card of allCards) {
    const price =
      parseFloat(card.querySelector(".unit-price")?.textContent) || 0;
    const qty = Number(card.querySelector(".quantity")?.textContent) || 0;
    sum += price * qty;
  }

  if (total) {
    total.textContent = ` ${sum} $ `;
  }
}

// 2. Plus buttons
for (const plsBtn of plusBtnList) {
  plsBtn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling;
    quantitySpan.textContent = Number(quantitySpan.textContent) + 1;
    updateCartTotal();
  });
}

// 3. Minus buttons
for (const minusBtn of minusBtnList) {
  minusBtn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;
    const currentQty = Number(quantitySpan.textContent) || 0;

    if (currentQty > 0) {
      quantitySpan.textContent = currentQty - 1;
      updateCartTotal();
    }
  });
}

// 4. Trash (delete) buttons
for (const trashBtn of trashBtnList) {
  trashBtn.addEventListener("click", function () {
    // Removes the outer wrapper (.card-body) holding the entire product card
    const outerWrapper = this.closest(".card")?.parentElement;
    outerWrapper?.remove();
    updateCartTotal();
  });
}

// 5. Heart (like) buttons
for (const heartBtn of heartBtnList) {
  heartBtn.addEventListener("click", function () {
    this.style.color = this.style.color === "red" ? "" : "red";
  });
}
