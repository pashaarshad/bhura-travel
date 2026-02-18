'use client';

import React from 'react';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { PageHero } from '@/components/common/PageHero';
import styles from './cars.module.css';

const transferLinks = [
    {
        name: 'Kiwitaxi',
        desc: 'Private transfers worldwide. Reliable drivers and fixed prices.',
        url: 'https://kiwitaxi.tpm.li/3fq7J6vI',
        badge: 'Recommended',
        icon: '🚕'
    },
    {
        name: 'GetTransfer.com',
        desc: 'Best prices for transfers. Compare offers from verify drivers.',
        url: 'https://gettransfer.tpm.li/Q2InlBCU',
        badge: 'Best Value',
        icon: '🚙'
    },
    {
        name: 'Intui.travel',
        desc: 'Airport transfers & shuttles. From economy to luxury.',
        url: 'https://intui.tpm.li/F1BanGCF',
        badge: 'Popular',
        icon: '🚐'
    },
    {
        name: 'Welcome Pickups',
        desc: 'Personalized in-destination travel. Your friend on the ground.',
        url: 'https://tpm.li/XXNCGOQK',
        badge: 'Premium',
        icon: '👋'
    }
];

const transportLinks = [
    {
        name: 'Klook',
        desc: 'Car Rentals, Trains & Buses. Explore with ease.',
        url: 'https://klook.tpm.li/87gS6fKW',
        badge: 'All-in-One',
        icon: '🚆'
    }
];

const helpLinks = [
    {
        name: 'AirHelp',
        desc: 'Fight for your air passenger rights. Compensation for delays.',
        url: 'https://airhelp.tpm.li/TUJVBEf9',
        badge: 'Essential',
        icon: '✈️'
    },
    {
        name: 'Compensair',
        desc: 'Get up to €600 compensation for flight disruptions.',
        url: 'https://compensair.tpm.li/MO9zDfBM',
        badge: 'Legal Help',
        icon: '⚖️'
    }
];

export default function CarsPage() {
    return (
        <>
            <div style={{ backgroundColor: 'var(--color-bg-dark)' }}>
                <Header />
            </div>

            <main className={styles.container}>
                <PageHero
                    title="Car Hire & Airport Transfers"
                    subtitle="Compare the best deals for airport transfers, car rentals, and city transportation worldwide."
                    image="/images/hero-flight.png" // Using flight hero as placeholder for consistent majestic look
                />

                <div className={styles.contentSection}>
                    <h2 className={styles.sectionTitle}>Airport Transfers & Taxis</h2>
                    <div className={styles.grid}>
                        {transferLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.card}
                            >
                                <span className={styles.cardBadge}>{link.badge}</span>
                                <div className={styles.cardTitle}>
                                    <span style={{ marginRight: '8px' }}>{link.icon}</span>
                                    {link.name}
                                </div>
                                <p className={styles.cardDesc}>{link.desc}</p>
                                <span className={styles.cardBtn}>View Deals</span>
                            </a>
                        ))}
                    </div>

                    <h2 className={styles.sectionTitle}>Car Rentals, Trains & Buses</h2>
                    <div className={styles.grid}>
                        {transportLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.card}
                            >
                                <span className={styles.cardBadge}>{link.badge}</span>
                                <div className={styles.cardTitle}>
                                    <span style={{ marginRight: '8px' }}>{link.icon}</span>
                                    {link.name}
                                </div>
                                <p className={styles.cardDesc}>{link.desc}</p>
                                <span className={styles.cardBtn}>Explore Options</span>
                            </a>
                        ))}
                    </div>

                    <h2 className={styles.sectionTitle}>Travel Disruptions?</h2>
                    <div className={styles.grid}>
                        {helpLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.card}
                            >
                                <span className={styles.cardBadge}>{link.badge}</span>
                                <div className={styles.cardTitle}>
                                    <span style={{ marginRight: '8px' }}>{link.icon}</span>
                                    {link.name}
                                </div>
                                <p className={styles.cardDesc}>{link.desc}</p>
                                <span className={styles.cardBtn}>Check Eligibility</span>
                            </a>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
