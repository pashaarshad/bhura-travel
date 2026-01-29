'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { format, addDays } from 'date-fns';
import styles from './PopularRoutes.module.css';

interface PopularRoute {
    id: string;
    from: { code: string; city: string; country: string };
    to: { code: string; city: string; country: string };
    price: number;
    airline: string;
    image: string;
}

const popularRoutes: PopularRoute[] = [
    {
        id: '1',
        from: { code: 'DEL', city: 'New Delhi', country: 'India' },
        to: { code: 'BOM', city: 'Mumbai', country: 'India' },
        price: 4299,
        airline: 'IndiGo',
        image: '/images/destinations/mumbai.jpg',
    },
    {
        id: '2',
        from: { code: 'DEL', city: 'New Delhi', country: 'India' },
        to: { code: 'BLR', city: 'Bangalore', country: 'India' },
        price: 4899,
        airline: 'Vistara',
        image: '/images/destinations/bangalore.jpg',
    },
    {
        id: '3',
        from: { code: 'BOM', city: 'Mumbai', country: 'India' },
        to: { code: 'GOI', city: 'Goa', country: 'India' },
        price: 3499,
        airline: 'SpiceJet',
        image: '/images/destinations/goa.jpg',
    },
    {
        id: '4',
        from: { code: 'DEL', city: 'New Delhi', country: 'India' },
        to: { code: 'DXB', city: 'Dubai', country: 'UAE' },
        price: 12999,
        airline: 'Emirates',
        image: '/images/destinations/dubai.jpg',
    },
    {
        id: '5',
        from: { code: 'BOM', city: 'Mumbai', country: 'India' },
        to: { code: 'SIN', city: 'Singapore', country: 'Singapore' },
        price: 15499,
        airline: 'Singapore Airlines',
        image: '/images/destinations/singapore.jpg',
    },
    {
        id: '6',
        from: { code: 'DEL', city: 'New Delhi', country: 'India' },
        to: { code: 'BKK', city: 'Bangkok', country: 'Thailand' },
        price: 11999,
        airline: 'Thai Airways',
        image: '/images/destinations/bangkok.jpg',
    },
];

export default function PopularRoutes() {
    const router = useRouter();

    const handleRouteClick = (route: PopularRoute) => {
        const departureDate = format(addDays(new Date(), 7), 'yyyy-MM-dd');
        const params = new URLSearchParams({
            origin: route.from.code,
            originName: route.from.city,
            destination: route.to.code,
            destinationName: route.to.city,
            departureDate,
            adults: '1',
            children: '0',
            infants: '0',
            cabinClass: 'economy',
            tripType: 'one_way',
        });
        router.push(`/flights/search?${params.toString()}`);
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Popular Routes</h2>
                    <p className={styles.subtitle}>Discover trending destinations with the best prices</p>
                </div>

                <div className={styles.grid}>
                    {popularRoutes.map((route) => (
                        <button
                            key={route.id}
                            className={styles.card}
                            onClick={() => handleRouteClick(route)}
                        >
                            <div
                                className={styles.cardImage}
                                style={{ backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), transparent), url(${route.image})` }}
                            >
                                <div className={styles.priceTag}>
                                    <span className={styles.fromText}>from</span>
                                    <span className={styles.price}>₹{route.price.toLocaleString('en-IN')}</span>
                                </div>
                            </div>
                            <div className={styles.cardContent}>
                                <div className={styles.route}>
                                    <span className={styles.city}>{route.from.city}</span>
                                    <span className={styles.arrow}>→</span>
                                    <span className={styles.city}>{route.to.city}</span>
                                </div>
                                <div className={styles.airline}>{route.airline}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
