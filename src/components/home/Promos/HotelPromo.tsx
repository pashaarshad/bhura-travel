'use client';

import React from 'react';
import styles from './Promos.module.css';

export default function HotelPromo() {
    return (
        <section className={styles.sectionLight}>
            <div className={styles.container}>
                <div
                    className={styles.promoCard}
                    style={{ backgroundImage: "url('/images/hotels/hotel-hero.png')", height: '400px' }}
                    role="img"
                    aria-label="Hotel Promotion"
                >
                    <div className={styles.overlay} />
                    <div className={styles.content}>
                        <div className={styles.badge}>Stay with Confidence</div>
                        <h2 className={styles.title}>2 Million+ Hotels Worldwide</h2>
                        <p className={styles.desc}>
                            Compare prices from hundreds of booking sites.
                            From boutique stays to 5-star resorts.
                        </p>
                        <button className={styles.ctaBtn}>
                            Find Your Room
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
