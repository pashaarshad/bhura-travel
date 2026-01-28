'use client';

import React from 'react';
import styles from './PromoCalendar.module.css';

interface CalendarDay {
    day: number;
    image?: string;
    holiday?: string;
}

// Mock calendar data - you would replace images with actual travel destination images
const calendarDays: CalendarDay[] = [
    { day: 9 },
    { day: 10, image: '/images/destinations/destination-1.jpg' },
    { day: 11 },
    { day: 12 },
    { day: 13 },
    { day: 14, image: '/images/destinations/destination-2.jpg' },
    { day: 15, holiday: 'Holiday' },
    { day: 16 },
    { day: 17, image: '/images/destinations/destination-3.jpg' },
    { day: 18 },
    { day: 19 },
    { day: 20, image: '/images/destinations/destination-4.jpg' },
    { day: 21, image: '/images/destinations/destination-5.jpg' },
    { day: 22 },
    { day: 23 },
    { day: 24, image: '/images/destinations/destination-6.jpg' },
    { day: 25 },
    { day: 26, image: '/images/destinations/destination-7.jpg' },
    { day: 27 },
    { day: 28, image: '/images/destinations/destination-8.jpg' },
];

export default function PromoCalendar() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.textSection}>
                        <h2 className={styles.title}>
                            Extra days off.<br />
                            Endless adventures.
                        </h2>
                        <p className={styles.subtitle}>
                            Discover the travel hacks to make your annual leave go further.
                        </p>
                        <button className={styles.readMoreBtn}>
                            Read more
                        </button>
                    </div>

                    <div className={styles.calendarGrid}>
                        {calendarDays.map((day) => (
                            <div
                                key={day.day}
                                className={`${styles.calendarCell} ${day.image ? styles.hasImage : ''}`}
                                style={day.image ? { backgroundImage: `url(${day.image})` } : undefined}
                            >
                                {day.holiday && <span className={styles.holiday}>{day.holiday}</span>}
                                <span className={styles.dayNumber}>{day.day}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
