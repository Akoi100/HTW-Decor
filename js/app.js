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

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.toggle('active');
            // Animate hamburger to X
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans[0].style.transform = mobileMenuOverlay.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
            spans[1].style.opacity = mobileMenuOverlay.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = mobileMenuOverlay.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
        });

        // Close menu when clicking a link
        mobileMenuOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuOverlay.classList.remove('active');
                const spans = mobileMenuBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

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
