(function () {
    'use strict';

    // TAB SWITCHING LOGIC
    const tabBtns = document.querySelectorAll('.hero-tabBtn');
    const headline = document.querySelector('.hero-headline');
    const subheadline = document.querySelector('.hero-subheadline');
    const hero = document.querySelector('.hero');
    const flightForm = document.getElementById('flight-search-container');
    const carLinks = document.getElementById('car-links-container');
    const hotelForm = document.getElementById('hotel-search-form');

    const content = {
        flights: {
            headline: "One Search. All Travel.",
            subheadline: "Compare 500+ airlines. Transparent pricing. Smart AI filtering.",
            bg: "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('assets/images/hero-flight.png')"
        },
        hotels: {
            headline: "Compare 2M+ hotels worldwide.",
            subheadline: "Find the best prices from hundreds of booking sites.",
            bg: "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1248&auto=format&fit=crop')"
        },
        cars: {
            headline: "Airport Transfers & Car Hire",
            subheadline: "Reliable transfers and car rentals from top providers.",
            bg: "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1248&auto=format&fit=crop')"
        }
    };

    function setActiveTab(service) {
        tabBtns.forEach(btn => {
            if (btn.dataset.service === service) {
                btn.classList.add('hero-tabBtnActive');
            } else {
                btn.classList.remove('hero-tabBtnActive');
            }
        });

        headline.textContent = content[service].headline;
        subheadline.textContent = content[service].subheadline;
        hero.style.backgroundImage = content[service].bg;

        // Toggle visibility of forms
        if (flightForm) flightForm.style.display = (service === 'flights') ? 'block' : 'none';
        if (carLinks) carLinks.style.display = (service === 'cars') ? 'grid' : 'none';
        if (hotelForm) hotelForm.style.display = (service === 'hotels') ? 'flex' : 'none';
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveTab(btn.dataset.service);
        });
    });

    // AIRPORT AUTOCOMPLETE
    let airports = [];
    fetch('data/airports.json')
        .then(res => res.json())
        .then(data => airports = data.airports || data);

    function setupAutocomplete(inputId, dropdownId, onSelect) {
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
                        <svg viewBox="0 0 24 24" style="width:16px; height:16px; margin-right:8px;"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
                        <div class="airport-details">
                            <span class="airport-name">${item.city} (${item.code})</span><br>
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
                const code = item.dataset.code;
                const city = item.dataset.city;
                input.value = `${city} (${code})`;
                input.dataset.code = code;
                dropdown.style.display = 'none';
                if (onSelect) onSelect(item.dataset);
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

    // SEARCH REDIRECT
    const searchBtn = document.getElementById('search-flights-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const originInput = document.getElementById('origin-input');
            const destInput = document.getElementById('destination-input');
            const departDate = document.getElementById('depart-date');

            const originCode = originInput.dataset.code || originInput.value.match(/\((.*?)\)/)?.[1] || originInput.value;
            const destCode = destInput.dataset.code || destInput.value.match(/\((.*?)\)/)?.[1] || destInput.value;

            if (originCode && destCode) {
                const params = new URLSearchParams({
                    origin: originCode,
                    destination: destCode,
                    date: departDate.value,
                    adults: document.getElementById('adults-count').value
                });
                window.location.href = `flights_search.php?${params.toString()}`;
            } else {
                alert('Please select origin and destination airports.');
            }
        });
    }

})();
