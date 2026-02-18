'use client';

import React from 'react';
import styles from './Promos.module.css';

export default function SingaporePromo() {
    return (
        <section className={styles.sectionDark}>
            <div className={styles.container}>
                <div
                    className={styles.promoCard}
                    style={{ backgroundImage: "url('/images/flights/secation2.png')", height: '550px' }}
                    role="img"
                    aria-label="Premium Travel Promotion"
                >
                    <div className={styles.overlay} />
                    <div className={styles.content}>
                        <div className={styles.badge}>Discover Luxury</div>
                        <h2 className={styles.title}>Unlock Premium Experiences</h2>
                        <p className={styles.desc}>
                            From pristine beaches to iconic skylines.
                            Book flights, luxury stays, and exclusive tours all in one place.
                        </p>
                        <button className={styles.ctaBtn}>
                            Explore Destinations
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
