function updateCartCount() {
    const countElements = document.querySelectorAll('#cart-count');
    countElements.forEach(el => {
        el.textContent = '0';
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    console.log('%c✅ ShopSphere Loaded Successfully!', 'color: #6366f1; font-weight: bold; font-size: 14px;');
});

window.updateCartCount = updateCartCount;
window.scrollToTop = scrollToTop;