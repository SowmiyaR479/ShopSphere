let products = [];

async function loadProducts() {
  try {
    const response = await fetch('data/products.json');
    products = await response.json();
    return products;
  } catch (error) {
    console.error("Error loading products:", error);
    return [];
  }
}

function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function calculateDiscountedPrice(price, discount) {
  return Math.round(price * (1 - discount / 100));
}

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star text-warning"></i>';
    } else {
      stars += '<i class="far fa-star text-warning"></i>';
    }
  }
  return stars;
}