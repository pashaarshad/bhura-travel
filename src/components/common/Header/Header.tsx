'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchStore, ServiceType } from '@/store/searchStore';
import styles from './Header.module.css';

const PlaneIcon = () => (
    <svg className={styles.tabIcon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const HotelIcon = () => (
    <svg className={styles.tabIcon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
);

const CarIcon = () => (
    <svg className={styles.tabIcon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

interface ServiceTab {
    key: ServiceType;
    label: string;
    icon: React.ComponentType;
}

const services: ServiceTab[] = [
    { key: 'flights', label: 'Flights', icon: PlaneIcon },
    { key: 'hotels', label: 'Hotels', icon: HotelIcon },
    { key: 'cars', label: 'Car hire', icon: CarIcon },
];

export default function Header() {
    const { activeService, setActiveService } = useSearchStore();

    return (
        <header className={styles.header}>


            <div className={styles.container}>
                {/* Top Row: Logo & Actions */}
                <div className={styles.topRow}>
                    {/* Logo Area */}
                    <Link href="/" className={styles.logoLink}>
                        <Image
                            src="/images/logo_with_png.png"
                            alt="bhuraro.com Logo"
                            width={870}
                            height={200}
                            className={styles.logoImg}
                            priority
                        />
                    </Link>

                    {/* Right Actions */}
                    <div className={styles.actions}>
                        <Link href="/about" className={styles.actionBtn}>
                            About
                        </Link>
                        <Link href="/help" className={styles.actionBtn}>
                            Help
                        </Link>

                        <button className={styles.langBtn}>
                            <div className={styles.flag}>
                                <div className={styles.flagWhite}></div>
                                <div style={{ backgroundColor: '#00247d' }}></div>
                                <div style={{ backgroundColor: '#cc142b' }}></div>
                                <div className={styles.flagWheel}></div>
                            </div>
                            <span>English (NZ)</span>
                            <span className={styles.separator}>|</span>
                            <span>NZD</span>
                        </button>

                        {/* Mobile Menu */}
                        <button className={styles.mobileMenuBtn}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className={styles.tabsRow}>
                    {services.map((service) => (
                        <button
                            key={service.key}
                            className={`${styles.tabBtn} ${activeService === service.key ? styles.active : ''}`}
                            onClick={() => setActiveService(service.key)}
                        >
                            <service.icon />
                            <span>{service.label}</span>
                        </button>
                    ))}
                </div>

            </div>
        </header>
    );
}
