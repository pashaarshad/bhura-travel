'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { format, parseISO } from 'date-fns';
import { useSearchStore } from '@/store/searchStore';
import { Airport, CabinClass, TripType } from '@/types/flight';
import { DatePicker } from '@/components/common/DatePicker';
import airportsData from '@/data/airports.json';
import styles from './Hero.module.css';

// Icons
const SwapIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const HotelIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
);

const CarIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.checkIcon}>
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.chevronIcon}>
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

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

export default function Hero() {
    const router = useRouter();
    const {
        activeService, setActiveService,
        flightSearch, setFlightSearch, swapFlightLocations,
        hotelSearch, setHotelSearch,
        carSearch, setCarSearch
    } = useSearchStore();

    // UI State
    const [showOriginDropdown, setShowOriginDropdown] = useState(false);
    const [showDestDropdown, setShowDestDropdown] = useState(false);
    const [showPassengersModal, setShowPassengersModal] = useState(false);
    const [showTripTypeDropdown, setShowTripTypeDropdown] = useState(false);
    const [showHotelGuestsModal, setShowHotelGuestsModal] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);

    // Inputs State
    const [originQuery, setOriginQuery] = useState(flightSearch?.originName || '');
    const [destQuery, setDestQuery] = useState(flightSearch?.destinationName || '');
    const [hotelDestQuery, setHotelDestQuery] = useState(hotelSearch?.destinationName || '');
    const [carPickupQuery, setCarPickupQuery] = useState(carSearch?.pickupLocationName || '');
    const [carDropoffQuery, setCarDropoffQuery] = useState(carSearch?.dropoffLocationName || '');

    const [filteredLocations, setFilteredLocations] = useState<Airport[]>([]);
    const [carDropoffSameLocation, setCarDropoffSameLocation] = useState(true);

    // Refs
    const originRef = useRef<HTMLDivElement>(null);
    const destRef = useRef<HTMLDivElement>(null);
    const passengersRef = useRef<HTMLDivElement>(null);
    const tripTypeRef = useRef<HTMLDivElement>(null);
    const hotelDestRef = useRef<HTMLDivElement>(null);
    const hotelGuestsRef = useRef<HTMLDivElement>(null);
    const carPickupRef = useRef<HTMLDivElement>(null);
    const carDropoffRef = useRef<HTMLDivElement>(null);

    // Initial Sync
    useEffect(() => {
        if (!originQuery && flightSearch.originName) setOriginQuery(flightSearch.originName);
        if (!destQuery && flightSearch.destinationName) setDestQuery(flightSearch.destinationName);
    }, [flightSearch]);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (originRef.current && !originRef.current.contains(target)) setShowOriginDropdown(false);
            if (destRef.current && !destRef.current.contains(target)) setShowDestDropdown(false);
            if (passengersRef.current && !passengersRef.current.contains(target)) setShowPassengersModal(false);
            if (tripTypeRef.current && !tripTypeRef.current.contains(target)) setShowTripTypeDropdown(false);
            if (hotelDestRef.current && !hotelDestRef.current.contains(target)) setShowDestDropdown(false); // Reuse dest dropdown state logic or create new
            if (hotelGuestsRef.current && !hotelGuestsRef.current.contains(target)) setShowHotelGuestsModal(false);
            if (carPickupRef.current && !carPickupRef.current.contains(target)) setShowOriginDropdown(false); // Reuse
            if (carDropoffRef.current && !carDropoffRef.current.contains(target)) setShowDestDropdown(false); // Reuse
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Filter Logic
    const filterLocations = useCallback((query: string) => {
        if (!query.trim()) {
            setFilteredLocations([]);
            return;
        }
        const q = query.toLowerCase();
        // @ts-ignore
        const airports = airportsData.airports as Airport[];
        const filtered = airports.filter(
            (item) =>
                item.code.toLowerCase().includes(q) ||
                item.name.toLowerCase().includes(q) ||
                item.city.toLowerCase().includes(q)
        ).slice(0, 8);
        setFilteredLocations(filtered);
    }, []);

    // Selection Handlers
    const selectFlightOrigin = (item: Airport) => {
        setFlightSearch({ origin: item.code, originName: `${item.city} (${item.code})` });
        setOriginQuery(`${item.city} (${item.code})`);
        setShowOriginDropdown(false);
    };

    const selectFlightDest = (item: Airport) => {
        setFlightSearch({ destination: item.code, destinationName: `${item.city} (${item.code})` });
        setDestQuery(`${item.city} (${item.code})`);
        setShowDestDropdown(false);
    };

    const selectHotelDest = (item: Airport) => {
        setHotelSearch({ destination: item.code, destinationName: item.city }); // Use city as proxy
        setHotelDestQuery(item.city);
        setShowDestDropdown(false);
    };

    const selectCarPickup = (item: Airport) => {
        setCarSearch({ pickupLocation: item.code, pickupLocationName: `${item.city} (${item.code})` });
        setCarPickupQuery(`${item.city} (${item.code})`);
        setShowOriginDropdown(false);
    };

    const selectCarDropoff = (item: Airport) => {
        setCarSearch({ dropoffLocation: item.code, dropoffLocationName: `${item.city} (${item.code})` });
        setCarDropoffQuery(`${item.city} (${item.code})`);
        setShowDestDropdown(false);
    };

    // Passenger Logic
    const updateFlightPassengers = (type: 'adults' | 'children' | 'infants', delta: number) => {
        const current = flightSearch.passengers[type];
        const newValue = Math.max(0, current + delta);
        if (type === 'adults' && newValue < 1) return;
        setFlightSearch({ passengers: { ...flightSearch.passengers, [type]: newValue } });
    };

    const updateHotelGuests = (type: 'adults' | 'children' | 'rooms', delta: number) => {
        const current = hotelSearch[type];
        const newValue = Math.max(0, current + delta);
        if ((type === 'adults' || type === 'rooms') && newValue < 1) return;
        setHotelSearch({ [type]: newValue });
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        if (activeService === 'flights') {
            // Build search URL with query params
            const params = new URLSearchParams({
                origin: flightSearch.origin || 'DEL',
                originName: flightSearch.originName || 'New Delhi',
                destination: flightSearch.destination || 'BOM',
                destinationName: flightSearch.destinationName || 'Mumbai',
                departureDate: flightSearch.departureDate || format(new Date(), 'yyyy-MM-dd'),
                adults: String(flightSearch.passengers.adults),
                children: String(flightSearch.passengers.children),
                infants: String(flightSearch.passengers.infants),
                cabinClass: flightSearch.cabinClass,
                tripType: flightSearch.tripType,
            });

            if (flightSearch.returnDate) {
                params.set('returnDate', flightSearch.returnDate);
            }

            router.push(`/flights/search?${params.toString()}`);
        } else if (activeService === 'hotels') {
            console.log('Hotels search:', hotelSearch);
            alert('Hotels search coming soon!');
        } else {
            console.log('Cars search:', carSearch);
            alert('Car hire search coming soon!');
        }
    };

    // Background Image
    // Background Image
    const bgStyle = {
        backgroundImage: activeService === 'hotels'
            ? "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('/images/hotels/hotel-hero.png')"
            : activeService === 'cars'
                ? "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('/images/tours/tour-hero.png')"
                : "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('/images/hero-flight.png')",
        backgroundColor: '#05203c',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };

    return (
        <section className={styles.hero} style={bgStyle}>
            <div className={styles.container}>
                <div className={styles.tabsRow}>
                    <button className={`${styles.tabBtn} ${activeService === 'flights' ? styles.tabBtnActive : ''}`} onClick={() => setActiveService('flights')}>
                        <PlaneIcon /> <span>Flights</span>
                    </button>
                    <button className={`${styles.tabBtn} ${activeService === 'hotels' ? styles.tabBtnActive : ''}`} onClick={() => setActiveService('hotels')}>
                        <HotelIcon /> <span>Hotels</span>
                    </button>
                    <button className={`${styles.tabBtn} ${activeService === 'cars' ? styles.tabBtnActive : ''}`} onClick={() => setActiveService('cars')}>
                        <CarIcon /> <span>Car hire</span>
                    </button>
                </div>

                <h1 className={styles.headline}>
                    {activeService === 'flights' && "Millions of cheap flights. One simple search."}
                    {activeService === 'hotels' && "Find the best places to stay."}
                    {activeService === 'cars' && "Car hire for any kind of trip."}
                </h1>

                <div className={styles.flightFormContainer}>
                    {/* Trip Options (Flights Only) */}
                    {activeService === 'flights' && (
                        <div className={styles.tripOptions} ref={tripTypeRef}>
                            <button className={styles.optionBtn} onClick={() => setShowTripTypeDropdown(!showTripTypeDropdown)}>
                                {tripTypeLabels[flightSearch.tripType]} <ChevronDownIcon />
                            </button>
                            {showTripTypeDropdown && (
                                <div className={styles.passengersModal} style={{ minWidth: '150px' }}>
                                    {(Object.keys(tripTypeLabels) as TripType[]).map((type) => (
                                        <div key={type} className={styles.autocompleteItem} onClick={() => { setFlightSearch({ tripType: type }); setShowTripTypeDropdown(false); }}>
                                            {tripTypeLabels[type]}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <form className={styles.searchForm} onSubmit={handleSearch}>

                        {/* --- FLIGHTS FORM --- */}
                        {activeService === 'flights' && (
                            <>
                                <div className={`${styles.field} ${styles.fromField}`} ref={originRef}>
                                    <label className={styles.label}>From</label>
                                    <input
                                        type="text" className={styles.textInput}
                                        value={originQuery}
                                        onChange={(e) => { setOriginQuery(e.target.value); filterLocations(e.target.value); }}
                                        onFocus={() => { setShowOriginDropdown(true); filterLocations(originQuery); }}
                                        placeholder="Country, city or airport"
                                    />
                                    {showOriginDropdown && filteredLocations.length > 0 && (
                                        <div className={styles.autocomplete}>
                                            {filteredLocations.map(item => (
                                                <div key={item.code} className={styles.autocompleteItem} onClick={() => selectFlightOrigin(item)}>
                                                    <PlaneIcon />
                                                    <div className={styles.airportDetails}>
                                                        <span className={styles.airportName}>{item.city} ({item.code})</span>
                                                        <span className={styles.airportCity}>{item.name}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    <div className={styles.swapWrapper}>
                                        <button type="button" className={styles.swapBtn} onClick={() => { swapFlightLocations(); setOriginQuery(destQuery); setDestQuery(originQuery); }}>
                                            <SwapIcon />
                                        </button>
                                    </div>
                                </div>

                                <div className={`${styles.field} ${styles.toField}`} ref={destRef}>
                                    <label className={styles.label}>To</label>
                                    <input
                                        type="text" className={styles.textInput}
                                        value={destQuery}
                                        onChange={(e) => { setDestQuery(e.target.value); filterLocations(e.target.value); }}
                                        onFocus={() => { setShowDestDropdown(true); filterLocations(destQuery); }}
                                        placeholder="Country, city or airport"
                                    />
                                    {showDestDropdown && filteredLocations.length > 0 && (
                                        <div className={styles.autocomplete}>
                                            {filteredLocations.map(item => (
                                                <div key={item.code} className={styles.autocompleteItem} onClick={() => selectFlightDest(item)}>
                                                    <PlaneIcon />
                                                    <div className={styles.airportDetails}>
                                                        <span className={styles.airportName}>{item.city} ({item.code})</span>
                                                        <span className={styles.airportCity}>{item.name}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className={styles.datesGroup}>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Depart</label>
                                        <button
                                            type="button"
                                            className={styles.dateBtn}
                                            onClick={() => setShowDatePicker(true)}
                                        >
                                            {flightSearch.departureDate
                                                ? format(parseISO(flightSearch.departureDate), 'EEE, d MMM')
                                                : 'Select date'}
                                        </button>
                                    </div>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Return</label>
                                        <button
                                            type="button"
                                            className={styles.dateBtn}
                                            onClick={() => setShowDatePicker(true)}
                                            disabled={flightSearch.tripType === 'one_way'}
                                            style={flightSearch.tripType === 'one_way' ? { opacity: 0.5 } : {}}
                                        >
                                            {flightSearch.returnDate
                                                ? format(parseISO(flightSearch.returnDate), 'EEE, d MMM')
                                                : flightSearch.tripType === 'one_way' ? 'One way' : 'Select date'}
                                        </button>
                                    </div>
                                </div>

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

                                <div className={`${styles.field} ${styles.travellersField}`} ref={passengersRef}>
                                    <label className={styles.label}>Travellers & Cabin Class</label>
                                    <button
                                        type="button"
                                        className={styles.textInput}
                                        style={{ textAlign: 'left', cursor: 'pointer' }}
                                        onClick={() => setShowPassengersModal(!showPassengersModal)}
                                    >
                                        {flightSearch.passengers.adults + flightSearch.passengers.children + flightSearch.passengers.infants} Traveller, {cabinClassLabels[flightSearch.cabinClass]}
                                    </button>
                                    {showPassengersModal && (
                                        <div className={styles.passengersModal}>
                                            <div className={styles.passengerRow}>
                                                <span className={styles.passengerType}>Adults (16+)</span>
                                                <div className={styles.passengerCounter}>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateFlightPassengers('adults', -1)} disabled={flightSearch.passengers.adults <= 1}>-</button>
                                                    <span className={styles.counterValue}>{flightSearch.passengers.adults}</span>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateFlightPassengers('adults', 1)}>+</button>
                                                </div>
                                            </div>
                                            <div className={styles.passengerRow}>
                                                <span className={styles.passengerType}>Children (0-15)</span>
                                                <div className={styles.passengerCounter}>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateFlightPassengers('children', -1)} disabled={flightSearch.passengers.children <= 0}>-</button>
                                                    <span className={styles.counterValue}>{flightSearch.passengers.children}</span>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateFlightPassengers('children', 1)}>+</button>
                                                </div>
                                            </div>
                                            <select className={styles.cabinClassSelect} value={flightSearch.cabinClass} onChange={(e) => setFlightSearch({ cabinClass: e.target.value as CabinClass })}>
                                                {Object.entries(cabinClassLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                            </select>
                                            <button type="button" className={styles.doneBtn} onClick={() => setShowPassengersModal(false)}>Done</button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* --- HOTELS FORM --- */}
                        {activeService === 'hotels' && (
                            <>
                                <div className={styles.field} style={{ flex: 1.5 }} ref={hotelDestRef}>
                                    <label className={styles.label}>Where to stay?</label>
                                    <input
                                        type="text" className={styles.textInput}
                                        value={hotelDestQuery}
                                        onChange={(e) => { setHotelDestQuery(e.target.value); filterLocations(e.target.value); }}
                                        onFocus={() => { setShowDestDropdown(true); filterLocations(hotelDestQuery); }}
                                        placeholder="City, hotel or area"
                                    />
                                    {showDestDropdown && activeService === 'hotels' && filteredLocations.length > 0 && (
                                        <div className={styles.autocomplete}>
                                            {filteredLocations.map(item => (
                                                <div key={item.code} className={styles.autocompleteItem} onClick={() => selectHotelDest(item)}>
                                                    <PlaneIcon />
                                                    <div className={styles.airportDetails}>
                                                        <span className={styles.airportName}>{item.city}</span>
                                                        <span className={styles.airportCity}>{item.country}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className={styles.datesGroup}>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Check-in</label>
                                        <input type="date" className={styles.datepickerInput} value={hotelSearch.checkInDate} onChange={(e) => setHotelSearch({ checkInDate: e.target.value })} min={format(new Date(), 'yyyy-MM-dd')} />
                                    </div>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Check-out</label>
                                        <input type="date" className={styles.datepickerInput} value={hotelSearch.checkOutDate} onChange={(e) => setHotelSearch({ checkOutDate: e.target.value })} min={hotelSearch.checkInDate || format(new Date(), 'yyyy-MM-dd')} />
                                    </div>
                                </div>
                                <div className={`${styles.field} ${styles.travellersField}`} ref={hotelGuestsRef}>
                                    <label className={styles.label}>Guests and rooms</label>
                                    <button type="button" className={styles.textInput} style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setShowHotelGuestsModal(!showHotelGuestsModal)}>
                                        {hotelSearch.adults + hotelSearch.children} Guests, {hotelSearch.rooms} Room
                                    </button>
                                    {showHotelGuestsModal && (
                                        <div className={styles.passengersModal}>
                                            <div className={styles.passengerRow}>
                                                <span className={styles.passengerType}>Adults</span>
                                                <div className={styles.passengerCounter}>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('adults', -1)} disabled={hotelSearch.adults <= 1}>-</button>
                                                    <span className={styles.counterValue}>{hotelSearch.adults}</span>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('adults', 1)}>+</button>
                                                </div>
                                            </div>
                                            <div className={styles.passengerRow}>
                                                <span className={styles.passengerType}>Children</span>
                                                <div className={styles.passengerCounter}>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('children', -1)} disabled={hotelSearch.children <= 0}>-</button>
                                                    <span className={styles.counterValue}>{hotelSearch.children}</span>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('children', 1)}>+</button>
                                                </div>
                                            </div>
                                            <div className={styles.passengerRow}>
                                                <span className={styles.passengerType}>Rooms</span>
                                                <div className={styles.passengerCounter}>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('rooms', -1)} disabled={hotelSearch.rooms <= 1}>-</button>
                                                    <span className={styles.counterValue}>{hotelSearch.rooms}</span>
                                                    <button type="button" className={styles.counterBtn} onClick={() => updateHotelGuests('rooms', 1)}>+</button>
                                                </div>
                                            </div>
                                            <button type="button" className={styles.doneBtn} onClick={() => setShowHotelGuestsModal(false)}>Done</button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {/* --- CARS FORM --- */}
                        {activeService === 'cars' && (
                            <>
                                <div className={`${styles.field} ${styles.fromField}`} ref={carPickupRef}>
                                    <label className={styles.label}>Pick-up location</label>
                                    <input
                                        type="text" className={styles.textInput}
                                        value={carPickupQuery}
                                        onChange={(e) => { setCarPickupQuery(e.target.value); filterLocations(e.target.value); }}
                                        onFocus={() => { setShowOriginDropdown(true); filterLocations(carPickupQuery); }}
                                        placeholder="Pick-up location"
                                    />
                                    {showOriginDropdown && activeService === 'cars' && filteredLocations.length > 0 && (
                                        <div className={styles.autocomplete}>
                                            {filteredLocations.map(item => (
                                                <div key={item.code} className={styles.autocompleteItem} onClick={() => selectCarPickup(item)}>
                                                    <PlaneIcon />
                                                    <div className={styles.airportDetails}>
                                                        <span className={styles.airportName}>{item.city} ({item.code})</span>
                                                        <span className={styles.airportCity}>{item.name}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {!carDropoffSameLocation && (
                                    <div className={`${styles.field} ${styles.toField}`} ref={carDropoffRef}>
                                        <label className={styles.label}>Drop-off location</label>
                                        <input
                                            type="text" className={styles.textInput}
                                            value={carDropoffQuery}
                                            onChange={(e) => { setCarDropoffQuery(e.target.value); filterLocations(e.target.value); }}
                                            onFocus={() => { setShowDestDropdown(true); filterLocations(carDropoffQuery); }}
                                            placeholder="Drop-off location"
                                        />
                                        {showDestDropdown && activeService === 'cars' && filteredLocations.length > 0 && (
                                            <div className={styles.autocomplete}>
                                                {filteredLocations.map(item => (
                                                    <div key={item.code} className={styles.autocompleteItem} onClick={() => selectCarDropoff(item)}>
                                                        <PlaneIcon />
                                                        <div className={styles.airportDetails}>
                                                            <span className={styles.airportName}>{item.city} ({item.code})</span>
                                                            <span className={styles.airportCity}>{item.name}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                                <div className={styles.datesGroup}>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Pick-up</label>
                                        <input type="date" className={styles.datepickerInput} value={carSearch.pickupDate} onChange={(e) => setCarSearch({ pickupDate: e.target.value })} min={format(new Date(), 'yyyy-MM-dd')} />
                                    </div>
                                    <div className={`${styles.field} ${styles.dateField}`} style={{ maxWidth: '100px' }}>
                                        <label className={styles.label}>Time</label>
                                        <input type="time" className={styles.datepickerInput} value={carSearch.pickupTime} onChange={(e) => setCarSearch({ pickupTime: e.target.value })} />
                                    </div>
                                </div>
                                <div className={styles.datesGroup}>
                                    <div className={`${styles.field} ${styles.dateField}`}>
                                        <label className={styles.label}>Drop-off</label>
                                        <input type="date" className={styles.datepickerInput} value={carSearch.dropoffDate} onChange={(e) => setCarSearch({ dropoffDate: e.target.value })} min={carSearch.pickupDate || format(new Date(), 'yyyy-MM-dd')} />
                                    </div>
                                    <div className={`${styles.field} ${styles.dateField}`} style={{ maxWidth: '100px' }}>
                                        <label className={styles.label}>Time</label>
                                        <input type="time" className={styles.datepickerInput} value={carSearch.dropoffTime} onChange={(e) => setCarSearch({ dropoffTime: e.target.value })} />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className={styles.searchBtnWrapper}>
                            <button type="submit" className={styles.searchBtn}>Search</button>
                        </div>
                    </form>

                    {/* Footer Options */}
                    {activeService === 'flights' && (
                        <div className={styles.checkboxRow}>
                            <label className={styles.checkboxLabel}><div className={styles.checkboxBox}></div> Add nearby airports</label>
                            <label className={styles.checkboxLabel} onClick={() => setFlightSearch({ directOnly: !flightSearch.directOnly })}>
                                <div className={`${styles.checkboxBox} ${flightSearch.directOnly ? styles.checked : ''}`}>{flightSearch.directOnly && <CheckIcon />}</div> Direct flights
                            </label>
                            <label className={`${styles.checkboxLabel} ${styles.mlAuto}`}><div className={`${styles.checkboxBox} ${styles.checked}`}><CheckIcon /></div> Add a hotel</label>
                        </div>
                    )}
                    {activeService === 'cars' && (
                        <div className={styles.checkboxRow}>
                            <label className={styles.checkboxLabel} onClick={() => setCarDropoffSameLocation(!carDropoffSameLocation)}>
                                <div className={`${styles.checkboxBox} ${carDropoffSameLocation ? styles.checked : ''}`}>{carDropoffSameLocation && <CheckIcon />}</div> Return to same location
                            </label>
                            <label className={`${styles.checkboxLabel} ${styles.mlAuto}`}>
                                Driver age: <input type="number" style={{ width: '50px', marginLeft: '8px', color: 'black', padding: '2px', borderRadius: '4px' }} value={carSearch.driverAge} onChange={(e) => setCarSearch({ driverAge: parseInt(e.target.value) || 25 })} />
                            </label>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
