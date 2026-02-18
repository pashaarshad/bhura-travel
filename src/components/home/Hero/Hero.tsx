'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSearchStore } from '@/store/searchStore';
import CompactSearchWidget from '@/components/search/CompactSearchWidget/CompactSearchWidget';
import styles from './Hero.module.css';

// Icons - Inline SVGs for Renowned Crispness
const IconPlane = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>;
const IconBed = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M23 13V22H1V13M23 13V9C23 7.89543 22.1046 7 21 7H19C17.8954 7 17 7.89543 17 9V13M23 13H17M1 13V9C1 7.89543 1.89543 7 3 7H5C6.10457 7 7 7.89543 7 9V13M1 13H7M7 13V5H17V13" /></svg>;
const IconCar = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /><path d="M5 17h8" /></svg>;
const IconMap = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></svg>;
const IconPackage = () => <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>;

// Background Image Mapping
const HERO_IMAGES: Record<string, string> = {
    flights: '/images/hero-flight.png',
    hotels: '/images/hotels/hotel-hero.png',
    cars: '/images/hero-flight.png', // Fallback until car image available
    tours: '/images/tours/tour-hero.png',
    packages: '/images/destinations/singapore_promo.png', // Fallback to destination
};

export default function Hero() {
    const router = useRouter();
    const { activeService, setActiveService } = useSearchStore();
    const [bgImage, setBgImage] = useState(HERO_IMAGES.flights);

    // Dynamic Background Transition
    useEffect(() => {
        const newImage = HERO_IMAGES[activeService] || HERO_IMAGES.flights;
        setBgImage(newImage);
    }, [activeService]);

    const handlePlaceholderSearch = (e: React.FormEvent) => {
        e.preventDefault();
        alert('This renowned feature is coming soon to Bhuraro!');
    };

    return (
        <section
            className={styles.hero}
            data-service={activeService}
            style={{ backgroundImage: `url('${bgImage}')` }}
        >
            <div className={styles.container}>

                {/* 1. PILL TABS */}
                <div className={styles.tabsRow}>
                    <button
                        className={`${styles.tabBtn} ${activeService === 'flights' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveService('flights')}
                    >
                        <IconPlane /> <span>Flights</span>
                    </button>
                    <button
                        className={`${styles.tabBtn} ${activeService === 'hotels' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveService('hotels')}
                    >
                        <IconBed /> <span>Hotels</span>
                    </button>
                    <button
                        className={`${styles.tabBtn} ${activeService === 'cars' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveService('cars')}
                    >
                        <IconCar /> <span>Car Hire</span>
                    </button>
                    <button
                        className={`${styles.tabBtn} ${activeService === 'tours' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveService('tours')}
                    >
                        <IconMap /> <span>Tours</span>
                    </button>
                    <button
                        className={`${styles.tabBtn} ${activeService === 'packages' ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveService('packages')}
                    >
                        <IconPackage /> <span>Packages</span>
                    </button>
                </div>

                {/* 2. DYNAMIC HEADLINE */}
                <div>
                    <h1 className={styles.headline}>
                        {activeService === 'flights' && "One Search. All Travel."}
                        {activeService === 'hotels' && "Stay somewhere wonderful."}
                        {activeService === 'cars' && "Drive your own journey."}
                        {activeService === 'tours' && "Experience the unforgettable."}
                        {activeService === 'packages' && "Bundle & Save anywhere."}
                    </h1>
                    <p className={styles.subheadline}>
                        {activeService === 'flights' && "Compare 500+ airlines. Transparent pricing. Trustworthy deals."}
                        {activeService === 'hotels' && "Best prices guaranteed on 2M+ properties worldwide."}
                        {activeService === 'cars' && "Flexible car rental options from trusted providers."}
                        {activeService === 'tours' && "Discover amazing activities and local experiences."}
                        {activeService === 'packages' && "Book flights and hotels together and save more."}
                    </p>
                </div>


                {/* 3. SEARCH ENGINE WIDGET */}
                <div className={styles.flightFormContainer}>
                    {activeService === 'flights' ? (
                        <CompactSearchWidget />
                    ) : (
                        <form className={styles.searchForm} onSubmit={handlePlaceholderSearch}>
                            <div className={styles.field}>
                                <label className={styles.label}>Destination</label>
                                <input type="text" placeholder="Where are you going?" className={styles.textInput} />
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label}>Dates</label>
                                <input type="text" placeholder="Select dates" className={styles.textInput} onFocus={(e) => e.target.type = 'date'} />
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label}>Guests</label>
                                <input type="text" placeholder="2 Adults, 1 Room" className={styles.textInput} />
                            </div>

                            <div className={styles.searchBtnWrapper}>
                                <button type="submit" className={styles.searchBtn}>
                                    Search
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* 4. TRUST BADGES */}
                <div className={styles.checkboxRow}>
                    <span>✓ No Hidden Fees</span>
                    <span>✓ 24/7 Support</span>
                    <span>✓ Global Scale</span>
                </div>
            </div>
        </section>
    );
}
