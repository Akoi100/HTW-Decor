// HTW Decor Upgrade - Demo Logic

document.addEventListener('DOMContentLoaded', () => {
    // Update Cart Count from LocalStorage
    const updateCartCount = () => {
        const cartCountElements = document.querySelectorAll('[id^="cart-count"]');
        const cartCount = localStorage.getItem('cartCount') || 0;
        
        cartCountElements.forEach(el => {
            if (el.tagName === 'A') {
                el.textContent = `Cart (${cartCount})`;
            } else {
                el.textContent = cartCount;
            }
        });
    };

    updateCartCount();

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.step, .glass, section h2').forEach(el => {
        // el.classList.add('opacity-0'); // Initial state for observer
        observer.observe(el);
    });
});

// Clear cart for demo reset (Optional utility)
function resetDemo() {
    localStorage.removeItem('cartCount');
    location.reload();
}
