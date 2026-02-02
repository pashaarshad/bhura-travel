'use client';

import React, { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useBookingStore } from '@/store/bookingStore';
import { BookedFlight } from '@/types/booking';
import BookingLayout from '@/components/booking/BookingLayout/BookingLayout';
import TripSummary from '@/components/booking/TripSummary/TripSummary';
import PassengerForm from '@/components/booking/PassengerForm/PassengerForm';
import ContactDetails from '@/components/booking/ContactDetails/ContactDetails';
import SeatSelection from '@/components/booking/SeatSelection/SeatSelection';
import PaymentForm from '@/components/booking/PaymentForm/PaymentForm';
import styles from './page.module.css';

// Generate mock flight data from URL params
function generateFlightFromParams(params: URLSearchParams): BookedFlight {
    const origins: Record<string, { city: string; airport: string }> = {
        'DEL': { city: 'Delhi', airport: 'Indira Gandhi International Airport' },
        'BOM': { city: 'Mumbai', airport: 'Chhatrapati Shivaji International Airport' },
        'BLR': { city: 'Bengaluru', airport: 'Kempegowda International Airport' },
        'MAA': { city: 'Chennai', airport: 'Chennai International Airport' },
        'CCU': { city: 'Kolkata', airport: 'Netaji Subhas Chandra Bose International Airport' },
        'HYD': { city: 'Hyderabad', airport: 'Rajiv Gandhi International Airport' },
    };

    const originCode = params.get('origin') || 'DEL';
    const destCode = params.get('destination') || 'BLR';
    const depDate = params.get('departureDate') || new Date().toISOString().split('T')[0];
    const cabinClass = params.get('cabinClass') || 'economy';
    const baseFare = parseInt(params.get('fare') || '4500');

    const flightNum = `6E ${Math.floor(1000 + Math.random() * 8999)}`;

    return {
        id: `flight-${Date.now()}`,
        flightNumber: flightNum,
        airline: 'IndiGo',
        airlineLogo: '/images/airlines/indigo.png',
        origin: {
            code: originCode,
            city: origins[originCode]?.city || originCode,
            airport: origins[originCode]?.airport || 'Airport',
            terminal: 'T1',
        },
        destination: {
            code: destCode,
            city: origins[destCode]?.city || destCode,
            airport: origins[destCode]?.airport || 'Airport',
            terminal: 'T1',
        },
        departureTime: '05:30',
        arrivalTime: '08:25',
        duration: '02h 55m',
        cabinClass: cabinClass as BookedFlight['cabinClass'],
        stops: 0,
        aircraft: 'A321',
        baseFare,
    };
}

function BookingContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const {
        currentStep,
        setStep,
        nextStep,
        prevStep,
        selectedFlight,
        setSelectedFlight,
        passengers,
        initializePassengers,
        acceptedTerms,
        processPayment,
        isLoading,
        calculatePricing,
    } = useBookingStore();

    // Initialize booking from URL params
    useEffect(() => {
        if (!selectedFlight) {
            const flight = generateFlightFromParams(searchParams);
            setSelectedFlight(flight);

            // Initialize passengers from URL
            const adults = parseInt(searchParams.get('adults') || '1');
            const children = parseInt(searchParams.get('children') || '0');
            const infants = parseInt(searchParams.get('infants') || '0');

            if (passengers.length === 0) {
                initializePassengers(adults, children, infants);
            }

            calculatePricing();
        }
    }, [searchParams, selectedFlight, setSelectedFlight, passengers, initializePassengers, calculatePricing]);

    // Validation for each step
    const canProceedFromStep = (step: string): boolean => {
        switch (step) {
            case 'review':
                return true; // Can always proceed from review
            case 'passengers':
                // Check if all passengers have names
                const allNamed = passengers.every(p => p.firstName && p.lastName);
                // Check contact details
                const { contactDetails } = useBookingStore.getState();
                const hasContact = Boolean(contactDetails.email && contactDetails.mobileNumber);
                return Boolean(allNamed && hasContact && acceptedTerms);
            case 'seats':
                return true; // Seat selection is optional
            case 'payment':
                return true;
            default:
                return true;
        }
    };

    // Handle next step
    const handleNext = () => {
        if (canProceedFromStep(currentStep)) {
            nextStep();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Handle back
    const handleBack = () => {
        prevStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle payment
    const handlePayment = async () => {
        try {
            const confirmation = await processPayment();
            if (confirmation) {
                router.push(`/flights/booking/confirmation?pnr=${confirmation.pnr}`);
            }
        } catch (error) {
            console.error('Payment failed:', error);
        }
    };

    // Get step content
    const renderStepContent = () => {
        switch (currentStep) {
            case 'review':
                return (
                    <div className={styles.stepContent}>
                        <div className={styles.reviewCard}>
                            <h2 className={styles.stepTitle}>Review Your Flight</h2>
                            {selectedFlight && (
                                <div className={styles.flightCard}>
                                    <div className={styles.flightHeader}>
                                        <span className={styles.airline}>{selectedFlight.airline}</span>
                                        <span className={styles.flightNum}>{selectedFlight.flightNumber}</span>
                                    </div>
                                    <div className={styles.flightRoute}>
                                        <div className={styles.routePoint}>
                                            <span className={styles.time}>{selectedFlight.departureTime}</span>
                                            <span className={styles.code}>{selectedFlight.origin.code}</span>
                                            <span className={styles.city}>{selectedFlight.origin.city}</span>
                                        </div>
                                        <div className={styles.routeLine}>
                                            <span className={styles.duration}>{selectedFlight.duration}</span>
                                            <div className={styles.line}></div>
                                            <span className={styles.stops}>
                                                {selectedFlight.stops === 0 ? 'Non-stop' : `${selectedFlight.stops} stop`}
                                            </span>
                                        </div>
                                        <div className={styles.routePoint}>
                                            <span className={styles.time}>{selectedFlight.arrivalTime}</span>
                                            <span className={styles.code}>{selectedFlight.destination.code}</span>
                                            <span className={styles.city}>{selectedFlight.destination.city}</span>
                                        </div>
                                    </div>
                                    <div className={styles.flightMeta}>
                                        <span className={styles.aircraft}>Aircraft: {selectedFlight.aircraft}</span>
                                        <span className={styles.class}>{selectedFlight.cabinClass.replace('_', ' ')}</span>
                                    </div>
                                </div>
                            )}

                            <div className={styles.addOnsSection}>
                                <h3>Enhance Your Journey</h3>
                                <p className={styles.addOnsHint}>Add optional services to your booking</p>
                                <div className={styles.addOnsList}>
                                    <AddOnCard
                                        name="Travel Insurance"
                                        description="Protection against delays and medical emergencies"
                                        price={189}
                                        addOnId="travel-insurance"
                                    />
                                    <AddOnCard
                                        name="Priority Boarding"
                                        description="Be among the first to board"
                                        price={499}
                                        addOnId="priority-boarding"
                                    />
                                    <AddOnCard
                                        name="Extra Baggage (15kg)"
                                        description="Additional checked baggage allowance"
                                        price={1200}
                                        addOnId="extra-baggage-15"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'passengers':
                return (
                    <div className={styles.stepContent}>
                        <PassengerForm />
                        <div style={{ marginTop: '24px' }}>
                            <ContactDetails />
                        </div>
                    </div>
                );

            case 'seats':
                return (
                    <div className={styles.stepContent}>
                        <SeatSelection />
                    </div>
                );

            case 'payment':
                return (
                    <div className={styles.stepContent}>
                        <PaymentForm onPay={handlePayment} isProcessing={isLoading} />
                    </div>
                );

            default:
                return null;
        }
    };

    const getNextLabel = () => {
        switch (currentStep) {
            case 'review': return 'Continue to Passengers';
            case 'passengers': return 'Continue to Seat Selection';
            case 'seats': return 'Continue to Payment';
            case 'payment': return 'Complete Payment';
            default: return 'Continue';
        }
    };

    return (
        <BookingLayout>
            <div className={styles.container}>
                <div className={styles.mainContent}>
                    {/* Back Button */}
                    {currentStep !== 'review' && (
                        <button className={styles.backBtn} onClick={handleBack}>
                            ← Back to {currentStep === 'passengers' ? 'Review' : currentStep === 'seats' ? 'Passengers' : 'Seats'}
                        </button>
                    )}

                    {renderStepContent()}
                </div>

                <div className={styles.sidebar}>
                    <TripSummary
                        showNext={currentStep !== 'payment'}
                        nextLabel={getNextLabel()}
                        onNext={handleNext}
                        isNextDisabled={!canProceedFromStep(currentStep)}
                        isLoading={isLoading}
                    />
                </div>
            </div>
        </BookingLayout>
    );
}

// Add-on card component
function AddOnCard({ name, description, price, addOnId }: {
    name: string;
    description: string;
    price: number;
    addOnId: string;
}) {
    const { addOns, toggleAddOn } = useBookingStore();
    const addOn = addOns.find(a => a.id === addOnId);
    const isSelected = addOn?.isSelected || false;

    return (
        <div
            className={`${styles.addOnCard} ${isSelected ? styles.selected : ''}`}
            onClick={() => toggleAddOn(addOnId)}
        >
            <div className={styles.addOnInfo}>
                <h4>{name}</h4>
                <p>{description}</p>
            </div>
            <div className={styles.addOnPrice}>
                <span>₹{price}</span>
                <button type="button" className={isSelected ? styles.added : ''}>
                    {isSelected ? 'Added' : 'Add'}
                </button>
            </div>
        </div>
    );
}

// Main page component with Suspense
export default function BookingPage() {
    return (
        <Suspense fallback={
            <div className={styles.loadingPage}>
                <div className={styles.spinner}></div>
                <p>Loading booking...</p>
            </div>
        }>
            <BookingContent />
        </Suspense>
    );
}
