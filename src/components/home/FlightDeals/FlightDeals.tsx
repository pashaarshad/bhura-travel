'use client';

import React from 'react';
import styles from './FlightDeals.module.css';
import Link from 'next/link';

// Enhanced Deal Data
const deals = [
    {
        city: "Nadi",
        country: "Fiji",
        dates: "3 Mar - 10 Mar",
        price: "399",
        image: "/images/flights/deal-india.png", // Keeping existing path logic
        airline: "Fiji Airways",
        tag: "Best Value"
    },
    {
        city: "Bali",
        country: "Indonesia",
        dates: "12 Mar - 20 Mar",
        price: "649",
        image: "/images/flights/deal-bangkok.png",
        airline: "Air NZ",
        tag: "Trending"
    },
    {
        city: "Sydney",
        country: "Australia",
        dates: "7 Mar - 14 Mar",
        price: "299",
        image: "/images/flights/deal-kl.jpg",
        airline: "Jetstar",
        tag: "City Break"
    },
    {
        city: "Singapore",
        country: "Singapore",
        dates: "18 Mar - 25 Mar",
        price: "699",
        image: "/images/flights/deal-singapore.png",
        airline: "Singapore Airlines",
        tag: "Luxury"
    },
    {
        city: "Bangkok",
        country: "Thailand",
        dates: "10 Mar - 22 Mar",
        price: "799",
        image: "/images/flights/deal-dubai.png",
        airline: "Thai Airways",
        tag: "Adventure"
    },
    {
        city: "Melbourne",
        country: "Australia",
        dates: "20 Mar - 27 Mar",
        price: "329",
        image: "/images/flights/deal-colombo.jpg",
        airline: "Qantas",
        tag: "Short Haul"
    }
];

export default function FlightDeals() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>

                {/* Header Block */}
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Unbeatable Flight Deals</h2>
                        <p className={styles.subtitle}>Curated offers departing from New Zealand. Limited time prices subject to availability.</p>
                    </div>
                    <Link href="/flights/deals" className={styles.viewAllBtn}>
                        See all offers <span style={{ fontSize: '1.2em' }}>→</span>
                    </Link>
                </div>

                {/* Deals Grid */}
                <div className={styles.grid}>
                    {deals.map((deal, index) => (
                        <div key={index} className={styles.card}>
                            {/* Image & Badge */}
                            <div className={styles.imageWrapper}>
                                <div
                                    className={styles.cardImage}
                                    style={{ backgroundImage: `url('${deal.image}')` }}
                                    role="img"
                                    aria-label={`Flight deal to ${deal.city}`}
                                />
                                <div className={styles.badge}>
                                    {deal.tag}
                                </div>
                            </div>

                            {/* Info Content */}
                            <div className={styles.cardContent}>
                                <div className={styles.destInfo}>
                                    <div>
                                        <h3 className={styles.cityName}>{deal.city}</h3>
                                        <p className={styles.countryName}>{deal.country}</p>
                                    </div>
                                    {/* Airline Logo Placeholder - Could use actual logos */}
                                    <div style={{
                                        width: '32px', height: '32px', borderRadius: '50%',
                                        backgroundColor: '#E5E7EB', display: 'flex', alignItems: 'center',
                                        justifyContent: 'center', fontSize: '10px', fontWeight: 'bold', color: '#6B7280'
                                    }}>
                                        {deal.airline.slice(0, 2).toUpperCase()}
                                    </div>
                                </div>

                                <div style={{ fontSize: '13px', color: 'var(--color-text-sub)', marginTop: '4px' }}>
                                    {deal.dates} • Direct Flight
                                </div>

                                <div className={styles.priceBlock}>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span className={styles.priceLabel}>Return from</span>
                                        <span className={styles.price}>${deal.price}</span>
                                    </div>
                                    <button className={styles.bookBtn}>
                                        View Deal
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
