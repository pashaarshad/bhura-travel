'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useBookingStore } from '@/store/bookingStore';
import { useToast } from '@/components/common/Toast';
import styles from './page.module.css';

// Icons
const CheckCircleIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="80" height="80">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

const DownloadIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
    </svg>
);

const EmailIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
);

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const { bookingConfirmation, selectedFlight, passengers, contactDetails, pricing, resetBooking } = useBookingStore();
    const { showToast } = useToast();
    const [isEmailSending, setIsEmailSending] = useState(false);

    const pnr = searchParams.get('pnr') || bookingConfirmation?.pnr || 'DEMO12';

    // Format date
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const handleResendEmail = async () => {
        if (!contactDetails.email || !bookingConfirmation) return;

        setIsEmailSending(true);
        try {
            const response = await fetch('/api/booking/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: contactDetails.email,
                    booking: bookingConfirmation,
                }),
            });

            const result = await response.json();

            if (result.success) {
                showToast('Confirmation email sent successfully!', 'success');
            } else {
                showToast(result.error || 'Failed to send email', 'error');
            }
        } catch (error) {
            console.error('Resend error:', error);
            showToast('Failed to send email', 'error');
        } finally {
            setIsEmailSending(false);
        }
    };

    useEffect(() => {
        // Scroll to top on mount
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <div className={styles.container}>
            {/* Success Header */}
            <div className={styles.successHeader}>
                <div className={styles.successIcon}>
                    <CheckCircleIcon />
                </div>
                <h1 className={styles.successTitle}>Booking Confirmed!</h1>
                <p className={styles.successSubtitle}>
                    Your flight has been booked successfully. A confirmation email has been sent to{' '}
                    <strong>{contactDetails.email || 'your email'}</strong>
                </p>
            </div>

            {/* PNR Card */}
            <div className={styles.pnrCard}>
                <div className={styles.pnrLabel}>Booking Reference (PNR)</div>
                <div className={styles.pnrCode}>{pnr}</div>
                <p className={styles.pnrHint}>Please save this reference number for check-in and support</p>
            </div>

            {/* Flight Details */}
            <div className={styles.detailsCard}>
                <h2 className={styles.cardTitle}>Flight Details</h2>

                {selectedFlight && (
                    <div className={styles.flightInfo}>
                        <div className={styles.flightHeader}>
                            <span className={styles.airline}>
                                <PlaneIcon />
                                {selectedFlight.airline}
                            </span>
                            <span className={styles.flightNum}>{selectedFlight.flightNumber}</span>
                        </div>

                        <div className={styles.route}>
                            <div className={styles.routePoint}>
                                <span className={styles.city}>{selectedFlight.origin.city}</span>
                                <span className={styles.code}>{selectedFlight.origin.code}</span>
                                <span className={styles.time}>{selectedFlight.departureTime}</span>
                            </div>

                            <div className={styles.routeArrow}>
                                <div className={styles.arrowLine}></div>
                                <span className={styles.duration}>{selectedFlight.duration}</span>
                            </div>

                            <div className={styles.routePoint}>
                                <span className={styles.city}>{selectedFlight.destination.city}</span>
                                <span className={styles.code}>{selectedFlight.destination.code}</span>
                                <span className={styles.time}>{selectedFlight.arrivalTime}</span>
                            </div>
                        </div>

                        <div className={styles.flightMeta}>
                            <span>Class: {selectedFlight.cabinClass.replace('_', ' ')}</span>
                            <span>Aircraft: {selectedFlight.aircraft}</span>
                            <span>{selectedFlight.stops === 0 ? 'Non-stop' : `${selectedFlight.stops} stop`}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Passenger Details */}
            <div className={styles.detailsCard}>
                <h2 className={styles.cardTitle}>Passenger Details</h2>

                <div className={styles.passengerList}>
                    {passengers.map((passenger, idx) => (
                        <div key={passenger.id} className={styles.passengerItem}>
                            <div className={styles.passengerNum}>{idx + 1}</div>
                            <div className={styles.passengerInfo}>
                                <span className={styles.passengerName}>
                                    {passenger.title} {passenger.firstName || 'Passenger'} {passenger.lastName || (idx + 1)}
                                </span>
                                <span className={styles.passengerType}>
                                    {passenger.type.charAt(0).toUpperCase() + passenger.type.slice(1)}
                                </span>
                            </div>
                            {passenger.seatNumber && (
                                <span className={styles.seatBadge}>Seat {passenger.seatNumber}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Summary */}
            <div className={styles.detailsCard}>
                <h2 className={styles.cardTitle}>Payment Summary</h2>

                <div className={styles.paymentInfo}>
                    <div className={styles.paymentRow}>
                        <span>Base Fare</span>
                        <span>₹{pricing.baseFare.toLocaleString()}</span>
                    </div>
                    <div className={styles.paymentRow}>
                        <span>Taxes & Fees</span>
                        <span>₹{pricing.taxes.toLocaleString()}</span>
                    </div>
                    {pricing.seatsCost > 0 && (
                        <div className={styles.paymentRow}>
                            <span>Seat Selection</span>
                            <span>₹{pricing.seatsCost.toLocaleString()}</span>
                        </div>
                    )}
                    {pricing.addOnsCost > 0 && (
                        <div className={styles.paymentRow}>
                            <span>Add-ons</span>
                            <span>₹{pricing.addOnsCost.toLocaleString()}</span>
                        </div>
                    )}
                    <div className={styles.paymentRow}>
                        <span>Convenience Fee</span>
                        <span>₹{pricing.convenienceFee.toLocaleString()}</span>
                    </div>
                    {pricing.discount > 0 && (
                        <div className={`${styles.paymentRow} ${styles.discount}`}>
                            <span>Discount</span>
                            <span>-₹{pricing.discount.toLocaleString()}</span>
                        </div>
                    )}
                    <div className={styles.paymentTotal}>
                        <span>Total Paid</span>
                        <span>₹{pricing.totalFare.toLocaleString()}</span>
                    </div>
                    <div className={styles.paymentStatus}>
                        <span className={styles.paidBadge}>✓ Payment Successful</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
                <button className={styles.downloadBtn}>
                    <DownloadIcon />
                    Download E-Ticket
                </button>
                <button
                    className={styles.emailBtn}
                    onClick={handleResendEmail}
                    disabled={isEmailSending}
                    style={{ opacity: isEmailSending ? 0.7 : 1, cursor: isEmailSending ? 'wait' : 'pointer' }}
                >
                    <EmailIcon />
                    {isEmailSending ? 'Sending...' : 'Email Confirmation'}
                </button>
            </div>

            {/* Next Steps */}
            <div className={styles.nextSteps}>
                <h3>What's Next?</h3>
                <ul>
                    <li>✓ Check-in opens 48 hours before departure</li>
                    <li>✓ Save your PNR: <strong>{pnr}</strong></li>
                    <li>✓ Arrive at the airport at least 2 hours before departure</li>
                    <li>✓ Carry a valid photo ID for domestic travel</li>
                </ul>
            </div>

            {/* Navigation */}
            <div className={styles.navigation}>
                <Link href="/" className={styles.homeBtn} onClick={resetBooking}>
                    Back to Home
                </Link>
                <Link href="/my-bookings" className={styles.bookingsBtn}>
                    View My Bookings
                </Link>
            </div>

            {/* Demo Notice */}
            <div className={styles.demoNotice}>
                <strong>🎭 Demo Mode</strong>
                <p>This is a simulated booking confirmation. No real booking has been made and no payment has been processed.</p>
            </div>
        </div>
    );
}

export default function ConfirmationPage() {
    return (
        <Suspense fallback={
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading confirmation...</p>
            </div>
        }>
            <ConfirmationContent />
        </Suspense>
    );
}
