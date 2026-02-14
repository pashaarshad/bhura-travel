'use client';

import React from 'react';
import styles from './WhyChooseUs.module.css';

const features = [
    {
        icon: <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 13h20M2 12c.5-5.5 3.5-9 10-9s9.5 3.5 10 9M9 19h6" /></svg>, // Plane
        title: "500+ Airlines",
        desc: "Compare prices from over 500 airlines worldwide in one search."
    },
    {
        icon: <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21h18M5 21V7l8-4 8 4v14" /></svg>, // Hotel
        title: "2M+ Hotels",
        desc: "Find the perfect stay from millions of properties around the globe."
    },
    {
        icon: <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, // Check
        title: "No Hidden Fees",
        desc: "Transparent pricing. No booking fees. What you see is what you pay."
    },
    {
        icon: <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18.36 6.64a9 9 0 11-12.73 0M12 2v10" /></svg>, // Clock/Support (using power icon for now as placeholder for support/24x7)
        title: "24/7 Support",
        desc: "Our team is here around the clock to assist with your travel needs."
    },
];

export default function WhyChooseUs() {
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Why Choose Bhuraro?</h2>

            <div className={styles.grid}>
                {features.map((f, i) => (
                    <div key={i} className={styles.card}>
                        <div className={styles.iconWrapper}>{f.icon}</div>
                        <h3 className={styles.label}>{f.title}</h3>
                        <p className={styles.desc}>{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
