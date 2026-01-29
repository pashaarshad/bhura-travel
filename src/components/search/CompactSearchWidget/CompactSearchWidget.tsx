'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import { useSearchStore } from '@/store/searchStore';
import { Airport, CabinClass, TripType } from '@/types/flight';
import { DatePicker } from '@/components/common/DatePicker';
import airportsData from '@/data/airports.json';
import styles from './CompactSearchWidget.module.css';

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
    round_trip: 'Return',
    multi_city: 'Multi-city',
};

export default function CompactSearchWidget() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { flightSearch, setFlightSearch, swapFlightLocations } = useSearchStore();

    // Local state for UI
    const [showOriginDropdown, setShowOriginDropdown] = useState(false);
    const [showDestDropdown, setShowDestDropdown] = useState(false);
    const [showPassengersModal, setShowPassengersModal] = useState(false);
    const [showTripTypeDropdown, setShowTripTypeDropdown] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [originQuery, setOriginQuery] = useState(flightSearch.originName || '');
    const [destQuery, setDestQuery] = useState(flightSearch.destinationName || '');
    const [filteredAirports, setFilteredAirports] = useState<Airport[]>([]);

    const originRef = useRef<HTMLDivElement>(null);
    const destRef = useRef<HTMLDivElement>(null);
    const passengersRef = useRef<HTMLDivElement>(null);
    const tripTypeRef = useRef<HTMLDivElement>(null);

    // Sync URL params to store on mount
    useEffect(() => {
        const origin = searchParams.get('origin');
        const destination = searchParams.get('destination');
        const departureDate = searchParams.get('departureDate');

        if (origin && destination && departureDate) {
            // Only update if URL params exist
            setFlightSearch({
                origin,
                originName: searchParams.get('originName') || '',
                destination,
                destinationName: searchParams.get('destinationName') || '',
                departureDate,
                returnDate: searchParams.get('returnDate') || '',
                passengers: {
                    adults: parseInt(searchParams.get('adults') || '1'),
                    children: parseInt(searchParams.get('children') || '0'),
                    infants: parseInt(searchParams.get('infants') || '0'),
                },
                cabinClass: (searchParams.get('cabinClass') as CabinClass) || 'economy',
                tripType: (searchParams.get('tripType') as TripType) || 'one_way',
            });
            // Update local state to match
            setOriginQuery(searchParams.get('originName') || '');
            setDestQuery(searchParams.get('destinationName') || '');
        } else {
            // Fallback to store values if no URL params
            setOriginQuery(flightSearch.originName || '');
            setDestQuery(flightSearch.destinationName || '');
        }
    }, [searchParams, setFlightSearch]);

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
            if (tripTypeRef.current && !tripTypeRef.current.contains(e.target as Node)) {
                setShowTripTypeDropdown(false);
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
        swapFlightLocations();
        // Queries will be updated by useEffect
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
        return `${total} Adult${total !== 1 ? 's' : ''}, ${cabinClassLabels[flightSearch.cabinClass]}`;
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        // Navigate to search results (refresh current page with new params)
        const params = new URLSearchParams({
            origin: flightSearch.origin || 'DEL',
            originName: flightSearch.originName || 'New Delhi (DEL)',
            destination: flightSearch.destination || 'BOM',
            destinationName: flightSearch.destinationName || 'Mumbai (BOM)',
            departureDate: flightSearch.departureDate || format(new Date(), 'yyyy-MM-dd'),
            adults: flightSearch.passengers.adults.toString(),
            children: flightSearch.passengers.children.toString(),
            infants: flightSearch.passengers.infants.toString(),
            cabinClass: flightSearch.cabinClass,
            tripType: flightSearch.tripType,
        });

        if (flightSearch.returnDate) {
            params.set('returnDate', flightSearch.returnDate);
        }

        router.push(`/flights/search?${params.toString()}`);
    };

    return (
        <div className={styles.container}>
            {/* Trip Type Dropdown */}
            <div className={styles.topRow}>
                <div className={styles.tripTypeWrapper} ref={tripTypeRef}>
                    <button
                        className={styles.tripTypeBtn}
                        onClick={() => setShowTripTypeDropdown(!showTripTypeDropdown)}
                    >
                        {tripTypeLabels[flightSearch.tripType]} <ChevronIcon />
                    </button>
                    {showTripTypeDropdown && (
                        <div className={styles.dropdownMenu}>
                            {Object.entries(tripTypeLabels).map(([key, label]) => (
                                <button
                                    key={key}
                                    className={styles.dropdownItem}
                                    onClick={() => {
                                        setFlightSearch({ tripType: key as TripType });
                                        setShowTripTypeDropdown(false);
                                    }}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <form className={styles.searchForm} onSubmit={handleSearch}>
                {/* Inputs Row */}
                <div className={styles.inputsRow}>
                    <div className={styles.barContainer}>
                        {/* Origin & Destination */}
                        <div className={styles.locationGroup}>
                            <div className={styles.inputWrapper} ref={originRef}>
                                <label className={styles.floatingLabel}>From</label>
                                <input
                                    type="text"
                                    className={styles.textInput}
                                    value={originQuery}
                                    onChange={handleOriginChange}
                                    onFocus={() => {
                                        setShowOriginDropdown(true);
                                        filterAirports(originQuery);
                                    }}
                                    placeholder="Country, city or airport"
                                />
                                {showOriginDropdown && filteredAirports.length > 0 && (
                                    <div className={styles.autocomplete}>
                                        {filteredAirports.map((airport) => (
                                            <div
                                                key={airport.code}
                                                className={styles.autocompleteItem}
                                                onClick={() => selectOrigin(airport)}
                                            >
                                                <PlaneIcon />
                                                <div>
                                                    <div className={styles.airportCity}>{airport.city} ({airport.code})</div>
                                                    <div className={styles.airportName}>{airport.name}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <button type="button" className={styles.swapBtn} onClick={handleSwap}>
                                <SwapIcon />
                            </button>

                            <div className={styles.inputWrapper} ref={destRef}>
                                <label className={styles.floatingLabel}>To</label>
                                <input
                                    type="text"
                                    className={styles.textInput}
                                    value={destQuery}
                                    onChange={handleDestChange}
                                    onFocus={() => {
                                        setShowDestDropdown(true);
                                        filterAirports(destQuery);
                                    }}
                                    placeholder="Country, city or airport"
                                />
                                {showDestDropdown && filteredAirports.length > 0 && (
                                    <div className={styles.autocomplete}>
                                        {filteredAirports.map((airport) => (
                                            <div
                                                key={airport.code}
                                                className={styles.autocompleteItem}
                                                onClick={() => selectDestination(airport)}
                                            >
                                                <PlaneIcon />
                                                <div>
                                                    <div className={styles.airportCity}>{airport.city} ({airport.code})</div>
                                                    <div className={styles.airportName}>{airport.name}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Dates */}
                        <div className={styles.dateGroup}>
                            <div className={styles.inputWrapper} onClick={() => setShowDatePicker(true)}>
                                <label className={styles.floatingLabel}>Depart</label>
                                <button type="button" className={styles.dateBtn}>
                                    {flightSearch.departureDate
                                        ? format(parseISO(flightSearch.departureDate), 'dd/MM/yyyy')
                                        : 'Add date'}
                                </button>
                            </div>
                            <div className={styles.inputWrapper} onClick={() => setShowDatePicker(true)}>
                                <label className={styles.floatingLabel}>Return</label>
                                <button type="button" className={styles.dateBtn}>
                                    {flightSearch.returnDate
                                        ? format(parseISO(flightSearch.returnDate), 'dd/MM/yyyy')
                                        : 'Add return date'}
                                </button>
                            </div>
                        </div>

                        {/* Travellers */}
                        <div className={styles.passengersGroup} ref={passengersRef}>
                            <div
                                className={styles.inputWrapper}
                                onClick={() => setShowPassengersModal(!showPassengersModal)}
                            >
                                <label className={styles.floatingLabel}>Travellers and cabin class</label>
                                <button type="button" className={styles.passengersBtn}>
                                    {getTotalPassengers()}
                                </button>
                            </div>

                            {showPassengersModal && (
                                <div className={styles.passengersModal}>
                                    {/* Passenger counters - simplified for compact view */}
                                    <div className={styles.passengerRow}>
                                        <span>Adults (16+)</span>
                                        <div className={styles.counter}>
                                            <button type="button" onClick={() => updatePassengers('adults', -1)} disabled={flightSearch.passengers.adults <= 1}>-</button>
                                            <span>{flightSearch.passengers.adults}</span>
                                            <button type="button" onClick={() => updatePassengers('adults', 1)}>+</button>
                                        </div>
                                    </div>
                                    <div className={styles.passengerRow}>
                                        <span>Children (0-15)</span>
                                        <div className={styles.counter}>
                                            <button type="button" onClick={() => updatePassengers('children', -1)} disabled={flightSearch.passengers.children <= 0}>-</button>
                                            <span>{flightSearch.passengers.children}</span>
                                            <button type="button" onClick={() => updatePassengers('children', 1)}>+</button>
                                        </div>
                                    </div>
                                    <div className={styles.divider} />
                                    <div className={styles.classSelector}>
                                        <label>Cabin Class</label>
                                        <select
                                            value={flightSearch.cabinClass}
                                            onChange={(e) => setFlightSearch({ cabinClass: e.target.value as CabinClass })}
                                        >
                                            <option value="economy">Economy</option>
                                            <option value="premium_economy">Premium Economy</option>
                                            <option value="business">Business Class</option>
                                            <option value="first">First Class</option>
                                        </select>
                                    </div>
                                    <button type="button" className={styles.doneBtn} onClick={() => setShowPassengersModal(false)}>Apply</button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Search Button */}
                    <button type="submit" className={styles.searchBtn}>Search</button>
                </div>

                {/* Bottom Options */}
                <div className={styles.optionsRow}>
                    <label className={styles.checkbox}>
                        <input type="checkbox" /> Add nearby airports
                    </label>
                    <label className={styles.checkbox}>
                        <input type="checkbox" /> Add nearby airports
                    </label>
                    <label className={styles.checkbox}>
                        <input
                            type="checkbox"
                            checked={flightSearch.directOnly}
                            onChange={(e) => setFlightSearch({ directOnly: e.target.checked })}
                        />
                        Direct flights
                    </label>
                </div>
            </form>

            {/* DatePicker Modal */}
            {showDatePicker && (
                <DatePicker
                    departureDate={flightSearch.departureDate ? parseISO(flightSearch.departureDate) : null}
                    returnDate={flightSearch.returnDate ? parseISO(flightSearch.returnDate) : null}
                    onDepartureChange={(date) => setFlightSearch({ departureDate: format(date, 'yyyy-MM-dd') })}
                    onReturnChange={(date) => setFlightSearch({ returnDate: date ? format(date, 'yyyy-MM-dd') : '' })}
                    isRoundTrip={flightSearch.tripType !== 'one_way'}
                    onClose={() => setShowDatePicker(false)}
                />
            )}
        </div>
    );
}
