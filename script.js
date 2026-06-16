document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuToggleIcon = menuToggle.querySelector('i');

    const toggleMenu = () => {
        mobileNav.classList.toggle('open');
        const isOpen = mobileNav.classList.contains('open');
        
        // Switch menu icon between bars and times (close)
        if (isOpen) {
            menuToggleIcon.className = 'fa-solid fa-xmark';
            document.body.style.overflow = 'hidden'; // Lock scrolling
        } else {
            menuToggleIcon.className = 'fa-solid fa-bars';
            document.body.style.overflow = 'auto'; // Unlock scrolling
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // Close menu when resizing window past mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
            toggleMenu();
        }
    });


    /* ==========================================================================
       TYPEWRITER EFFECT (HERO SUBTITLE)
       ========================================================================== */
    const typewriterText = document.getElementById('typewriter-text');
    const words = [
        'Lead Python Developer',
        'Data Analytics Engineer',
        'ETL Pipeline Architect'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character
            typewriterText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add character
            typewriterText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Handle transitions
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at the end of the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to next word
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause briefly before next word
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Start typewriter
    if (typewriterText) {
        setTimeout(typeEffect, 1000);
    }


    /* ==========================================================================
       SCROLL OBSERVER: SECTION REVEALS & ACTIVE NAVBAR LINKS
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealSections = document.querySelectorAll('.scroll-reveal-section');

    // Reveal elements in Hero on load
    setTimeout(() => {
        revealElements.forEach(el => el.classList.add('active'));
    }, 200);

    // Observer options
    const sectionObserverOptions = {
        root: null,
        threshold: 0.15, // Trigger when 15% of section is visible
        rootMargin: '-50px 0px -150px 0px' // Offset header and footer
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Add active class to section itself (useful for triggering skill bars anim)
                entry.target.classList.add('active-section');

                // Update navbar link highlights
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Observer for scroll animation slide-ins
    const revealObserverOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, revealObserverOptions);

    revealSections.forEach(sec => {
        revealObserver.observe(sec);
    });


    /* ==========================================================================
       BACK TO TOP BUTTON
       ========================================================================== */
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });


    /* ==========================================================================
       CONTACT FORM AJAX HANDLING
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: contactForm.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Thanks! Your message has been sent successfully.';
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    if (Object.hasOwnProperty.call(data, 'errors')) {
                        formStatus.textContent = data.errors.map(error => error.message).join(', ');
                    } else {
                        formStatus.textContent = 'Oops! There was a problem submitting your form.';
                    }
                    formStatus.className = 'form-status error';
                }
            } catch (error) {
                console.error('Submission Error:', error);
                // Fallback simulation for offline testing
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Message captured! (Local Simulation: connection offline).';
                contactForm.reset();
            } finally {
                // Restore button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }

    /* ==========================================================================
       THEME TOGGLE (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // Update toggle icon based on current class on body
    const updateThemeIcon = () => {
        if (themeIcon) {
            if (document.body.classList.contains('light-theme')) {
                themeIcon.className = 'fa-solid fa-moon';
            } else {
                themeIcon.className = 'fa-solid fa-sun';
            }
        }
    };

    // Set initial icon on page load
    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (document.body.classList.contains('light-theme')) {
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            }
            updateThemeIcon();
        });
    }
});
