'use client';

import React, { useState } from 'react';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import {
    SearchingIcon,
    PricesIcon,
    BookingsIcon,
    TravellingIcon,
    AboutIcon,
    PrivacyIcon
} from '@/components/common/HelpIcons';
import styles from './help.module.css';

// Icons
const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const HotelIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
    </svg>
);

const CarIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

// Topic data
const topics = [
    { id: 'searching', title: 'Searching', icon: <SearchingIcon />, description: 'How to search for flights, hotels, and car hire' },
    { id: 'prices', title: 'Prices', icon: <PricesIcon />, description: 'Understanding prices, fees, and payment options' },
    { id: 'bookings', title: 'Bookings', icon: <BookingsIcon />, description: 'Managing your bookings and reservations' },
    { id: 'travelling', title: 'Travelling', icon: <TravellingIcon />, description: 'Travel documents, luggage, and airport info' },
    { id: 'about', title: 'About', icon: <AboutIcon />, description: 'About bhuraro.com and our services' },
    { id: 'privacy', title: 'Privacy, Trust and Online Safety', icon: <PrivacyIcon />, description: 'Your data and online security' },
];

// FAQ data by category
const faqData: Record<string, { question: string; answer: string }[]> = {
    searching: [
        { question: 'How do I search for flights?', answer: 'Simply enter your departure city, destination, travel dates, and number of passengers on our homepage. Click "Search" to see available flights from various airlines.' },
        { question: 'Can I search for one-way flights?', answer: 'Yes! You can choose between one-way, round-trip, or multi-city options in our search form.' },
        { question: 'How do I find the cheapest flights?', answer: 'Use our flexible date search to compare prices across different dates. We show you the lowest prices available.' },
        { question: 'Can I search for flights to multiple destinations?', answer: 'Yes, use our multi-city search option to plan complex itineraries with multiple stops.' },
    ],
    prices: [
        { question: 'How do I find the best prices?', answer: 'We compare prices from hundreds of airlines and travel agents to show you the best deals available.' },
        { question: 'Why do prices change?', answer: 'Flight prices are dynamic and can change based on demand, availability, and how far in advance you book.' },
        { question: 'Are there any hidden fees?', answer: 'We show you the total price including taxes and fees. However, some airlines may charge extra for baggage or seat selection.' },
        { question: 'Can you guarantee the price shown?', answer: 'Prices are subject to availability and may change. We recommend booking quickly when you find a good deal.' },
    ],
    bookings: [
        { question: 'How do I manage my booking?', answer: 'You can view and manage your booking by entering your PNR (booking reference) in the "Manage Booking" section.' },
        { question: 'Can I cancel my booking?', answer: 'Cancellation policies vary by airline and fare type. Check your booking confirmation for specific terms.' },
        { question: 'How do I get my e-ticket?', answer: 'Your e-ticket will be sent to the email address you provided during booking. You can also download it from your booking confirmation page.' },
        { question: 'Can I change my flight dates?', answer: 'Changes depend on your fare type. Contact the airline directly or check your booking for change options.' },
    ],
    travelling: [
        { question: 'What documents do I need to travel?', answer: 'You need a valid ID (for domestic) or passport (for international). Some countries require visas - check requirements before traveling.' },
        { question: 'What is the baggage allowance?', answer: 'Baggage allowance varies by airline and fare type. Check your booking confirmation for specific limits.' },
        { question: 'How early should I arrive at the airport?', answer: 'We recommend arriving 2 hours before domestic flights and 3 hours before international flights.' },
        { question: 'What about connecting flights?', answer: 'For connecting flights, ensure you have enough time between flights for customs, security, and gate changes.' },
    ],
    about: [
        { question: 'What is bhuraro.com?', answer: 'bhuraro.com is a travel search engine that helps you find and compare flights, hotels, and car hire from hundreds of providers.' },
        { question: 'How does bhuraro.com make money?', answer: 'We earn a small commission when you book through our partner links. This allows us to keep our service free for users.' },
        { question: 'Is bhuraro.com a travel agency?', answer: 'No, we are a travel search engine. We help you find the best deals, but your booking is made directly with the airline or travel provider.' },
    ],
    privacy: [
        { question: 'How do you protect my data?', answer: 'We use industry-standard encryption and security measures to protect your personal information.' },
        { question: 'Do you share my information?', answer: 'We only share information necessary to complete your booking. Read our Privacy Policy for full details.' },
        { question: 'How can I delete my account?', answer: 'Contact us at support@bhuraro.com to request account deletion.' },
    ],
};

export default function HelpPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
    const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple search - filter topics or show all
        if (searchQuery.trim()) {
            // Find matching topic
            const match = topics.find(t =>
                t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                t.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
            if (match) {
                setSelectedTopic(match.id);
            }
        }
    };

    const toggleFaq = (id: string) => {
        setExpandedFaq(expandedFaq === id ? null : id);
    };

    const currentFaqs = selectedTopic ? faqData[selectedTopic] || [] : [];

    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>How can we help?</h1>

                    <form className={styles.searchForm} onSubmit={handleSearch}>
                        <input
                            type="text"
                            className={styles.searchInput}
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button type="submit" className={styles.searchBtn}>
                            <SearchIcon />
                        </button>
                    </form>

                    <p className={styles.heroSubtitle}>Need help with something else?</p>

                    <div className={styles.serviceTabs}>
                        <button className={`${styles.serviceTab} ${styles.serviceTabActive}`}>
                            <PlaneIcon /> Flights
                        </button>
                        <button className={styles.serviceTab}>
                            <HotelIcon /> Hotels
                        </button>
                        <button className={styles.serviceTab}>
                            <CarIcon /> Car Hire
                        </button>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className={styles.main}>
                <div className={styles.container}>

                    {/* Booking Question Banner */}
                    <div className={styles.bookingBanner}>
                        <span>📋 Got a question about a booking?</span>
                        <ChevronDownIcon />
                    </div>

                    {/* Topics Grid or FAQ Section */}
                    {!selectedTopic ? (
                        <>
                            <h2 className={styles.sectionTitle}>Browse articles by topic</h2>
                            <div className={styles.topicsGrid}>
                                {topics.map((topic) => (
                                    <button
                                        key={topic.id}
                                        className={styles.topicCard}
                                        onClick={() => setSelectedTopic(topic.id)}
                                    >
                                        <span className={styles.topicIcon}>{topic.icon}</span>
                                        <h3 className={styles.topicTitle}>{topic.title}</h3>
                                        <span className={styles.topicLink}>Learn more →</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Topic Header */}
                            <div className={styles.topicHeader}>
                                <h2 className={styles.topicPageTitle}>
                                    {topics.find(t => t.id === selectedTopic)?.title}
                                </h2>
                                <div className={styles.topicTabs}>
                                    {topics.map((topic) => (
                                        <button
                                            key={topic.id}
                                            className={`${styles.topicTabBtn} ${selectedTopic === topic.id ? styles.topicTabBtnActive : ''}`}
                                            onClick={() => setSelectedTopic(topic.id)}
                                        >
                                            {topic.title}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* FAQ Accordion */}
                            <div className={styles.faqList}>
                                {currentFaqs.map((faq, index) => {
                                    const faqId = `${selectedTopic}-${index}`;
                                    const isExpanded = expandedFaq === faqId;
                                    return (
                                        <div key={faqId} className={styles.faqItem}>
                                            <button
                                                className={styles.faqQuestion}
                                                onClick={() => toggleFaq(faqId)}
                                            >
                                                <span>{faq.question}</span>
                                                <span className={`${styles.faqChevron} ${isExpanded ? styles.faqChevronOpen : ''}`}>
                                                    <ChevronDownIcon />
                                                </span>
                                            </button>
                                            {isExpanded && (
                                                <div className={styles.faqAnswer}>
                                                    <p>{faq.answer}</p>
                                                    <div className={styles.faqFeedback}>
                                                        <span>Was this article helpful?</span>
                                                        <button className={styles.feedbackBtn}>Yes</button>
                                                        <button className={styles.feedbackBtn}>No</button>
                                                    </div>
                                                    <a href="mailto:support@bhuraro.com" className={styles.contactLink}>
                                                        Contact Us
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Back Button */}
                            <button
                                className={styles.backBtn}
                                onClick={() => setSelectedTopic(null)}
                            >
                                ← Back to all topics
                            </button>
                        </>
                    )}

                    {/* Contact Section */}
                    <div className={styles.contactSection}>
                        <h3 className={styles.contactTitle}>Still need help?</h3>
                        <p className={styles.contactText}>
                            If you couldn't find the answer you're looking for, please contact our support team.
                        </p>
                        <a href="mailto:support@bhuraro.com" className={styles.contactBtn}>
                            Contact Us: support@bhuraro.com
                        </a>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
