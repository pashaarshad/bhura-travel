'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, addDays, parseISO } from 'date-fns';
import styles from './CompactSearchWidget.module.css';
import DatePicker from '@/components/common/DatePicker/DatePicker';
import { useToast } from '@/components/common/Toast';

// Inline Icons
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

const ChevronDownIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 10l5 5 5-5z" />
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

function CompactSearchWidgetInner() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { showToast } = useToast();

    // State
    const [tripType, setTripType] = useState<TripType>('return');
    const [originQuery, setOriginQuery] = useState('Mumbai (BOM)');
    const [destQuery, setDestQuery] = useState('New Delhi (DEL)');

    // Initialize dates as empty to avoid server/client mismatch
    const [departureDate, setDepartureDate] = useState('');
    const [returnDate, setReturnDate] = useState('');

    // Passengers
    const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
    const [cabinClass, setCabinClass] = useState<CabinClass>('economy');

    // Checkboxes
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
        if (!searchParams.get('date') && !departureDate) {
            setDepartureDate(format(addDays(new Date(), 1), 'yyyy-MM-dd'));
        }
    }, [searchParams, departureDate]);

    // Initialize from URL overrides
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
        params.set('origin', originQuery);
        params.set('destination', destQuery);
        params.set('date', departureDate || format(addDays(new Date(), 1), 'yyyy-MM-dd'));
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
        return `${total} ${total === 1 ? 'Adult' : 'Traveller'}, ${classLabel}`; // Matching screenshot "1 Adult, Economy"
    };

    return (
        <div className={styles.container}>
            <div className={styles.innerContainer}>

                {/* Trip Type Selector */}
                <div className={styles.tripTypeSection}>
                    <div className={styles.tripTypeWrapper}>
                        <button
                            type="button"
                            className={styles.tripTypeBtn}
                            onClick={() => setShowTripTypeDropdown(!showTripTypeDropdown)}
                        >
                            <span>{tripType === 'return' ? 'Return' : tripType === 'one_way' ? 'One way' : 'Multi-city'}</span>
                            <ChevronDownIcon />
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

                {/* Main Form Row: contains Bar + Search Btn */}
                <form className={styles.mainRow} onSubmit={handleSearch}>

                    {/* The Unified Input Bar */}
                    <div className={styles.searchBar}>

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

                            {/* Floating Swap Button */}
                            <button type="button" className={styles.swapBtn} onClick={swapLocations}>
                                <SwapIcon />
                            </button>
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
                                {departureDate ? format(parseISO(departureDate), 'dd/MM/yyyy') : <span className={styles.placeholderText}>Select date</span>}
                            </div>
                        </div>

                        {/* RETURN Date */}
                        <div className={`${styles.field} ${styles.fieldDate}`} onClick={() => setShowDatePicker(true)}>
                            <label className={styles.label}>Return</label>
                            <div className={styles.textInput}>
                                {returnDate ? format(parseISO(returnDate), 'dd/MM/yyyy') : <span className={styles.placeholderText}>{tripType === 'one_way' ? 'One way' : 'Select date'}</span>}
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

                        {/* Travellers */}
                        <div className={`${styles.field} ${styles.travellersField}`} ref={passengersRef} onClick={() => setShowPassengersModal(!showPassengersModal)}>
                            <label className={styles.label}>Travellers and cabin class</label>
                            <div className={styles.textInput} style={{ fontSize: '14px' }}>{getPassengerText()}</div>

                            {/* Passengers Modal */}
                            {showPassengersModal && (
                                <div className={styles.passengersModal} onClick={e => e.stopPropagation()}>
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

                    {/* Separated Search Button */}
                    <button type="submit" className={styles.searchBtn}>
                        Search
                    </button>
                </form>

                {/* Bottom Options Row (Checkboxes) */}
                <div className={styles.optionsRow}>
                    <label className={styles.checkboxLabel}>
                        <div className={`${styles.checkboxBox} ${addNearbyFrom ? styles.active : ''}`}>
                            <input type="checkbox" className={styles.checkboxInput} checked={addNearbyFrom} onChange={e => setAddNearbyFrom(e.target.checked)} />
                            {addNearbyFrom && <CheckIcon />}
                        </div>
                        <span>Add nearby airports</span>
                    </label>

                    <label className={styles.checkboxLabel}>
                        <div className={`${styles.checkboxBox} ${addNearbyTo ? styles.active : ''}`}>
                            <input type="checkbox" className={styles.checkboxInput} checked={addNearbyTo} onChange={e => setAddNearbyTo(e.target.checked)} />
                            {addNearbyTo && <CheckIcon />}
                        </div>
                        <span>Add nearby airports</span>
                    </label>

                    <label className={styles.checkboxLabel}>
                        <div className={`${styles.checkboxBox} ${directFlights ? styles.active : ''}`}>
                            <input type="checkbox" className={styles.checkboxInput} checked={directFlights} onChange={e => setDirectFlights(e.target.checked)} />
                            {directFlights && <CheckIcon />}
                        </div>
                        <span>Direct flights</span>
                    </label>

                    <label className={`${styles.checkboxLabel} ${styles.hotelOption}`} style={{ marginLeft: 'auto' }}>
                        <div className={`${styles.checkboxBox} ${addHotel ? styles.active : ''}`}>
                            <input type="checkbox" className={styles.checkboxInput} checked={addHotel} onChange={e => setAddHotel(e.target.checked)} />
                            {addHotel && <CheckIcon />}
                        </div>
                        <span>Add a hotel</span>
                    </label>
                </div>
            </div>
        </div>
    );
}

// Wrap with Suspense for Next.js static generation
export default function CompactSearchWidget() {
    return (
        <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center' }}>Loading search...</div>}>
            <CompactSearchWidgetInner />
        </Suspense>
    );
}
