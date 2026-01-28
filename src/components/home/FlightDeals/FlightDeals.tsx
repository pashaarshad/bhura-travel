'use client';

import React from 'react';
import styles from './FlightDeals.module.css';

// Mock Data from old-ui-ux
const deals = [
    {
        city: "Salem",
        country: "India",
        date: "Mon, 26 Jan",
        price: "₹ 1,878",
        image: "/images/flights/deal-india.jpg",
        airline: "IndiGo",
        direct: true
    },
    {
        city: "Bangkok",
        country: "Thailand",
        date: "Mon, 2 Mar",
        price: "₹ 12,600",
        image: "/images/flights/deal-bangkok.jpg",
        airline: "Thai AirAsia",
        direct: true
    },
    {
        city: "Kuala Lumpur",
        country: "Malaysia",
        date: "Wed, 18 Mar",
        price: "₹ 10,683",
        image: "/images/flights/deal-kl.jpg",
        airline: "AirAsia",
        direct: true
    },
    {
        city: "Singapore",
        country: "Singapore",
        date: "Tue, 3 Feb",
        price: "₹ 16,678",
        image: "/images/flights/deal-singapore.jpg",
        airline: "Singapore Airlines",
        direct: true
    },
    {
        city: "Dubai",
        country: "UAE",
        date: "Mon, 2 Feb",
        price: "₹ 11,482",
        image: "/images/flights/deal-dubai.jpg",
        airline: "Emirates",
        direct: true
    },
    {
        city: "Colombo",
        country: "Sri Lanka",
        date: "Thu, 29 Jan",
        price: "₹ 10,244",
        image: "/images/flights/deal-colombo.jpg",
        airline: "SriLankan",
        direct: true
    }
];

export default function FlightDeals() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Flight deals from India</h2>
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
                                    <span className={styles.tripLabel}>Round trip from</span>
                                    <span className={styles.price}>{deal.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
