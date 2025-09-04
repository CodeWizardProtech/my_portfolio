// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section[id]');
const scrollTopBtn = document.getElementById('scrollTop');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Store the current active section
let currentActiveSection = 'home';

// Mobile Menu Toggle
function toggleMobileMenu() {
    const isOpen = sidebar.classList.contains('open');
    
    if (isOpen) {
        sidebar.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    } else {
        sidebar.classList.add('open');
        mobileMenuBtn.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    }
}

// Close mobile menu when clicking outside
function closeMobileMenuOnOutsideClick(event) {
    if (window.innerWidth <= 768 && 
        sidebar.classList.contains('open') &&
        !sidebar.contains(event.target) && 
        !mobileMenuBtn.contains(event.target)) {
        toggleMobileMenu();
    }
}

// Close mobile menu on Escape key
function closeMobileMenuOnEscape(event) {
    if (event.key === 'Escape' && sidebar.classList.contains('open')) {
        toggleMobileMenu();
    }
}

// Navigation functionality
function showSection(targetId) {
    // Remove 'active' class from all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Add 'active' class to target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
        // Smooth scroll to the section
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update active nav item
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-section="${targetId}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
    
    // Close mobile menu after navigation
    if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
        toggleMobileMenu();
    }
}

// Handle navigation clicks
function handleNavigation(event) {
    event.preventDefault();
    const section = event.currentTarget.getAttribute('data-section');
    if (section) {
        showSection(section);
    }
}

// Tab functionality
function handleTabClick(event) {
    const targetTab = event.currentTarget.getAttribute('data-tab');
    
    // Remove active class from all tabs and contents
    tabBtns.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked tab and corresponding content
    event.currentTarget.classList.add('active');
    const targetContent = document.getElementById(targetTab);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide scroll to top button
function toggleScrollTopButton() {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

// Form submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission (replace with actual submission logic)
    console.log('Form submitted:', data);
    
    // Show success message (you can customize this)
    alert('Mensagem enviada com sucesso! Retornarei em breve.');
    
    // Reset form
    event.target.reset();
}

// Smooth scroll for anchor links
function handleAnchorLinks(event) {
    const href = event.currentTarget.getAttribute('href');
    
    if (href && href.startsWith('#')) {
        event.preventDefault();
        
        // Check if it's a section navigation
        const sectionId = href.substring(1);
        const targetSection = document.getElementById(sectionId);
        
        if (targetSection && targetSection.classList.contains('section')) {
            showSection(sectionId);
            scrollToTop();
        } else {
            // Regular anchor scroll
            const targetElement = document.getElementById(sectionId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
}

// Initialize animations on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .portfolio-card, .blog-card, .pricing-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize skill bars animation
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        // Animate to full width when visible
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
}

// Event Listeners
// Text rotation effect
function initTextRotation() {
    const textElement = document.getElementById('typing-text');
    if (!textElement) return;

    const professions = ['desenvolvedor', 'engenheiro', 'cientista de dados'];
    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100; // ms
    let pauseBetweenWords = 1000; // ms

    function type() {
        const currentWord = professions[currentIndex];
        
        if (isDeleting) {
            // Delete characters
            charIndex--;
            textElement.textContent = currentWord.substring(0, charIndex);
            typingSpeed = 50; // Faster when deleting
        } else {
            // Type characters
            charIndex++;
            textElement.textContent = currentWord.substring(0, charIndex);
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at the end of the word
            typingSpeed = pauseBetweenWords;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            currentIndex = (currentIndex + 1) % professions.length;
        }

        setTimeout(type, typingSpeed);
    }

    // Start the typing effect
    setTimeout(type, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
        // Initialize text rotation
    initTextRotation();
    
    // Initialize scroll spy for navigation highlighting
    initScrollSpy();

    // Mobile menu button
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Navigation items
    navItems.forEach(item => {
        item.addEventListener('click', handleNavigation);
    });
    
    // Tab buttons
    tabBtns.forEach(btn => {
        btn.addEventListener('click', handleTabClick);
    });
    
    // Scroll to top button
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', scrollToTop);
    }
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
    
    // Anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', handleAnchorLinks);
    });
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Animate skill bars when resume section is shown
    const resumeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id === 'retomar') {
                animateSkillBars();
            }
        });
    });
    
    const resumeSection = document.getElementById('retomar');
    if (resumeSection) {
        resumeObserver.observe(resumeSection);
    }
    
    // Initialize first section as active
    showSection('home');
});

// Window event listeners
window.addEventListener('scroll', toggleScrollTopButton);
window.addEventListener('click', closeMobileMenuOnOutsideClick);
window.addEventListener('keydown', closeMobileMenuOnEscape);

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && sidebar.classList.contains('open')) {
        toggleMobileMenu();
    }
});

// Smooth page transitions
function initPageTransitions() {
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    }, 100);
}

// Initialize page transitions
initPageTransitions();

// Utility functions
const Utils = {
    // Debounce function for performance optimization
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function for scroll events
    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Performance optimized scroll handler
const optimizedScrollHandler = Utils.throttle(() => {
    toggleScrollTopButton();
}, 16); // ~60fps

window.removeEventListener('scroll', toggleScrollTopButton);
window.addEventListener('scroll', optimizedScrollHandler);

// Add loading animation for images
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });
}

// Initialize image loading
initImageLoading();

// Scroll spy functionality
function initScrollSpy() {
    // Highlight section on scroll
    const handleScroll = () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200; // Adjust offset as needed
            const sectionHeight = section.offsetHeight;
            const scrollPosition = window.scrollY;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update active nav item
        if (current && current !== currentActiveSection) {
            currentActiveSection = current;
            navItems.forEach(item => {
                const section = item.getAttribute('data-section');
                if (section === current) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    };
    
    // Throttle scroll events for better performance
    const throttledScroll = Utils.throttle(handleScroll, 100);
    window.addEventListener('scroll', throttledScroll);
    
    // Initial check on page load
    handleScroll();
}

// Add CSS for image loading animation
const imageLoadingStyles = `
    img {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    img.loaded {
        opacity: 1;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = imageLoadingStyles;
document.head.appendChild(styleSheet);