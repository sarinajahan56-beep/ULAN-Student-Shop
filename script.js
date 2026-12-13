// ===== 1. SHARED CODE (used on every page) =====
// Names used to save things in the browser
var cartKey = "cart";
var discountKey = "discountCode";
var selectedKey = "selectedProduct";

// Find one jumper in the products array using its id
function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            return products[i];
        }
    }
    return null;
}

// Turn a number into a price like £24.99
function formatPrice(amount) {
    return "£" + amount.toFixed(2);
}

// Make the stock label (in stock, low stock or out of stock)
function stockLabel(product) {
    if (product.stock == 0) {
        return "<p class='stock-label stock-out'>Out of stock</p>";
    }
    if (product.stock <= 5) {
        return "<p class='stock-label stock-low'>Only " + product.stock + " left</p>";
    }
    return "<p class='stock-label stock-in'>In stock</p>";
}

// ----- Burger menu -----
var menuButton = document.getElementById("navToggle");
var menu = document.getElementById("mainMenu");

// Open the menu
function openMenu() {
    menu.classList.add("open");
    menuButton.setAttribute("aria-expanded", "true");
}

// Close the menu
function closeMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
}

// Click on the Menu button
menuButton.addEventListener("click", function () {
    if (menu.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

// Escape key closes the menu
document.addEventListener("keydown", function (event) {
    if (event.key == "Escape") {
        closeMenu();
        menuButton.focus();
    }
});

// Click anywhere else closes the menu
document.addEventListener("click", function (event) {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
    }
});

// ----- Cart (saved in localStorage) -----
function getCart() {
    var saved = localStorage.getItem(cartKey);
    if (saved === null) {
        return [];
    }
    return JSON.parse(saved);
}

// Save the cart
function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    showCartCount();
}

// Add a jumper to the cart (checks the stock first)
function addToCart(id, qty) {
    var product = findProduct(id);
    var cart = getCart();
    var line = null;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            line = cart[i];
        }
    }

    var inCart = 0;
    if (line !== null) {
        inCart = line.qty;
    }

    if (product.stock == 0) {
        return { ok: false, message: "Sorry, this jumper is out of stock." };
    }
    if (inCart + qty > product.stock) {
        return { ok: false, message: "Sorry, only " + product.stock + " in stock (you have " + inCart + " in your cart)." };
    }

    if (line !== null) {
        line.qty = line.qty + qty;
    } else {
        cart.push({ id: product.id, qty: qty });
    }
    saveCart(cart);
    return { ok: true, message: "Added " + qty + " x " + product.colour + " jumper to your cart." };
}

// Show how many items are in the cart (next to Cart in the menu)
// Draw the cart rows and work out the totals
function showCartCount() {
    var badge = document.getElementById("cartCount");
    var cart = getCart();
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].qty;
    }
    if (total > 0) {
        badge.textContent = total;
        badge.hidden = false;
    } else {
        badge.hidden = true;
    }
}

// Save the chosen jumper in sessionStorage and go to the item page
function viewItem(id) {
    sessionStorage.setItem(selectedKey, id);
    window.location.href = "item.html";
}

// Show the cart count when the page loads
showCartCount();

// ===== 2. PRODUCTS PAGE (products.html) =====
// Make the HTML for one product card
function makeCard(p) {
    var soldOut = (p.stock == 0);
    var html = "";

    if (soldOut) {
        html += "<article class='product out-of-stock'>";
    } else {
        html += "<article class='product'>";
    }
    html += "<div class='product-media'>";
    html += "<img class='arrPic' src='" + p.image + "' width='700' height='700' alt='" + p.colour + " jumper' loading='lazy'>";
    if (soldOut) {
        html += "<span class='badge badge-out'>Out of stock</span>";
    } else {
        html += "<span class='badge badge-sale'>Save " + formatPrice(p.wasPrice - p.price) + "</span>";
    }
    html += "</div>";
    html += "<h3 class='arrName'>" + p.name + " - " + p.colour + "</h3>";
    html += stockLabel(p);
    html += "<p class='arrDesc'>" + p.description + "</p>";
    html += "<p class='arrPrice'><span class='price-now'>" + formatPrice(p.price) + "</span> ";
    html += "<span class='price-was'><span class='visually-hidden'>Was </span><s>" + formatPrice(p.wasPrice) + "</s></span></p>";
    html += "<div class='card-actions'>";
    html += "<button type='button' class='btn btn-secondary view-btn' data-id='" + p.id + "'>View details</button>";
    if (soldOut) {
        html += "<button type='button' class='btn btn-primary' disabled>Unavailable</button>";
    } else {
        html += "<button type='button' class='btn btn-primary add-btn' data-id='" + p.id + "'>Add to cart</button>";
    }
    html += "</div>";
    html += "<p class='card-msg' id='msg" + p.id + "' role='status'></p>";
    html += "</article>";
    return html;
}

// "Add to cart" button on a card
function addFromCard() {
    var id = this.getAttribute("data-id");
    var result = addToCart(id, 1);
    var message = document.getElementById("msg" + id);
    message.textContent = result.message;
    if (result.ok) {
        message.className = "card-msg msg-ok";
    } else {
        message.className = "card-msg msg-error";
    }
}

// "View details" button (the cart uses it too)
function viewFromCard() {
    viewItem(this.getAttribute("data-id"));
}

// Draw all the cards (only the in stock ones if the box is ticked)
function showProducts() {
    var grid = document.getElementById("productGrid");
    var checkbox = document.getElementById("stockFilter");
    var info = document.getElementById("resultsInfo");
    var html = "";
    var shown = 0;

    for (var i = 0; i < products.length; i++) {
        if (checkbox.checked && products[i].stock == 0) {
            continue;
        }
        html += makeCard(products[i]);
        shown++;
    }
    grid.innerHTML = html;
    info.textContent = "Showing " + shown + " of " + products.length + " jumpers";

    var viewButtons = grid.getElementsByClassName("view-btn");
    for (var v = 0; v < viewButtons.length; v++) {
        viewButtons[v].addEventListener("click", viewFromCard);
    }
    var addButtons = grid.getElementsByClassName("add-btn");
    for (var a = 0; a < addButtons.length; a++) {
        addButtons[a].addEventListener("click", addFromCard);
    }
}

// Only runs on the products page
if (document.getElementById("productGrid")) {
    document.getElementById("stockFilter").addEventListener("change", showProducts);
    showProducts();
}

// ===== 3. ITEM PAGE (item.html) =====
// Show the jumper that was chosen
function showItem() {
    var box = document.getElementById("itemsMain");
    var product = findProduct(sessionStorage.getItem(selectedKey));

    if (product === null) {
        document.title = "Student Shop | No Item Selected";
        box.innerHTML = "<div class='message-box'><h1>No item selected</h1>" +
            "<p>Please choose a jumper from the products page first.</p>" +
            "<a href='products.html' class='btn btn-primary'>Browse products</a></div>";
        return;
    }

    document.title = product.name + " (" + product.colour + ") | Student Shop";
    var soldOut = (product.stock == 0);

    var html = "<div class='item-detail-card'>";
    html += "<div class='item-image-box'>";
    html += "<img class='item-detail-img' src='" + product.image + "' width='700' height='700' alt='" + product.colour + " jumper'>";
    html += "</div>";
    html += "<div class='item-info-box'>";
    html += "<h1 class='item-title'>" + product.name + "</h1>";
    html += "<p><strong>Colour:</strong> " + product.colour + "</p>";
    html += stockLabel(product);
    html += "<p class='item-price'><span class='price-now'>" + formatPrice(product.price) + "</span> ";
    html += "<span class='price-was'><span class='visually-hidden'>Was </span><s>" + formatPrice(product.wasPrice) + "</s></span> ";
    html += "<span class='badge badge-sale'>Save " + formatPrice(product.wasPrice - product.price) + "</span></p>";
    html += "<p class='item-desc'>" + product.description + "</p>";
    html += "<div class='qty-row'>";
    html += "<label for='qtyInput'>Quantity</label>";
    html += "<input type='number' id='qtyInput' class='qty-input' min='1' max='" + product.stock + "' value='1'";
    if (soldOut) {
        html += " disabled";
    }
    html += ">";
    html += "</div>";
    if (soldOut) {
        html += "<button type='button' class='btn btn-primary add-to-cart-btn' disabled>Out of stock</button>";
    } else {
        html += "<button type='button' id='addBtn' class='btn btn-primary add-to-cart-btn'>Add to cart</button>";
    }
    html += "<p id='itemMsg' class='card-msg' role='status'></p>";
    html += "<p id='viewCartRow' hidden><a href='cart.html' class='btn btn-secondary'>View cart</a></p>";
    html += "</div></div>";
    box.innerHTML = html;

    if (!soldOut) {
        document.getElementById("addBtn").addEventListener("click", function () {
            var qty = parseInt(document.getElementById("qtyInput").value);
            var message = document.getElementById("itemMsg");

            if (isNaN(qty) || qty < 1) {
                message.textContent = "Please enter a quantity of 1 or more.";
                message.className = "card-msg msg-error";
                return;
            }
            var result = addToCart(product.id, qty);
            message.textContent = result.message;
            if (result.ok) {
                message.className = "card-msg msg-ok";
                document.getElementById("viewCartRow").hidden = false;
            } else {
                message.className = "card-msg msg-error";
            }
        });
    }
}

// Only runs on the item page
if (document.getElementById("itemsMain")) {
    showItem();
}

// ===== 4. CART PAGE (cart.html) =====
// Total of the order (set in showCart, used by Checkout)
var orderTotal = 0;

// Discount codes and the percentage they take off
var discountCodes = {
    ULAN10: 10,
    STUDENT15: 15,
    WELCOME20: 20
};

// Make the HTML for one cart row
function makeCartRow(p, qty) {
    var name = p.name + " (" + p.colour + ")";
    var html = "<article class='cart-item'>";
    html += "<img class='cart-item-img' src='" + p.image + "' width='700' height='700' alt='" + p.colour + " jumper'>";
    html += "<div class='cart-item-details'>";
    html += "<h3 class='cart-item-title'>" + name + "</h3>";
    html += "<p class='cart-item-unit'>" + formatPrice(p.price) + " each</p>";
    html += "<button type='button' class='link-btn view-btn' data-id='" + p.id + "'>View item<span class='visually-hidden'>: " + name + "</span></button>";
    html += "</div>";
    html += "<div class='qty-control' role='group' aria-label='Quantity of " + name + "'>";
    html += "<button type='button' class='qty-btn minus-btn' data-id='" + p.id + "' aria-label='Decrease quantity'";
    if (qty <= 1) {
        html += " disabled";
    }
    html += ">-</button>";
    html += "<input type='number' class='qty-input' data-id='" + p.id + "' min='1' max='" + p.stock + "' value='" + qty + "' aria-label='Quantity of " + name + "'>";
    html += "<button type='button' class='qty-btn plus-btn' data-id='" + p.id + "' aria-label='Increase quantity'";
    if (qty >= p.stock) {
        html += " disabled";
    }
    html += ">+</button>";
    html += "</div>";
    html += "<p class='cart-item-total'>" + formatPrice(p.price * qty) + "</p>";
    html += "<button type='button' class='btn btn-outline remove-btn' data-id='" + p.id + "' aria-label='Remove " + name + " from cart'>Remove</button>";
    html += "</article>";
    return html;
}

function showCart() {
    var cart = getCart();
    var list = document.getElementById("CartItems");
    var html = "";
    var subtotal = 0;

    for (var i = 0; i < cart.length; i++) {
        var p = findProduct(cart[i].id);
        subtotal = subtotal + p.price * cart[i].qty;
        html += makeCartRow(p, cart[i].qty);
    }
    list.innerHTML = html;

    document.getElementById("emptyCart").hidden = (cart.length != 0);
    document.getElementById("cartLayout").hidden = (cart.length == 0);

    var code = localStorage.getItem(discountKey);
    var percent = 0;
    if (code !== null && discountCodes[code]) {
        percent = discountCodes[code];
    }
    var discount = subtotal * percent / 100;

    document.getElementById("summarySubtotal").textContent = formatPrice(subtotal);
    document.getElementById("summaryDiscount").textContent = "-" + formatPrice(discount);
    document.getElementById("summaryCode").textContent = "(" + code + ", " + percent + "% off)";
    orderTotal = subtotal - discount;
    document.getElementById("summaryTotal").textContent = formatPrice(orderTotal);
    document.getElementById("discountRow").hidden = (percent == 0);
    document.getElementById("removeCodeBtn").hidden = (percent == 0);

    connectCartButtons();
}

// Connect the buttons inside the cart rows
function connectCartButtons() {
    var i;
    var viewButtons = document.getElementsByClassName("view-btn");
    for (i = 0; i < viewButtons.length; i++) {
        viewButtons[i].addEventListener("click", viewFromCard);
    }
    var plusButtons = document.getElementsByClassName("plus-btn");
    for (i = 0; i < plusButtons.length; i++) {
        plusButtons[i].addEventListener("click", function () {
            changeQuantity(this.getAttribute("data-id"), 1);
        });
    }
    var minusButtons = document.getElementsByClassName("minus-btn");
    for (i = 0; i < minusButtons.length; i++) {
        minusButtons[i].addEventListener("click", function () {
            changeQuantity(this.getAttribute("data-id"), -1);
        });
    }
    var qtyBoxes = document.getElementsByClassName("qty-input");
    for (i = 0; i < qtyBoxes.length; i++) {
        qtyBoxes[i].addEventListener("change", function () {
            setQuantity(this.getAttribute("data-id"), parseInt(this.value));
        });
    }
    var removeButtons = document.getElementsByClassName("remove-btn");
    for (i = 0; i < removeButtons.length; i++) {
        removeButtons[i].addEventListener("click", function () {
            removeItem(this.getAttribute("data-id"));
        });
    }
}

// Set a quantity (never below 1 or above the stock)
function setQuantity(id, qty) {
    var product = findProduct(id);
    var cart = getCart();

    if (isNaN(qty) || qty < 1) {
        qty = 1;
    }
    if (qty > product.stock) {
        qty = product.stock;
    }
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart[i].qty = qty;
        }
    }
    saveCart(cart);
    showCart();
}

// The plus and minus buttons
function changeQuantity(id, change) {
    var cart = getCart();
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            setQuantity(id, cart[i].qty + change);
        }
    }
}

// Remove one item from the cart
function removeItem(id) {
    var cart = getCart();
    var newCart = [];
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id != id) {
            newCart.push(cart[i]);
        }
    }
    saveCart(newCart);
    document.getElementById("cartStatus").textContent = "Item removed from your cart.";
    showCart();
}

// Only runs on the cart page
if (document.getElementById("CartItems")) {
    // Empty cart button
    document.getElementById("clearCartBtn").addEventListener("click", function () {
        if (confirm("Empty your cart?")) {
            saveCart([]);
            localStorage.removeItem(discountKey);
            document.getElementById("cartStatus").textContent = "Your cart is now empty.";
            showCart();
        }
    });

    // Checkout button: empties the cart and shows the thank you message
    document.getElementById("checkoutBtn").addEventListener("click", function () {
        var total = orderTotal;
        saveCart([]);
        localStorage.removeItem(discountKey);
        showCart();
        document.getElementById("emptyCart").hidden = true;
        document.getElementById("orderDoneText").textContent = "Your order total was " + formatPrice(total) + ". This is a demo shop, so no payment was taken.";
        document.getElementById("orderDone").hidden = false;
        document.getElementById("cartStatus").textContent = "Order placed. Thank you.";
    });

    // Apply a discount code
    document.getElementById("discountForm").addEventListener("submit", function (event) {
        event.preventDefault();
        var message = document.getElementById("discountMsg");
        var code = document.getElementById("discountCode").value.trim().toUpperCase();

        if (code == "") {
            message.textContent = "Error: please enter a discount code.";
            message.className = "card-msg msg-error";
        } else if (!discountCodes[code]) {
            message.textContent = "Error: " + code + " is not a valid code.";
            message.className = "card-msg msg-error";
        } else {
            localStorage.setItem(discountKey, code);
            showCart();
            message.textContent = "Success: " + code + " applied (" + discountCodes[code] + "% off).";
            message.className = "card-msg msg-ok";
            document.getElementById("discountCode").value = "";
        }
    });

    // Remove the discount code
    document.getElementById("removeCodeBtn").addEventListener("click", function () {
        localStorage.removeItem(discountKey);
        showCart();
        var message = document.getElementById("discountMsg");
        message.textContent = "Discount code removed.";
        message.className = "card-msg msg-ok";
    });

    // Draw the cart when the page loads
    showCart();
}

// ===== 5. HOME PAGE (index.html) =====
// YouTube shows error 153 when the page is opened from a file, so show a link instead
var youtubeBox = document.getElementById("youtubeBox");

if (youtubeBox && window.location.protocol == "file:") {
    youtubeBox.innerHTML = "<div class='video-offline'>" +
        "<p>YouTube cannot play inside a page opened from a file.</p>" +
        "<a class='btn btn-primary' href='https://www.youtube.com/watch?v=vzbO3x3OUJQ' target='_blank' rel='noopener noreferrer'>Watch on YouTube (opens in a new tab)</a>" +
        "</div>";
}

