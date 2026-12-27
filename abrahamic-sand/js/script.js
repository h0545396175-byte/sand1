const cart = [];

const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const checkoutModal = document.getElementById("checkout-modal");

function renderCart() {
  cartCountEl.textContent = cart.length;
  cartItemsEl.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <span>${item.name}</span>
        <button class="remove-btn" data-index="${index}">✕</button>
      `;
      cartItemsEl.appendChild(li);
    });
  }

  cartTotalEl.textContent = total;
}

document.querySelectorAll(".btn-add").forEach((btn) => {
  btn.addEventListener("click", () => {
    cart.push({
      name: btn.dataset.name,
      price: Number(btn.dataset.price),
    });
    renderCart();
    cartDrawer.classList.remove("hidden");
  });
});

cartItemsEl.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    const idx = Number(e.target.dataset.index);
    cart.splice(idx, 1);
    renderCart();
  }
});

document.getElementById("open-cart-btn").addEventListener("click", () => {
  cartDrawer.classList.remove("hidden");
});

document.getElementById("close-cart-btn").addEventListener("click", () => {
  cartDrawer.classList.add("hidden");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  cartDrawer.classList.add("hidden");
  checkoutModal.classList.remove("hidden");
  cart.length = 0;
  renderCart();
});

document.getElementById("close-modal-btn").addEventListener("click", () => {
  checkoutModal.classList.add("hidden");
});

renderCart();
