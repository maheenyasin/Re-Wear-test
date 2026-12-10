/* ReWear Member 4 - basic form validation and demo interactions */

document.addEventListener("DOMContentLoaded", () => {
  const sellForm = document.getElementById("sellForm");

  if (sellForm) {
    const message = document.getElementById("sellMsg");

    sellForm.addEventListener("submit", (event) => {
      event.preventDefault();
      message.textContent = "";

      // Use the browser's built-in checks for required fields, email, numbers and lengths.
      if (!sellForm.checkValidity()) {
        sellForm.reportValidity();
        message.textContent = "Please complete all required fields correctly.";
        return;
      }

      const price = Number(document.getElementById("price").value);
      if (!Number.isFinite(price) || price <= 0) {
        document.getElementById("price").setCustomValidity("Enter a price greater than zero.");
        document.getElementById("price").reportValidity();
        document.getElementById("price").setCustomValidity("");
        return;
      }

      message.textContent = "Thank you! Your product details have been submitted for this demo.";
      sellForm.reset();
    });
  }

  // Read the demo order details if they were saved by a checkout page.
  // If no checkout flow exists yet, the confirmation page displays its sample reference.
  const reference = document.getElementById("orderReference");
  const greeting = document.getElementById("confirmationGreeting");

  if (reference) {
    try {
      const order = JSON.parse(sessionStorage.getItem("rewearDemoOrder") || "null");
      if (order && order.reference) {
        reference.textContent = order.reference;
        if (greeting && order.name) {
          greeting.textContent = `Thank you, ${order.name}. Your order details have been recorded for this website demonstration.`;
        }
      }
    } catch (error) {
      // Keep the default confirmation content if browser storage is unavailable.
    }
  }
});
