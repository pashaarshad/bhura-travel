'use client';

import React from 'react';
import styles from './DealsSection.module.css';

interface DealCard {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  badge?: string;
}

const deals: DealCard[] = [
  {
    id: '1',
    title: 'Cheapest Flight Today',
    description: 'Auckland to Bali',
    image: '/images/flights/deal-dubai.jpg',
    price: '$299',
    originalPrice: '$499',
    discount: '40% OFF',
    badge: 'Hot Deal',
  },
  {
    id: '2',
    title: 'Top Hotel Deals',
    description: 'Fiji Resort Packages',
    image: '/images/hotels/hotel-promo.jpg',
    price: '$399',
    originalPrice: '$699',
    discount: '43% OFF',
    badge: 'Best Seller',
  },
  {
    id: '3',
    title: 'Fiji Holiday Special',
    description: 'All-Inclusive Paradise',
    image: '/images/flights/deal-singapore.jpg',
    price: '$599',
    originalPrice: '$899',
    discount: '33% OFF',
    badge: 'Limited Time',
  },
  {
    id: '4',
    title: 'Last-Minute Deals',
    description: 'Thailand Adventures',
    image: '/images/flights/deal-bangkok.jpg',
    price: '$449',
    originalPrice: '$699',
    discount: '36% OFF',
    badge: 'Today Only',
  },
];

export default function DealsSection() {
  return (
    <section className={styles.dealsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Today's Best Deals</h2>
          <p className={styles.subtitle}>Handpicked offers to inspire your next adventure</p>
        </div>
        
        <div className={styles.dealsGrid}>
          {deals.map((deal) => (
            <div key={deal.id} className={styles.dealCard}>
              {deal.badge && (
                <span className={styles.badge}>{deal.badge}</span>
              )}
              <div 
                className={styles.dealImage}
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.3)), url(${deal.image})`,
                }}
              >
                {deal.discount && (
                  <span className={styles.discount}>{deal.discount}</span>
                )}
              </div>
              <div className={styles.dealContent}>
                <h3 className={styles.dealTitle}>{deal.title}</h3>
                <p className={styles.dealDescription}>{deal.description}</p>
                <div className={styles.dealPricing}>
                  <span className={styles.price}>{deal.price}</span>
                  {deal.originalPrice && (
                    <span className={styles.originalPrice}>{deal.originalPrice}</span>
                  )}
                </div>
                <button className={styles.viewDealBtn}>View Deal</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
