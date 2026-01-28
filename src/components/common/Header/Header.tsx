'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchStore, ServiceType } from '@/store/searchStore';
import styles from './Header.module.css';

// SVG Icons as components
const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.navTabIcon}>
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const HotelIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.navTabIcon}>
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
);

const CarIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.navTabIcon}>
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

const HelpIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
    </svg>
);

const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
);

const HeartIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
);

const UserIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
);

const MenuIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
    </svg>
);

const LogoIcon = () => (
    <svg viewBox="0 0 32 32" fill="currentColor" className={styles.logoIcon}>
        <path d="M16 2L4 8v16l12 6 12-6V8L16 2zm0 2.18l9 4.5v12.64l-9 4.5-9-4.5V8.68l9-4.5zm-5 9.32v7l5 2.5 5-2.5v-7l-5-2.5-5 2.5z" />
    </svg>
);

const services: { key: ServiceType; label: string; icon: React.ReactNode }[] = [
    { key: 'flights', label: 'Flights', icon: <PlaneIcon /> },
    { key: 'hotels', label: 'Hotels', icon: <HotelIcon /> },
    { key: 'cars', label: 'Cars', icon: <CarIcon /> },
];

export default function Header() {
    const { activeService, setActiveService } = useSearchStore();

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <LogoIcon />
                    <span>Bhura Travel</span>
                </Link>

                {/* Navigation Tabs */}
                <nav className={styles.nav}>
                    {services.map((service) => (
                        <button
                            key={service.key}
                            className={`${styles.navTab} ${activeService === service.key ? styles.active : ''}`}
                            onClick={() => setActiveService(service.key)}
                        >
                            {service.icon}
                            <span>{service.label}</span>
                        </button>
                    ))}
                </nav>

                {/* Actions */}
                <div className={styles.actions}>
                    <button className={styles.actionBtn} title="Help">
                        <HelpIcon />
                    </button>
                    <button className={styles.actionBtn} title="Language">
                        <GlobeIcon />
                    </button>
                    <button className={styles.actionBtn} title="Saved">
                        <HeartIcon />
                    </button>
                    <Link href="/auth/login" className={styles.loginBtn}>
                        <UserIcon />
                        <span>Log in</span>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className={styles.menuBtn}>
                    <MenuIcon />
                </button>
            </div>
        </header>
    );
}
