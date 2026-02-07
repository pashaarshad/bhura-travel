'use client';

import React, { useState } from 'react';
import styles from './FAQ.module.css';

interface FAQItem {
    question: string;
    answer: string;
}

const ChevronDown = ({ isOpen }: { isOpen: boolean }) => (
    <svg
        className={`${styles.chevron} ${isOpen ? styles.open : ''}`}
        viewBox="0 0 24 24"
        fill="currentColor"
    >
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

export default function FAQ() {
    const [openItems, setOpenItems] = useState<Set<number>>(new Set());

    const leftColumn: FAQItem[] = [
        { question: "How does bhuraro.com work?", answer: "bhuraro.com searches millions of flights, hotels, and car hire deals to find you the best prices." },
        { question: "How can I find the cheapest flight using bhuraro.com?", answer: "Use our 'Everywhere' search to find the cheapest destinations." },
        { question: "Do I book my flight with bhuraro.com?", answer: "bhuraro.com is a search engine - we redirect you to their site to complete your booking." },
        { question: "What happens after I have booked my flight?", answer: "You'll receive a confirmation email from the airline or travel agent." },
    ];

    const rightColumn: FAQItem[] = [
        { question: "Does bhuraro.com do hotels too?", answer: "Yes! bhuraro.com searches and compares hotel deals from hundreds of travel sites." },
        { question: "What about car hire?", answer: "We compare car hire prices from all the major brands and local suppliers." },
        { question: "Can I book a flexible flight ticket?", answer: "Many airlines offer flexible tickets. Look for the 'flexible' tag." },
        { question: "Can I book flights that emit less CO₂?", answer: "Look for our 'Greener choice' labels on flights that emit less CO₂." },
    ];

    const toggleItem = (index: number) => {
        const newOpenItems = new Set(openItems);
        if (newOpenItems.has(index)) {
            newOpenItems.delete(index);
        } else {
            newOpenItems.add(index);
        }
        setOpenItems(newOpenItems);
    };

    const renderItem = (item: FAQItem, index: number) => (
        <div key={index} className={styles.item}>
            <button
                onClick={() => toggleItem(index)}
                className={styles.trigger}
            >
                <span className={styles.question}>{item.question}</span>
                <ChevronDown isOpen={openItems.has(index)} />
            </button>
            {openItems.has(index) && (
                <div className={styles.answer}>{item.answer}</div>
            )}
        </div>
    );

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Booking flights with Bhura Travel
                </h2>

                <div className={styles.grid}>
                    <div>{leftColumn.map((item, i) => renderItem(item, i))}</div>
                    <div>{rightColumn.map((item, i) => renderItem(item, i + 10))}</div>
                </div>
            </div>
        </section>
    );
}
