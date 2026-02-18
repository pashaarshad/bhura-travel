'use client';

import React from 'react';
import styles from './PageHero.module.css';

interface PageHeroProps {
    title: string;
    subtitle?: string;
    image?: string;
    children?: React.ReactNode;
}

export default function PageHero({ title, subtitle, image, children }: PageHeroProps) {
    const bgImage = image || '/images/hero-flight.png';

    return (
        <section
            className={styles.hero}
            style={{ backgroundImage: `url('${bgImage}')` }}
            role="banner"
        >
            <div className={styles.content}>
                <h1 className={styles.title}>{title}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                {children}
            </div>
        </section>
    );
}
