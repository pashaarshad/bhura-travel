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

    const IconMenu = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
    );

    return (
        <header className={`${styles.header} ${scrolled ? styles.headerScrolled : styles.headerTransparent}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logoWrapper}>
                    <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                        <Image
                            src="/images/logo_with_png.png"
                            alt="Bhuraro Logo"
                            width={280} // Increased width for larger logo
                            height={80} // Intrinsic height
                            className={styles.logoImage} // Use CSS for responsive scaling
                            style={{ objectFit: 'contain' }} // Ensure it fits container height
                            priority
                        />
                    </div>
                </Link>

                {/* Navigation Links Removed as per request */}

                {/* Right Utilities - Simplified */}
                <div className={styles.utils}>
                    <button className={styles.currencyBtn}>
                        <span>NZD ($)</span>
                    </button>

                    <button className={styles.langBtn}>
                        <IconGlobe />
                        <span>EN</span>
                    </button>

                    {/* Login Removed */}
                </div>

                {/* Mobile Menu Toggle */}
                <button className={styles.mobileToggle}>
                    <IconMenu />
                </button>
            </div>
        </header>
    );
}
