
/* =====================================
   RELAX ENTERPRISES
   Shopping Cart System
===================================== */

const CART_STORAGE_KEY = "relaxEnterprisesCart";

// 1. GET CART FROM LOCAL STORAGE
function getCartItems() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Could not load shopping cart:", error);
        return [];
    }
}

// 2. SAVE CART TO LOCAL STORAGE
function saveCartItems(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
}

// 3. ADD PRODUCT TO CART
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) {
        console.error("Product not found:", productId);
        return;
    }

    const cart = getCartItems();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCartItems(cart);
    alert(product.name + " has been added to your cart!");
}

// 4. REMOVE PRODUCT FROM CART
function removeFromCart(productId) {
    const updatedCart = getCartItems().filter(
        item => item.id !== productId
    );

    saveCartItems(updatedCart);
}

// 5. UPDATE PRODUCT QUANTITY
function updateCartQuantity(productId, quantity) {
    const cart = getCartItems();
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    const newQuantity = parseInt(quantity, 10);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    item.quantity = newQuantity;
    saveCartItems(cart);
}

// 6. CLEAR THE ENTIRE CART
function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    updateCartCount();
}

// 7. GET FULL PRODUCT DETAILS FOR CART ITEMS
function getDetailedCartItems() {
    return getCartItems().map(cartItem => {
        const product = products.find(
            item => item.id === cartItem.id
        );

        if (!product) return null;

        return {
            ...product,
            quantity: cartItem.quantity,
            subtotal: product.price === null
                ? null
                : product.price * cartItem.quantity
        };
    }).filter(item => item !== null);
}

// 8. CALCULATE CART TOTAL
function getCartTotal() {
    return getDetailedCartItems().reduce((total, item) => {
        return total + (item.subtotal ?? 0);
    }, 0);
}

// 9. COUNT ALL ITEMS IN CART
function getCartCount() {
    return getCartItems().reduce(
        (total, item) => total + item.quantity,
        0
    );
}

// 10. UPDATE CART COUNT DISPLAY
function updateCartCount() {
    const countElements = document.querySelectorAll(".cart-count");

    countElements.forEach(element => {
        element.textContent = getCartCount();
    });
}

// 11. INITIALISE CART COUNT WHEN PAGE LOADS
document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
});
