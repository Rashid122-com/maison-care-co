document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       Preloader
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 500); // Small delay to let animations sync
    });

    /* ==========================================================================
       Sticky Header
       ========================================================================== */
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load

    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
    }

    /* ==========================================================================
       Scroll Reveal Animations (IntersectionObserver)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-slide-right, .reveal-slide-left');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* ==========================================================================
       Smooth Scrolling for Anchor Links
       ========================================================================== */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                navLinksContainer.classList.remove('active');
                
                // Calculate offset for sticky header
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       Back to Top Button
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    /* ==========================================================================
       Before & After Slider
       ========================================================================== */
    const baSlider = document.querySelector('.ba-slider');
    const beforeImg = document.querySelector('.before-img');
    const baHandle = document.querySelector('.ba-handle');
    
    if (baSlider) {
        let isDragging = false;
        
        const moveHandle = (clientX) => {
            const sliderRect = baSlider.getBoundingClientRect();
            let position = ((clientX - sliderRect.left) / sliderRect.width) * 100;
            
            // Constrain between 0 and 100%
            position = Math.max(0, Math.min(position, 100));
            
            beforeImg.style.width = `${position}%`;
            baHandle.style.left = `${position}%`;
        };
        
        // Mouse Events
        baSlider.addEventListener('mousedown', (e) => {
            isDragging = true;
            moveHandle(e.clientX);
        });
        
        window.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveHandle(e.clientX);
        });
        
        // Touch Events
        baSlider.addEventListener('touchstart', (e) => {
            isDragging = true;
            moveHandle(e.touches[0].clientX);
        });
        
        window.addEventListener('touchend', () => {
            isDragging = false;
        });
        
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            // Prevent scrolling while dragging slider
            e.preventDefault(); 
            moveHandle(e.touches[0].clientX);
        }, { passive: false });
    }

    /* ==========================================================================
       FAQ Accordion
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            
            // Toggle current item
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
            
            // Close other items (optional)
            /*
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherItem = otherHeader.parentElement;
                    const otherContent = otherItem.querySelector('.accordion-content');
                    otherItem.classList.remove('active');
                    otherContent.style.maxHeight = null;
                }
            });
            */
        });
    });

    /* ==========================================================================
       Lightbox Gallery
       ========================================================================== */
    const masonryItems = document.querySelectorAll('.masonry-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    if (lightbox) {
        masonryItems.forEach(item => {
            item.addEventListener('click', () => {
                lightboxImg.src = item.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });
        });
        
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        // Close on clicking outside image
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    /* ==========================================================================
       Testimonial Carousel
       ========================================================================== */
    const track = document.querySelector('.testimonial-track');
    const cards = Array.from(document.querySelectorAll('.testimonial-card'));
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (track && cards.length > 0) {
        let currentIndex = 0;
        
        const updateCarousel = () => {
            const cardWidth = cards[0].getBoundingClientRect().width;
            track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
        };
        
        // Setup initial width calculation on resize
        window.addEventListener('resize', updateCarousel);
        
        nextBtn.addEventListener('click', () => {
            if (currentIndex < cards.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back to start
            }
            updateCarousel();
        });
        
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = cards.length - 1; // Loop to end
            }
            updateCarousel();
        });
    }

    /* ==========================================================================
       Form Submission Simulation
       ========================================================================== */
    const quoteForm = document.getElementById('quoteForm');
    
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;
            
            // Simulate network request
            setTimeout(() => {
                submitBtn.textContent = 'Request Submitted!';
                submitBtn.style.backgroundColor = '#0F5C4D';
                submitBtn.style.color = '#FFFFFF';
                submitBtn.style.opacity = '1';
                
                quoteForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    // Reset styling to CSS defaults
                    submitBtn.style = '';
                }, 3000);
            }, 1500);
        });
    }
});
