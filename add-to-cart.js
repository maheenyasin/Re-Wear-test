function getProduct(card) {
  const name = card.querySelector("h3").textContent.trim();
  const price = Number(card.querySelector(".price").textContent.replace(/\D/g, ""));
  // cart.html needs a number as the id. product.html uses 1 for the handbag.
  const id = name === "Brown Handbag" ? 1 :
    [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 1000000007, 7);
  return { id, name, price };
}

function showMessage(text) {
  const message = document.getElementById("cartMessage");
  if (message) message.textContent = text;
}

document.querySelectorAll(".add-cart").forEach(function (cartButton) {
  const card = cartButton.closest(".product");
  let wishButton = card.querySelector(".wishlist-btn");
  if (!wishButton) {
    wishButton = document.createElement("button");
    wishButton.type = "button";
    wishButton.className = "btn wishlist-btn";
    wishButton.textContent = "Add to Wishlist";
    wishButton.style.marginTop = "8px";
    cartButton.after(wishButton);
  }

  cartButton.addEventListener("click", function () {
    const product = getProduct(card);
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const found = cart.find(item => item.id === product.id);
    if (found && found.quantity >= 5) {
      showMessage("Maximum quantity allowed is 5.");
      return;
    }
    if (found) found.quantity++;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    showMessage(product.name + " added to cart!");
  });

  wishButton.addEventListener("click", function () {
    const product = getProduct(card);
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (wishlist.some(item => item.id === product.id)) {
      showMessage(product.name + " is already in your wishlist.");
      return;
    }
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    showMessage(product.name + " added to wishlist!");
  });
});
