'use client';

import React from 'react';
import styles from './WhyChoose.module.css';

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const features = [
  {
    id: '1',
    title: 'Compare 500+ Airlines',
    description: 'Search and compare flights from hundreds of airlines worldwide',
    icon: '✈️',
  },
  {
    id: '2',
    title: '2M+ Hotels',
    description: 'Access to millions of hotels, apartments, and vacation rentals',
    icon: '🏨',
  },
  {
    id: '3',
    title: 'No Hidden Fees',
    description: 'Transparent pricing with no surprise charges at checkout',
    icon: '💎',
  },
  {
    id: '4',
    title: '24/7 Support',
    description: 'Round-the-clock customer support whenever you need help',
    icon: '🛡️',
  },
];

export default function WhyChoose() {
  return (
    <section className={styles.whyChooseSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Why Choose Bhuraro?</h2>
          <p className={styles.subtitle}>Your trusted partner for seamless travel experiences</p>
        </div>
        
        <div className={styles.featuresGrid}>
          {features.map((feature) => (
            <div key={feature.id} className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.emoji}>{feature.icon}</span>
                <div className={styles.checkIcon}>
                  <CheckCircleIcon />
                </div>
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.trustBadges}>
          <div className={styles.trustBadge}>
            <span className={styles.badgeNumber}>500+</span>
            <span className={styles.badgeLabel}>Airlines</span>
          </div>
          <div className={styles.trustBadge}>
            <span className={styles.badgeNumber}>2M+</span>
            <span className={styles.badgeLabel}>Hotels</span>
          </div>
          <div className={styles.trustBadge}>
            <span className={styles.badgeNumber}>10M+</span>
            <span className={styles.badgeLabel}>Happy Travelers</span>
          </div>
          <div className={styles.trustBadge}>
            <span className={styles.badgeNumber}>24/7</span>
            <span className={styles.badgeLabel}>Customer Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
