'use client';

import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useBookingStore } from '@/store/bookingStore';
import styles from './PayPalCheckout.module.css';

interface PayPalCheckoutProps {
    amount: number;
    onSuccess: (details: PayPalOrderDetails) => void;
    onError?: (error: unknown) => void;
    disabled?: boolean;
}

interface PayPalOrderDetails {
    id: string;
    status: string;
    payer: {
        email_address: string;
        name: {
            given_name: string;
            surname: string;
        };
    };
}

export default function PayPalCheckout({ amount, onSuccess, onError, disabled }: PayPalCheckoutProps) {
    const [{ isPending, isRejected }] = usePayPalScriptReducer();
    const { selectedFlight, passengers } = useBookingStore();

    // Convert INR to USD (approximate rate - in production, use a real API)
    const INR_TO_USD_RATE = 83;
    const amountUSD = (amount / INR_TO_USD_RATE).toFixed(2);

    if (isPending) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading PayPal...</p>
            </div>
        );
    }

    if (isRejected) {
        return (
            <div className={styles.error}>
                <p>Failed to load PayPal. Please refresh the page.</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.amountDisplay}>
                <span className={styles.label}>Amount:</span>
                <span className={styles.inr}>₹{amount.toLocaleString('en-IN')}</span>
                <span className={styles.usd}>(≈ ${amountUSD} USD)</span>
            </div>

            <div className={styles.paypalButtons}>
                <PayPalButtons
                    disabled={disabled}
                    style={{
                        layout: 'vertical',
                        color: 'blue',
                        shape: 'rect',
                        label: 'pay',
                        height: 48,
                    }}
                    createOrder={(data, actions) => {
                        return actions.order.create({
                            intent: 'CAPTURE',
                            purchase_units: [
                                {
                                    description: `Flight Booking: ${selectedFlight?.origin.code} → ${selectedFlight?.destination.code} for ${passengers.length} passenger(s)`,
                                    amount: {
                                        currency_code: 'USD',
                                        value: amountUSD,
                                    },
                                },
                            ],
                            application_context: {
                                shipping_preference: 'NO_SHIPPING',
                            },
                        });
                    }}
                    onApprove={async (data, actions) => {
                        if (actions.order) {
                            const details = await actions.order.capture();
                            console.log('Payment successful:', details);
                            onSuccess(details as unknown as PayPalOrderDetails);
                        }
                    }}
                    onError={(err) => {
                        console.error('PayPal error:', err);
                        if (onError) onError(err);
                    }}
                    onCancel={() => {
                        console.log('Payment cancelled by user');
                    }}
                />
            </div>

            <p className={styles.secureNote}>
                🔒 Secure payment powered by PayPal
            </p>
        </div>
    );
}
