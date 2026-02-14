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
        { question: "How does Bhuraro work?", answer: "Bhuraro is a next-generation travel aggregator that searches across 500+ airlines, 2M+ hotel properties, car rental companies, and tour operators to find you the best prices — all in one search." },
        { question: "How can I find the cheapest flight?", answer: "Use our smart comparison engine to search across multiple airlines and travel providers simultaneously. Our AI-powered filtering helps you find the best deals based on price, duration, and your preferences." },
        { question: "Do I book directly with Bhuraro?", answer: "Bhuraro is a comparison platform — we show you prices from global providers and redirect you to their site to complete your booking. This means you always get the best deal with transparent pricing." },
        { question: "What destinations does Bhuraro cover?", answer: "We cover destinations worldwide. Our initial launch focuses on New Zealand outbound travel, with popular routes to Fiji, Bali, Bangkok, Singapore, Australia, and beyond." },
    ];

    const rightColumn: FAQItem[] = [
        { question: "Does Bhuraro compare hotels too?", answer: "Yes! Bhuraro searches and compares over 2 million hotel properties from hundreds of booking sites to find you the best accommodation deals worldwide." },
        { question: "What about car hire and tours?", answer: "We compare car hire prices from all major brands and local suppliers, plus curated tours and activities through partners like Viator." },
        { question: "Is there travel insurance available?", answer: "Yes, we help you compare travel insurance options to protect your trip. Insurance is available as an add-on during your search." },
        { question: "Will there be a mobile app?", answer: "A Bhuraro mobile app is planned for Phase 2, along with our AI trip planner and dynamic package builder features." },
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
                    Travel with Trust — Bhuraro FAQ
                </h2>

                <div className={styles.grid}>
                    <div>{leftColumn.map((item, i) => renderItem(item, i))}</div>
                    <div>{rightColumn.map((item, i) => renderItem(item, i + 10))}</div>
                </div>
            </div>
        </section>
    );
}
