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

    // Mobile Menu Toggle (Sidebar)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const menuOverlay = document.getElementById('menu-overlay');

    const toggleMenu = (show) => {
        if (show) {
            mobileMenuOverlay.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        } else {
            mobileMenuOverlay.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    };

    if (mobileMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            const isActive = mobileMenuOverlay.classList.contains('active');
            toggleMenu(!isActive);
        });

        // Close menu when clicking the overlay
        if (menuOverlay) {
            menuOverlay.addEventListener('click', () => toggleMenu(false));
        }

        // Close menu when clicking a link
        mobileMenuOverlay.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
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
