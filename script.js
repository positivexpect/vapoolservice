/**
 * K&D Pools Maintenance Site - Interactive Features
 * Optimized for performance and accessibility
 */

(function() {
    'use strict';

    // ========================================
    // Utility Functions
    // ========================================

    /**
     * Smooth scroll to element with offset
     */
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (!element) return;

        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    /**
     * Debounce function for performance
     */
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

    // ========================================
    // Plan Toggle Functionality
    // ========================================

    function initPlanToggle() {
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        const planContainers = document.querySelectorAll('.plans-container');

        toggleButtons.forEach(button => {
            button.addEventListener('click', function() {
                const planType = this.getAttribute('data-plan');

                // Update active button
                toggleButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                // Show corresponding plan container
                planContainers.forEach(container => {
                    container.classList.remove('active');
                    if (container.classList.contains(`${planType}-plans`)) {
                        container.classList.add('active');
                    }
                });
            });
        });
    }

    // ========================================
    // FAQ Accordion
    // ========================================

    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');

            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        });
    }

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================

    function initSmoothScroll() {
        const anchors = document.querySelectorAll('a[href^="#"]');

        anchors.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                // Ignore empty anchors
                if (href === '#' || !href) return;

                e.preventDefault();
                smoothScroll(href);

                // Update URL without scroll
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            });
        });
    }

    // ========================================
    // Mobile Sticky CTA Visibility
    // ========================================

    function initMobileCTA() {
        const mobileCTA = document.querySelector('.mobile-cta');
        if (!mobileCTA) return;

        let lastScrollTop = 0;
        const scrollThreshold = 500;

        const handleScroll = debounce(function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const formSection = document.querySelector('.form-section');
            const formPosition = formSection ? formSection.getBoundingClientRect().top : -1;

            // Show CTA when scrolled past threshold and not at form
            if (scrollTop > scrollThreshold && formPosition > 100) {
                mobileCTA.style.display = 'block';
            } else {
                mobileCTA.style.display = 'none';
            }

            lastScrollTop = scrollTop;
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }

    // ========================================
    // Form Handling with Validation
    // ========================================

    function initFormHandling() {
        const form = document.getElementById('poolHealthForm');
        const formSuccess = document.getElementById('formSuccess');

        if (!form) return;

        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Validate form
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            // Collect form data
            const formData = new FormData(form);
            const data = {
                fullName: formData.get('fullName'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                city: formData.get('city'),
                poolType: formData.get('poolType'),
                poolSize: formData.get('poolSize'),
                serviceInterest: formData.get('serviceInterest'),
                frequency: formData.get('frequency'),
                currentIssues: formData.get('currentIssues'),
                vacationHome: formData.get('vacationHome') === 'yes',
                receiveUpdates: formData.get('receiveUpdates') === 'yes',
                timestamp: new Date().toISOString(),
                source: 'maintenance-site'
            };

            try {
                // Show loading state
                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Submitting...';
                submitButton.disabled = true;

                // TODO: Replace with actual endpoint
                // For now, simulate API call
                await simulateFormSubmission(data);

                // Show success message
                form.style.display = 'none';
                formSuccess.style.display = 'block';

                // Track conversion (Google Analytics, Facebook Pixel, etc.)
                trackFormSubmission(data);

                // Scroll to success message
                smoothScroll('#formSuccess');

            } catch (error) {
                console.error('Form submission error:', error);
                alert('There was an error submitting your request. Please call us at (540) 940-0002 or try again later.');

                // Reset button
                const submitButton = form.querySelector('button[type="submit"]');
                submitButton.textContent = 'Schedule My Free Health Check';
                submitButton.disabled = false;
            }
        });
    }

    /**
     * Simulate form submission (replace with actual API call)
     */
    async function simulateFormSubmission(data) {
        // Log to console for development
        console.log('Form Data:', data);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // TODO: Implement actual submission
        // Example with Supabase:
        /*
        const response = await fetch('YOUR_SUPABASE_URL/rest/v1/leads', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': 'YOUR_SUPABASE_KEY',
                'Authorization': 'Bearer YOUR_SUPABASE_KEY'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('Form submission failed');
        }

        return await response.json();
        */

        // Example with webhook:
        /*
        const response = await fetch('YOUR_WEBHOOK_URL', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error('Form submission failed');
        }
        */

        return Promise.resolve();
    }

    /**
     * Track form submission with analytics
     */
    function trackFormSubmission(data) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'generate_lead', {
                'event_category': 'Form',
                'event_label': 'Pool Health Check',
                'value': data.serviceInterest
            });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead', {
                content_name: 'Pool Health Check Form',
                content_category: data.serviceInterest
            });
        }

        // Console log for development
        console.log('Conversion tracked:', data.serviceInterest);
    }

    // ========================================
    // Lazy Load Images
    // ========================================

    function initLazyLoad() {
        const lazyImages = document.querySelectorAll('img.lazy');

        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            lazyImages.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
            });
        }
    }

    // ========================================
    // Add FAQPage Schema Dynamically
    // ========================================

    function addFAQSchema() {
        const faqItems = document.querySelectorAll('.faq-item');
        const faqData = [];

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question').textContent.replace(/\+$/, '').trim();
            const answer = item.querySelector('.faq-answer p').textContent.trim();

            faqData.push({
                "@type": "Question",
                "name": question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": answer
                }
            });
        });

        const faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqData
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(faqSchema);
        document.head.appendChild(script);
    }

    // ========================================
    // Scroll-based Timeline Animation
    // ========================================

    function initTimelineAnimation() {
        const timelineItems = document.querySelectorAll('.timeline-item');

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.2 });

            timelineItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px)';
                item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
                observer.observe(item);
            });
        }
    }

    // ========================================
    // Phone Number Formatting
    // ========================================

    function initPhoneFormatting() {
        const phoneInput = document.getElementById('phone');
        if (!phoneInput) return;

        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 10) {
                value = value.slice(0, 10);
            }

            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }

            e.target.value = value;
        });
    }

    // ========================================
    // Exit Intent Popup (Desktop Only)
    // ========================================

    function initExitIntent() {
        let exitIntentShown = false;

        // Only on desktop
        if (window.innerWidth < 768) return;

        document.addEventListener('mouseleave', function(e) {
            if (e.clientY < 10 && !exitIntentShown) {
                exitIntentShown = true;
                showExitIntentPopup();
            }
        });
    }

    function showExitIntentPopup() {
        // Create simple modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;

        modal.innerHTML = `
            <div style="
                background: white;
                padding: 3rem;
                border-radius: 1rem;
                max-width: 500px;
                text-align: center;
                position: relative;
            ">
                <button onclick="this.closest('div[style*=fixed]').remove()" style="
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #475569;
                ">&times;</button>
                <h3 style="font-size: 1.75rem; margin-bottom: 1rem; color: #0f172a;">Wait! Don't Miss Out</h3>
                <p style="color: #475569; margin-bottom: 1.5rem;">Get your free pool health check and a personalized maintenance plan. No obligation!</p>
                <p style="color: #0891b2; font-weight: 600; margin-bottom: 1rem;">Call now: (540) 940-0002</p>
                <a href="#health-check-form" onclick="this.closest('div[style*=fixed]').remove()" style="
                    display: inline-block;
                    padding: 1rem 2rem;
                    background: #0891b2;
                    color: white;
                    text-decoration: none;
                    border-radius: 0.5rem;
                    font-weight: 600;
                ">Claim Your Free Health Check</a>
            </div>
        `;

        document.body.appendChild(modal);

        // Close on background click
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // ========================================
    // Initialize Everything on DOM Ready
    // ========================================

    function init() {
        // Core functionality
        initPlanToggle();
        initFAQ();
        initSmoothScroll();
        initMobileCTA();
        initFormHandling();
        initPhoneFormatting();

        // Performance enhancements
        initLazyLoad();
        initTimelineAnimation();

        // SEO enhancements
        addFAQSchema();

        // Conversion optimization
        initExitIntent();

        // Log initialization for debugging
        console.log('K&D Pools Maintenance Site initialized');
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

// ========================================
// Service Worker for Offline Support (Optional)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}
