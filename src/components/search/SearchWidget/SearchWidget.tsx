'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { useSearchStore } from '@/store/searchStore';
import { Airport, CabinClass, TripType } from '@/types/flight';
import airportsData from '@/data/airports.json';
import styles from './SearchWidget.module.css';

// Icons
const SwapIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
    </svg>
);

const ChevronIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

interface PassengerState {
    adults: number;
    children: number;
    infants: number;
}

const cabinClassLabels: Record<CabinClass, string> = {
    economy: 'Economy',
    premium_economy: 'Premium Economy',
    business: 'Business',
    first: 'First Class',
};

const tripTypeLabels: Record<TripType, string> = {
    one_way: 'One way',
    round_trip: 'Round trip',
    multi_city: 'Multi-city',
};

export default function SearchWidget() {
    const router = useRouter();
    const { flightSearch, setFlightSearch, swapFlightLocations } = useSearchStore();

    // Local state for UI
    const [showOriginDropdown, setShowOriginDropdown] = useState(false);
    const [showDestDropdown, setShowDestDropdown] = useState(false);
    const [showPassengersModal, setShowPassengersModal] = useState(false);
    const [showTripTypeDropdown, setShowTripTypeDropdown] = useState(false);

    const [originQuery, setOriginQuery] = useState(flightSearch.originName);
    const [destQuery, setDestQuery] = useState(flightSearch.destinationName);
    const [filteredAirports, setFilteredAirports] = useState<Airport[]>([]);

    const originRef = useRef<HTMLDivElement>(null);
    const destRef = useRef<HTMLDivElement>(null);
    const passengersRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (originRef.current && !originRef.current.contains(e.target as Node)) {
                setShowOriginDropdown(false);
            }
            if (destRef.current && !destRef.current.contains(e.target as Node)) {
                setShowDestDropdown(false);
            }
            if (passengersRef.current && !passengersRef.current.contains(e.target as Node)) {
                setShowPassengersModal(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Filter airports based on query
    const filterAirports = useCallback((query: string) => {
        if (!query.trim()) {
            setFilteredAirports([]);
            return;
        }

        const q = query.toLowerCase();
        const filtered = (airportsData.airports as Airport[]).filter(
            (airport) =>
                airport.code.toLowerCase().includes(q) ||
                airport.name.toLowerCase().includes(q) ||
                airport.city.toLowerCase().includes(q)
        ).slice(0, 8);

        setFilteredAirports(filtered);
    }, []);

    const handleOriginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setOriginQuery(value);
        filterAirports(value);
        setShowOriginDropdown(true);
    };

    const handleDestChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setDestQuery(value);
        filterAirports(value);
        setShowDestDropdown(true);
    };

    const selectOrigin = (airport: Airport) => {
        setFlightSearch({
            origin: airport.code,
            originName: `${airport.city} ${airport.name} (${airport.code})`,
        });
        setOriginQuery(`${airport.city} ${airport.name} (${airport.code})`);
        setShowOriginDropdown(false);
    };

    const selectDestination = (airport: Airport) => {
        setFlightSearch({
            destination: airport.code,
            destinationName: `${airport.city} ${airport.name} (${airport.code})`,
        });
        setDestQuery(`${airport.city} ${airport.name} (${airport.code})`);
        setShowDestDropdown(false);
    };

    const handleSwap = () => {
        swapFlightLocations();
        setOriginQuery(flightSearch.destinationName);
        setDestQuery(flightSearch.originName);
    };

    const updatePassengers = (type: keyof PassengerState, delta: number) => {
        const current = flightSearch.passengers[type];
        const newValue = Math.max(0, current + delta);

        // Validation
        if (type === 'adults' && newValue < 1) return;
        if (type === 'infants' && newValue > flightSearch.passengers.adults) return;

        setFlightSearch({
            passengers: {
                ...flightSearch.passengers,
                [type]: newValue,
            },
        });
    };

    const getTotalPassengers = () => {
        const { adults, children, infants } = flightSearch.passengers;
        const total = adults + children + infants;
        const parts = [];
        if (adults) parts.push(`${adults} Adult${adults > 1 ? 's' : ''}`);
        if (children) parts.push(`${children} Child${children > 1 ? 'ren' : ''}`);
        if (infants) parts.push(`${infants} Infant${infants > 1 ? 's' : ''}`);
        return `${total} Traveller${total > 1 ? 's' : ''}, ${cabinClassLabels[flightSearch.cabinClass]}`;
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        if (!flightSearch.origin || !flightSearch.destination || !flightSearch.departureDate) {
            alert('Please fill in all required fields');
            return;
        }

        // Navigate to search results
        const params = new URLSearchParams({
            origin: flightSearch.origin,
            destination: flightSearch.destination,
            departureDate: flightSearch.departureDate,
            returnDate: flightSearch.returnDate || '',
            adults: flightSearch.passengers.adults.toString(),
            children: flightSearch.passengers.children.toString(),
            infants: flightSearch.passengers.infants.toString(),
            cabinClass: flightSearch.cabinClass,
            tripType: flightSearch.tripType,
            directOnly: flightSearch.directOnly.toString(),
        });

        router.push(`/flights/search?${params.toString()}`);
    };

    return (
        <div className={styles.widget}>
            <div className={styles.container}>
                <h1 className={styles.title}>Millions of cheap flights. One simple search.</h1>

                {/* Trip Type Selector */}
                <div className={styles.tripTypeRow}>
                    <button
                        className={styles.tripTypeDropdown}
                        onClick={() => setShowTripTypeDropdown(!showTripTypeDropdown)}
                    >
                        {tripTypeLabels[flightSearch.tripType]}
                        <ChevronIcon />
                    </button>
                </div>

                {/* Search Form */}
                <form className={styles.searchForm} onSubmit={handleSearch}>
                    {/* Location Inputs */}
                    <div className={styles.locationGroup}>
                        <div className={styles.locationInput} ref={originRef}>
                            <div className={styles.inputWrapper}>
                                <label className={styles.inputLabel}>From</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="Country, city or airport"
                                    value={originQuery}
                                    onChange={handleOriginChange}
                                    onFocus={() => {
                                        setShowOriginDropdown(true);
                                        filterAirports(originQuery);
                                    }}
                                />
                            </div>
                            {showOriginDropdown && filteredAirports.length > 0 && (
                                <div className={styles.autocomplete}>
                                    {filteredAirports.map((airport) => (
                                        <div
                                            key={airport.code}
                                            className={styles.autocompleteItem}
                                            onClick={() => selectOrigin(airport)}
                                        >
                                            <PlaneIcon />
                                            <span className={styles.airportCode}>{airport.code}</span>
                                            <div className={styles.airportDetails}>
                                                <div className={styles.airportName}>{airport.name}</div>
                                                <div className={styles.airportCity}>
                                                    {airport.city}, {airport.country}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button type="button" className={styles.swapBtn} onClick={handleSwap}>
                            <SwapIcon />
                        </button>

                        <div className={styles.locationInput} ref={destRef}>
                            <div className={styles.inputWrapper}>
                                <label className={styles.inputLabel}>To</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="Country, city or airport"
                                    value={destQuery}
                                    onChange={handleDestChange}
                                    onFocus={() => {
                                        setShowDestDropdown(true);
                                        filterAirports(destQuery);
                                    }}
                                />
                            </div>
                            {showDestDropdown && filteredAirports.length > 0 && (
                                <div className={styles.autocomplete}>
                                    {filteredAirports.map((airport) => (
                                        <div
                                            key={airport.code}
                                            className={styles.autocompleteItem}
                                            onClick={() => selectDestination(airport)}
                                        >
                                            <PlaneIcon />
                                            <span className={styles.airportCode}>{airport.code}</span>
                                            <div className={styles.airportDetails}>
                                                <div className={styles.airportName}>{airport.name}</div>
                                                <div className={styles.airportCity}>
                                                    {airport.city}, {airport.country}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Date Input */}
                    <div className={`${styles.inputGroup} ${styles.dateGroup}`}>
                        <div className={styles.inputWrapper}>
                            <label className={styles.inputLabel}>Depart</label>
                            <input
                                type="date"
                                className={styles.input}
                                value={flightSearch.departureDate}
                                onChange={(e) => setFlightSearch({ departureDate: e.target.value })}
                                min={format(new Date(), 'yyyy-MM-dd')}
                            />
                        </div>
                    </div>

                    {/* Passengers */}
                    <div
                        className={`${styles.inputGroup} ${styles.passengersGroup}`}
                        ref={passengersRef}
                    >
                        <div
                            className={styles.inputWrapper}
                            onClick={() => setShowPassengersModal(!showPassengersModal)}
                            style={{ cursor: 'pointer' }}
                        >
                            <label className={styles.inputLabel}>Travellers and cabin class</label>
                            <div className={styles.input} style={{ display: 'flex', alignItems: 'center' }}>
                                {getTotalPassengers()}
                            </div>
                        </div>

                        {showPassengersModal && (
                            <div className={styles.passengersModal}>
                                <div className={styles.passengerRow}>
                                    <div className={styles.passengerInfo}>
                                        <span className={styles.passengerType}>Adults</span>
                                        <span className={styles.passengerAge}>Aged 16+</span>
                                    </div>
                                    <div className={styles.passengerCounter}>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('adults', -1)}
                                            disabled={flightSearch.passengers.adults <= 1}
                                        >
                                            -
                                        </button>
                                        <span className={styles.counterValue}>
                                            {flightSearch.passengers.adults}
                                        </span>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('adults', 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.passengerRow}>
                                    <div className={styles.passengerInfo}>
                                        <span className={styles.passengerType}>Children</span>
                                        <span className={styles.passengerAge}>Aged 2-15</span>
                                    </div>
                                    <div className={styles.passengerCounter}>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('children', -1)}
                                            disabled={flightSearch.passengers.children <= 0}
                                        >
                                            -
                                        </button>
                                        <span className={styles.counterValue}>
                                            {flightSearch.passengers.children}
                                        </span>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('children', 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.passengerRow}>
                                    <div className={styles.passengerInfo}>
                                        <span className={styles.passengerType}>Infants</span>
                                        <span className={styles.passengerAge}>Under 2</span>
                                    </div>
                                    <div className={styles.passengerCounter}>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('infants', -1)}
                                            disabled={flightSearch.passengers.infants <= 0}
                                        >
                                            -
                                        </button>
                                        <span className={styles.counterValue}>
                                            {flightSearch.passengers.infants}
                                        </span>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('infants', 1)}
                                            disabled={
                                                flightSearch.passengers.infants >= flightSearch.passengers.adults
                                            }
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <select
                                    className={styles.cabinClassSelect}
                                    value={flightSearch.cabinClass}
                                    onChange={(e) =>
                                        setFlightSearch({ cabinClass: e.target.value as CabinClass })
                                    }
                                >
                                    <option value="economy">Economy</option>
                                    <option value="premium_economy">Premium Economy</option>
                                    <option value="business">Business</option>
                                    <option value="first">First Class</option>
                                </select>

                                <button
                                    type="button"
                                    className={styles.doneBtn}
                                    onClick={() => setShowPassengersModal(false)}
                                >
                                    Done
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Search Button */}
                    <button type="submit" className={styles.searchBtn}>
                        Search
                    </button>
                </form>

                {/* Options Row */}
                <div className={styles.optionsRow}>
                    <label className={styles.checkbox}>
                        <input type="checkbox" className={styles.checkboxInput} />
                        <span className={styles.checkboxLabel}>Add nearby airports</span>
                    </label>

                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            className={styles.checkboxInput}
                            checked={flightSearch.directOnly}
                            onChange={(e) => setFlightSearch({ directOnly: e.target.checked })}
                        />
                        <span className={styles.checkboxLabel}>Direct flights</span>
                    </label>

                    <label className={`${styles.checkbox} ${styles.addHotel}`}>
                        <input type="checkbox" className={styles.checkboxInput} defaultChecked />
                        <span className={styles.checkboxLabel}>Add a hotel</span>
                    </label>
                </div>
            </div>
        </div>
    );
}
