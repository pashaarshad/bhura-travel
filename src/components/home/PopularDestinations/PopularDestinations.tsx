'use client';

import React from 'react';
import Link from 'next/link';
import styles from './PopularDestinations.module.css';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  startingPrice: string;
  flightsFrom?: string;
}

const destinations: Destination[] = [
  {
    id: '1',
    name: 'Fiji',
    country: 'South Pacific',
    image: '/images/destinations/fiji.jpg',
    startingPrice: '$399',
    flightsFrom: 'Auckland',
  },
  {
    id: '2',
    name: 'Australia',
    country: 'Oceania',
    image: '/images/destinations/australia.jpg',
    startingPrice: '$199',
    flightsFrom: 'Auckland',
  },
  {
    id: '3',
    name: 'Bali',
    country: 'Indonesia',
    image: '/images/destinations/bali.jpg',
    startingPrice: '$299',
    flightsFrom: 'Auckland',
  },
  {
    id: '4',
    name: 'Thailand',
    country: 'Southeast Asia',
    image: '/images/destinations/thailand.jpg',
    startingPrice: '$449',
    flightsFrom: 'Auckland',
  },
  {
    id: '5',
    name: 'Dubai',
    country: 'UAE',
    image: '/images/destinations/dubai.jpg',
    startingPrice: '$699',
    flightsFrom: 'Auckland',
  },
  {
    id: '6',
    name: 'Singapore',
    country: 'Southeast Asia',
    image: '/images/destinations/singapore.jpg',
    startingPrice: '$499',
    flightsFrom: 'Auckland',
  },
];

export default function PopularDestinations() {
  return (
    <section className={styles.destinationsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Popular Destinations</h2>
          <p className={styles.subtitle}>Discover the world's most loved travel spots</p>
        </div>
        
        <div className={styles.destinationsGrid}>
          {destinations.map((destination) => (
            <Link 
              key={destination.id} 
              href={`/flights/search?destination=${destination.name}`}
              className={styles.destinationCard}
            >
              <div 
                className={styles.destinationImage}
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(${destination.image})`,
                }}
              >
                <div className={styles.destinationOverlay}>
                  <h3 className={styles.destinationName}>{destination.name}</h3>
                  <p className={styles.destinationCountry}>{destination.country}</p>
                </div>
                <div className={styles.destinationFooter}>
                  <div className={styles.priceSection}>
                    <span className={styles.priceLabel}>From</span>
                    <span className={styles.price}>{destination.startingPrice}</span>
                  </div>
                  <button className={styles.exploreBtn}>Explore</button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
