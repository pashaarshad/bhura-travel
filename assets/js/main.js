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

    // ==================== DATE VALIDATION LOGIC ====================
    // Helper: get today's date string in YYYY-MM-DD
    function getTodayStr() {
        var now = new Date();
        var y = now.getFullYear();
        var m = ('0' + (now.getMonth() + 1)).slice(-2);
        var d = ('0' + now.getDate()).slice(-2);
        return y + '-' + m + '-' + d;
    }

    // Helper: add N days to a date string and return YYYY-MM-DD
    function addDays(dateStr, days) {
        var d = new Date(dateStr);
        d.setDate(d.getDate() + days);
        var y = d.getFullYear();
        var m = ('0' + (d.getMonth() + 1)).slice(-2);
        var dd = ('0' + d.getDate()).slice(-2);
        return y + '-' + m + '-' + dd;
    }

    // ---- FLIGHT DATE VALIDATION ----
    function initFlightDateValidation() {
        var departInput = document.getElementById('depart-date');
        var returnInput = document.getElementById('return-date');
        if (!departInput) return;

        var today = getTodayStr();

        // Ensure departure min is always today
        departInput.setAttribute('min', today);

        // If the current departure value is in the past, reset it to today
        if (departInput.value < today) {
            departInput.value = today;
        }

        // Sync return date constraints
        function syncReturnDate() {
            if (!returnInput) return;
            var departVal = departInput.value || today;
            var minReturn = addDays(departVal, 1); // Return must be at least 1 day after departure

            returnInput.setAttribute('min', minReturn);

            // If return date is now invalid (before departure or same day), auto-fix
            if (returnInput.value <= departVal) {
                returnInput.value = minReturn;
            }
        }

        // Run on page load
        syncReturnDate();

        // Run whenever departure date changes
        departInput.addEventListener('change', syncReturnDate);

        // Also validate return on direct change (prevent manual invalid entry)
        if (returnInput) {
            returnInput.addEventListener('change', function () {
                var departVal = departInput.value || today;
                if (returnInput.value <= departVal) {
                    returnInput.value = addDays(departVal, 1);
                }
            });
        }
    }

    // ---- HOTEL DATE VALIDATION ----
    function initHotelDateValidation() {
        var checkinInput = document.getElementById('hotel-checkin');
        var checkoutInput = document.getElementById('hotel-checkout');
        if (!checkinInput) return;

        var today = getTodayStr();

        checkinInput.setAttribute('min', today);
        if (checkinInput.value < today) {
            checkinInput.value = today;
        }

        function syncCheckout() {
            if (!checkoutInput) return;
            var checkinVal = checkinInput.value || today;
            var minCheckout = addDays(checkinVal, 1);

            checkoutInput.setAttribute('min', minCheckout);

            if (checkoutInput.value <= checkinVal) {
                checkoutInput.value = minCheckout;
            }
        }

        syncCheckout();

        checkinInput.addEventListener('change', syncCheckout);

        if (checkoutInput) {
            checkoutInput.addEventListener('change', function () {
                var checkinVal = checkinInput.value || today;
                if (checkoutInput.value <= checkinVal) {
                    checkoutInput.value = addDays(checkinVal, 1);
                }
            });
        }
    }

    // Initialize all date validation
    initFlightDateValidation();
    initHotelDateValidation();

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
        // Use https-compatible service for live hosting
        fetch('https://ipapi.co/json/')
            .then(res => res.json())
            .then(data => {
                const cc = data.country_code || 'IN';
                const flag = countryCodeToFlag(cc);
                const currency = data.currency || 'INR';
                const flagEl = document.getElementById('locale-flag');
                const textEl = document.getElementById('locale-text');
                if (flagEl) flagEl.textContent = flag;
                if (textEl) textEl.textContent = `English (${cc}) | ${currency}`;
            })
            .catch(err => console.log('Locale detection skipped:', err));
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
        'destination-pills': []
    };

    window.refreshPillsUI = function () {
        document.querySelectorAll('.k-pill-container').forEach(cont => {
            const pId = cont.id;
            if (!window.searchState[pId]) return;

            const inputId = pId.replace('-pills', '-input');
            const input = document.getElementById(inputId);
            const codes = window.searchState[pId];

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

    fetch('data/airports.json')
        .then(res => res.json())
        .then(data => {
            airports = data.airports || data;
            window.refreshPillsUI();
        })
        .catch(() => { airports = []; });

    function setupAutocomplete(inputId, dropdownId, pillsId) {
        const input = document.getElementById(inputId);
        const dropdown = document.getElementById(dropdownId);
        const pillsContainer = document.getElementById(pillsId);
        if (!input || !dropdown) return;

        // Support both legacy "pill" layout and current single-input layout.
        const hasPills = !!pillsContainer;

        function normalizeText(text) {
            return (text || '')
                .toString()
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .trim();
        }

        function showResults(val) {
            const query = normalizeText(val);
            if (query.length < 1) {
                dropdown.style.display = 'none';
                return;
            }

            const terms = query.split(/\s+/).filter(Boolean);

            const activeCodes = window.searchState[pillsId] || [];
            const filtered = airports
                .filter(a => {
                    const hay = normalizeText(`${a.code} ${a.city} ${a.name} ${a.country}`);
                    return terms.every(t => hay.includes(t));
                })
                .sort((a, b) => {
                    const aCode = normalizeText(a.code);
                    const bCode = normalizeText(b.code);
                    const aCity = normalizeText(a.city);
                    const bCity = normalizeText(b.city);
                    if (aCode.startsWith(query) && !bCode.startsWith(query)) return -1;
                    if (!aCode.startsWith(query) && bCode.startsWith(query)) return 1;
                    if (aCity.startsWith(query) && !bCity.startsWith(query)) return -1;
                    if (!aCity.startsWith(query) && bCity.startsWith(query)) return 1;
                    return a.city.localeCompare(b.city);
                })
                .slice(0, 12); // Show up to 12 results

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
        }

        input.addEventListener('input', (e) => showResults(e.target.value));
        input.addEventListener('focus', (e) => showResults(e.target.value));

        dropdown.addEventListener('click', (e) => {
            const item = e.target.closest('.autocomplete-item');
            if (item) {
                const code = item.dataset.code;
                const airport = airports.find(a => a.code === code);

                if (hasPills) {
                    if (!window.searchState[pillsId].includes(code)) {
                        window.searchState[pillsId].push(code);
                    } else {
                        window.searchState[pillsId] = window.searchState[pillsId].filter(c => c !== code);
                    }
                    window.refreshPillsUI();
                    input.value = '';
                } else {
                    // Single-select mode for current hero markup.
                    window.searchState[pillsId] = [code];
                    if (airport) {
                        input.value = `${airport.city} (${airport.code})`;
                    } else {
                        input.value = code;
                    }
                }

                dropdown.style.display = 'none';
                input.focus();
            }
        });

        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
    }

    setupAutocomplete('origin-input', 'origin-results', 'origin-pills');
    setupAutocomplete('destination-input', 'destination-results', 'destination-pills');

    // Focus input when clicking anywhere in the group
    document.querySelectorAll('.k-input-group').forEach(group => {
        group.addEventListener('click', (e) => {
            const input = group.querySelector('.k-input');
            if (input && e.target !== input && !e.target.closest('.k-pill-remove') && !e.target.closest('.k-swap-btn')) {
                input.focus();
            }
        });
    });

    // ==================== FLIGHT SEARCH ====================
    const searchBtn = document.getElementById('search-flights-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const originInput = document.getElementById('origin-input');
            const destInput = document.getElementById('destination-input');
            const departInput = document.getElementById('depart-date');
            const returnInput = document.getElementById('return-date');

            // Collect selected data (prioritize first IATA code for direct redirect)
            const originCodes = window.searchState['origin-pills'];
            const destCodes = window.searchState['destination-pills'];

            // Helper: try to extract a valid IATA code from typed text
            function resolveCode(codes, inputEl) {
                if (codes.length > 0) return codes[0];
                if (!inputEl || !inputEl.value.trim()) return '';
                var val = inputEl.value.trim();
                // If it's already a 3-letter code, use it directly
                if (/^[A-Za-z]{3}$/.test(val)) return val.toUpperCase();
                // Try to find a matching airport from loaded data
                var lowerVal = val.toLowerCase();
                var normalizedVal = lowerVal
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '');
                var match = (typeof airports !== 'undefined' ? airports : []).find(function (a) {
                    var hay = `${a.city} ${a.code} ${a.name} ${a.country}`
                        .toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '');
                    return a.city.toLowerCase() === lowerVal ||
                        a.code.toLowerCase() === lowerVal ||
                        hay.indexOf(normalizedVal) !== -1;
                });
                if (match) return match.code;
                // Last resort: take first 3 chars
                return val.substring(0, 3).toUpperCase();
            }

            var origins = resolveCode(originCodes, originInput);
            var dests = resolveCode(destCodes, destInput);

            const depart = departInput ? departInput.value : '';
            const ret = returnInput ? returnInput.value : '';
            // Compatibility-first passenger calculation
            var adultsEl = document.getElementById('f-adults');
            var childrenEl = document.getElementById('f-children');
            var adultsVal = adultsEl ? adultsEl.textContent : '1';
            var childrenVal = childrenEl ? childrenEl.textContent : '0';
            var pax = parseInt(adultsVal) + parseInt(childrenVal);
            if (isNaN(pax)) pax = 1;

            var cabinEl = document.getElementById('f-class');
            var cabin = cabinEl ? cabinEl.value : 'Economy';

            if (!origins || !dests) {
                alert('Please select origin and destination.');
                return;
            }

            // Parse Dates for Aviasales format (DDMM)
            function formatAviasalesDate(dateStr) {
                if (!dateStr) return '';
                var d = new Date(dateStr);
                if (isNaN(d)) return '';
                var day = ('0' + d.getDate()).slice(-2);
                var month = ('0' + (d.getMonth() + 1)).slice(-2);
                return day + month;
            }

            var depFormatted = formatAviasalesDate(depart);
            var retFormatted = ret ? formatAviasalesDate(ret) : '';
            var tripPath = origins + depFormatted + dests + retFormatted + pax;

            // Optional: class modifiers can be appended if needed, but basic search is robust
            var affiliateMarker = '703191';
            var redirectUrl = 'https://www.aviasales.com/search/' + tripPath + '?marker=' + affiliateMarker;

            // Direct redirect to live search!
            window.location.href = redirectUrl;
        });
    }

    // ==================== HOTEL SEARCH ====================
    const hotelSearchBtn = document.getElementById('search-hotels-btn');
    if (hotelSearchBtn) {
        hotelSearchBtn.addEventListener('click', () => {
            const locInput = document.querySelector('.location-group .k-input');
            const checkin = document.getElementById('hotel-checkin')?.value;
            const checkout = document.getElementById('hotel-checkout')?.value;
            const marker = '703191';

            if (!locInput || !locInput.value) {
                alert('Please enter a destination.');
                return;
            }

            // For hotels, redirect to HotelsCombined affiliate link
            const affiliateUrl = `https://hotelscombined.tpm.li/P4BanGCF?marker=${marker}&query=${encodeURIComponent(locInput.value)}&checkin=${checkin}&checkout=${checkout}`;
            window.open(affiliateUrl, '_blank');
        });
    }

    window.closeFlightModal = function () {
        const modal = document.getElementById('flightResultsModal');
        if (modal) modal.classList.remove('show');
    };

    // ==================== TRIP TYPE TOGGLE ====================
    var tripSelect = document.getElementById('trip-type');
    var returnDateInput = document.getElementById('return-date');
    var returnDateSep = returnDateInput ? returnDateInput.previousElementSibling : null;
    var flightSearchBar = document.getElementById('flight-search-bar');

    // Multi-city container (will be injected dynamically)
    var multiCityContainer = null;

    function handleTripTypeChange() {
        if (!tripSelect) return;
        var val = tripSelect.value;

        if (val === 'oneway') {
            // Hide return date + separator
            if (returnDateInput) returnDateInput.style.display = 'none';
            if (returnDateSep) returnDateSep.style.display = 'none';
            // Show normal search bar, hide multi-city
            if (flightSearchBar) flightSearchBar.style.display = '';
            if (multiCityContainer) multiCityContainer.style.display = 'none';
        } else if (val === 'return') {
            // Show return date + separator
            if (returnDateInput) returnDateInput.style.display = '';
            if (returnDateSep) returnDateSep.style.display = '';
            // Show normal search bar, hide multi-city
            if (flightSearchBar) flightSearchBar.style.display = '';
            if (multiCityContainer) multiCityContainer.style.display = 'none';
        } else if (val === 'multi') {
            // Hide normal search bar, show multi-city
            if (flightSearchBar) flightSearchBar.style.display = 'none';
            if (!multiCityContainer) {
                multiCityContainer = document.createElement('div');
                multiCityContainer.id = 'multi-city-container';
                multiCityContainer.style.cssText = 'margin-top:16px;';
                multiCityContainer.innerHTML =
                    '<div id="multi-city-legs">' +
                    buildLegHTML(1) +
                    buildLegHTML(2) +
                    '</div>' +
                    '<button type="button" id="add-leg-btn" style="background:none;border:1px dashed #00BCD4;color:#00BCD4;padding:10px 20px;border-radius:8px;cursor:pointer;margin-top:12px;font-weight:600;font-size:14px;">+ Add another flight</button>' +
                    '<button type="button" id="multi-search-btn" class="k-search-btn" style="display:block;width:100%;margin-top:16px;padding:14px;background:#00BCD4;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:700;cursor:pointer;">Search Multi-city Flights</button>';
                flightSearchBar.parentNode.insertBefore(multiCityContainer, flightSearchBar.nextSibling);

                document.getElementById('add-leg-btn').addEventListener('click', function () {
                    var legsDiv = document.getElementById('multi-city-legs');
                    var legCount = legsDiv.querySelectorAll('.multi-leg').length + 1;
                    if (legCount > 6) return;
                    var temp = document.createElement('div');
                    temp.innerHTML = buildLegHTML(legCount);
                    legsDiv.appendChild(temp.firstChild);
                });

                document.getElementById('multi-search-btn').addEventListener('click', function () {
                    // Redirect first leg to Aviasales
                    var firstFrom = document.getElementById('multi-from-1');
                    var firstTo = document.getElementById('multi-to-1');
                    var firstDate = document.getElementById('multi-date-1');
                    if (firstFrom && firstTo && firstFrom.value && firstTo.value) {
                        var o = firstFrom.value.substring(0, 3).toUpperCase();
                        var d = firstTo.value.substring(0, 3).toUpperCase();
                        var depDt = firstDate ? firstDate.value : '';
                        
                        function dateToDDMM(dx) {
                            if (!dx) return '';
                            var dObj = new Date(dx);
                            if (isNaN(dObj)) return '';
                            return ('0' + dObj.getDate()).slice(-2) + ('0' + (dObj.getMonth() + 1)).slice(-2);
                        }
                        
                        var tripStr = o + dateToDDMM(depDt) + d + '1';
                        window.location.href = 'https://www.aviasales.com/search/' + tripStr + '?marker=703191';
                    } else {
                        alert('Please fill in at least the first flight leg.');
                    }
                });
            }
            multiCityContainer.style.display = 'block';
        }
    }

    function buildLegHTML(n) {
        return '<div class="multi-leg" style="display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap;">' +
            '<span style="font-weight:700;color:#1a1a1a;min-width:70px;">Flight ' + n + '</span>' +
            '<input id="multi-from-' + n + '" type="text" placeholder="From?" style="flex:1;min-width:100px;padding:10px 14px;border:1px solid #ddd;border-radius:8px;font-size:14px;">' +
            '<span style="font-size:18px;">→</span>' +
            '<input id="multi-to-' + n + '" type="text" placeholder="To?" style="flex:1;min-width:100px;padding:10px 14px;border:1px solid #ddd;border-radius:8px;font-size:14px;">' +
            '<input id="multi-date-' + n + '" type="date" value="' + new Date().toISOString().split('T')[0] + '" min="' + new Date().toISOString().split('T')[0] + '" style="padding:10px 14px;border:1px solid #ddd;border-radius:8px;font-size:14px;">' +
            (n > 2 ? '<button type="button" onclick="this.parentElement.remove()" style="background:none;border:none;color:#ff4444;cursor:pointer;font-size:18px;padding:4px 8px;" title="Remove">✕</button>' : '') +
            '</div>';
    }

    if (tripSelect) {
        tripSelect.addEventListener('change', handleTripTypeChange);
        // Run once on load to set correct initial state
        handleTripTypeChange();
    }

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

// Swap From/To locations (Pill-based)
function swapLocations() {
    const temp = window.searchState['origin-pills'];
    window.searchState['origin-pills'] = window.searchState['destination-pills'];
    window.searchState['destination-pills'] = temp;

    if (window.refreshPillsUI) {
        window.refreshPillsUI();
    }

    // Fallback swap for current non-pill input layout.
    const originInput = document.getElementById('origin-input');
    const destinationInput = document.getElementById('destination-input');
    if (originInput && destinationInput) {
        const fromVal = originInput.value;
        originInput.value = destinationInput.value;
        destinationInput.value = fromVal;
    }
}
