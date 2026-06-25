let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* 💾 Save */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* 🛒 ADD */
function addToCart(name, price, image) {
  cart.push({ name, price, image });
  saveCart();
  updateCartUI();
}

/* 🧾 UPDATE CART UI */
function updateCartUI() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const totalBox = document.getElementById("cart-total");

  if (cartCount) {
    cartCount.innerText = cart.length;
  }

  if (!cartItems) return;

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <div class="cart-left">
        <img src="${item.image}">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
      </div>

      <button onclick="removeItem(${index})">Remove</button>
    `;

    cartItems.appendChild(div);
  });

  if (totalBox) {
    totalBox.innerText = "Total: ₹" + total;
  }
}

/* ❌ REMOVE */
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

/* 🧹 CLEAR */
function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

/* 🚀 INIT */
updateCartUI();

function toggleCart() {
  const sidebar = document.getElementById("cart-sidebar");
  sidebar.classList.toggle("active");
}