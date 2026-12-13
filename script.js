var cartKey = "cart";
var discountKey = "discountCode";
var selectedKey = "selectedProduct";

function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id == id) {
            return products[i];
        }
    }
    return null;
}

function formatPrice(amount) {
    return "£" + amount.toFixed(2);
}

function stockLabel(product) {
    if (product.stock == 0) {
        return "<p class='stock-label stock-out'>Out of stock</p>";
    }
    if (product.stock <= 5) {
        return "<p class='stock-label stock-low'>Only " + product.stock + " left</p>";
    }
    return "<p class='stock-label stock-in'>In stock</p>";
}

var menuButton = document.getElementById("navToggle");
var menu = document.getElementById("mainMenu");

function openMenu() {
    menu.classList.add("open");
    menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
    if (menu.classList.contains("open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key == "Escape") {
        closeMenu();
        menuButton.focus();
    }
});

document.addEventListener("click", function (event) {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
        closeMenu();
    }
});

function getCart() {
    var saved = localStorage.getItem(cartKey);
    if (saved === null) {
        return [];
    }
    return JSON.parse(saved);
}

function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    showCartCount();
}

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

function viewItem(id) {
    sessionStorage.setItem(selectedKey, id);
    window.location.href = "item.html";
}

showCartCount();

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
    html += "<span class='price-was'><span class='visually-hidden'>Was </span><s>" +