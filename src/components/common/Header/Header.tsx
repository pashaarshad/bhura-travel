'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function Header() {
    const [selectedCurrency, setSelectedCurrency] = useState('NZD');
    const [selectedLanguage, setSelectedLanguage] = useState('English');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.topRow}>
                    {/* Logo */}
                    <Link href="/" className={styles.logoLink}>
                        <Image
                            src="/images/logo_with_png.png"
                            alt="BHURARO Logo"
                            width={870}
                            height={200}
                            className={styles.logoImg}
                            priority
                        />
                    </Link>

                    {/* Center Navigation */}
                    <nav className={styles.centerNav}>
                        <Link href="/flights" className={styles.navLink}>
                            Flights
                        </Link>
                        <Link href="/hotels" className={styles.navLink}>
                            Hotels
                        </Link>
                        <Link href="/cars" className={styles.navLink}>
                            Cars
                        </Link>
                        <Link href="/tours" className={styles.navLink}>
                            Tours
                        </Link>
                        <Link href="/packages" className={styles.navLink}>
                            Packages
                        </Link>
                        <Link href="/insurance" className={styles.navLink}>
                            Insurance
                        </Link>
                    </nav>

                    {/* Right Actions */}
                    <div className={styles.actions}>
                        <Link href="/about" className={styles.actionBtn}>
                            About
                        </Link>
                        <Link href="/help" className={styles.actionBtn}>
                            Help
                        </Link>
                        <div className={styles.dropdownGroup}>
                            <select 
                                value={selectedCurrency} 
                                onChange={(e) => setSelectedCurrency(e.target.value)}
                                className={styles.selectBtn}
                            >
                                <option value="NZD">NZD</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                                <option value="AUD">AUD</option>
                            </select>
                            <select 
                                value={selectedLanguage} 
                                onChange={(e) => setSelectedLanguage(e.target.value)}
                                className={styles.selectBtn}
                            >
                                <option value="English">English</option>
                                <option value="Spanish">Español</option>
                                <option value="French">Français</option>
                                <option value="German">Deutsch</option>
                            </select>
                        </div>
                        <Link href="/login" className={styles.loginBtn}>
                            Login / Sign Up
                        </Link>
                        
                        {/* Mobile Menu Button */}
                        <button 
                            className={styles.mobileMenuBtn}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className={styles.mobileMenu}>
                    <nav className={styles.mobileNav}>
                        <Link href="/flights" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Flights
                        </Link>
                        <Link href="/hotels" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Hotels
                        </Link>
                        <Link href="/cars" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Cars
                        </Link>
                        <Link href="/tours" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Tours
                        </Link>
                        <Link href="/packages" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Packages
                        </Link>
                        <Link href="/insurance" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Insurance
                        </Link>
                        <div className={styles.mobileDivider} />
                        <Link href="/about" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            About
                        </Link>
                        <Link href="/help" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Help
                        </Link>
                        <Link href="/login" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                            Login / Sign Up
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
