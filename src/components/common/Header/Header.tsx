'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchStore, ServiceType } from '@/store/searchStore';
import styles from './Header.module.css';

// Using simple SVG icons for services if you want them here, but designs usually keep header text-only/clean
// I will keep the header clean as per typical "Premium" travel sites (text links with logo).

export default function Header() {
    const { activeService, setActiveService } = useSearchStore();

    return (
        <header className={styles.header}>
            {/* Left: Bhura Travel Logo */}
            <Link href="/" className={styles.logoLink}>
                BHURARO
            </Link>

            {/* Center: Navigation Links */}
            <nav className={styles.nav}>
                <button
                    className={`${styles.navLink} ${activeService === 'flights' ? styles.active : ''}`}
                    onClick={() => setActiveService('flights')}
                >
                    Flights
                </button>
                <button
                    className={`${styles.navLink} ${activeService === 'hotels' ? styles.active : ''}`}
                    onClick={() => setActiveService('hotels')}
                >
                    Hotels
                </button>
                <button
                    className={`${styles.navLink} ${activeService === 'cars' ? styles.active : ''}`}
                    onClick={() => setActiveService('cars')}
                >
                    Cars
                </button>
                {/* Placeholder links for now as they might no have separate routes yet */}
                <button className={styles.navLink}>
                    Tours
                </button>
                <button className={styles.navLink}>
                    Packages
                </button>
                <button className={styles.navLink}>
                    Insurance
                </button>
            </nav>

            {/* Right: Actions */}
            <div className={styles.actions}>
                <button className={styles.langBtn}>
                    <div className={styles.flag}>
                        {/* New Zealand Flag simplified (Blue BG + Red/White Stars) */}
                        <div style={{ backgroundColor: '#00247d', width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
                            {/* Union Jack hint (top left) */}
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '50%', height: '50%', background: 'linear-gradient(135deg, white 10%, red 10%, red 20%, transparent 20%)' }}></div>
                            {/* Star (simplified) */}
                            <div style={{ position: 'absolute', right: '20%', bottom: '20%', width: '6px', height: '6px', borderRadius: '50%', background: '#cc142b', boxShadow: '0 0 0 1px white' }}></div>
                            <div style={{ position: 'absolute', right: '35%', top: '30%', width: '6px', height: '6px', borderRadius: '50%', background: '#cc142b', boxShadow: '0 0 0 1px white' }}></div>
                        </div>
                    </div>
                    <span>NZD</span>
                </button>

                <Link href="/auth/login" className={styles.loginBtn}>
                    Log in
                </Link>

                <button className={styles.mobileMenuBtn}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
