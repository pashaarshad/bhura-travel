'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

const ChevronIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" className={className}>
        <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
    </svg>
);

interface ExpandableSectionProps {
    title: string;
    links: { label: string; href: string }[];
}

function ExpandableSection({ title, links }: ExpandableSectionProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.expandableSection}>
            <button className={styles.expandBtn} onClick={() => setIsOpen(!isOpen)}>
                {title}
                <ChevronIcon className={`${styles.expandIcon} ${isOpen ? styles.open : ''}`} />
            </button>
            <div className={`${styles.expandableLinks} ${isOpen ? styles.open : ''}`}>
                {links.map((link) => (
                    <Link key={link.href} href={link.href} className={styles.link}>
                        {link.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    {/* Country Selector */}
                    <button className={styles.countrySelector}>
                        <span>🇮🇳</span>
                        <span>India · English (UK) · ₹ INR</span>
                    </button>

                    {/* Links Grid */}
                    <div className={styles.linksGrid}>
                        {/* Column 1 */}
                        <div className={styles.linksColumn}>
                            <Link href="/help" className={styles.link}>Help</Link>
                            <Link href="/privacy-settings" className={styles.link}>Privacy Settings</Link>
                            <Link href="/auth/login" className={styles.link}>Log in</Link>
                        </div>

                        {/* Column 2 */}
                        <div className={styles.linksColumn}>
                            <Link href="/cookie-policy" className={styles.link}>Cookie policy</Link>
                            <Link href="/privacy-policy" className={styles.link}>Privacy policy</Link>
                            <Link href="/terms" className={styles.link}>Terms of service</Link>
                            <Link href="/company" className={styles.link}>Company Details</Link>
                        </div>

                        {/* Expandable Sections */}
                        <ExpandableSection
                            title="Explore"
                            links={[
                                { label: 'Flights', href: '/flights' },
                                { label: 'Hotels', href: '/hotels' },
                                { label: 'Car hire', href: '/cars' },
                            ]}
                        />

                        <ExpandableSection
                            title="Company"
                            links={[
                                { label: 'About us', href: '/about' },
                                { label: 'Careers', href: '/careers' },
                                { label: 'Press', href: '/press' },
                            ]}
                        />

                        <ExpandableSection
                            title="Partners"
                            links={[
                                { label: 'Partner with us', href: '/partners' },
                                { label: 'Advertise', href: '/advertise' },
                            ]}
                        />

                        <ExpandableSection
                            title="Trips"
                            links={[
                                { label: 'My bookings', href: '/profile' },
                                { label: 'Price alerts', href: '/alerts' },
                            ]}
                        />
                    </div>
                </div>

                {/* Bottom Section */}
                <div className={styles.bottomSection}>
                    <p className={styles.tagline}>
                        Cheap <span>flight booking</span> from anywhere, to everywhere
                    </p>
                    <p className={styles.copyright}>
                        © Bhura Travel Ltd {currentYear}
                    </p>
                </div>
            </div>
        </footer>
    );
}
