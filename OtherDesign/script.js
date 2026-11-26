document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. DATA BINDING FROM CONFIG.JS
    // ==========================================
    if (typeof siteConfig !== 'undefined') {
        const updateElementText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        const updateElementLink = (id, link, prefix = '') => {
            const el = document.getElementById(id);
            if (el) {
                if(link) {
                    el.href = prefix + link;
                } else {
                    el.style.display = 'none'; // Hide button if no link
                }
            }
        };

        // Hero
        updateElementText('hero-badge-transport', siteConfig.transport);
        updateElementLink('hero-call-btn', siteConfig.phoneLink, 'tel:');
        
        // Summary / Details
        updateElementText('summary-date', siteConfig.tripDate);
        updateElementText('summary-city', siteConfig.departureCity);
        updateElementText('summary-seats', siteConfig.seatsAvailable + ' з ' + siteConfig.seatsTotal);
        updateElementText('summary-duration', siteConfig.estimatedDuration);

        // Contacts Info
        updateElementText('contact-driver', siteConfig.driverName);
        updateElementText('contact-phone-display', siteConfig.phoneDisplay);
        updateElementLink('btn-phone', siteConfig.phoneLink, 'tel:');
    }

    // ==========================================
    // 2. SMOOTH SCROLLING NAV
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId.startsWith('#modal-')) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });



    // ==========================================
    // 4. HEADER BACKGROUND ON SCROLL
    // ==========================================
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }, { passive: true });
    }

});
