'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { format, addDays } from 'date-fns';
import { useSearchStore } from '@/store/searchStore';
import { Airport, CabinClass, TripType } from '@/types/flight';
import airportsData from '@/data/airports.json';
import styles from './Hero.module.css';

// Icons
const SwapIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const CalendarIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
    </svg>
);

const UserIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
);

const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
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

const tripTypes: { key: TripType; label: string }[] = [
    { key: 'round_trip', label: 'Return' },
    { key: 'one_way', label: 'One way' },
    { key: 'multi_city', label: 'Multi-city' },
];

export default function Hero() {
    const router = useRouter();
    const { flightSearch, setFlightSearch, swapFlightLocations } = useSearchStore();

    // Local state for UI
    const [showOriginDropdown, setShowOriginDropdown] = useState(false);
    const [showDestDropdown, setShowDestDropdown] = useState(false);
    const [showPassengersModal, setShowPassengersModal] = useState(false);

    const [originQuery, setOriginQuery] = useState(flightSearch.originName);
    const [destQuery, setDestQuery] = useState(flightSearch.destinationName);
    const [filteredAirports, setFilteredAirports] = useState<Airport[]>([]);

    const originRef = useRef<HTMLDivElement>(null);
    const destRef = useRef<HTMLDivElement>(null);
    const passengersRef = useRef<HTMLDivElement>(null);

    // Set default dates if empty
    useEffect(() => {
        if (!flightSearch.departureDate) {
            const tomorrow = addDays(new Date(), 1);
            setFlightSearch({ departureDate: format(tomorrow, 'yyyy-MM-dd') });
        }
    }, [flightSearch.departureDate, setFlightSearch]);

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
            // Show popular airports when empty
            setFilteredAirports((airportsData.airports as Airport[]).slice(0, 6));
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
            originName: `${airport.city} (${airport.code})`,
        });
        setOriginQuery(`${airport.city} (${airport.code})`);
        setShowOriginDropdown(false);
    };

    const selectDestination = (airport: Airport) => {
        setFlightSearch({
            destination: airport.code,
            destinationName: `${airport.city} (${airport.code})`,
        });
        setDestQuery(`${airport.city} (${airport.code})`);
        setShowDestDropdown(false);
    };

    const handleSwap = () => {
        const tempOrigin = originQuery;
        const tempDest = destQuery;
        swapFlightLocations();
        setOriginQuery(tempDest);
        setDestQuery(tempOrigin);
    };

    const updatePassengers = (type: keyof PassengerState, delta: number) => {
        const current = flightSearch.passengers[type];
        const newValue = Math.max(0, current + delta);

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
        return `${total} Traveller${total > 1 ? 's' : ''}, ${cabinClassLabels[flightSearch.cabinClass]}`;
    };

    const formatDisplayDate = (dateStr: string) => {
        if (!dateStr) return 'Add date';
        try {
            return format(new Date(dateStr), 'EEE, MMM d');
        } catch {
            return 'Add date';
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        if (!flightSearch.origin || !flightSearch.destination) {
            alert('Please select origin and destination');
            return;
        }
        if (!flightSearch.departureDate) {
            alert('Please select a departure date');
            return;
        }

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

        router.push(`/flights?${params.toString()}`);
    };

    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <h1 className={styles.title}>Millions of cheap flights. One simple search.</h1>

                {/* Trip Type Selector */}
                <div className={styles.tripTypeRow}>
                    {tripTypes.map((type) => (
                        <button
                            key={type.key}
                            type="button"
                            className={`${styles.tripTypeBtn} ${flightSearch.tripType === type.key ? styles.active : ''}`}
                            onClick={() => setFlightSearch({ tripType: type.key })}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>

                {/* Search Form */}
                <form className={styles.searchForm} onSubmit={handleSearch}>
                    {/* Location Inputs */}
                    <div className={styles.locationGroup}>
                        <div className={`${styles.inputGroup} ${styles.locationInput}`} ref={originRef}>
                            <div className={styles.inputWrapper}>
                                <label className={styles.inputLabel}>From</label>
                                <div className={styles.inputValue}>
                                    <PlaneIcon />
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

                        <div className={`${styles.inputGroup} ${styles.locationInput}`} ref={destRef}>
                            <div className={styles.inputWrapper}>
                                <label className={styles.inputLabel}>To</label>
                                <div className={styles.inputValue}>
                                    <PlaneIcon />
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

                    {/* Date Inputs */}
                    <div className={styles.dateGroup}>
                        <div className={`${styles.inputGroup} ${styles.dateInput}`}>
                            <div className={styles.inputWrapper}>
                                <label className={styles.inputLabel}>Depart</label>
                                <div className={styles.inputValue}>
                                    <CalendarIcon />
                                    <input
                                        type="date"
                                        className={styles.input}
                                        value={flightSearch.departureDate}
                                        onChange={(e) => setFlightSearch({ departureDate: e.target.value })}
                                        min={format(new Date(), 'yyyy-MM-dd')}
                                    />
                                </div>
                            </div>
                        </div>

                        {flightSearch.tripType === 'round_trip' && (
                            <div className={`${styles.inputGroup} ${styles.dateInput}`}>
                                <div className={styles.inputWrapper}>
                                    <label className={styles.inputLabel}>Return</label>
                                    <div className={styles.inputValue}>
                                        <CalendarIcon />
                                        <input
                                            type="date"
                                            className={styles.input}
                                            value={flightSearch.returnDate}
                                            onChange={(e) => setFlightSearch({ returnDate: e.target.value })}
                                            min={flightSearch.departureDate || format(new Date(), 'yyyy-MM-dd')}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Passengers */}
                    <div className={`${styles.inputGroup} ${styles.passengersGroup}`} ref={passengersRef}>
                        <div
                            className={styles.inputWrapper}
                            onClick={() => setShowPassengersModal(!showPassengersModal)}
                        >
                            <label className={styles.inputLabel}>Travellers & class</label>
                            <div className={styles.inputValue}>
                                <UserIcon />
                                <span className={styles.input} style={{ cursor: 'pointer' }}>
                                    {getTotalPassengers()}
                                </span>
                            </div>
                        </div>

                        {showPassengersModal && (
                            <div className={styles.passengersModal}>
                                <div className={styles.passengerRow}>
                                    <div className={styles.passengerInfo}>
                                        <span className={styles.passengerType}>Adults</span>
                                        <span className={styles.passengerAge}>Age 16+</span>
                                    </div>
                                    <div className={styles.passengerCounter}>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('adults', -1)}
                                            disabled={flightSearch.passengers.adults <= 1}
                                        >
                                            −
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
                                        <span className={styles.passengerAge}>Age 2-15</span>
                                    </div>
                                    <div className={styles.passengerCounter}>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('children', -1)}
                                            disabled={flightSearch.passengers.children <= 0}
                                        >
                                            −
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
                                            −
                                        </button>
                                        <span className={styles.counterValue}>
                                            {flightSearch.passengers.infants}
                                        </span>
                                        <button
                                            type="button"
                                            className={styles.counterBtn}
                                            onClick={() => updatePassengers('infants', 1)}
                                            disabled={flightSearch.passengers.infants >= flightSearch.passengers.adults}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.divider} />

                                <label className={styles.cabinClassLabel}>Cabin class</label>
                                <select
                                    className={styles.cabinClassSelect}
                                    value={flightSearch.cabinClass}
                                    onChange={(e) => setFlightSearch({ cabinClass: e.target.value as CabinClass })}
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
                        <SearchIcon />
                        <span>Search</span>
                    </button>
                </form>

                {/* Options Row */}
                <div className={styles.optionsRow}>
                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            className={styles.checkboxInput}
                            checked={flightSearch.directOnly}
                            onChange={(e) => setFlightSearch({ directOnly: e.target.checked })}
                        />
                        <span className={styles.checkboxLabel}>Direct flights only</span>
                    </label>

                    <label className={styles.checkbox}>
                        <input type="checkbox" className={styles.checkboxInput} />
                        <span className={styles.checkboxLabel}>Add nearby airports</span>
                    </label>
                </div>
            </div>
        </section>
    );
}
