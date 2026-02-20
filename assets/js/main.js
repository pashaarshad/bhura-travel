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

    // ==================== AUTO-DETECT COUNTRY (IP GEO) ====================
    function countryCodeToFlag(code) {
        return String.fromCodePoint(...[...code.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
    }

    const currencyMap = {
        'IN': 'INR', 'US': 'USD', 'GB': 'GBP', 'NZ': 'NZD', 'AU': 'AUD',
        'CN': 'CNY', 'JP': 'JPY', 'SG': 'SGD', 'AE': 'AED', 'CA': 'CAD',
        'DE': 'EUR', 'FR': 'EUR', 'IT': 'EUR', 'ES': 'EUR', 'NL': 'EUR',
        'BR': 'BRL', 'ZA': 'ZAR', 'KR': 'KRW', 'TH': 'THB', 'MY': 'MYR',
        'ID': 'IDR', 'PH': 'PHP', 'VN': 'VND', 'BD': 'BDT', 'PK': 'PKR',
        'LK': 'LKR', 'NP': 'NPR', 'MX': 'MXN', 'RU': 'RUB', 'TR': 'TRY',
        'SA': 'SAR', 'QA': 'QAR', 'KW': 'KWD', 'BH': 'BHD', 'OM': 'OMR',
        'EG': 'EGP', 'KE': 'KES', 'NG': 'NGN', 'SE': 'SEK', 'NO': 'NOK',
        'DK': 'DKK', 'CH': 'CHF', 'PL': 'PLN', 'CZ': 'CZK', 'HU': 'HUF',
        'HK': 'HKD', 'TW': 'TWD', 'CL': 'CLP', 'AR': 'ARS', 'CO': 'COP'
    };

    function detectLocale() {
        fetch('http://ip-api.com/json/?fields=status,country,countryCode')
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    const cc = data.countryCode;
                    const flag = countryCodeToFlag(cc);
                    const currency = currencyMap[cc] || 'USD';
                    const country = data.country;

                    const flagEl = document.getElementById('locale-flag');
                    const textEl = document.getElementById('locale-text');

                    if (flagEl) flagEl.textContent = flag;
                    if (textEl) textEl.textContent = `English (${cc}) | ${currency}`;
                }
            })
            .catch(() => {
                // Keep default India fallback
            });
    }

    detectLocale();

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

    // ==================== AIRPORT AUTOCOMPLETE (INTERACTIVE) ====================
    let airports = [];
    window.searchState = {
        'origin-pills': [],
        'destination-pills': ['SXV']
    };

    fetch('data/airports.json')
        .then(res => res.json())
        .then(data => {
            airports = data.airports || data;
            if (window.refreshPillsUI) window.refreshPillsUI();
        })
        .catch(() => { airports = []; });

    function setupAutocomplete(inputId, dropdownId, pillsId) {
        const input = document.getElementById(inputId);
        const dropdown = document.getElementById(dropdownId);
        const pillsContainer = document.getElementById(pillsId);
        if (!input || !dropdown || !pillsContainer) return;

        function renderPills() {
            const selectedCodes = window.searchState[pillsId] || [];
            pillsContainer.innerHTML = selectedCodes.map(code => {
                const airport = airports.find(a => a.code === code);
                if (!airport) return '';
                return `
                    <div class="k-pill" data-code="${code}">
                        <span>${airport.city} (${code})</span>
                        <span class="k-pill-remove" onclick="removePill('${pillsId}', '${code}')">×</span>
                    </div>
                `;
            }).join('');

            input.placeholder = selectedCodes.length > 0 ? '' : (inputId.includes('origin') ? 'From?' : 'To?');
        }

        window.refreshPillsUI = function () {
            document.querySelectorAll('.k-pill-container').forEach(cont => {
                const pId = cont.id;
                const inputId = pId.replace('-pills', '-input');
                const input = document.getElementById(inputId);
                const codes = window.searchState[pId] || [];

                cont.innerHTML = codes.map(c => {
                    const air = airports.find(a => a.code === c);
                    return air ? `
                        <div class="k-pill">
                            <span>${air.city} (${c})</span>
                            <span class="k-pill-remove" onclick="removePill('${pId}', '${c}')">×</span>
                        </div>
                    ` : '';
                }).join('');

                if (input) {
                    input.placeholder = codes.length > 0 ? '' : (pId.includes('origin') ? 'From?' : 'To?');
                }
            });
        };

        window.removePill = function (pId, code) {
            window.searchState[pId] = (window.searchState[pId] || []).filter(c => c !== code);
            window.refreshPillsUI();
        };

        input.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            if (val.length < 1) {
                dropdown.style.display = 'none';
                return;
            }

            const activeCodes = window.searchState[pillsId] || [];
            const filtered = airports.filter(a =>
                a.code.toLowerCase().includes(val) ||
                a.city.toLowerCase().includes(val) ||
                a.name.toLowerCase().includes(val)
            ).slice(0, 8);

            if (filtered.length > 0) {
                dropdown.innerHTML = filtered.map(item => `
                    <div class="autocomplete-item ${activeCodes.includes(item.code) ? 'selected' : ''}" data-code="${item.code}">
                        <div class="autocomplete-icon">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                        </div>
                        <div class="autocomplete-details">
                            <div class="autocomplete-main">${item.city}, ${item.country} <span class="autocomplete-code">${item.code}</span></div>
                            <div class="autocomplete-sub">${item.name}</div>
                        </div>
                        <div class="autocomplete-checkbox"></div>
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
                const code = item.dataset.code;
                if (!window.searchState[pillsId].includes(code)) {
                    window.searchState[pillsId].push(code);
                } else {
                    window.searchState[pillsId] = window.searchState[pillsId].filter(c => c !== code);
                }
                window.refreshPillsUI();
                input.value = '';
                dropdown.style.display = 'none';
                input.focus();
            }
        });

        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });

        // Initialize with default if any (example: Salem for destination as in screenshot)
        if (inputId === 'destination-input' && selectedCodes.length === 0) {
            // selectedCodes.push('SXV'); // Mock default
            // renderPills();
        }
    }

    setupAutocomplete('origin-input', 'origin-results', 'origin-pills');
    setupAutocomplete('destination-input', 'destination-results', 'destination-pills');

    // ==================== FLIGHT SEARCH ====================
    const searchBtn = document.getElementById('search-flights-btn');
    const modal = document.getElementById('flightResultsModal');
    const resultsBody = document.getElementById('flightResultsBody');

    if (searchBtn && modal && resultsBody) {
        searchBtn.addEventListener('click', () => {
            const originInput = document.getElementById('origin-input');
            const destInput = document.getElementById('destination-input');

            // Show modal and loading state
            modal.classList.add('show');
            resultsBody.innerHTML = `
                <div class="k-loading">
                    <div class="k-spinner"></div>
                    <p class="k-loading-text">Searching for best international deals from ${originInput.value}...</p>
                </div>
            `;

            // Simulation delay for "WOW" effect
            setTimeout(() => {
                fetch('data/flights.json')
                    .then(res => res.json())
                    .then(data => {
                        renderFlights(data.flights);
                    })
                    .catch(err => {
                        resultsBody.innerHTML = '<div class="k-loading-text" style="color:#EF4444">Error loading international services. Please try again.</div>';
                    });
            }, 1200);
        });
    }

    function renderFlights(flights) {
        if (!flights || flights.length === 0) {
            resultsBody.innerHTML = '<div class="k-loading-text">No international services found for this route.</div>';
            return;
        }

        resultsBody.innerHTML = flights.map(flight => `
            <div class="k-flight-card">
                <div class="k-airline-info">
                    <div class="k-airline-logo">${flight.airline_code}</div>
                    <span class="k-airline-name">${flight.airline}</span>
                </div>
                <div class="k-flight-path">
                    <div class="k-time-block">
                        <div class="k-flight-time">${flight.departure}</div>
                        <div class="k-flight-code">${flight.from_code}</div>
                    </div>
                    <div class="k-path-line">
                        <div class="k-duration">${flight.duration}</div>
                        <div class="k-stops">${flight.stop_label}</div>
                    </div>
                    <div class="k-time-block">
                        <div class="k-flight-time">${flight.arrival}</div>
                        <div class="k-flight-code">${flight.to_code}</div>
                    </div>
                </div>
                <div class="k-price-block">
                    <div class="k-flight-price">₹${flight.price.toLocaleString()}</div>
                    <button class="k-select-btn" onclick="alert('Booking feature coming soon with API integration!')">Select</button>
                    <div style="font-size: 10px; color: #999; margin-top: 4px;">${flight.baggage} bag included</div>
                </div>
            </div>
        `).join('');
    }

    window.closeFlightModal = function () {
        const modal = document.getElementById('flightResultsModal');
        if (modal) modal.classList.remove('show');
    };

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

// ==================== INTERACTIVE SEARCH DROPDOWNS ====================
function toggleDropdown(id) {
    const dd = document.getElementById(id);
    if (!dd) return;
    // Close all other dropdowns first
    document.querySelectorAll('.k-dropdown.show').forEach(el => {
        if (el.id !== id) el.classList.remove('show');
    });
    dd.classList.toggle('show');
}

// Close dropdowns when clicking outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.k-dropdown') && !e.target.closest('.k-dropdown-trigger')) {
        document.querySelectorAll('.k-dropdown.show').forEach(el => el.classList.remove('show'));
    }
});

// Counter +/- buttons
function updateCount(id, delta) {
    const el = document.getElementById(id);
    if (!el) return;
    let val = parseInt(el.textContent) + delta;
    // Min values
    if (id.includes('rooms') && val < 1) val = 1;
    if (id.includes('adults') && val < 1) val = 1;
    if (id.includes('children') && val < 0) val = 0;
    if (val > 9) val = 9;
    el.textContent = val;

    // Update display text
    updateFlightText();
    updateHotelText();
}

function updateFlightText() {
    const adults = document.getElementById('f-adults');
    const children = document.getElementById('f-children');
    const cls = document.getElementById('f-class');
    const text = document.getElementById('flight-guests-text');
    if (!adults || !text) return;

    let a = parseInt(adults.textContent);
    let c = children ? parseInt(children.textContent) : 0;
    let className = cls ? cls.value : 'Economy';
    let total = a + c;

    let label = '';
    if (a > 0 && c === 0) {
        label = a === 1 ? '1 adult' : a + ' adults';
    } else {
        label = total + (total === 1 ? ' traveler' : ' travelers');
    }

    text.textContent = label + ', ' + className;
}

function updateHotelText() {
    const rooms = document.getElementById('h-rooms');
    const adults = document.getElementById('h-adults');
    const children = document.getElementById('h-children');
    const text = document.getElementById('hotel-guests-text');
    if (!rooms || !text) return;

    let r = parseInt(rooms.textContent);
    let a = parseInt(adults.textContent);
    let c = children ? parseInt(children.textContent) : 0;
    let total = a + c;
    text.textContent = r + (r === 1 ? ' room, ' : ' rooms, ') + total + (total === 1 ? ' guest' : ' guests');
}

// Swap From/To locations
// Swap From/To locations (Pill-based)
function swapLocations() {
    const temp = window.searchState['origin-pills'];
    window.searchState['origin-pills'] = window.searchState['destination-pills'];
    window.searchState['destination-pills'] = temp;

    if (window.refreshPillsUI) {
        window.refreshPillsUI();
    }
}
