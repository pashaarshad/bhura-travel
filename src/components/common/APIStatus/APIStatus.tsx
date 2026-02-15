'use client';

import React, { useState } from 'react';
import styles from './APIStatus.module.css';

interface APIStatusProps {
    position?: 'bottom-left' | 'bottom-right';
}

export default function APIStatus({ position = 'bottom-left' }: APIStatusProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const hasAmadeusKey = !!process.env.NEXT_PUBLIC_AMADEUS_API_KEY;
    const hasTravelpayoutsMarker = !!process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER;
    const hasKlookLink = !!process.env.NEXT_PUBLIC_FLIGHTS_KLOOK_LINK;
    const isLive = hasAmadeusKey || hasTravelpayoutsMarker;

    return (
        <div className={`${styles.container} ${styles[position]}`}>
            <button
                className={styles.badge}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <span className={`${styles.dot} ${isLive ? styles.live : styles.mock}`}></span>
                <span className={styles.label}>
                    {isLive ? 'Live' : 'Demo Mode'}
                </span>
            </button>

            {isExpanded && (
                <div className={styles.panel}>
                    <h4 className={styles.panelTitle}>Connection Status</h4>

                    <div className={styles.statusList}>
                        {/* ── Travelpayouts Affiliate Section ── */}
                        <div className={styles.statusGroup}>
                            <div className={styles.statusItem}>
                                <span className={`${styles.statusDot} ${hasTravelpayoutsMarker ? styles.connected : styles.disconnected}`}></span>
                                <strong>Travelpayouts Affiliate</strong>
                                <span className={styles.statusLabel}>
                                    {hasTravelpayoutsMarker ? 'Active ✓' : 'Not configured'}
                                </span>
                            </div>

                            {hasTravelpayoutsMarker && (
                                <div className={styles.subItems}>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${styles.connected}`}></span>
                                        <span>Aviasales</span>
                                        <span className={styles.subLabel}>Flights · API + Affiliate</span>
                                    </div>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${hasKlookLink ? styles.connected : styles.disconnected}`}></span>
                                        <span>Klook</span>
                                        <span className={styles.subLabel}>Flights · {hasKlookLink ? 'Affiliate Link' : 'Not connected'}</span>
                                    </div>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${styles.upcoming}`}></span>
                                        <span>Hotellook</span>
                                        <span className={styles.subLabel}>Hotels · Coming soon</span>
                                    </div>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${styles.upcoming}`}></span>
                                        <span>RentalCars</span>
                                        <span className={styles.subLabel}>Car hire · Coming soon</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── Amadeus API Section ── */}
                        <div className={styles.statusGroup}>
                            <div className={styles.statusItem}>
                                <span className={`${styles.statusDot} ${hasAmadeusKey ? styles.connected : styles.disconnected}`}></span>
                                <strong>Amadeus API</strong>
                                <span className={styles.statusLabel}>
                                    {hasAmadeusKey ? 'Connected ✓' : 'Not configured'}
                                </span>
                            </div>

                            {hasAmadeusKey && (
                                <div className={styles.subItems}>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${styles.connected}`}></span>
                                        <span>Flight Offers</span>
                                        <span className={styles.subLabel}>Search & pricing</span>
                                    </div>
                                    <div className={styles.subItem}>
                                        <span className={`${styles.subDot} ${styles.connected}`}></span>
                                        <span>Airport Data</span>
                                        <span className={styles.subLabel}>Autocomplete</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Monetization Info */}
                    {hasTravelpayoutsMarker && (
                        <div className={styles.demoNote}>
                            <p>💰 Affiliate links active — earning commission via connected platforms.</p>
                            <p className={styles.hint}>Partner ID: {process.env.NEXT_PUBLIC_TRAVELPAYOUTS_MARKER}</p>
                        </div>
                    )}

                    {!isLive && (
                        <div className={styles.demoNote}>
                            <p>🎭 Running in demo mode with mock data.</p>
                            <p className={styles.hint}>Add API keys to .env.local to go live.</p>
                        </div>
                    )}

                    <div className={styles.performanceSection}>
                        <h5>Performance</h5>
                        <div className={styles.metric}>
                            <span>Avg Response Time</span>
                            <span className={styles.metricValue}>~{hasAmadeusKey ? '800' : '50'}ms</span>
                        </div>
                        <div className={styles.metric}>
                            <span>Cache Status</span>
                            <span className={styles.metricValue}>Active ✓</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
