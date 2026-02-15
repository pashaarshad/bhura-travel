'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.topRow}>
                    {/* Logo */}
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

                    {/* Tabs / Nav Links - Centered */}
                    <div className={styles.tabsRow}>
                        <Link href="/" className={styles.tabBtn}>
                            <svg className={styles.tabIcon} viewBox="0 0 24 24">
                                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                            </svg>
                            <span>Flights</span>
                        </Link>
                        <Link href="/hotels" className={styles.tabBtn}>
                            <svg className={styles.tabIcon} viewBox="0 0 24 24">
                                <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
                            </svg>
                            <span>Hotels & Accommodations</span>
                        </Link>
                        <Link href="/cars" className={styles.tabBtn}>
                            <svg className={styles.tabIcon} viewBox="0 0 24 24">
                                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                            </svg>
                            <span>Car hire</span>
                        </Link>
                    </div>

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
                                <div className={styles.flagOrange}></div>
                                <div className={styles.flagWhite}></div>
                                <div className={styles.flagGreen}></div>
                                <div className={styles.flagWheel}></div>
                            </div>
                            <span>English (IN) | INR</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
