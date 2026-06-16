// 1. Mock Database State (Using high-quality placeholder styling options from Unsplash)
const PRODUCTS = [
    { id: 1, title: "AURA Oversized Heavyweight Hoodie", category: "outerwear", price: 85.00, img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "Cyber-Track Technical Runners", category: "footwear", price: 140.00, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "Minimalist Nylon Utility Vest", category: "outerwear", price: 95.00, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=400" },
    { id: 4, title: "Streetwear Cargo Pack Bag", category: "accessories", price: 45.00, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400" },
    { id: 5, title: "Cargo Pocket Matrix Pants", category: "outerwear", price: 110.00, img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=400" },
    { id: 6, title: "Raw Canvas Industrial Cap", category: "accessories", price: 30.00, img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400" }
];

let cart = [];
let activeCategory = "all";
let searchQuery = "";

// 2. DOM Elements Selecting Target Framework Links
const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-chip");
const sortSelect = document.getElementById("sort-select");
const searchInput = document.getElementById("search-input");

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const drawerClose = document.getElementById("drawer-close");
const drawerOverlay = document.getElementById("drawer-overlay");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartCountElement = document.getElementById("cart-count");
const cartSubtotalElement = document.getElementById("cart-subtotal");

// 3. Render Product Cards Component Matrix
function renderProducts() {
    // Pipeline filtering operations
    let filtered = PRODUCTS.filter(p => {
        const matchesCategory = activeCategory === "all" || p.category === activeCategory;
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Pipeline Sort Evaluation
    const sortValue = sortSelect.value;
    if (sortValue === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    // Clean viewport and append maps
    productGrid.innerHTML = "";
    if (filtered.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #767676; padding: 40px 0;">No apparel fits your criteria.</p>`;
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="image-container">
                <img src="${product.img}" alt="${product.title}">
            </div>
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add To Bag</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 4. State Modification Management Rules (Shopping Cart Operations)
window.addToCart = function(productId) {
    const targetProduct = PRODUCTS.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...targetProduct, quantity: 1 });
    }

    updateCartUI();
    openCart();
};

function updateCartUI() {
    // Update Counter Widgets
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalCount;

    // Render Side Panel List rows
    cartItemsContainer.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const itemRow = document.createElement("div");
        itemRow.className = "cart-item";
        itemRow.innerHTML = `
            <img src="${item.img}" class="cart-item-img" alt="${item.title}">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    cartSubtotalElement.textContent = `$${subtotal.toFixed(2)}`;
}

window.changeQuantity = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    updateCartUI();
};

// Drawer Visibility Toggles
function openCart() { cartDrawer.classList.add("open"); }
function closeCart() { cartDrawer.classList.remove("open"); }

// 5. Binding Core Event Listeners
cartTrigger.addEventListener("click", openCart);
drawerClose.addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);

// Filter Selection Controls
document.getElementById("filter-buttons").addEventListener("click", (e) => {
    if (!e.target.classList.contains("filter-chip")) return;
    
    filterButtons.forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    
    activeCategory = e.target.getAttribute("data-category");
    renderProducts();
});

// Sort & Search Input Event Piping
sortSelect.addEventListener("change", renderProducts);
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// Initial View Execution
renderProducts();