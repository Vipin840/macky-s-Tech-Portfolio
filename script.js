// ===== Projects Data =====
const projectsData = [
    {
        id: 1,
        name: "E-Commerce Platform",
        category: "web",
        tech: ["React", "Node.js", "MongoDB", "Stripe"],
        description: "A full-featured e-commerce platform with payment integration, user authentication, and admin dashboard.",
        icon: "🛒"
    },
    {
        id: 2,
        name: "Fitness Tracker App",
        category: "app",
        tech: ["React Native", "Firebase", "Redux"],
        description: "Mobile app for tracking workouts, nutrition, and fitness goals with real-time synchronization.",
        icon: "💪"
    },
    {
        id: 3,
        name: "CRM System",
        category: "software",
        tech: ["Vue.js", "Laravel", "MySQL", "Redis"],
        description: "Comprehensive customer relationship management system with analytics and reporting features.",
        icon: "📊"
    },
    {
        id: 4,
        name: "Restaurant Website",
        category: "web",
        tech: ["Next.js", "Tailwind CSS", "Sanity CMS"],
        description: "Modern restaurant website with online ordering, menu management, and reservation system.",
        icon: "🍽️"
    },
    {
        id: 5,
        name: "Social Media App",
        category: "app",
        tech: ["Flutter", "Firebase", "Cloud Functions"],
        description: "Cross-platform social media application with real-time messaging and content sharing.",
        icon: "📱"
    },
    {
        id: 6,
        name: "Inventory Management",
        category: "software",
        tech: ["Angular", "Spring Boot", "PostgreSQL"],
        description: "Enterprise inventory management system with barcode scanning and automated reporting.",
        icon: "📦"
    },
    {
        id: 7,
        name: "Portfolio Website",
        category: "web",
        tech: ["React", "GSAP", "Framer Motion"],
        description: "Creative portfolio website with smooth animations and interactive elements.",
        icon: "🎨"
    },
    {
        id: 8,
        name: "Food Delivery App",
        category: "app",
        tech: ["React Native", "Node.js", "MongoDB"],
        description: "Food delivery mobile app with real-time tracking, multiple payment options, and order management.",
        icon: "🍕"
    },
    {
        id: 9,
        name: "ERP Solution",
        category: "software",
        tech: [".NET", "SQL Server", "Azure"],
        description: "Enterprise resource planning solution for managing business operations and resources.",
        icon: "🏢"
    }
];

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
let contactForm = document.getElementById('contactForm');
const scrollToTopBtn = document.getElementById('scrollToTop');

// ===== Theme Toggle Functionality =====
// toggleTheme is defined in inline script in index.html
// This ensures it's available for onclick attribute
// No additional logic needed - CSS handles everything via data-theme

// ===== Mobile Menu Toggle =====
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger');
    const navMenuEl = document.getElementById('navMenu');
    const navLinksEl = document.querySelectorAll('.nav-link');
    
    if (hamburgerBtn && navMenuEl) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburgerBtn.classList.toggle('active');
            navMenuEl.classList.toggle('active');
            document.body.style.overflow = navMenuEl.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a nav link
        navLinksEl.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenuEl.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenuEl.classList.contains('active') && 
                !hamburgerBtn.contains(e.target) && 
                !navMenuEl.contains(e.target)) {
                hamburgerBtn.classList.remove('active');
                navMenuEl.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close menu on window resize (if menu is open and screen becomes larger)
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navMenuEl.classList.contains('active')) {
                hamburgerBtn.classList.remove('active');
                navMenuEl.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide scroll to top button
    if (scrollToTopBtn) {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// Scroll to top functionality
if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ===== Enhanced Smooth Scrolling =====
function smoothScrollTo(targetId) {
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        smoothScrollTo(targetId);
    });
});

// Smooth scroll for CTA buttons
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            smoothScrollTo(href);
        }
    });
});

// ===== Update Active Nav Link =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Project Filter =====
function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length === 0 || projectCards.length === 0) {
        return;
    }
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Initialize project filters
document.addEventListener('DOMContentLoaded', () => {
    initializeProjectFilters();
});

window.addEventListener('load', () => {
    initializeProjectFilters();
});

// Retry mechanism for project filters
setTimeout(() => {
    initializeProjectFilters();
}, 500);

// ===== Contact Form Handling with EmailJS =====
// 📧 Production-ready EmailJS integration
// All form submissions will be sent directly to: vipinkumarbj807@gmail.com

// EmailJS Configuration
// Replace these placeholders with your actual EmailJS credentials
const EMAILJS_CONFIG = {
    publicKey: '2tuT-SkB4OuWNXB6T',      // Replace with your EmailJS Public Key
    serviceID: 'service_6mlkhej',      // Replace with your EmailJS Service ID
    templateID: 'template_maitji4',    // Replace with your EmailJS Template ID
    toEmail: 'vipinkumarbj807@gmail.com'  // All messages will be sent to this email
};

// Initialize EmailJS
function initEmailJS() {
    if (typeof emailjs === 'undefined') {
        console.warn('EmailJS CDN not loaded. Please ensure EmailJS script is included.');
        return false;
    }
    
    // Check if EmailJS is properly configured
    if (EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY' || 
        EMAILJS_CONFIG.serviceID === 'YOUR_SERVICE_ID' || 
        EMAILJS_CONFIG.templateID === 'YOUR_TEMPLATE_ID') {
        console.warn('EmailJS not fully configured. Please add your PUBLIC_KEY, SERVICE_ID, and TEMPLATE_ID.');
        return false;
    }
    
    try {
        emailjs.init(EMAILJS_CONFIG.publicKey);
        console.log('✅ EmailJS initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization error:', error);
        return false;
    }
}

// Initialize EmailJS when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initEmailJS();
});

// Initialize contact form handler
function initializeContactForm() {
    contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        // Retry if form not loaded yet
        setTimeout(initializeContactForm, 100);
        return;
    }
    
    // Prevent duplicate event listeners
    if (contactForm.hasAttribute('data-emailjs-initialized')) {
        return;
    }
    contactForm.setAttribute('data-emailjs-initialized', 'true');
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent page reload
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Get form values
        const formData = new FormData(contactForm);
        const name = formData.get('name')?.trim() || '';
        const email = formData.get('email')?.trim() || '';
        const mobile = formData.get('mobile')?.trim() || '';
        const message = formData.get('message')?.trim() || '';
        
        // Client-side validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields (Name, Email, Message).', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Mobile number validation (optional but validate if provided)
        if (mobile && !/^[0-9]{10}$/.test(mobile)) {
            showFormMessage('Please enter a valid 10-digit mobile number.', 'error');
            return;
        }
        
        // Check if EmailJS is properly configured
        if (!EMAILJS_CONFIG.publicKey || 
            !EMAILJS_CONFIG.serviceID || 
            !EMAILJS_CONFIG.templateID ||
            EMAILJS_CONFIG.serviceID === 'YOUR_SERVICE_ID' || 
            EMAILJS_CONFIG.templateID === 'YOUR_TEMPLATE_ID' ||
            EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') {
            showFormMessage('Email service is not configured. Please contact the website administrator.', 'error');
            return;
        }
        
        // Check if EmailJS is initialized
        if (typeof emailjs === 'undefined') {
            showFormMessage('Email service is not available. Please refresh the page and try again.', 'error');
            return;
        }
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            // Send email using EmailJS sendForm() method
            // This automatically maps form fields to template variables
            const response = await emailjs.sendForm(
                EMAILJS_CONFIG.serviceID,
                EMAILJS_CONFIG.templateID,
                contactForm
            );
            
            console.log('✅ Email sent successfully!', response);
            showFormMessage('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            
            // Reset form after successful submission
            contactForm.reset();
            
        } catch (error) {
            console.error('❌ Email sending error:', error);
            
            // User-friendly error messages
            let errorMessage = 'Failed to send message. Please try again later.';
            
            if (error.text) {
                if (error.text.includes('Invalid template')) {
                    errorMessage = 'Email template error. Please contact the administrator.';
                } else if (error.text.includes('Invalid service')) {
                    errorMessage = 'Email service error. Please contact the administrator.';
                } else if (error.text.includes('Invalid public key')) {
                    errorMessage = 'Email service configuration error. Please contact the administrator.';
                }
            }
            
            showFormMessage(errorMessage, 'error');
        } finally {
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// Initialize contact form when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeContactForm();
});

// Also try on window load
window.addEventListener('load', () => {
    if (!contactForm) {
        initializeContactForm();
    }
});

// ===== Scroll Animations =====
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe sections and elements
document.addEventListener('DOMContentLoaded', () => {
    // Observe sections (excluding home)
    document.querySelectorAll('section[id]:not(#home)').forEach(section => {
        scrollObserver.observe(section);
    });
    
    // Observe service cards
    document.querySelectorAll('.service-card').forEach(card => {
        scrollObserver.observe(card);
    });
    
    // Observe feature boxes
    document.querySelectorAll('.feature-box').forEach(box => {
        scrollObserver.observe(box);
    });
    
    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        scrollObserver.observe(card);
    });
    
    // Observe project cards
    observeProjectCards();
    
    // Observe info items
    document.querySelectorAll('.info-item').forEach(item => {
        scrollObserver.observe(item);
    });
    
    // Observe contact form
    const contactFormWrapper = document.querySelector('.contact-form-wrapper');
    if (contactFormWrapper) {
        scrollObserver.observe(contactFormWrapper);
    }
});

function observeProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        scrollObserver.observe(card);
    });
}

// ===== Typing Animation =====
let typingAnimationStarted = false;
let typingTimeout = null;

function typeText(element, text, speed, callback) {
    if (!element) return;
    
    // Clear any existing timeout
    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }
    
    element.style.opacity = '1';
    element.style.visibility = 'visible';
    element.textContent = '';
    
    let index = 0;
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            typingTimeout = setTimeout(type, speed);
        } else {
            element.classList.add('typing-complete');
            if (callback) callback();
        }
    }
    type();
}

function initTypingAnimation() {
    // Prevent multiple executions
    if (typingAnimationStarted) return;
    
    const text1 = document.getElementById('typingText1');
    const text2 = document.getElementById('typingText2');
    
    if (!text1 || !text2) return;
    
    // Mark as started
    typingAnimationStarted = true;
    
    // Clear any existing content and timeouts
    text1.textContent = '';
    text2.textContent = '';
    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }
    
    // Remove any existing classes
    text1.classList.remove('typing-complete');
    text2.classList.remove('typing-complete');
    
    // Start typing first text
    typeText(text1, "Macky's Tech", 80, () => {
        // After first text completes, start second
        setTimeout(() => {
            typeText(text2, "Building Smart Digital Solutions", 80);
        }, 500);
    });
}

// ===== Initialize =====
// Ensure projects render after DOM is ready
function initializeProjects() {
    if (projectsGrid && projectsData.length > 0) {
        observeProjectCards();
    }
}

// Initialize typing animation
function initializeTyping() {
    // Prevent multiple calls
    if (typingAnimationStarted) return;
    
    const text1 = document.getElementById('typingText1');
    const text2 = document.getElementById('typingText2');
    
    if (text1 && text2) {
        initTypingAnimation();
    } else {
        // Retry after a short delay (only if not started)
        if (!typingAnimationStarted) {
            setTimeout(initializeTyping, 100);
        }
    }
}

// Start typing animation when DOM is ready (only once)
// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    const suffix = element.textContent.includes('+') ? '+' : '';
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

function initializeStatsAnimation() {
    const statsSection = document.getElementById('aboutStats');
    if (!statsSection) return;
    
    const statNumbers = statsSection.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                
                statNumbers.forEach((statNumber, index) => {
                    const target = parseInt(statNumber.getAttribute('data-target'));
                    if (target && !isNaN(target)) {
                        // Delay each counter slightly for staggered effect
                        setTimeout(() => {
                            animateCounter(statNumber, target, 2000);
                        }, index * 200);
                    }
                });
                
                // Stop observing after animation
                statsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px'
    });
    
    statsObserver.observe(statsSection);
}

document.addEventListener('DOMContentLoaded', () => {
    if (!typingAnimationStarted) {
        initializeTyping();
    }
    initializeProjects();
    initializeStatsAnimation();
});

// Don't call again on window load to prevent duplicates

// ===== Popup Notification =====
function showFormMessage(message, type) {
    const popup = document.getElementById('notificationPopup');
    const popupIcon = document.getElementById('notificationIcon');
    const popupTitle = document.getElementById('notificationTitle');
    const popupMessage = document.getElementById('notificationMessage');
    
    if (!popup || !popupIcon || !popupTitle || !popupMessage) {
        // Fallback to alert if popup not found
        alert(message);
        return;
    }
    
    // Set content
    popupTitle.textContent = type === 'success' ? 'Success!' : 'Error';
    popupMessage.textContent = message;
    
    // Set icon
    popupIcon.innerHTML = type === 'success' 
        ? '<i class="fas fa-check-circle"></i>' 
        : '<i class="fas fa-exclamation-circle"></i>';
    
    // Set classes
    popup.className = 'notification-popup show';
    const content = popup.querySelector('.notification-content');
    if (content) {
        content.className = 'notification-content ' + type;
    }
    
    // Show popup
    popup.style.display = 'flex';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        hidePopup();
    }, 5000);
}

function hidePopup() {
    const popup = document.getElementById('notificationPopup');
    if (popup) {
        popup.classList.remove('show');
        setTimeout(() => {
            popup.style.display = 'none';
            const content = popup.querySelector('.notification-content');
            if (content) {
                content.classList.remove('success', 'error');
            }
        }, 300);
    }
}

// Initialize popup close handlers
document.addEventListener('DOMContentLoaded', () => {
    // Close popup on button click
    const popupClose = document.getElementById('notificationClose');
    if (popupClose) {
        popupClose.addEventListener('click', hidePopup);
    }
    
    // Close popup on background click
    const popupNotification = document.getElementById('notificationPopup');
    if (popupNotification) {
        popupNotification.addEventListener('click', (e) => {
            if (e.target === popupNotification) {
                hidePopup();
            }
        });
    }
    
    // Close popup on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hidePopup();
        }
    });
});
