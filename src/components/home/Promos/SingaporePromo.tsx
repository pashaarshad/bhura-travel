'use client';

import React from 'react';
import styles from './Promos.module.css';

export default function SingaporePromo() {
    return (
        <section className={styles.sectionDark}>
            <div className={styles.container}>
                <div
                    className={styles.promoCard}
                    style={{ backgroundImage: "url('/images/destinations/singapore_promo.png')", height: '550px' }}
                    role="img"
                    aria-label="Singapore Promotion"
                >
                    <div className={styles.overlay} />
                    <div className={styles.content}>
                        <div className={styles.badge}>Discover Asia & Pacific</div>
                        <h2 className={styles.title}>Unlock Premium Experiences</h2>
                        <p className={styles.desc}>
                            From the beaches of Fiji to the skyline of Singapore.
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
