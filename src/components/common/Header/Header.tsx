'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
    const [selectedCurrency, setSelectedCurrency] = useState('NZD');
    const [selectedLanguage, setSelectedLanguage] = useState('English');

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
                    </div>
                </div>
            </div>
        </header>
    );
}
