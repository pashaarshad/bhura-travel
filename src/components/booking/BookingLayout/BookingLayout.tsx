'use client';

import React from 'react';
import Link from 'next/link';
import { useBookingStore } from '@/store/bookingStore';
import { BookingStep } from '@/types/booking';
import styles from './BookingLayout.module.css';

// Icons
const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

interface StepConfig {
    key: BookingStep;
    label: string;
    shortLabel: string;
}

const STEPS: StepConfig[] = [
    { key: 'review', label: 'Review & Add-ons', shortLabel: 'Review' },
    { key: 'passengers', label: 'Passenger Details', shortLabel: 'Passengers' },
    { key: 'seats', label: 'Seat Selection', shortLabel: 'Seats' },
    { key: 'payment', label: 'Payment', shortLabel: 'Payment' },
];

interface BookingLayoutProps {
    children: React.ReactNode;
}

export default function BookingLayout({ children }: BookingLayoutProps) {
    const { currentStep, selectedFlight } = useBookingStore();

    const currentStepIndex = STEPS.findIndex(s => s.key === currentStep);

    const getStepStatus = (stepIndex: number): 'completed' | 'active' | 'upcoming' => {
        if (stepIndex < currentStepIndex) return 'completed';
        if (stepIndex === currentStepIndex) return 'active';
        return 'upcoming';
    };

    return (
        <div className={styles.container}>
            {/* Header Bar */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <Link href="/" className={styles.logo}>
                        <PlaneIcon />
                        <span>Bhura Travel</span>
                    </Link>

                    {selectedFlight && (
                        <div className={styles.flightBadge}>
                            <span className={styles.route}>
                                {selectedFlight.origin.code}
                                <span className={styles.routeArrow}>→</span>
                                {selectedFlight.destination.code}
                            </span>
                        </div>
                    )}

                    <Link href="/flights/search" className={styles.backLink}>
                        ← Back to Search Results
                    </Link>
                </div>
            </header>

            {/* Progress Stepper */}
            <div className={styles.stepperContainer}>
                <div className={styles.stepper}>
                    {STEPS.map((step, index) => {
                        const status = getStepStatus(index);
                        return (
                            <React.Fragment key={step.key}>
                                <div className={`${styles.step} ${styles[status]}`}>
                                    <div className={styles.stepCircle}>
                                        {status === 'completed' ? (
                                            <CheckIcon />
                                        ) : (
                                            <span>{index + 1}</span>
                                        )}
                                    </div>
                                    <span className={styles.stepLabel}>{step.label}</span>
                                    <span className={styles.stepLabelShort}>{step.shortLabel}</span>
                                </div>
                                {index < STEPS.length - 1 && (
                                    <div className={`${styles.stepConnector} ${index < currentStepIndex ? styles.completed : ''}`} />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            {/* Main Content */}
            <main className={styles.main}>
                {children}
            </main>
        </div>
    );
}
