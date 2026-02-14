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
    currency: string;
    airline: string;
    image: string;
}

const popularRoutes: PopularRoute[] = [
    {
        id: '1',
        from: { code: 'AKL', city: 'Auckland', country: 'New Zealand' },
        to: { code: 'NAN', city: 'Nadi', country: 'Fiji' },
        price: 399,
        currency: 'NZD',
        airline: 'Fiji Airways',
        image: '/images/destinations/mumbai.png',
    },
    {
        id: '2',
        from: { code: 'AKL', city: 'Auckland', country: 'New Zealand' },
        to: { code: 'DPS', city: 'Bali', country: 'Indonesia' },
        price: 649,
        currency: 'NZD',
        airline: 'Air New Zealand',
        image: '/images/destinations/bangalore.png',
    },
    {
        id: '3',
        from: { code: 'AKL', city: 'Auckland', country: 'New Zealand' },
        to: { code: 'SYD', city: 'Sydney', country: 'Australia' },
        price: 299,
        currency: 'NZD',
        airline: 'Jetstar',
        image: '/images/destinations/goa.png',
    },
    {
        id: '4',
        from: { code: 'AKL', city: 'Auckland', country: 'New Zealand' },
        to: { code: 'BKK', city: 'Bangkok', country: 'Thailand' },
        price: 799,
        currency: 'NZD',
        airline: 'Thai Airways',
        image: '/images/destinations/dubai.png',
    },
    {
        id: '5',
        from: { code: 'AKL', city: 'Auckland', country: 'New Zealand' },
        to: { code: 'SIN', city: 'Singapore', country: 'Singapore' },
        price: 699,
        currency: 'NZD',
        airline: 'Singapore Airlines',
        image: '/images/destinations/singapore.png',
    },
    {
        id: '6',
        from: { code: 'WLG', city: 'Wellington', country: 'New Zealand' },
        to: { code: 'MEL', city: 'Melbourne', country: 'Australia' },
        price: 329,
        currency: 'NZD',
        airline: 'Qantas',
        image: '/images/destinations/bangkok.png',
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
                    <h2 className={styles.title}>Popular Routes from New Zealand</h2>
                    <p className={styles.subtitle}>Discover trending destinations with the best prices from NZ</p>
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
                                    <span className={styles.price}>${route.price} {route.currency}</span>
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
