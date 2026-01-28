'use client';

import React, { useState } from 'react';
import { useSearchStore } from '@/store/searchStore';
import styles from './Hero.module.css';

const SwapIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z" />
    </svg>
);

const HotelIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
);

const CarIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

const GlobeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
);

export default function Hero() {
    const { activeService } = useSearchStore();

    // Checkbox states (local UI state)
    const [nearbyFrom, setNearbyFrom] = useState(false);
    const [nearbyTo, setNearbyTo] = useState(false);
    const [directFlights, setDirectFlights] = useState(false);
    const [addHotel, setAddHotel] = useState(false);

    const getHeadline = () => {
        switch (activeService) {
            case 'hotels': return "Find the right hotel today";
            case 'cars': return "Find the best car hire deals";
            default: return "Millions of cheap flights. One simple search.";
        }
    };

    const showBgImage = activeService !== 'flights';
    const bgStyle = showBgImage
        ? {
            backgroundImage: activeService === 'hotels'
                ? "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('/images/hotels/hotel-hero.jpg')"
                : "linear-gradient(to bottom, rgba(5,32,60,0.3), rgba(5,32,60,0.5)), url('/images/tours/tour-hero.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }
        : {};

    return (
        <div className={styles.hero} style={bgStyle}>
            <div className={styles.container}>
                <h1 className={styles.headline}>
                    {getHeadline()}
                </h1>

                {/* FLIGHTS FORM */}
                {activeService === 'flights' && (
                    <div className={styles.flightFormContainer}>
                        {/* Options */}
                        <div className={styles.tripOptions}>
                            <button className={styles.optionBtn}>
                                <span>Return</span>
                                <svg className={styles.chevronIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <button className={styles.optionBtn}>
                                <span>1 Adult, Economy</span>
                                <svg className={styles.chevronIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        </div>

                        {/* Search Row */}
                        <div className={styles.searchRow}>
                            {/* FROM */}
                            <div className={`${styles.field} ${styles.fromField}`}>
                                <label className={styles.label}>From</label>
                                <div className={styles.value}>India (IN)</div>

                                {/* Swap Button */}
                                <div className={styles.swapWrapper}>
                                    <button className={styles.swapBtn}>
                                        <SwapIcon />
                                    </button>
                                </div>
                            </div>

                            {/* TO */}
                            <div className={`${styles.field} ${styles.toField}`}>
                                <label className={styles.label}>To</label>
                                <input
                                    type="text"
                                    placeholder="Country, city or airport"
                                    className={styles.textInput}
                                />
                            </div>

                            {/* DATES */}
                            <div className={styles.datesGroup}>
                                <div className={`${styles.field} ${styles.dateField}`}>
                                    <label className={styles.label}>Depart</label>
                                    <div className={styles.dateValue}>
                                        <span className={styles.dateDay}>23</span>
                                        <span className={styles.dateMonth}>Jan</span>
                                    </div>
                                </div>
                                <div className={`${styles.field} ${styles.dateField}`}>
                                    <label className={styles.label}>Return</label>
                                    <div className={styles.dateValue}>
                                        <span className={styles.dateDay}>30</span>
                                        <span className={styles.dateMonth}>Jan</span>
                                    </div>
                                </div>
                            </div>

                            {/* TRAVELLERS (Desktop only) */}
                            <div className={`${styles.field} ${styles.travellersField}`}>
                                <label className={styles.label}>Travellers and cabin class</label>
                                <div className={styles.value}>1 Adult, Economy</div>
                            </div>

                            {/* SEARCH BUTTON */}
                            <div className={styles.searchBtnWrapper}>
                                <button className={styles.searchBtn}>
                                    Search
                                </button>
                            </div>
                        </div>

                        {/* Checkboxes */}
                        <div className={styles.checkboxRow}>
                            <label className={styles.checkboxLabel}>
                                <div className={`${styles.checkboxBox} ${nearbyFrom ? styles.checked : ''}`}>
                                    {nearbyFrom && <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                <input type="checkbox" hidden checked={nearbyFrom} onChange={(e) => setNearbyFrom(e.target.checked)} />
                                <span>Add nearby airports</span>
                            </label>

                            <label className={styles.checkboxLabel}>
                                <div className={`${styles.checkboxBox} ${nearbyTo ? styles.checked : ''}`}>
                                    {nearbyTo && <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                <input type="checkbox" hidden checked={nearbyTo} onChange={(e) => setNearbyTo(e.target.checked)} />
                                <span>Add nearby airports</span>
                            </label>

                            <label className={styles.checkboxLabel}>
                                <div className={`${styles.checkboxBox} ${directFlights ? styles.checked : ''}`}>
                                    {directFlights && <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                <input type="checkbox" hidden checked={directFlights} onChange={(e) => setDirectFlights(e.target.checked)} />
                                <span>Direct flights</span>
                            </label>

                            <label className={`${styles.checkboxLabel} ${styles.mlAuto}`}>
                                <div className={`${styles.checkboxBox} ${addHotel ? styles.checked : ''}`}>
                                    {addHotel && <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>}
                                </div>
                                <input type="checkbox" hidden checked={addHotel} onChange={(e) => setAddHotel(e.target.checked)} />
                                <span>Add a hotel</span>
                            </label>
                        </div>
                    </div>
                )}

                {/* HOTELS & CARS SEARCH */}
                {activeService !== 'flights' && (
                    <div className={styles.otherFormContainer}>
                        <div className={styles.searchRow}>
                            {/* Input 1 */}
                            <div className={`${styles.field}`} style={{ flex: 3 }}>
                                <label className={styles.label}>
                                    {activeService === 'hotels' ? 'Where do you want to go?' : 'Pick-up location'}
                                </label>
                                <input
                                    type="text"
                                    placeholder={activeService === 'hotels' ? "Enter a destination or hotel name" : "City or airport"}
                                    className={styles.textInput}
                                />
                            </div>

                            {/* Input 2 (Dates) */}
                            <div className={styles.datesGroup}>
                                <div className={`${styles.field} ${styles.dateField}`}>
                                    <label className={styles.label}>
                                        {activeService === 'hotels' ? 'Check-in' : 'Pick-up date'}
                                    </label>
                                    <div className={styles.dateValue}>
                                        <span className={styles.dateDay}>25</span>
                                        <span className={styles.dateMonth}>Jan</span>
                                    </div>
                                </div>
                                <div className={`${styles.field} ${styles.dateField}`}>
                                    <label className={styles.label}>
                                        {activeService === 'hotels' ? 'Check-out' : 'Drop-off date'}
                                    </label>
                                    <div className={styles.dateValue}>
                                        <span className={styles.dateDay}>26</span>
                                        <span className={styles.dateMonth}>Jan</span>
                                    </div>
                                </div>
                            </div>

                            {/* Input 3 */}
                            <div className={`${styles.field}`} style={{ flex: 2 }}>
                                <label className={styles.label}>
                                    {activeService === 'hotels' ? 'Guests and rooms' : "Driver's age"}
                                </label>
                                <div className={styles.value}>
                                    {activeService === 'hotels' ? '2 adults, 1 room' : '30'}
                                </div>
                            </div>

                            {/* Search Button */}
                            <div className={styles.searchBtnWrapper}>
                                <button className={styles.searchBtn}>
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Links for Flights */}
                {activeService === 'flights' && (
                    <div className={styles.quickLinks}>
                        <button className={styles.quickLinkBtn}>
                            <HotelIcon />
                            <span className={styles.quickLinkText}>Hotels</span>
                        </button>
                        <button className={styles.quickLinkBtn}>
                            <CarIcon />
                            <span className={styles.quickLinkText}>Car hire</span>
                        </button>
                        <button className={styles.quickLinkBtn}>
                            <GlobeIcon />
                            <span className={styles.quickLinkText}>Explore everywhere</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
