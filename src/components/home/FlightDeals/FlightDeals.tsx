'use client';

import React from 'react';
import styles from './FlightDeals.module.css';

// NZ-focused flight deals
const deals = [
    {
        city: "Nadi",
        country: "Fiji",
        date: "Mon, 3 Mar",
        price: "$ 399",
        image: "/images/flights/deal-india.png",
        airline: "Fiji Airways",
        direct: true
    },
    {
        city: "Bali",
        country: "Indonesia",
        date: "Wed, 12 Mar",
        price: "$ 649",
        image: "/images/flights/deal-bangkok.png",
        airline: "Air NZ",
        direct: false
    },
    {
        city: "Sydney",
        country: "Australia",
        date: "Fri, 7 Mar",
        price: "$ 299",
        image: "/images/flights/deal-kl.jpg",
        airline: "Jetstar",
        direct: true
    },
    {
        city: "Singapore",
        country: "Singapore",
        date: "Tue, 18 Mar",
        price: "$ 699",
        image: "/images/flights/deal-singapore.png",
        airline: "SIA",
        direct: true
    },
    {
        city: "Bangkok",
        country: "Thailand",
        date: "Mon, 10 Mar",
        price: "$ 799",
        image: "/images/flights/deal-dubai.png",
        airline: "Thai Airways",
        direct: false
    },
    {
        city: "Melbourne",
        country: "Australia",
        date: "Thu, 20 Mar",
        price: "$ 329",
        image: "/images/flights/deal-colombo.jpg",
        airline: "Qantas",
        direct: true
    }
];

export default function FlightDeals() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Flight deals from New Zealand</h2>
                        <p className={styles.subtitle}>Here are the flight deals with the lowest prices. Act fast – they all depart within the next three months.</p>
                    </div>
                    <button className={styles.viewAllBtn}>
                        View all deals →
                    </button>
                </div>

                <div className={styles.grid}>
                    {deals.map((deal, index) => (
                        <div key={index} className={styles.card}>
                            {/* Image Section */}
                            <div className={styles.imageWrapper}>
                                <div
                                    className={styles.cardImage}
                                    style={{ backgroundImage: `url('${deal.image}')` }}
                                />
                                <div className={styles.gradientOverlay} />

                                {/* Direct Badge */}
                                {deal.direct && (
                                    <div className={styles.directBadge}>
                                        Direct
                                    </div>
                                )}
                            </div>

                            {/* Content Section */}
                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.cityName}>{deal.city}</h3>
                                    <p className={styles.countryName}>{deal.country}</p>
                                </div>

                                <div className={styles.flightInfo}>
                                    {/* Airline Badge */}
                                    <div className={styles.airlineLogo}>
                                        {deal.airline.substring(0, 2)}
                                    </div>
                                    <span className={styles.date}>{deal.date}</span>
                                </div>

                                <div className={styles.cardFooter}>
                                    <span className={styles.tripLabel}>One way from</span>
                                    <span className={styles.price}>{deal.price} NZD</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
