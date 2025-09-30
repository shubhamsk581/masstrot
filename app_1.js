// JavaScript for Justice Legal Partners Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initMobileMenu();
    initFAQAccordion();
    initFormHandling();
    initModal();
    initCTAButtons();
    initPracticeCardNavigation();
    initSmoothScrolling();
    initAccessibility();
    initScrollEffects();
});

// Navigation between practice area pages
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetPage = this.getAttribute('href').substring(1);
            
            // Remove active class from all nav links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked nav link
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show target page
            const targetPageElement = document.getElementById(targetPage);
            if (targetPageElement) {
                targetPageElement.classList.add('active');
            }
            
            // Close mobile menu if open
            const navList = document.querySelector('.nav-list');
            if (navList) {
                navList.classList.remove('active');
            }
            
            // Reset mobile menu animation
            resetMobileMenuAnimation();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Track page view
            trackEvent('Navigation', 'page_view', targetPage);
        });
    });
}

// Practice card navigation
function initPracticeCardNavigation() {
    const practiceCards = document.querySelectorAll('.practice-card[data-page]');
    
    practiceCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            const targetNav = document.querySelector(`[href="#${targetPage}"]`);
            
            if (targetNav) {
                targetNav.click();
            }
        });
        
        // Make cards keyboard accessible
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileToggle && navList) {
        mobileToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            animateMobileMenu();
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !navList.contains(e.target)) {
                navList.classList.remove('active');
                resetMobileMenuAnimation();
            }
        });
    }
}

function animateMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    const spans = mobileToggle.querySelectorAll('span');
    
    spans.forEach((span, index) => {
        if (navList.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            span.style.transform = 'none';
            span.style.opacity = '1';
        }
    });
}

function resetMobileMenuAnimation() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const spans = mobileToggle?.querySelectorAll('span');
    
    if (spans) {
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    }
}

// FAQ accordion functionality
function initFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items in the same section
            const faqSection = faqItem.closest('.faq-section');
            if (faqSection) {
                faqSection.querySelectorAll('.faq-item').forEach(item => {
                    if (item !== faqItem) {
                        item.classList.remove('active');
                    }
                });
            }
            
            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            } else {
                faqItem.classList.remove('active');
            }
            
            trackEvent('FAQ', 'toggle', this.textContent.trim());
        });
        
        // Keyboard accessibility
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Form handling for all forms
function initFormHandling() {
    const forms = [
        { selector: '#pharmaForm', type: 'pharmaceutical' },
        { selector: '#deviceForm', type: 'medical-device' },
        { selector: '#environmentalForm', type: 'environmental' },
        { selector: '#injuryForm', type: 'personal-injury' },
        { selector: '#contactForm', type: 'contact' },
        { selector: '#modalForm', type: 'modal' }
    ];
    
    forms.forEach(({ selector, type }) => {
        const form = document.querySelector(selector);
        if (form) {
            form.addEventListener('submit', function(e) {
                handleFormSubmission(e, type);
            });
            
            // Real-time validation
            initRealTimeValidation(form);
        }
    });
}

function handleFormSubmission(e, formType) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Show loading state
    if (submitBtn) {
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Processing...';
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            submitBtn.textContent = originalText;
        }, 2000);
    }
    
    // Validate form
    if (validateForm(form)) {
        // Simulate form submission success
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log(`${formType} form submitted:`, data);
        
        // Show success message
        showFormSuccess(getSuccessMessage(formType));
        
        // Reset form
        form.reset();
        
        // Close modal if it's a modal form
        if (formType === 'modal') {
            setTimeout(() => {
                closeModal();
            }, 1500);
        }
        
        // Track form submission
        trackEvent('Form', 'submit', formType);
        
        // Scroll to top of form section for non-modal forms
        if (formType !== 'modal') {
            form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    // Clear previous errors
    form.querySelectorAll('.field-error').forEach(error => error.remove());
    
    requiredFields.forEach(field => {
        const value = field.value.trim();
        
        if (!value) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            // Specific validation rules
            if (field.type === 'email' && !isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (field.type === 'tel' && !isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
            
            if (field.tagName === 'SELECT' && value === '') {
                showFieldError(field, 'Please select an option');
                isValid = false;
            }
        }
    });
    
    // Scroll to first error if validation failed
    if (!isValid) {
        const firstError = form.querySelector('.field-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    return isValid;
}

function initRealTimeValidation(form) {
    const inputs = form.querySelectorAll('.form-control');
    
    inputs.forEach(input => {
        // Validation on blur
        input.addEventListener('blur', function() {
            validateSingleField(this);
        });
        
        // Clear errors on input
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateSingleField(field) {
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    if (value) {
        if (field.type === 'email' && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
        
        if (field.type === 'tel' && !isValidPhone(value)) {
            showFieldError(field, 'Please enter a valid phone number');
            return false;
        }
    }
    
    clearFieldError(field);
    return true;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.setAttribute('role', 'alert');
    
    field.style.borderColor = 'var(--color-error)';
    field.setAttribute('aria-invalid', 'true');
    
    // Insert error after the field
    field.parentNode.insertBefore(errorDiv, field.nextSibling);
}

function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '';
    field.removeAttribute('aria-invalid');
}

function showFormSuccess(message) {
    // Remove any existing success messages
    document.querySelectorAll('.form-success').forEach(msg => msg.remove());
    
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.textContent = message;
    successDiv.setAttribute('role', 'alert');
    successDiv.setAttribute('aria-live', 'polite');
    
    document.body.appendChild(successDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 5000);
}

function getSuccessMessage(formType) {
    const messages = {
        'pharmaceutical': 'Thank you! We will review your pharmaceutical case and contact you within 24 hours.',
        'medical-device': 'Thank you! We will review your medical device case and contact you within 24 hours.',
        'environmental': 'Thank you! We will review your environmental exposure case and contact you within 24 hours.',
        'personal-injury': 'Thank you! We will review your personal injury case and contact you within 24 hours.',
        'contact': 'Thank you for contacting us! We will respond to your message within 24 hours.',
        'modal': 'Thank you! We will contact you within 24 hours for your free case evaluation.'
    };
    
    return messages[formType] || 'Thank you! We will contact you within 24 hours.';
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');
    return digits.length >= 10;
}

// Modal functionality - FIXED VERSION
function initModal() {
    const modal = document.getElementById('evaluationModal');
    const closeBtn = document.querySelector('.modal-close');
    
    // Close button functionality
    if (closeBtn) {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeModal();
        });
    }
    
    // Close modal when clicking outside the modal content
    if (modal) {
        modal.addEventListener('click', function(e) {
            // Only close if clicking on the modal backdrop, not the modal content
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Prevent modal content clicks from propagating
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

function openModal() {
    const modal = document.getElementById('evaluationModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Clear any previous form data
        const modalForm = modal.querySelector('#modalForm');
        if (modalForm) {
            modalForm.reset();
            // Clear any validation errors
            modalForm.querySelectorAll('.field-error').forEach(error => error.remove());
            modalForm.querySelectorAll('.form-control').forEach(field => {
                field.style.borderColor = '';
                field.removeAttribute('aria-invalid');
            });
        }
        
        // Focus management - focus on first input
        setTimeout(() => {
            const firstInput = modal.querySelector('#modalFirstName');
            if (firstInput) {
                firstInput.focus();
            }
        }, 100);
        
        // Trap focus within modal
        trapFocus(modal);
        
        trackEvent('Modal', 'open', 'case_evaluation');
    }
}

function closeModal() {
    const modal = document.getElementById('evaluationModal');
    if (modal && !modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        
        // Remove focus trap
        const existingTrapListener = modal._focusTrapListener;
        if (existingTrapListener) {
            modal.removeEventListener('keydown', existingTrapListener);
            delete modal._focusTrapListener;
        }
        
        trackEvent('Modal', 'close', 'case_evaluation');
    }
}

function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    // Remove existing listener if any
    if (element._focusTrapListener) {
        element.removeEventListener('keydown', element._focusTrapListener);
    }
    
    // Create new focus trap listener
    const focusTrapListener = function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    };
    
    element._focusTrapListener = focusTrapListener;
    element.addEventListener('keydown', focusTrapListener);
}

// Call to action buttons
function initCTAButtons() {
    // Free evaluation buttons - more specific selector
    const evaluationButtons = document.querySelectorAll('button[id*="evaluation"], .btn[id*="evaluation"]');
    evaluationButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });
    
    // Call now buttons
    const callButtons = document.querySelectorAll('button[id*="call"], .phone-number, .phone-large');
    callButtons.forEach(button => {
        if (!button.href) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'tel:1-888-587-8423';
                trackEvent('CTA', 'phone_call', 'main_number');
            });
            
            // Add cursor pointer for non-link elements
            button.style.cursor = 'pointer';
        }
    });
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.length <= 1) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement && !this.classList.contains('nav-link')) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Accessibility enhancements
function initAccessibility() {
    // Skip link functionality
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main landmark
    const mainContent = document.querySelector('.page.active') || document.querySelector('.page');
    if (mainContent && !mainContent.id) {
        mainContent.id = 'main';
    }
    
    // Enhanced keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Allow Enter key to activate buttons
        if (e.key === 'Enter' && e.target.matches('button:not([type="submit"])')) {
            e.preventDefault();
            e.target.click();
        }
        
        // Arrow key navigation for practice cards
        if (e.target.classList.contains('practice-card')) {
            const cards = Array.from(document.querySelectorAll('.practice-card'));
            const currentIndex = cards.indexOf(e.target);
            
            let nextIndex = currentIndex;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                nextIndex = (currentIndex + 1) % cards.length;
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                nextIndex = (currentIndex - 1 + cards.length) % cards.length;
            }
            
            if (nextIndex !== currentIndex) {
                e.preventDefault();
                cards[nextIndex].focus();
            }
        }
    });
}

// Scroll effects
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    // Debounced scroll handler
    const handleScroll = debounce(function() {
        if (window.scrollY > 100) {
            header.style.boxShadow = 'var(--shadow-lg)';
        } else {
            header.style.boxShadow = 'var(--shadow-md)';
        }
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for animations
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        document.querySelectorAll('.practice-card, .case-type-detail, .settlement-item').forEach(el => {
            observer.observe(el);
        });
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Analytics tracking (placeholder for real analytics integration)
function trackEvent(category, action, label) {
    // This would integrate with Google Analytics or other tracking services
    console.log('Event tracked:', { category, action, label, timestamp: new Date().toISOString() });
}

// Enhanced form interaction tracking
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn--primary')) {
        trackEvent('CTA', 'click', e.target.textContent.trim());
    }
    
    if (e.target.matches('.nav-link')) {
        trackEvent('Navigation', 'click', e.target.textContent.trim());
    }
    
    if (e.target.closest('.practice-card')) {
        const card = e.target.closest('.practice-card');
        const title = card.querySelector('h3')?.textContent || 'Unknown';
        trackEvent('Practice_Area', 'click', title);
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    trackEvent('Error', 'javascript', e.message);
});

// Add CSS animation classes
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Performance monitoring
window.addEventListener('load', function() {
    if ('performance' in window && performance.timing) {
        setTimeout(() => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            trackEvent('Performance', 'page_load_time', loadTime);
        }, 0);
    }
});