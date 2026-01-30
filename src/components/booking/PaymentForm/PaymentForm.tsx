'use client';

import React, { useState } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import styles from './PaymentForm.module.css';

// Icons
const CardIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
    </svg>
);

const UpiIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path d="M11 7h2v6h-2zm0 8h2v2h-2z" />
    </svg>
);

const BankIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M4 10h3v7H4zm6.5 0h3v7h-3zM2 19h20v3H2zm15-9h3v7h-3zm-5-9L2 6v2h20V6z" />
    </svg>
);

const WalletIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    </svg>
);

const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
    </svg>
);

type PaymentMethod = 'card' | 'upi' | 'netbanking' | 'wallet';

const PAYMENT_METHODS = [
    { id: 'card' as PaymentMethod, name: 'Credit/Debit Card', icon: CardIcon },
    { id: 'upi' as PaymentMethod, name: 'UPI', icon: UpiIcon },
    { id: 'netbanking' as PaymentMethod, name: 'Net Banking', icon: BankIcon },
    { id: 'wallet' as PaymentMethod, name: 'Wallets', icon: WalletIcon },
];

const BANKS = [
    { id: 'sbi', name: 'State Bank of India', logo: '🏦' },
    { id: 'hdfc', name: 'HDFC Bank', logo: '🏦' },
    { id: 'icici', name: 'ICICI Bank', logo: '🏦' },
    { id: 'axis', name: 'Axis Bank', logo: '🏦' },
    { id: 'kotak', name: 'Kotak Mahindra', logo: '🏦' },
    { id: 'pnb', name: 'Punjab National Bank', logo: '🏦' },
];

const WALLETS = [
    { id: 'paytm', name: 'Paytm', logo: '💳' },
    { id: 'phonepe', name: 'PhonePe', logo: '💳' },
    { id: 'amazopay', name: 'Amazon Pay', logo: '💳' },
    { id: 'mobikwik', name: 'MobiKwik', logo: '💳' },
];

interface PaymentFormProps {
    onPay: () => void;
    isProcessing: boolean;
}

export default function PaymentForm({ onPay, isProcessing }: PaymentFormProps) {
    const { pricing, promoCode, applyPromoCode, removePromoCode, isLoading } = useBookingStore();

    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
    const [promoInput, setPromoInput] = useState('');
    const [promoError, setPromoError] = useState('');

    // Card form state
    const [cardDetails, setCardDetails] = useState({
        number: '',
        name: '',
        expiry: '',
        cvv: '',
    });

    // UPI state
    const [upiId, setUpiId] = useState('');

    // Bank state
    const [selectedBank, setSelectedBank] = useState('');

    // Wallet state
    const [selectedWallet, setSelectedWallet] = useState('');

    const handleApplyPromo = async () => {
        if (!promoInput.trim()) return;
        setPromoError('');
        const success = await applyPromoCode(promoInput);
        if (!success) {
            setPromoError('Invalid promo code');
        } else {
            setPromoInput('');
        }
    };

    const formatCardNumber = (value: string) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        return parts.length ? parts.join(' ') : value;
    };

    const formatExpiry = (value: string) => {
        const v = value.replace(/\D/g, '');
        if (v.length >= 2) {
            return v.substring(0, 2) + '/' + v.substring(2, 4);
        }
        return v;
    };

    return (
        <div className={styles.container}>
            {/* Promo Code Section */}
            <div className={styles.promoSection}>
                <h3 className={styles.sectionTitle}>Promo Code</h3>
                {promoCode ? (
                    <div className={styles.appliedPromo}>
                        <span className={styles.promoTag}>
                            {promoCode} applied - ₹{pricing.discount} off
                        </span>
                        <button
                            type="button"
                            className={styles.removePromo}
                            onClick={removePromoCode}
                        >
                            ✕
                        </button>
                    </div>
                ) : (
                    <div className={styles.promoInput}>
                        <input
                            type="text"
                            placeholder="Enter promo code"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                            className={styles.input}
                        />
                        <button
                            type="button"
                            className={styles.applyBtn}
                            onClick={handleApplyPromo}
                            disabled={isLoading}
                        >
                            {isLoading ? '...' : 'Apply'}
                        </button>
                    </div>
                )}
                {promoError && <p className={styles.error}>{promoError}</p>}
                <p className={styles.promoHint}>
                    Try: <strong>FIRST100</strong>, <strong>SAVE500</strong>, or <strong>BHURA10</strong>
                </p>
            </div>

            {/* Fare Breakdown */}
            <div className={styles.fareSection}>
                <h3 className={styles.sectionTitle}>Fare Breakdown</h3>
                <div className={styles.fareList}>
                    <div className={styles.fareRow}>
                        <span>Base Fare</span>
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
                            <span>Promo Discount</span>
                            <span>-₹{pricing.discount.toLocaleString()}</span>
                        </div>
                    )}
                </div>
                <div className={styles.totalRow}>
                    <span>Total Amount</span>
                    <span>₹{pricing.totalFare.toLocaleString()}</span>
                </div>
            </div>

            {/* Payment Methods */}
            <div className={styles.methodsSection}>
                <h3 className={styles.sectionTitle}>Select Payment Method</h3>

                <div className={styles.methodTabs}>
                    {PAYMENT_METHODS.map(method => (
                        <button
                            key={method.id}
                            type="button"
                            className={`${styles.methodTab} ${selectedMethod === method.id ? styles.active : ''}`}
                            onClick={() => setSelectedMethod(method.id)}
                        >
                            <method.icon />
                            <span>{method.name}</span>
                        </button>
                    ))}
                </div>

                {/* Card Form */}
                {selectedMethod === 'card' && (
                    <div className={styles.methodForm}>
                        <div className={styles.field}>
                            <label className={styles.label}>Card Number</label>
                            <input
                                type="text"
                                placeholder="1234 5678 9012 3456"
                                value={cardDetails.number}
                                onChange={(e) => setCardDetails({
                                    ...cardDetails,
                                    number: formatCardNumber(e.target.value)
                                })}
                                className={styles.input}
                                maxLength={19}
                            />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Cardholder Name</label>
                            <input
                                type="text"
                                placeholder="Name on card"
                                value={cardDetails.name}
                                onChange={(e) => setCardDetails({
                                    ...cardDetails,
                                    name: e.target.value
                                })}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.fieldRow}>
                            <div className={styles.field}>
                                <label className={styles.label}>Expiry</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    value={cardDetails.expiry}
                                    onChange={(e) => setCardDetails({
                                        ...cardDetails,
                                        expiry: formatExpiry(e.target.value)
                                    })}
                                    className={styles.input}
                                    maxLength={5}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>CVV</label>
                                <input
                                    type="password"
                                    placeholder="•••"
                                    value={cardDetails.cvv}
                                    onChange={(e) => setCardDetails({
                                        ...cardDetails,
                                        cvv: e.target.value.replace(/\D/g, '')
                                    })}
                                    className={styles.input}
                                    maxLength={4}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* UPI Form */}
                {selectedMethod === 'upi' && (
                    <div className={styles.methodForm}>
                        <div className={styles.field}>
                            <label className={styles.label}>UPI ID</label>
                            <input
                                type="text"
                                placeholder="yourname@upi"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.upiApps}>
                            <p className={styles.or}>Or pay using:</p>
                            <div className={styles.appGrid}>
                                <button type="button" className={styles.appBtn}>Google Pay</button>
                                <button type="button" className={styles.appBtn}>PhonePe</button>
                                <button type="button" className={styles.appBtn}>Paytm</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Net Banking */}
                {selectedMethod === 'netbanking' && (
                    <div className={styles.methodForm}>
                        <div className={styles.bankGrid}>
                            {BANKS.map(bank => (
                                <label
                                    key={bank.id}
                                    className={`${styles.bankOption} ${selectedBank === bank.id ? styles.selected : ''}`}
                                >
                                    <input
                                        type="radio"
                                        name="bank"
                                        value={bank.id}
                                        checked={selectedBank === bank.id}
                                        onChange={() => setSelectedBank(bank.id)}
                                    />
                                    <span className={styles.bankLogo}>{bank.logo}</span>
                                    <span className={styles.bankName}>{bank.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {/* Wallets */}
                {selectedMethod === 'wallet' && (
                    <div className={styles.methodForm}>
                        <div className={styles.walletGrid}>
                            {WALLETS.map(wallet => (
                                <label
                                    key={wallet.id}
                                    className={`${styles.walletOption} ${selectedWallet === wallet.id ? styles.selected : ''}`}
                                >
                                    <input
                                        type="radio"
                                        name="wallet"
                                        value={wallet.id}
                                        checked={selectedWallet === wallet.id}
                                        onChange={() => setSelectedWallet(wallet.id)}
                                    />
                                    <span className={styles.walletLogo}>{wallet.logo}</span>
                                    <span className={styles.walletName}>{wallet.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Pay Button */}
            <div className={styles.paySection}>
                <button
                    type="button"
                    className={styles.payBtn}
                    onClick={onPay}
                    disabled={isProcessing}
                >
                    {isProcessing ? (
                        <>
                            <span className={styles.spinner}></span>
                            Processing...
                        </>
                    ) : (
                        <>
                            <LockIcon />
                            Pay ₹{pricing.totalFare.toLocaleString()}
                        </>
                    )}
                </button>
                <p className={styles.secureText}>
                    <LockIcon /> Your payment is secured with 256-bit SSL encryption
                </p>
            </div>

            {/* Demo Notice */}
            <div className={styles.demoNotice}>
                <strong>🎭 Demo Mode</strong>
                <p>This is a demo payment. No real transaction will occur. Click "Pay" to simulate a successful booking.</p>
            </div>
        </div>
    );
}
