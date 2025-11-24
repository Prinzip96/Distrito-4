// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.header');
    const heroBurger = document.querySelector('.hero-burger');
    const hero = document.querySelector('.hero');
    
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        mobileMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === mobileMenu) {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Handle hash links when coming from another page - NO SCROLL, just let browser handle it
    // Removed automatic scrolling to prevent unwanted page movement
    
    // Header scroll effect
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Burger exit animation on scroll
            if (heroBurger && hero) {
                const heroBottom = hero.offsetTop + hero.offsetHeight;
                if (window.scrollY > heroBottom - window.innerHeight / 2) {
                    if (!heroBurger.classList.contains('exit')) {
                        heroBurger.classList.add('exit');
                    }
                } else {
                    heroBurger.classList.remove('exit');
                }
            }
        });
    }

    // Anchor links on same page - NO SMOOTH SCROLL, just jump instantly
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // If it's a link to another page with hash, let it navigate normally
            if (href.includes('index.html#') || href.includes('about.html#')) {
                return; // Let the browser handle the navigation
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header ? header.offsetHeight : 80;
                const targetPosition = target.offsetTop - headerHeight;
                // Instant scroll, no smooth animation
                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'auto'
                });
            }
        });
    });

    // Order button functionality - Opens Glovo
    const glovoUrl = 'https://glovoapp.com/es/es/store/distrito-4/'; // Ajusta esta URL con tu enlace de Glovo
    document.querySelectorAll('.order-btn-header, .order-btn-hero, .order-burger-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            window.open(glovoUrl, '_blank', 'noopener,noreferrer');
        });
    });

    // Location selector functionality
    const locationSelector = document.querySelector('.location-selector');
    if (locationSelector) {
        locationSelector.addEventListener('click', function() {
            alert('Selecciona tu ubicación: Centro, Norte, Sur, Este');
        });
    }

    // Start order button functionality - Opens Glovo
    const startOrderBtn = document.querySelector('.start-order-btn');
    if (startOrderBtn) {
        startOrderBtn.addEventListener('click', function() {
            window.open(glovoUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Carousel functionality - SIMPLE
    const productCards = document.querySelectorAll('.product-card');
    const leftArrow = document.querySelector('.arrow-left');
    const rightArrow = document.querySelector('.arrow-right');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;

    if (productCards.length > 0 && leftArrow && rightArrow) {
        function updateCarousel() {
            productCards.forEach((card, index) => {
                if (index === currentIndex) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        leftArrow.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + productCards.length) % productCards.length;
            updateCarousel();
        });

        rightArrow.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % productCards.length;
            updateCarousel();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                currentIndex = index;
                updateCarousel();
            });
        });

        // Initialize carousel
        updateCarousel();
    }

    // Lightbox functionality
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxVideoSource = document.getElementById('lightboxVideoSource');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            const src = this.getAttribute('data-src');

            if (type === 'image') {
                lightboxImage.src = src;
                lightboxImage.classList.add('active');
                lightboxVideo.classList.remove('active');
                lightboxVideo.pause();
            } else if (type === 'video') {
                lightboxVideoSource.src = src;
                lightboxVideo.load();
                lightboxVideo.classList.add('active');
                lightboxImage.classList.remove('active');
            }

            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', function() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
        lightboxVideo.pause();
    });

    // Close lightbox when clicking outside
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
            lightboxVideo.pause();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
            lightboxVideo.pause();
        }
    });
});
