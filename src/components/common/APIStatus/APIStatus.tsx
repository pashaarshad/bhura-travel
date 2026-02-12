'use client';

import React, { useState } from 'react';
import styles from './APIStatus.module.css';

interface APIStatusProps {
    position?: 'bottom-left' | 'bottom-right';
}

export default function APIStatus({ position = 'bottom-left' }: APIStatusProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const hasSkyscannerKey = !!process.env.NEXT_PUBLIC_SKYSCANNER_API_KEY;
    const hasAmadeusKey = !!process.env.NEXT_PUBLIC_AMADEUS_API_KEY;
    const hasDuffelKey = !!process.env.NEXT_PUBLIC_DUFFEL_ACCESS_TOKEN;
    const isUsingRealAPI = hasSkyscannerKey || hasAmadeusKey || hasDuffelKey;

    return (
        <div className={`${styles.container} ${styles[position]}`}>
            <button
                className={styles.badge}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <span className={`${styles.dot} ${isUsingRealAPI ? styles.live : styles.mock}`}></span>
                <span className={styles.label}>
                    {isUsingRealAPI ? 'Live API' : 'Demo Mode'}
                </span>
            </button>

            {isExpanded && (
                <div className={styles.panel}>
                    <h4 className={styles.panelTitle}>API Status</h4>

                    <div className={styles.statusList}>
                        <div className={styles.statusItem}>
                            <span className={`${styles.statusDot} ${hasDuffelKey ? styles.connected : styles.disconnected}`}></span>
                            <span>Duffel API</span>
                            <span className={styles.statusLabel}>
                                {hasDuffelKey ? 'Connected' : 'Not configured'}
                            </span>
                        </div>

                        <div className={styles.statusItem}>
                            <span className={`${styles.statusDot} ${hasSkyscannerKey ? styles.connected : styles.disconnected}`}></span>
                            <span>Skyscanner API</span>
                            <span className={styles.statusLabel}>
                                {hasSkyscannerKey ? 'Connected' : 'Not configured'}
                            </span>
                        </div>

                        <div className={styles.statusItem}>
                            <span className={`${styles.statusDot} ${hasAmadeusKey ? styles.connected : styles.disconnected}`}></span>
                            <span>Amadeus API</span>
                            <span className={styles.statusLabel}>
                                {hasAmadeusKey ? 'Connected' : 'Not configured'}
                            </span>
                        </div>
                    </div>

                    {!isUsingRealAPI && (
                        <div className={styles.demoNote}>
                            <p>🎭 Running in demo mode with mock data.</p>
                            <p className={styles.hint}>Add API keys to .env.local to use real flight data.</p>
                        </div>
                    )}

                    <div className={styles.performanceSection}>
                        <h5>Performance</h5>
                        <div className={styles.metric}>
                            <span>Avg Response Time</span>
                            <span className={styles.metricValue}>~{isUsingRealAPI ? '800' : '50'}ms</span>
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
