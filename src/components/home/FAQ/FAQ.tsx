'use client';

import React, { useState } from 'react';
import styles from './FAQ.module.css';

interface FAQItem {
    question: string;
    answer: string;
}

const faqItems: FAQItem[] = [
    {
        question: 'How do I find the cheapest flights on Bhura Travel?',
        answer: 'To find cheap flights, be flexible with your travel dates and use our "Explore everywhere" feature. You can also set up price alerts to be notified when prices drop for your preferred route. Flying mid-week and avoiding peak holiday periods often results in lower fares.'
    },
    {
        question: 'Can I book one-way tickets?',
        answer: 'Yes, you can book one-way flights on Bhura Travel. Simply select "One way" in our search widget, enter your departure and destination cities, select your travel date, and click search to see all available one-way flight options.'
    },
    {
        question: 'How do I know if my booking is confirmed?',
        answer: 'Once your booking is confirmed, you will receive a confirmation email with your booking reference number and e-ticket. You can also view your booking details in the "My bookings" section of your Bhura Travel account. We recommend saving or printing your e-ticket for reference.'
    },
    {
        question: 'What payment methods do you accept?',
        answer: 'We accept various payment methods including PayPal, major credit cards (Visa, Mastercard, American Express), and debit cards. PayPal provides an extra layer of security for your transactions. All payments are processed securely with industry-standard encryption.'
    },
    {
        question: 'Can I change or cancel my flight booking?',
        answer: 'Cancellation and change policies depend on the airline and fare type you purchased. Some tickets are fully refundable, while others may have fees or restrictions. Check your booking confirmation for specific terms, or contact our customer support for assistance with changes.'
    },
    {
        question: 'Is Bhura Travel a travel agency or an airline?',
        answer: 'Bhura Travel is a travel search platform. We help you compare prices across multiple airlines and booking sites to find the best deals. When you book through us, your booking is typically completed directly with the airline or one of our trusted partner agencies.'
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Frequently asked questions</h2>
                <div className={styles.accordion}>
                    {faqItems.map((item, index) => (
                        <div key={index} className={styles.item}>
                            <button
                                className={styles.trigger}
                                onClick={() => toggleItem(index)}
                                aria-expanded={openIndex === index}
                            >
                                <span className={styles.question}>{item.question}</span>
                                <svg
                                    className={`${styles.chevron} ${openIndex === index ? styles.open : ''}`}
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
                                </svg>
                            </button>
                            <div className={`${styles.content} ${openIndex === index ? styles.open : ''}`}>
                                <p className={styles.answer}>{item.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
