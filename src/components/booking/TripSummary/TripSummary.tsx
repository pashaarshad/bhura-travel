'use client';

import React, { useState } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import styles from './TripSummary.module.css';

// Icons
const ChevronIcon = ({ direction = 'down' }: { direction?: 'up' | 'down' }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        width="20"
        height="20"
        style={{ transform: direction === 'up' ? 'rotate(180deg)' : 'none' }}
    >
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

const PlaneIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);

interface TripSummaryProps {
    showNext?: boolean;
    nextLabel?: string;
    onNext?: () => void;
    isNextDisabled?: boolean;
    isLoading?: boolean;
}

export default function TripSummary({
    showNext = true,
    nextLabel = 'Continue',
    onNext,
    isNextDisabled = false,
    isLoading = false,
}: TripSummaryProps) {
    const { selectedFlight, passengers, pricing, addOns } = useBookingStore();
    const [showDetails, setShowDetails] = useState(false);

    if (!selectedFlight) {
        return null;
    }

    const selectedAddOns = addOns.filter(a => a.isSelected);
    const passengerCount = passengers.length || 1;

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <h3 className={styles.title}>Trip Summary</h3>
                <button
                    className={styles.detailsBtn}
                    onClick={() => setShowDetails(!showDetails)}
                >
                    DETAILS <ChevronIcon direction={showDetails ? 'up' : 'down'} />
                </button>
            </div>

            {/* Passenger Count Badge */}
            <div className={styles.passengerBadge}>
                {passengerCount} Adult{passengerCount > 1 ? 's' : ''}
            </div>

            {/* Flight Summary */}
            <div className={styles.flightSummary}>
                <div className={styles.flightHeader}>
                    <span className={styles.flightLabel}>Departing</span>
                    <span className={styles.flightNumber}>{selectedFlight.flightNumber}</span>
                </div>

                <div className={styles.classBadge}>
                    {selectedFlight.cabinClass.replace('_', ' ')}
                </div>

                <div className={styles.routeInfo}>
                    <h4 className={styles.routeTitle}>
                        {selectedFlight.origin.city} - {selectedFlight.destination.city}
                    </h4>

                    <div className={styles.routeVisual}>
                        <div className={styles.airport}>
                            <span className={styles.airportCode}>{selectedFlight.origin.code}</span>
                            {selectedFlight.origin.terminal && (
                                <span className={styles.terminal}>T{selectedFlight.origin.terminal}</span>
                            )}
                        </div>

                        <div className={styles.flightPath}>
                            <div className={styles.pathLine}>
                                <PlaneIcon />
                            </div>
                            <span className={styles.duration}>{selectedFlight.duration}</span>
                            <span className={styles.cabinLabel}>{selectedFlight.cabinClass.replace('_', ' ')}</span>
                        </div>

                        <div className={styles.airport}>
                            <span className={styles.airportCode}>{selectedFlight.destination.code}</span>
                            {selectedFlight.destination.terminal && (
                                <span className={styles.terminal}>T{selectedFlight.destination.terminal}</span>
                            )}
                        </div>
                    </div>

                    <div className={styles.flightDetails}>
                        <p className={styles.dateTime}>
                            {selectedFlight.departureTime} | {selectedFlight.duration} | {selectedFlight.stops === 0 ? 'Non-Stop' : `${selectedFlight.stops} Stop`}
                        </p>
                        <p className={styles.baggageInfo}>
                            Check-In: 40KG | Hand: Up to 12KG
                        </p>
                    </div>
                </div>
            </div>

            {/* Passenger Dropdown */}
            <div className={styles.passengerDropdown}>
                <select className={styles.passengerSelect}>
                    <option>{passengerCount} Passenger{passengerCount > 1 ? 's' : ''} travelling</option>
                </select>
            </div>

            {/* Fare Breakdown (Collapsible) */}
            {showDetails && (
                <div className={styles.fareBreakdown}>
                    <div className={styles.fareRow}>
                        <span>Base Fare ({passengerCount} passenger{passengerCount > 1 ? 's' : ''})</span>
                        <span>₹{pricing.baseFare.toLocaleString()}</span>
                    </div>
                    <div className={styles.fareRow}>
                        <span>Taxes & Fees</span>
                        <span>₹{pricing.taxes.toLocaleString()}</span>
                    </div>
                    {pricing.seatsCost > 0 && (
                        <div className={styles.fareRow}>
                            <span>Seat Selection</span>
                            <span>₹{pricing.seatsCost.toLocaleString()}</span>
                        </div>
                    )}
                    {pricing.addOnsCost > 0 && (
                        <div className={styles.fareRow}>
                            <span>Add-ons</span>
                            <span>₹{pricing.addOnsCost.toLocaleString()}</span>
                        </div>
                    )}
                    <div className={styles.fareRow}>
                        <span>Convenience Fee</span>
                        <span>₹{pricing.convenienceFee.toLocaleString()}</span>
                    </div>
                    {pricing.discount > 0 && (
                        <div className={`${styles.fareRow} ${styles.discount}`}>
                            <span>Discount</span>
                            <span>-₹{pricing.discount.toLocaleString()}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Selected Add-ons */}
            {selectedAddOns.length > 0 && showDetails && (
                <div className={styles.addOnsList}>
                    <span className={styles.addOnsLabel}>Add-ons:</span>
                    {selectedAddOns.map(addon => (
                        <span key={addon.id} className={styles.addOnTag}>
                            {addon.name}
                        </span>
                    ))}
                </div>
            )}

            {/* Promotional Banners */}
            <div className={styles.promoBanners}>
                <div className={styles.promoBanner}>
                    <div className={styles.promoContent}>
                        <span className={styles.promoHighlight}>Hold fare</span>
                        <span className={styles.promoSubtext}>starting at just</span>
                    </div>
                    <div className={styles.promoPrice}>
                        <span className={styles.promoCurrency}>₹</span>
                        <span className={styles.promoAmount}>99</span>
                    </div>
                    <div className={styles.promoTag}>Fare Hold</div>
                </div>
            </div>

            {/* Total and Next Button */}
            <div className={styles.footer}>
                <div className={styles.totalRow}>
                    <span className={styles.totalLabel}>TOTAL FARE</span>
                    <span className={styles.totalAmount}>₹{pricing.totalFare.toLocaleString()}</span>
                </div>

                {showNext && (
                    <button
                        className={styles.nextBtn}
                        onClick={onNext}
                        disabled={isNextDisabled || isLoading}
                    >
                        {isLoading ? (
                            <span className={styles.loader}></span>
                        ) : (
                            nextLabel
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}
