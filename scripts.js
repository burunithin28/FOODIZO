document.addEventListener("DOMContentLoaded", () => {
  let currentSlideIndex = 0;
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".control-dot");
  let autoSlideTimer;

  if (slides.length > 0) {
    slides.forEach((s, i) => s.classList.remove("active"));
    dots.forEach((d, i) => d.classList.remove("active"));
    slides[0].classList.add("active");
    dots[0].classList.add("active");
  }

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
  }

  function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(currentSlideIndex);
  }

  function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    showSlide(currentSlideIndex);
  }

  window.changeSlide = function (direction) {
    if (direction === 1) {
      nextSlide();
    } else {
      prevSlide();
    }
    resetAutoSlide();
  };

  window.currentSlide = function (index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
    resetAutoSlide();
  };

  function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 4000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  if (slides.length > 0) {
    startAutoSlide();
  }

  const sliderContainer = document.querySelector(".slider-container");
  if (sliderContainer) {
    sliderContainer.addEventListener("mouseenter", () => {
      clearInterval(autoSlideTimer);
    });

    sliderContainer.addEventListener("mouseleave", () => {
      startAutoSlide();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      window.changeSlide(-1);
    } else if (e.key === "ArrowRight") {
      window.changeSlide(1);
    }
  });
  const menuItems = [
    {
      id: 1,
      name: "Classic Cheeseburger",
      description:
        "Juicy beef patty, cheddar, lettuce, tomato, pickles, special sauce.",
      price: 12.99,
      image: "https://placehold.co/400x300/FCA5A5/FFFFFF?text=Burger",
    },
    {
      id: 2,
      name: "Spicy Chicken Tacos",
      description:
        "Three soft tacos with grilled spicy chicken, pico de gallo, and avocado crema.",
      price: 10.5,
      image: "https://placehold.co/400x300/FDBA74/FFFFFF?text=Tacos",
    },
    {
      id: 3,
      name: "Vegetable Pizza (12 inch)",
      description:
        "Fresh vegetables, mozzarella, tomato sauce on a thin crust.",
      price: 15.0,
      image: "https://placehold.co/400x300/A78BFA/FFFFFF?text=Pizza",
    },
    {
      id: 4,
      name: "Caesar Salad",
      description:
        "Crisp romaine lettuce, croutons, parmesan, classic Caesar dressing.",
      price: 8.75,
      image: "https://placehold.co/400x300/93C5FD/FFFFFF?text=Salad",
    },
    {
      id: 5,
      name: "French Fries",
      description: "Golden crispy French fries, perfectly salted.",
      price: 4.0,
      image: "https://placehold.co/400x300/D1D5DB/FFFFFF?text=Fries",
    },
    {
      id: 6,
      name: "Chocolate Lava Cake",
      description:
        "Warm chocolate cake with a molten center, served with vanilla ice cream.",
      price: 7.5,
      image: "https://placehold.co/400x300/FECACA/FFFFFF?text=Dessert",
    },
  ];

  let cart = [];
  const dynamicMenuItemsContainer =
    document.getElementById("dynamic-menu-items");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  const checkoutButton = document.getElementById("checkout-button");
  const emptyCartMessage = document.getElementById("empty-cart-message");
  const messageBox = document.getElementById("message-box");
  const messageText = document.getElementById("message-text");
  const closeMessageBoxButton = document.getElementById("close-message-box");
  const dummyOrderButtons = document.querySelectorAll(".add-to-cart-dummy");

  function showMessageBox(message) {
    messageText.textContent = message;
    messageBox.classList.remove("hidden");
  }

  function hideMessageBox() {
    messageBox.classList.add("hidden");
  }
  if (closeMessageBoxButton) {
    closeMessageBoxButton.addEventListener("click", hideMessageBox);
  }

  function renderMenuItems() {
    if (!dynamicMenuItemsContainer) return;
    dynamicMenuItemsContainer.innerHTML = "";

    menuItems.forEach((item) => {
      const menuItemElement = document.createElement("div");
      menuItemElement.classList.add("menu-item-card");
      menuItemElement.innerHTML = `
                <img src="${item.image}" alt="${
        item.name
      }" class="menu-item-image" onerror="this.onerror=null;this.src='https://placehold.co/400x300/D1D5DB/FFFFFF?text=No+Image';">
                <div class="menu-item-info">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <p class="menu-item-description">${item.description}</p>
                    <div class="menu-item-actions">
                        <span class="menu-item-price">$${item.price.toFixed(
                          2
                        )}</span>
                        <button class="add-to-cart-btn" data-item-id="${
                          item.id
                        }">Add to Cart</button>
                    </div>
                </div>
            `;
      dynamicMenuItemsContainer.appendChild(menuItemElement);
    });

    document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
      button.addEventListener("click", (event) => {
        const itemId = parseInt(event.target.dataset.itemId);
        addItemToCart(itemId, event.target);
      });
    });
  }

  function addItemToCart(itemId, buttonElement = null) {
    const selectedItem = menuItems.find((item) => item.id === itemId);
    if (!selectedItem) return;

    const existingCartItem = cart.find((item) => item.id === itemId);

    if (existingCartItem) {
      existingCartItem.quantity++;
    } else {
      cart.push({ ...selectedItem, quantity: 1 });
    }
    updateCartDisplay();
    showMessageBox(`${selectedItem.name} added to cart!`);

    if (buttonElement) {
      buttonElement.classList.add("added-feedback");
      buttonElement.textContent = "Added!";
      setTimeout(() => {
        buttonElement.classList.remove("added-feedback");
        buttonElement.textContent = "Add to Cart";
      }, 600);
    }
  }

  function removeItemFromCart(itemId) {
    const itemToRemove = document.querySelector(
      `.cart-item[data-item-id="${itemId}"]`
    );
    if (itemToRemove) {
      itemToRemove.classList.add("removed");
      itemToRemove.addEventListener(
        "animationend",
        () => {
          cart = cart.filter((item) => item.id !== itemId);
          updateCartDisplay();
        },
        { once: true }
      );
    } else {
      cart = cart.filter((item) => item.id !== itemId);
      updateCartDisplay();
    }
  }
  function decreaseItemQuantity(itemId) {
    const itemToUpdate = cart.find((item) => item.id === itemId);
    if (itemToUpdate) {
      itemToUpdate.quantity--;
      if (itemToUpdate.quantity <= 0) {
        removeItemFromCart(itemId);
      } else {
        updateCartDisplay();
      }
    }
  }
  function increaseItemQuantity(itemId) {
    const itemToUpdate = cart.find((item) => item.id === itemId);
    if (itemToUpdate) {
      itemToUpdate.quantity++;
      updateCartDisplay();
    }
  }

  function updateCartDisplay() {
    if (
      !cartItemsContainer ||
      !cartTotalSpan ||
      !checkoutButton ||
      !emptyCartMessage
    )
      return;

    const existingCartItemIdsInDom = Array.from(cartItemsContainer.children)
      .map((el) => parseInt(el.dataset.itemId))
      .filter((id) => !isNaN(id));

    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      emptyCartMessage.classList.remove("hidden");
      checkoutButton.disabled = true;
    } else {
      emptyCartMessage.classList.add("hidden");
      checkoutButton.disabled = false;
      cart.forEach((item) => {
        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("cart-item");
        cartItemElement.dataset.itemId = item.id;
        if (!existingCartItemIdsInDom.includes(item.id)) {
          cartItemElement.classList.add("added");
        }

        total += item.price * item.quantity;
        cartItemElement.innerHTML = `
                    <img src="${item.image}" alt="${
          item.name
        }" class="cart-item-image" onerror="this.onerror=null;this.src='https://placehold.co/80x80/D1D5DB/FFFFFF?text=No+Image';">
                    <div class="cart-item-details">
                        <p class="cart-item-name">${item.name}</p>
                        <p class="cart-item-price-qty">$${item.price.toFixed(
                          2
                        )} x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn decrease-qty" data-item-id="${
                          item.id
                        }">-</button>
                        <span class="cart-qty">${item.quantity}</span>
                        <button class="cart-qty-btn increase-qty" data-item-id="${
                          item.id
                        }">+</button>
                        <button class="remove-from-cart-btn" data-item-id="${
                          item.id
                        }">Remove</button>
                    </div>
                `;
        cartItemsContainer.appendChild(cartItemElement);
      });

      document.querySelectorAll(".remove-from-cart-btn").forEach((button) => {
        button.addEventListener("click", (event) => {
          const itemId = parseInt(event.target.dataset.itemId);
          removeItemFromCart(itemId);
        });
      });
      document.querySelectorAll(".decrease-qty").forEach((button) => {
        button.addEventListener("click", (event) => {
          const itemId = parseInt(event.target.dataset.itemId);
          decreaseItemQuantity(itemId);
        });
      });
      document.querySelectorAll(".increase-qty").forEach((button) => {
        button.addEventListener("click", (event) => {
          const itemId = parseInt(event.target.dataset.itemId);
          increaseItemQuantity(itemId);
        });
      });
    }

    cartTotalSpan.textContent = total.toFixed(2);
  }

  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      if (cart.length > 0) {
        showMessageBox(
          `Order placed successfully! Total: $${cartTotalSpan.textContent}. Thank you for your purchase!`
        );
        cart = [];
        updateCartDisplay();
      } else {
        showMessageBox(
          "Your cart is empty. Please add items before checking out."
        );
      }
    });
  }

  dummyOrderButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const dummyItemId = parseInt(event.target.dataset.itemId);
      let mappedItemId;
      if (dummyItemId === 1) mappedItemId = menuItems[0].id;
      else if (dummyItemId === 2) mappedItemId = menuItems[1].id;
      else if (dummyItemId === 3) mappedItemId = menuItems[2].id;
      else if (dummyItemId === 4) mappedItemId = menuItems[3].id;
      else mappedItemId = null;

      if (mappedItemId !== null) {
        addItemToCart(mappedItemId, event.target);
      } else {
        showMessageBox(
          "This item is not yet available for ordering in the full menu. Please check the 'Our Full Menu' section."
        );
      }
    });
  });

  renderMenuItems();
  updateCartDisplay();
});
