'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchStore, ServiceType } from '@/store/searchStore';
import styles from './Hero.module.css';

// Simple Icons
const PlaneIcon = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const HotelIcon = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const CarIcon = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>;
const TourIcon = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>; // Globe
const PackageIcon = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;

const services = [
    { id: 'flights', label: 'Flights', icon: PlaneIcon },
    { id: 'hotels', label: 'Hotels', icon: HotelIcon },
    { id: 'cars', label: 'Cars', icon: CarIcon },
    { id: 'tours', label: 'Tours', icon: TourIcon },
    { id: 'packages', label: 'Packages', icon: PackageIcon },
];

export default function Hero() {
    const router = useRouter();
    const { activeService, setActiveService } = useSearchStore();

    // Flight Form State
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [depart, setDepart] = useState('');
    const [ret, setRet] = useState('');
    const [passengers, setPassengers] = useState('1 Adult');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Just navigate to search page with params if valid
        if (!from || !to) return; // Simple validation

        const params = new URLSearchParams({
            origin: from, // Ideally needs IATA lookup, user types city name for now
            destination: to,
            departureDate: depart,
            returnDate: ret,
            adults: passengers.split(' ')[0] || '1',
        });

        router.push(`/flights/search?${params.toString()}`);
    };

    return (
        <section className={styles.heroSection}>
            <div className={styles.overlay}></div>

            <div className={styles.content}>
                <h1 className={styles.headline}>
                    {activeService === 'flights' && "One Search. All Travel."}
                    {activeService === 'hotels' && "Find Your Perfect Stay."}
                    {activeService === 'cars' && "Drive Your Adventure."}
                    {activeService === 'tours' && "Explore the World."}
                    {activeService === 'packages' && "Bundle & Save."}
                </h1>

                <p className={styles.subheadline}>
                    Compare 500+ airlines, 2M+ hotels, and car rentals worldwide. No hidden fees.
                </p>

                {/* Search Widget */}
                <div className={styles.searchWidget}>
                    {/* Tabs */}
                    <div className={styles.tabs}>
                        {services.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => setActiveService(s.id as ServiceType)}
                                className={`${styles.tabBtn} ${activeService === s.id ? styles.active : ''}`}
                            >
                                <span style={{ marginRight: '8px' }}>
                                    <s.icon />
                                </span>
                                {s.label}
                            </button>
                        ))}
                    </div>

                    {/* Form Content - Only Flight Form for Demo atm */}
                    <form onSubmit={handleSearch} className={styles.formContainer}>

                        {/* FROM */}
                        <div className={`${styles.formGroup} ${styles.fgOrigin}`}>
                            <label className={styles.label}>From</label>
                            <input
                                type="text"
                                placeholder="City or Airport"
                                className={styles.input}
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                            />
                        </div>

                        {/* TO */}
                        <div className={`${styles.formGroup} ${styles.fgDest}`}>
                            <label className={styles.label}>To</label>
                            <input
                                type="text"
                                placeholder="City or Airport"
                                className={styles.input}
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                            />
                        </div>

                        {/* DATES */}
                        <div className={`${styles.formGroup} ${styles.fgDates}`} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                            <div>
                                <label className={styles.label}>Depart</label>
                                <input
                                    type="date"
                                    className={styles.input}
                                    value={depart}
                                    onChange={(e) => setDepart(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className={styles.label}>Return</label>
                                <input
                                    type="date"
                                    className={styles.input}
                                    value={ret}
                                    onChange={(e) => setRet(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* PASSENGERS */}
                        <div className={`${styles.formGroup} ${styles.fgPassengers}`}>
                            <label className={styles.label}>Travelers</label>
                            <select
                                className={styles.input}
                                value={passengers}
                                onChange={(e) => setPassengers(e.target.value)}
                            >
                                <option>1 Adult</option>
                                <option>2 Adults</option>
                                <option>2 Adults, 1 Child</option>
                                <option>Family (2A + 2C)</option>
                            </select>
                        </div>

                        {/* SEARCH BUTTON */}
                        <div className={styles.fgSearch}>
                            <button type="submit" className={styles.searchBtn}>
                                Search Bhuraro
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
}
