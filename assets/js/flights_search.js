(function () {
    'use strict';

    const flightsList = document.getElementById('flights-list');
    const loadingSpinner = document.getElementById('loading-spinner');
    const noResults = document.getElementById('no-results');

    function formatCurrency(amount) {
        if (typeof amount !== 'number' || isNaN(amount)) return '$--';
        try {
            return '$' + amount.toLocaleString('en-US');
        } catch (e) {
            return '$' + Math.round(amount);
        }
    }

    function renderFlight(flight) {
        const outbound = flight.outbound;
        return ` 
            <div class="flight-card">
                <div class="flight-main">
                    <div class="flight-leg">
                        <div class="airline-info">
                            <img src="${outbound.airlineLogo}" alt="${outbound.airlineName}" class="airline-logo">
                            <span class="airline-name">${outbound.airlineName}</span>
                        </div>
                        <div class="leg-times">
                            <div class="time-box">
                                <span class="time">${outbound.departureTime}</span>
                                <span class="airport">${outbound.departureAirport}</span>
                            </div>
                            <div class="duration-box">
                                <span class="duration">${outbound.duration}</span>
                                <div class="sep-line"></div>
                                <span class="stops">${outbound.stops === 0 ? 'Direct' : outbound.stops + ' stop'}</span>
                            </div>
                            <div class="time-box">
                                <span class="time">${outbound.arrivalTime}</span>
                                <span class="airport">${outbound.arrivalAirport}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flight-action">
                    <div class="price-box">
                        <span class="price-amount">${formatCurrency(flight.price)}</span>
                        <span class="price-provider">via ${flight.bookingOptions[0].platform}</span>
                    </div>
                    <a href="${flight.deepLink}" target="_blank" class="book-btn">Select →</a>
                </div>
            </div>
        `;
    }

    function fetchFlights() {
        const params = new URLSearchParams(window.location.search);

        loadingSpinner.style.display = 'block';
        flightsList.innerHTML = '';
        noResults.style.display = 'none';

        fetch(`api/search.php?${params.toString()}`)
            .then(res => res.json())
            .then(res => {
                loadingSpinner.style.display = 'none';
                if (res.success && res.data.flights.length > 0) {
                    flightsList.innerHTML = res.data.flights.map(f => renderFlight(f)).join('');
                } else {
                    noResults.style.display = 'block';
                }
            })
            .catch(err => {
                console.error(err);
                loadingSpinner.style.display = 'none';
                noResults.style.display = 'block';
                noResults.innerHTML = '<p>Error fetching flights. Please try again.</p>';
            });
    }

    fetchFlights();

})();
