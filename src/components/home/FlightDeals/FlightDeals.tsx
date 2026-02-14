'use client';

import React from 'react';
import styles from './FlightDeals.module.css';

// Generic Deal Type
interface Deal {
    id: string;
    title: string;
    subtitle: string;
    price: string;
    oldPrice?: string;
    image: string;
    badge?: string; // e.g. "Save 30%"
    link: string;
}

const deals: Deal[] = [
    {
        id: '1',
        title: "Cheapest Flight Today",
        subtitle: "Auckland to Sydney return",
        price: "$299",
        oldPrice: "$450",
        image: "/images/destinations/dubai.png", // Placeholder
        badge: "Hot Deal",
        link: "/flights/search?origin=AKL&destination=SYD"
    },
    {
        id: '2',
        title: "Top Hotel Deal",
        subtitle: "Luxury 5-Star in Bali",
        price: "$189/night",
        oldPrice: "$350",
        image: "/images/destinations/singapore.png", // Placeholder
        badge: "Save 45%",
        link: "/hotels"
    },
    {
        id: '3',
        title: "Fiji Holiday Special",
        subtitle: "Flights + 5 Nights Resort",
        price: "$1,299",
        oldPrice: "$1,899",
        image: "/images/destinations/goa.png", // Placeholder (Island vibe)
        badge: "Best Seller",
        link: "/packages"
    },
    {
        id: '4',
        title: "Last-Minute Escape",
        subtitle: "Weekend in Queenstown",
        price: "$349",
        oldPrice: "$499",
        image: "/images/destinations/bangkok.png", // Placeholder
        badge: "Limited Time",
        link: "/flights/search?origin=AKL&destination=ZQN"
    },
];

export default function FlightDeals() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Exclusive Travel Deals</h2>
                        <p className={styles.subtitle}>Hand-picked offers just for you. Save big on your next adventure.</p>
                    </div>
                </div>

                <div className={styles.grid}>
                    {deals.map((deal) => (
                        <div key={deal.id} className={styles.card}>
                            {/* Image */}
                            <div className={styles.imageWrapper}>
                                <img src={deal.image} alt={deal.title} className={styles.cardImage} />
                                {deal.badge && (
                                    <div className={styles.dealBadge}>
                                        {deal.badge}
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className={styles.content}>
                                <div className={styles.dealTitle}>{deal.title}</div>
                                <div className={styles.dealSub}>{deal.subtitle}</div>

                                <div className={styles.footer}>
                                    <div className={styles.priceCol}>
                                        {deal.oldPrice && <span className={styles.oldPrice}>{deal.oldPrice}</span>}
                                        <span className={styles.price}>{deal.price}</span>
                                    </div>
                                    <a href={deal.link} className={styles.actionBtn}>
                                        View Deal
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
