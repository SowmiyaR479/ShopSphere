// Cart Management System

let cart = [];

function loadCart() {
  const savedCart = localStorage.getItem('shopsphere_cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function saveCart() {
  localStorage.setItem('shopsphere_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, quantity = 1) {
  loadCart();
  const product = getProductById(productId); // from products.js
  
  if (!product) {
    alert("Product not found!");
    return;
  }

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + quantity;
  } else {
    cart.push({
      ...product,
      quantity: quantity
    });
  }

  saveCart();
  alert(`${product.name} has been added to your cart!`);
}

function removeFromCart(productId) {
  loadCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  alert("Item removed from cart.");
}

function updateQuantity(productId, newQuantity) {
  loadCart();
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (newQuantity > 0) {
      item.quantity = newQuantity;
    } else {
      removeFromCart(productId);
    }
    saveCart();
  }
}

function getCartTotal() {
  loadCart();
  return cart.reduce((total, item) => {
    return total + (item.price * (item.quantity || 1));
  }, 0);
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    countEl.textContent = totalItems;
  }
}

function clearCart() {
  cart = [];
  saveCart();
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;