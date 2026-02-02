import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
    BookingState,
    BookingStep,
    BookedFlight,
    Passenger,
    AddOn,
    ContactDetails,
    GSTDetails,
    PricingBreakdown,
    SeatMap,
    BookingConfirmation,
} from '@/types/booking';

// Default add-ons available
const defaultAddOns: AddOn[] = [
    {
        id: 'travel-insurance',
        name: 'Travel Assistance',
        description: 'Flight delay benefit beyond 2 hours, Emergency Medical expenses coverage',
        price: 189,
        isSelected: false,
        category: 'insurance',
    },
    {
        id: 'priority-boarding',
        name: 'Priority Boarding',
        description: 'Be among the first to board and settle in comfortably',
        price: 499,
        isSelected: false,
        category: 'priority',
    },
    {
        id: 'extra-baggage-15',
        name: 'Extra Baggage (15kg)',
        description: 'Add 15kg to your check-in baggage allowance',
        price: 1200,
        isSelected: false,
        category: 'baggage',
    },
    {
        id: 'extra-baggage-20',
        name: 'Extra Baggage (20kg)',
        description: 'Add 20kg to your check-in baggage allowance',
        price: 1800,
        isSelected: false,
        category: 'baggage',
    },
    {
        id: 'meal-veg',
        name: 'Vegetarian Meal',
        description: 'Pre-order a delicious vegetarian meal for your flight',
        price: 350,
        isSelected: false,
        category: 'meal',
    },
    {
        id: 'meal-nonveg',
        name: 'Non-Vegetarian Meal',
        description: 'Pre-order a delicious non-vegetarian meal for your flight',
        price: 450,
        isSelected: false,
        category: 'meal',
    },
    {
        id: 'lounge-access',
        name: 'Lounge Access',
        description: 'Relax in the airport lounge before your flight',
        price: 1500,
        isSelected: false,
        category: 'lounge',
    },
];

// Initial state
const initialState: BookingState = {
    currentStep: 'review',
    selectedFlight: null,
    passengers: [],
    seatMap: null,
    selectedSeats: {},
    addOns: defaultAddOns,
    contactDetails: {
        countryCode: '+91',
        mobileNumber: '9876543210',
        email: 'support@bhuraro.com', // Resend testing restriction: must be account email
    },
    gstDetails: null,
    hasGST: false,
    pricing: {
        baseFare: 0,
        taxes: 0,
        convenienceFee: 299,
        addOnsCost: 0,
        seatsCost: 0,
        discount: 0,
        totalFare: 0,
    },
    acceptedTerms: false,
    acceptedWhatsApp: false,
    promoCode: '',
    promoDiscount: 0,
    bookingConfirmation: null,
    isLoading: false,
    error: null,
};

// Generate random PNR
const generatePNR = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let pnr = '';
    for (let i = 0; i < 6; i++) {
        pnr += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pnr;
};

// Generate passenger ID
const generatePassengerId = (): string => {
    return `PAX-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

interface BookingActions {
    // Step management
    setStep: (step: BookingStep) => void;
    nextStep: () => void;
    prevStep: () => void;

    // Flight selection
    setSelectedFlight: (flight: BookedFlight) => void;

    // Passenger management
    initializePassengers: (adults: number, children: number, infants: number) => void;
    updatePassenger: (passengerId: string, updates: Partial<Passenger>) => void;

    // Seat selection
    setSeatMap: (seatMap: SeatMap) => void;
    selectSeat: (passengerId: string, seatId: string, price: number) => void;
    deselectSeat: (passengerId: string) => void;

    // Add-ons
    toggleAddOn: (addOnId: string) => void;

    // Contact details
    setContactDetails: (details: Partial<ContactDetails>) => void;
    setGSTDetails: (details: GSTDetails | null) => void;
    toggleGST: (hasGST: boolean) => void;

    // Terms
    setAcceptedTerms: (accepted: boolean) => void;
    setAcceptedWhatsApp: (accepted: boolean) => void;

    // Promo code
    applyPromoCode: (code: string) => Promise<boolean>;
    removePromoCode: () => void;

    // Pricing
    calculatePricing: () => void;

    // Booking completion
    processPayment: () => Promise<BookingConfirmation>;

    // Reset
    resetBooking: () => void;

    // Loading and error
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export const useBookingStore = create<BookingState & BookingActions>()(
    persist(
        (set, get) => ({
            ...initialState,

            // Step management
            setStep: (step) => set({ currentStep: step }),

            nextStep: () => {
                const steps: BookingStep[] = ['review', 'passengers', 'seats', 'payment'];
                const currentIndex = steps.indexOf(get().currentStep);
                if (currentIndex < steps.length - 1) {
                    set({ currentStep: steps[currentIndex + 1] });
                }
            },

            prevStep: () => {
                const steps: BookingStep[] = ['review', 'passengers', 'seats', 'payment'];
                const currentIndex = steps.indexOf(get().currentStep);
                if (currentIndex > 0) {
                    set({ currentStep: steps[currentIndex - 1] });
                }
            },

            // Flight selection
            setSelectedFlight: (flight) => {
                set({
                    selectedFlight: flight,
                    pricing: {
                        ...get().pricing,
                        baseFare: flight.baseFare,
                        taxes: Math.round(flight.baseFare * 0.12), // 12% taxes
                    }
                });
                get().calculatePricing();
            },

            // Passenger management
            initializePassengers: (adults, children, infants) => {
                const passengers: Passenger[] = [];

                // Add adults
                for (let i = 0; i < adults; i++) {
                    passengers.push({
                        id: generatePassengerId(),
                        type: 'adult',
                        title: 'Mr',
                        firstName: '',
                        lastName: '',
                        dateOfBirth: '',
                        gender: 'male',
                        nationality: 'India',
                    });
                }

                // Add children
                for (let i = 0; i < children; i++) {
                    passengers.push({
                        id: generatePassengerId(),
                        type: 'child',
                        title: 'Master',
                        firstName: '',
                        lastName: '',
                        dateOfBirth: '',
                        gender: 'male',
                        nationality: 'India',
                    });
                }

                // Add infants
                for (let i = 0; i < infants; i++) {
                    passengers.push({
                        id: generatePassengerId(),
                        type: 'infant',
                        title: 'Master',
                        firstName: '',
                        lastName: '',
                        dateOfBirth: '',
                        gender: 'male',
                        nationality: 'India',
                    });
                }

                set({ passengers });
            },

            updatePassenger: (passengerId, updates) => {
                set({
                    passengers: get().passengers.map(p =>
                        p.id === passengerId ? { ...p, ...updates } : p
                    ),
                });
            },

            // Seat selection
            setSeatMap: (seatMap) => set({ seatMap }),

            selectSeat: (passengerId, seatId, price) => {
                const currentSeats = { ...get().selectedSeats };

                // Remove passenger from any existing seat
                Object.keys(currentSeats).forEach(key => {
                    if (key === passengerId) {
                        delete currentSeats[key];
                    }
                });

                // Assign new seat
                currentSeats[passengerId] = seatId;

                // Update passenger with seat number
                const passengers = get().passengers.map(p =>
                    p.id === passengerId ? { ...p, seatNumber: seatId } : p
                );

                set({ selectedSeats: currentSeats, passengers });
                get().calculatePricing();
            },

            deselectSeat: (passengerId) => {
                const currentSeats = { ...get().selectedSeats };
                delete currentSeats[passengerId];

                const passengers = get().passengers.map(p =>
                    p.id === passengerId ? { ...p, seatNumber: undefined } : p
                );

                set({ selectedSeats: currentSeats, passengers });
                get().calculatePricing();
            },

            // Add-ons
            toggleAddOn: (addOnId) => {
                set({
                    addOns: get().addOns.map(addon =>
                        addon.id === addOnId
                            ? { ...addon, isSelected: !addon.isSelected }
                            : addon
                    ),
                });
                get().calculatePricing();
            },

            // Contact details
            setContactDetails: (details) => {
                set({
                    contactDetails: { ...get().contactDetails, ...details },
                });
            },

            setGSTDetails: (details) => set({ gstDetails: details }),

            toggleGST: (hasGST) => set({ hasGST, gstDetails: hasGST ? get().gstDetails : null }),

            // Terms
            setAcceptedTerms: (accepted) => set({ acceptedTerms: accepted }),
            setAcceptedWhatsApp: (accepted) => set({ acceptedWhatsApp: accepted }),

            // Promo code
            applyPromoCode: async (code) => {
                set({ isLoading: true });

                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));

                // Demo promo codes
                const promoCodes: Record<string, number> = {
                    'FIRST100': 100,
                    'SAVE500': 500,
                    'BHURA10': 0.1, // 10% discount
                    'WELCOME': 250,
                };

                const upperCode = code.toUpperCase();
                if (promoCodes[upperCode]) {
                    let discount = promoCodes[upperCode];

                    // If less than 1, treat as percentage
                    if (discount < 1) {
                        discount = Math.round(get().pricing.baseFare * discount);
                    }

                    set({
                        promoCode: upperCode,
                        promoDiscount: discount,
                        isLoading: false,
                    });
                    get().calculatePricing();
                    return true;
                }

                set({ isLoading: false, error: 'Invalid promo code' });
                return false;
            },

            removePromoCode: () => {
                set({ promoCode: '', promoDiscount: 0 });
                get().calculatePricing();
            },

            // Pricing calculation
            calculatePricing: () => {
                const state = get();
                const passengerCount = state.passengers.length || 1;

                // Base fare per passenger
                const baseFare = (state.selectedFlight?.baseFare || 0) * passengerCount;

                // Taxes (12% of base)
                const taxes = Math.round(baseFare * 0.12);

                // Add-ons cost
                const addOnsCost = state.addOns
                    .filter(a => a.isSelected)
                    .reduce((sum, a) => sum + (a.price * passengerCount), 0);

                // Seats cost - calculate from seat map
                let seatsCost = 0;
                if (state.seatMap) {
                    Object.values(state.selectedSeats).forEach(seatId => {
                        const seat = state.seatMap?.rows
                            .flatMap(r => r.seats)
                            .find(s => s.id === seatId);
                        if (seat) {
                            seatsCost += seat.price;
                        }
                    });
                }

                // Convenience fee
                const convenienceFee = 299;

                // Discount (promo)
                const discount = state.promoDiscount;

                // Total
                const totalFare = baseFare + taxes + addOnsCost + seatsCost + convenienceFee - discount;

                set({
                    pricing: {
                        baseFare,
                        taxes,
                        convenienceFee,
                        addOnsCost,
                        seatsCost,
                        discount,
                        totalFare: Math.max(0, totalFare),
                    },
                });
            },

            // Process payment (demo)
            processPayment: async () => {
                set({ isLoading: true, error: null });

                // Simulate payment processing
                await new Promise(resolve => setTimeout(resolve, 2500));

                const state = get();

                // Generate confirmation
                const confirmation: BookingConfirmation = {
                    pnr: generatePNR(),
                    bookingId: `BHT${Date.now()}`,
                    status: 'confirmed',
                    bookedAt: new Date().toISOString(),
                    flight: state.selectedFlight!,
                    passengers: state.passengers,
                    contactDetails: state.contactDetails,
                    pricing: state.pricing,
                    paymentMethod: 'Demo Card',
                    paymentStatus: 'paid',
                };

                set({
                    bookingConfirmation: confirmation,
                    isLoading: false,
                });

                // Send confirmation email asynchronously (don't block the UI)
                // FORCE OVERRIDE: For testing, always use the authorized Resend email
                const recipientEmail = 'support@bhuraro.com';

                if (recipientEmail) {
                    try {
                        const emailResponse = await fetch('/api/booking/send-email', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                email: recipientEmail, // Forced for testing success
                                booking: confirmation,
                            }),
                        });

                        const emailResult = await emailResponse.json();
                        if (emailResult.success) {
                            console.log('Confirmation email sent successfully');
                        } else {
                            console.error('Failed to send email:', emailResult.error);
                        }
                    } catch (emailError) {
                        console.error('Email send error:', emailError);
                        // Don't fail the booking if email fails
                    }
                }

                return confirmation;
            },

            // Reset
            resetBooking: () => {
                set({
                    ...initialState,
                    addOns: defaultAddOns.map(a => ({ ...a, isSelected: false })),
                });
            },

            // Loading and error
            setLoading: (loading) => set({ isLoading: loading }),
            setError: (error) => set({ error }),
        }),
        {
            name: 'bhura-booking-storage',
            partialize: (state) => ({
                // Only persist essential booking data
                selectedFlight: state.selectedFlight,
                passengers: state.passengers,
                selectedSeats: state.selectedSeats,
                contactDetails: state.contactDetails,
                addOns: state.addOns,
                currentStep: state.currentStep,
            }),
        }
    )
);
