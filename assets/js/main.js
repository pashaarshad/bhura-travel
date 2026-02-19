(function () {
    'use strict';

    // ==================== HEADER SCROLL BEHAVIOR ====================
    const header = document.getElementById('mainHeader');
    if (header) {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ==================== HERO TAB SWITCHING ====================
    const heroTabs = document.querySelectorAll('.hero-tab');
    const tabContents = document.querySelectorAll('.hero-tab-content');

    heroTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            // Update active tab
            heroTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update active content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === 'tab-' + target) {
                    content.classList.add('active');
                }
            });
        });
    });

    // ==================== AIRPORT AUTOCOMPLETE ====================
    let airports = [];
    fetch('data/airports.json')
        .then(res => res.json())
        .then(data => { airports = data.airports || data; })
        .catch(() => { airports = []; });

    function setupAutocomplete(inputId, dropdownId) {
        const input = document.getElementById(inputId);
        const dropdown = document.getElementById(dropdownId);
        if (!input || !dropdown) return;

        input.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase();
            if (val.length < 2) {
                dropdown.style.display = 'none';
                return;
            }

            const filtered = (Array.isArray(airports) ? airports : []).filter(a =>
                a.code.toLowerCase().includes(val) ||
                a.city.toLowerCase().includes(val) ||
                a.name.toLowerCase().includes(val)
            ).slice(0, 8);

            if (filtered.length > 0) {
                dropdown.innerHTML = filtered.map(item => `
                    <div class="autocomplete-item" data-code="${item.code}" data-city="${item.city}" data-name="${item.name}">
                        <svg viewBox="0 0 24 24" fill="currentColor" style="width:16px; height:16px; flex-shrink:0;">
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                        <div class="airport-details">
                            <span class="airport-name">${item.city} (${item.code})</span>
                            <span class="airport-sub">${item.name}</span>
                        </div>
                    </div>
                `).join('');
                dropdown.style.display = 'block';
            } else {
                dropdown.style.display = 'none';
            }
        });

        dropdown.addEventListener('click', (e) => {
            const item = e.target.closest('.autocomplete-item');
            if (item) {
                input.value = `${item.dataset.city} (${item.dataset.code})`;
                input.dataset.code = item.dataset.code;
                dropdown.style.display = 'none';
            }
        });

        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
    }

    setupAutocomplete('origin-input', 'origin-results');
    setupAutocomplete('destination-input', 'destination-results');

    // ==================== FLIGHT SEARCH ====================
    const searchBtn = document.getElementById('search-flights-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const originInput = document.getElementById('origin-input');
            const destInput = document.getElementById('destination-input');
            const departDate = document.getElementById('depart-date');
            const returnDate = document.getElementById('return-date');
            const adultsCount = document.getElementById('adults-count');

            const originCode = originInput.dataset.code || originInput.value.match(/\((.*?)\)/)?.[1] || originInput.value;
            const destCode = destInput.dataset.code || destInput.value.match(/\((.*?)\)/)?.[1] || destInput.value;

            if (originCode && destCode) {
                const params = new URLSearchParams({
                    origin: originCode,
                    destination: destCode,
                    date: departDate ? departDate.value : '',
                    return_date: returnDate ? returnDate.value : '',
                    adults: adultsCount ? adultsCount.value : '1'
                });
                window.location.href = `flights_search.php?${params.toString()}`;
            } else {
                // Highlight empty fields
                if (!originCode) originInput.style.borderColor = '#EF4444';
                if (!destCode) destInput.style.borderColor = '#EF4444';
                setTimeout(() => {
                    originInput.style.borderColor = '';
                    destInput.style.borderColor = '';
                }, 2000);
            }
        });
    }

    // ==================== TRIP TYPE TOGGLE ====================
    const tripRadios = document.querySelectorAll('input[name="tripType"]');
    const returnField = document.getElementById('return-field');
    tripRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (returnField) {
                returnField.style.display = radio.value === 'one-way' ? 'none' : 'block';
            }
        });
    });

    // ==================== ANIMATE ON SCROLL ====================
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Also animate cards on scroll
    document.querySelectorAll('.deal-card, .dest-card, .route-card, .why-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    });

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.deal-card, .dest-card, .route-card, .why-card').forEach(el => {
        cardObserver.observe(el);
    });

})();

// ==================== MOBILE NAVIGATION ====================
function toggleMobileNav() {
    document.getElementById('mobileNav').classList.toggle('open');
    document.getElementById('mobileNavOverlay').classList.toggle('open');
    document.body.style.overflow = document.getElementById('mobileNav').classList.contains('open') ? 'hidden' : '';
}

function closeMobileNav() {
    document.getElementById('mobileNav').classList.remove('open');
    document.getElementById('mobileNavOverlay').classList.remove('open');
    document.body.style.overflow = '';
}
