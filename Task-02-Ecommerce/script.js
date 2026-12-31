const cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const noProducts = document.getElementById("noProducts");

const formatPrice = price =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    renderCart();
}

function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);

    cartItems.replaceChildren();

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-cart";
        emptyMessage.textContent = "Your cart is currently empty.";
        cartItems.appendChild(emptyMessage);
    }

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h6");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = `${formatPrice(item.price)} × ${item.quantity}`;

        details.append(name, price);

        const actions = document.createElement("div");

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", `Decrease ${item.name} quantity`);

        decrease.addEventListener("click", () => {
            item.quantity--;

            if (item.quantity === 0) {
                cart.splice(cart.indexOf(item), 1);
            }

            renderCart();
        });

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute("aria-label", `Increase ${item.name} quantity`);

        increase.addEventListener("click", () => {
            item.quantity++;
            renderCart();
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.innerHTML = '<i class="bi bi-trash"></i>';
        remove.setAttribute("aria-label", `Remove ${item.name}`);

        remove.addEventListener("click", () => {
            cart.splice(cart.indexOf(item), 1);
            renderCart();
        });

        actions.append(decrease, increase, remove);
        row.append(details, actions);
        cartItems.appendChild(row);
    });

    document.getElementById("checkoutBtn").disabled = cart.length === 0;
}

document.querySelectorAll("[data-add-to-cart]").forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price) || price <= 0) return;

        addToCart(name, price);

        const originalText = button.innerHTML;
        button.innerHTML = '<i class="bi bi-check-circle"></i> Added';

        setTimeout(() => {
            button.innerHTML = originalText;
        }, 1200);
    });
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter-btn.active")?.classList.remove("active");
        button.classList.add("active");
        filterProducts();
    });
});

productSearch.addEventListener("input", filterProducts);

function filterProducts() {
    const searchText = productSearch.value.trim().toLowerCase();
    const category = document.querySelector(".filter-btn.active")?.dataset.categoryFilter || "all";

    let visibleCount = 0;

    document.querySelectorAll(".product-item").forEach(product => {
        const productCategory = product.dataset.category;
        const productText = product.textContent.toLowerCase();

        const matchesCategory = category === "all" || productCategory === category;
        const matchesSearch = productText.includes(searchText);

        const visible = matchesCategory && matchesSearch;

        product.hidden = !visible;

        if (visible) visibleCount++;
    });

    noProducts.hidden = visibleCount > 0;
}

document.querySelectorAll(".wishlist-btn").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.toggle("active");

        const icon = button.querySelector("i");
        icon.classList.toggle("bi-heart");
        icon.classList.toggle("bi-heart-fill");

        button.setAttribute(
            "aria-pressed",
            button.classList.contains("active")
        );
    });
});

document.getElementById("clearCartBtn").addEventListener("click", () => {
    cart.length = 0;
    renderCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length > 0) {
        alert("This is a demo store. Online checkout is not connected yet.");
    }
});

const newsletterForm = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formMessage.textContent = "Please enter a valid name.";
        formMessage.style.color = "#dc3545";
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#dc3545";
        return;
    }

    formMessage.textContent = `Thank you, ${name}! Your details have been validated successfully.`;
    formMessage.style.color = "#198754";

    newsletterForm.reset();
});

document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
        const menu = document.getElementById("navbarMenu");

        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

renderCart();
console.log("ShopEase JavaScript loaded successfully!");