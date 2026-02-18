'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Inline Icons for fallback
    const IconGlobe = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
    );

    const IconUser = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
    );

    const IconMenu = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
    );

    return (
        <header className={`${styles.header} ${scrolled ? styles.headerScrolled : styles.headerTransparent}`}>
            <div className={styles.container}>
                {/* Logo Section */}
                <Link href="/" className={styles.logoWrapper}>
                    {/* Using Text Logo for cleaner look if image fails or as main brand */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Image
                            src="/images/logo_with_png.png"
                            alt="Bhuraro Logo"
                            width={140}
                            height={40}
                            style={{ objectFit: 'contain' }}
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.nav}>
                    <Link href="/flights" className={styles.navLink}>Flights</Link>
                    <Link href="/hotels" className={styles.navLink}>Hotels</Link>
                    <Link href="/cars" className={styles.navLink}>Car Hire</Link>
                    <Link href="/tours" className={styles.navLink}>Tours</Link>
                    <Link href="/packages" className={styles.navLink}>Packages</Link>
                    <Link href="/insurance" className={styles.navLink}>Insurance</Link>
                </nav>

                {/* Right Utilities */}
                <div className={styles.utils}>
                    <button className={styles.currencyBtn}>
                        <span>NZD ($)</span>
                    </button>

                    <button className={styles.langBtn}>
                        <IconGlobe />
                        <span>EN</span>
                    </button>

                    <Link href="/login" className={styles.loginBtn}>
                        Log In
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className={styles.mobileToggle}>
                    <IconMenu />
                </button>
            </div>
        </header>
    );
}
