'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, addDays, parseISO } from 'date-fns';
import styles from './CompactSearchWidget.module.css';
import DatePicker from '@/components/common/DatePicker/DatePicker';
import { useToast } from '@/components/common/Toast';

// Inline Icons from request
const SwapIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
    </svg>
);

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

type TripType = 'return' | 'one_way' | 'multi_city';
type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';

interface Location {
    code: string;
    city: string;
    airport: string;
    country: string;
}

const AIRPORTS: Location[] = [
    { code: 'BOM', city: 'Mumbai', airport: 'Chhatrapati Shivaji Maharaj Int\'l', country: 'India' },
    { code: 'DEL', city: 'New Delhi', airport: 'Indira Gandhi International', country: 'India' },
    { code: 'BLR', city: 'Bengaluru', airport: 'Kempegowda International', country: 'India' },
    { code: 'DXB', city: 'Dubai', airport: 'Dubai International', country: 'UAE' },
    { code: 'LHR', city: 'London', airport: 'Heathrow', country: 'UK' },
    { code: 'SIN', city: 'Singapore', airport: 'Changi', country: 'Singapore' },
    { code: 'MAA', city: 'Chennai', airport: 'Chennai International', country: 'India' },
    { code: 'CCU', city: 'Kolkata', airport: 'Netaji Subhash Chandra Bose', country: 'India' },
];

export default function CompactSearchWidget() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { showToast } = useToast();

    // State
    const [tripType, setTripType] = useState<TripType>('return');
    const [originQuery, setOriginQuery] = useState('Mumbai (BOM)');
    const [destQuery, setDestQuery] = useState('New Delhi (DEL)');

    // Initialize dates as empty to avoid server/client mismatch (Hydration Error)
    const [departureDate, setDepartureDate] = useState('');
    const [returnDate, setReturnDate] = useState('');

    // Passengers
    const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
    const [cabinClass, setCabinClass] = useState<CabinClass>('economy');

    // Checkboxes (New UI)
    const [addNearbyFrom, setAddNearbyFrom] = useState(false);
    const [addNearbyTo, setAddNearbyTo] = useState(false);
    const [directFlights, setDirectFlights] = useState(false);
    const [addHotel, setAddHotel] = useState(false);

    // UI state
    const [showOriginDropdown, setShowOriginDropdown] = useState(false);
    const [showDestDropdown, setShowDestDropdown] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showPassengersModal, setShowPassengersModal] = useState(false);
    const [showTripTypeDropdown, setShowTripTypeDropdown] = useState(false);

    // Refs
    const originRef = useRef<HTMLDivElement>(null);
    const destRef = useRef<HTMLDivElement>(null);
    const dateRef = useRef<HTMLDivElement>(null);
    const passengersRef = useRef<HTMLDivElement>(null);

    // Initialize Default Date on Client Side Only
    useEffect(() => {
        // If URL params exist, they are handled by the next useEffect.
        // If NO URL param for date, set default to tomorrow.
        if (!searchParams.get('date') && !departureDate) {
            setDepartureDate(format(addDays(new Date(), 1), 'yyyy-MM-dd'));
        }
    }, [searchParams, departureDate]);

    // Initialize from URL
    useEffect(() => {
        if (searchParams.get('from')) setOriginQuery(searchParams.get('from')!);
        if (searchParams.get('to')) setDestQuery(searchParams.get('to')!);
        if (searchParams.get('date')) setDepartureDate(searchParams.get('date')!);
        if (searchParams.get('return')) {
            setReturnDate(searchParams.get('return')!);
            setTripType('return');
        }
    }, [searchParams]);

    // Click Outside Handling
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (originRef.current && !originRef.current.contains(event.target as Node)) setShowOriginDropdown(false);
            if (destRef.current && !destRef.current.contains(event.target as Node)) setShowDestDropdown(false);
            if (dateRef.current && !dateRef.current.contains(event.target as Node)) setShowDatePicker(false);
            if (passengersRef.current && !passengersRef.current.contains(event.target as Node)) setShowPassengersModal(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        params.set('from', originQuery);
        params.set('to', destQuery);
        params.set('date', departureDate || format(addDays(new Date(), 1), 'yyyy-MM-dd')); // Fallback if still empty
        if (returnDate) params.set('return', returnDate);
        params.set('adults', passengers.adults.toString());
        params.set('class', cabinClass);
        if (directFlights) params.set('direct', 'true');

        showToast('Searching for flights...', 'info');
        router.push(`/flights/search?${params.toString()}`);
    };

    const swapLocations = () => {
        const temp = originQuery;
        setOriginQuery(destQuery);
        setDestQuery(temp);
    };

    const filteredOrigins = AIRPORTS.filter(a =>
        a.city.toLowerCase().includes(originQuery.split(' (')[0].toLowerCase()) ||
        a.code.toLowerCase().includes(originQuery.toLowerCase())
    );

    const filteredDests = AIRPORTS.filter(a =>
        a.city.toLowerCase().includes(destQuery.split(' (')[0].toLowerCase()) ||
        a.code.toLowerCase().includes(destQuery.toLowerCase())
    );

    const getPassengerText = () => {
        const total = passengers.adults + passengers.children + passengers.infants;
        const classLabel = cabinClass === 'economy' ? 'Economy' :
            cabinClass === 'premium_economy' ? 'Prem Econ' :
                cabinClass === 'business' ? 'Business' : 'First';
        return `${total} ${total === 1 ? 'Adult' : 'Travellers'}, ${classLabel}`;
    };

    // Render Logic for Date Button to avoid hydration mismatch
    // On server (SSR), departureDate is empty -> renders "Add date"
    // On client first render, departureDate is empty -> renders "Add date"
    // On client second render (after useEffect), departureDate is set -> renders Date
    // This mismatches IF the server tried to render a date. But we initialize to empty, so server renders "Add date".
    // Wait, if I want server to match client, client first render MUST match server.
    // Server: '' -> "Add date".
    // Client Init: '' -> "Add date".
    // Client Effect: '2025-01-30' -> "Thu, 30 Jan".
    // This is valid.

    return (
        <div className={styles.container}>
            <div className={styles.innerContainer}>

                {/* Headline */}
                <h1 className={styles.headline}>
                    Millions of cheap flights. One simple search.
                </h1>

                {/* Trip Type Selector */}
                <div className={styles.tripTypeSection}>
                    <div className={styles.tripTypeWrapper}>
                        <button
                            type="button"
                            className={styles.tripTypeBtn}
                            onClick={() => setShowTripTypeDropdown(!showTripTypeDropdown)}
                        >
                            <span>{tripType === 'return' ? 'Return' : tripType === 'one_way' ? 'One way' : 'Multi-city'}</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M7 10l5 5 5-5z" />
                            </svg>
                        </button>
                        {showTripTypeDropdown && (
                            <div className={styles.dropdownMenu}>
                                <button className={styles.dropdownItem} onClick={() => { setTripType('return'); setShowTripTypeDropdown(false); }}>Return</button>
                                <button className={styles.dropdownItem} onClick={() => { setTripType('one_way'); setReturnDate(''); setShowTripTypeDropdown(false); }}>One way</button>
                                <button className={styles.dropdownItem} onClick={() => { setTripType('multi_city'); setShowTripTypeDropdown(false); }}>Multi-city</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Search Bar Unified Container */}
                <form className={styles.searchBar} onSubmit={handleSearch}>
                    <div className={styles.barRow}>

                        {/* FROM Field */}
                        <div className={`${styles.field} ${styles.fieldFrom}`} ref={originRef}>
                            <label className={styles.label}>From</label>
                            <input
                                type="text"
                                className={styles.textInput}
                                value={originQuery}
                                onChange={(e) => { setOriginQuery(e.target.value); setShowOriginDropdown(true); }}
                                onFocus={() => setShowOriginDropdown(true)}
                                placeholder="Country, city or airport"
                            />
                            {/* Swap Button */}
                            <button type="button" className={styles.swapBtn} onClick={swapLocations}>
                                <SwapIcon />
                            </button>

                            {/* Autocomplete */}
                            {showOriginDropdown && originQuery && (
                                <div className={styles.autocomplete}>
                                    {filteredOrigins.map(airport => (
                                        <div
                                            key={airport.code}
                                            className={styles.autocompleteItem}
                                            onClick={() => {
                                                setOriginQuery(`${airport.city} (${airport.code})`);
                                                setShowOriginDropdown(false);
                                            }}
                                        >
                                            <div>
                                                <div className={styles.airportCity}>{airport.city} ({airport.code})</div>
                                                <div className={styles.airportName}>{airport.airport}, {airport.country}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* TO Field */}
                        <div className={`${styles.field} ${styles.fieldTo}`} ref={destRef}>
                            <label className={styles.label}>To</label>
                            <input
                                type="text"
                                className={styles.textInput}
                                value={destQuery}
                                onChange={(e) => { setDestQuery(e.target.value); setShowDestDropdown(true); }}
                                onFocus={() => setShowDestDropdown(true)}
                                placeholder="Country, city or airport"
                            />

                            {showDestDropdown && destQuery && (
                                <div className={styles.autocomplete}>
                                    {filteredDests.map(airport => (
                                        <div
                                            key={airport.code}
                                            className={styles.autocompleteItem}
                                            onClick={() => {
                                                setDestQuery(`${airport.city} (${airport.code})`);
                                                setShowDestDropdown(false);
                                            }}
                                        >
                                            <div>
                                                <div className={styles.airportCity}>{airport.city} ({airport.code})</div>
                                                <div className={styles.airportName}>{airport.airport}, {airport.country}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* DEPART Date */}
                        <div className={`${styles.field} ${styles.fieldDate}`} onClick={() => setShowDatePicker(true)} ref={dateRef}>
                            <label className={styles.label}>Depart</label>
                            <div className={styles.textInput}>
                                {departureDate ? format(parseISO(departureDate), 'EEE, dd MMM') : <span className={styles.placeholderText}>Add date</span>}
                            </div>
                        </div>

                        {/* RETURN Date */}
                        <div className={`${styles.field} ${styles.fieldDate}`} onClick={() => setShowDatePicker(true)}>
                            <label className={styles.label}>Return</label>
                            <div className={styles.textInput}>
                                {returnDate ? format(parseISO(returnDate), 'EEE, dd MMM') : <span className={styles.placeholderText}>{tripType === 'one_way' ? 'One way' : 'Add date'}</span>}
                            </div>

                            {showDatePicker && (
                                <DatePicker
                                    departureDate={departureDate ? parseISO(departureDate) : null}
                                    returnDate={returnDate ? parseISO(returnDate) : null}
                                    onDepartureChange={(date) => setDepartureDate(format(date, 'yyyy-MM-dd'))}
                                    onReturnChange={(date) => {
                                        if (date) {
                                            setReturnDate(format(date, 'yyyy-MM-dd'));
                                            setTripType('return');
                                        } else {
                                            setReturnDate('');
                                        }
                                    }}
                                    isRoundTrip={tripType !== 'one_way'}
                                    onClose={() => setShowDatePicker(false)}
                                />
                            )}
                        </div>

                        {/* Travellers + Search */}
                        <div className={`${styles.field} ${styles.searchActionField}`} ref={passengersRef}>
                            <div className={styles.travellersInfo} onClick={() => setShowPassengersModal(!showPassengersModal)}>
                                <label className={styles.label}>Travellers and cabin class</label>
                                <div className={styles.textInput}>{getPassengerText()}</div>
                            </div>

                            <button type="submit" className={styles.searchBtn}>
                                Search
                            </button>

                            {/* Passengers Modal */}
                            {showPassengersModal && (
                                <div className={styles.passengersModal}>
                                    <div className={styles.passengerRow}>
                                        <span>Adults (16+)</span>
                                        <div className={styles.counter}>
                                            <button type="button" onClick={() => setPassengers(p => ({ ...p, adults: Math.max(1, p.adults - 1) }))} disabled={passengers.adults <= 1}>-</button>
                                            <span>{passengers.adults}</span>
                                            <button type="button" onClick={() => setPassengers(p => ({ ...p, adults: p.adults + 1 }))}>+</button>
                                        </div>
                                    </div>
                                    <div className={styles.passengerRow}>
                                        <span>Children (0-15)</span>
                                        <div className={styles.counter}>
                                            <button type="button" onClick={() => setPassengers(p => ({ ...p, children: Math.max(0, p.children - 1) }))} disabled={passengers.children <= 0}>-</button>
                                            <span>{passengers.children}</span>
                                            <button type="button" onClick={() => setPassengers(p => ({ ...p, children: p.children + 1 }))}>+</button>
                                        </div>
                                    </div>
                                    <div className={styles.divider} />
                                    <div className={styles.classSelector}>
                                        <label>Cabin Class</label>
                                        <select value={cabinClass} onChange={(e) => setCabinClass(e.target.value as CabinClass)}>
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
                </form>

                {/* Bottom Options Row (Checkboxes) */}
                <div className={styles.optionsRow}>
                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" className={styles.checkboxInput} checked={addNearbyFrom} onChange={e => setAddNearbyFrom(e.target.checked)} />
                        {/* Correct usage of TSX module class if .checkboxBox has styling */}
                        {/* We used .checkboxBox and .checked in CSS. CSS modules hash both. */}
                        {/* If we toggle .checked class, we need styles.checked */}
                        <div className={`${styles.checkboxBox} ${addNearbyFrom ? styles.checked : ''}`}>
                            {addNearbyFrom && <CheckIcon />}
                        </div>
                        <span>Add nearby airports</span>
                    </label>

                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" className={styles.checkboxInput} checked={addNearbyTo} onChange={e => setAddNearbyTo(e.target.checked)} />
                        <div className={`${styles.checkboxBox} ${addNearbyTo ? styles.checked : ''}`}>
                            {addNearbyTo && <CheckIcon />}
                        </div>
                        <span>Add nearby airports</span>
                    </label>

                    <label className={styles.checkboxLabel}>
                        <input type="checkbox" className={styles.checkboxInput} checked={directFlights} onChange={e => setDirectFlights(e.target.checked)} />
                        <div className={`${styles.checkboxBox} ${directFlights ? styles.checked : ''}`}>
                            {directFlights && <CheckIcon />}
                        </div>
                        <span>Direct flights</span>
                    </label>

                    <label className={`${styles.checkboxLabel} ${styles.hotelOption}`}>
                        <input type="checkbox" className={styles.checkboxInput} checked={addHotel} onChange={e => setAddHotel(e.target.checked)} />
                        <div className={`${styles.checkboxBox} ${addHotel ? styles.checked : ''}`}>
                            {addHotel && <CheckIcon />}
                        </div>
                        <span>Add a hotel</span>
                    </label>
                </div>

            </div>
        </div>
    );
}
