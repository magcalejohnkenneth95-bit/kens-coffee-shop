let cart = [];

// Add items to cart
function addToCart(item, price) {
  cart.push({ item, price });
  updateCart();
}

// Update cart display
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = `${c.item} - ₱${c.price}`;
    cartItems.appendChild(li);
    total += c.price;
  });

  cartTotal.textContent = total;

  // Fill order form automatically
  document.getElementById("orderItems").value = cart
    .map((c) => `${c.item} - ₱${c.price}`)
    .join("\n");
  document.getElementById("orderTotal").value = `₱${total}`;
}

// Checkout button -> scroll to order form
function goToOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add items first.");
    return;
  }
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// Handle order form submission (save to database)
document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);

  fetch("save_order.php", {
    method: "POST",
    body: formData,
  })
    .then((res) => res.text())
    .then((data) => {
      if (data.trim() === "success") {
        alert("✅ Thank you! Your order has been placed.");
        cart = [];
        updateCart();
        this.reset();
        document.getElementById("orderItems").value = "";
        document.getElementById("orderTotal").value = "";
      } else {
        alert("❌ Error saving order. Try again.");
      }
    })
    .catch(() => alert("❌ Server error. Please check XAMPP is running."));
});

// Handle contact form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const formData = new FormData(this);

  fetch("process_contact.php", {
    method: "POST",
    body: formData
  })
  .then(response => response.text())
  .then(data => {
    console.log("Contact Response:", data); // Debug log
    if (data.includes("success")) {
      alert("✅ Message sent! Thank you for contacting us.");
      this.reset();
    } else {
      alert("❌ Error sending message:\n" + data);
    }
  })
  .catch(error => {
    console.error("Fetch Error:", error);
    alert("❌ Could not connect to server.");
  });
});
