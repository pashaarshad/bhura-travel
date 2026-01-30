'use client';

import React, { useState } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import styles from './ContactDetails.module.css';

// Country codes for phone
const COUNTRY_CODES = [
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+1', country: 'USA', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
];

// Icons
const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

const ChevronIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

const PlusIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
    </svg>
);

export default function ContactDetails() {
    const {
        contactDetails,
        setContactDetails,
        gstDetails,
        setGSTDetails,
        hasGST,
        toggleGST,
        acceptedTerms,
        setAcceptedTerms,
        acceptedWhatsApp,
        setAcceptedWhatsApp,
    } = useBookingStore();

    const [showGSTForm, setShowGSTForm] = useState(hasGST);
    const [showAltPhone, setShowAltPhone] = useState(false);

    return (
        <div className={styles.container}>
            {/* Contact Details Section */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Contact details</h3>
                <p className={styles.sectionSubtitle}>
                    The flyer must have access to the mobile number submitted below for mandatory travel updates.
                </p>

                <div className={styles.contactRow}>
                    {/* Phone Number */}
                    <div className={styles.phoneField}>
                        <div className={styles.countryCode}>
                            <select
                                value={contactDetails.countryCode}
                                onChange={(e) => setContactDetails({ countryCode: e.target.value })}
                                className={styles.countrySelect}
                            >
                                {COUNTRY_CODES.map(c => (
                                    <option key={c.code} value={c.code}>
                                        {c.flag} {c.code}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <input
                            type="tel"
                            placeholder="Flyer's primary mobile number"
                            value={contactDetails.mobileNumber}
                            onChange={(e) => setContactDetails({ mobileNumber: e.target.value })}
                            className={styles.phoneInput}
                            maxLength={10}
                        />
                    </div>

                    {/* Email */}
                    <div className={styles.field}>
                        <input
                            type="email"
                            placeholder="Email Id"
                            value={contactDetails.email}
                            onChange={(e) => setContactDetails({ email: e.target.value })}
                            className={styles.input}
                        />
                    </div>
                </div>

                {/* Alternate Phone */}
                {showAltPhone ? (
                    <div className={styles.altPhoneField}>
                        <div className={styles.phoneField}>
                            <div className={styles.countryCode}>
                                <select className={styles.countrySelect} defaultValue="+91">
                                    {COUNTRY_CODES.map(c => (
                                        <option key={c.code} value={c.code}>
                                            {c.flag} {c.code}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <input
                                type="tel"
                                placeholder="Alternate mobile number"
                                value={contactDetails.alternatePhone || ''}
                                onChange={(e) => setContactDetails({ alternatePhone: e.target.value })}
                                className={styles.phoneInput}
                                maxLength={10}
                            />
                        </div>
                    </div>
                ) : (
                    <button
                        type="button"
                        className={styles.addContactBtn}
                        onClick={() => setShowAltPhone(true)}
                    >
                        <PlusIcon /> Add another contact
                    </button>
                )}
            </div>

            {/* GST Details Section */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Enter GST details</h3>

                <button
                    type="button"
                    className={styles.gstToggle}
                    onClick={() => {
                        setShowGSTForm(!showGSTForm);
                        toggleGST(!showGSTForm);
                    }}
                >
                    <span>GST Details</span>
                    <ChevronIcon />
                </button>

                {showGSTForm && (
                    <div className={styles.gstForm}>
                        <div className={styles.field}>
                            <input
                                type="text"
                                placeholder="GST Number"
                                value={gstDetails?.gstNumber || ''}
                                onChange={(e) => setGSTDetails({
                                    ...gstDetails,
                                    gstNumber: e.target.value,
                                    companyName: gstDetails?.companyName || '',
                                    companyAddress: gstDetails?.companyAddress || '',
                                })}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.field}>
                            <input
                                type="text"
                                placeholder="Company Name"
                                value={gstDetails?.companyName || ''}
                                onChange={(e) => setGSTDetails({
                                    ...gstDetails,
                                    gstNumber: gstDetails?.gstNumber || '',
                                    companyName: e.target.value,
                                    companyAddress: gstDetails?.companyAddress || '',
                                })}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.field}>
                            <input
                                type="text"
                                placeholder="Company Address"
                                value={gstDetails?.companyAddress || ''}
                                onChange={(e) => setGSTDetails({
                                    ...gstDetails,
                                    gstNumber: gstDetails?.gstNumber || '',
                                    companyName: gstDetails?.companyName || '',
                                    companyAddress: e.target.value,
                                })}
                                className={styles.input}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Terms and Conditions */}
            <div className={styles.termsSection}>
                <label className={`${styles.checkbox} ${acceptedTerms ? styles.checked : ''}`}>
                    <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                    />
                    <span className={styles.checkboxBox}>
                        {acceptedTerms && <CheckIcon />}
                    </span>
                    <span className={styles.checkboxText}>
                        I have read and agree to Bhura Travel's{' '}
                        <a href="/terms" className={styles.link}>Conditions of Carriage</a>,
                        I further agree to the{' '}
                        <a href="/privacy" className={styles.link}>Privacy Policy</a>{' '}
                        and consent to the processing of the personal data.
                    </span>
                </label>

                <label className={`${styles.checkbox} ${acceptedWhatsApp ? styles.checked : ''}`}>
                    <input
                        type="checkbox"
                        checked={acceptedWhatsApp}
                        onChange={(e) => setAcceptedWhatsApp(e.target.checked)}
                    />
                    <span className={styles.checkboxBox}>
                        {acceptedWhatsApp && <CheckIcon />}
                    </span>
                    <span className={styles.checkboxText}>
                        I would like to receive the latest offers and deals from Bhura Travel and its partners.
                        I can unsubscribe from all marketing communications at any time.
                    </span>
                </label>

                <label className={styles.checkbox}>
                    <input type="checkbox" />
                    <span className={styles.checkboxBox}></span>
                    <span className={styles.checkboxText}>
                        Get updates on <span className={styles.whatsapp}>WhatsApp</span>
                        <br />
                        <span className={styles.checkboxSubtext}>
                            By subscribing to this, you agree to the terms and conditions of WhatsApp and to Bhura Travel's Privacy Policy.
                        </span>
                    </span>
                </label>
            </div>

            {/* Refund Notice */}
            <div className={styles.refundNotice}>
                <p>
                    Your full refund for cancelled bookings till 15 December 2025, including the convenience fee, will be credited to your original payment method. The refund may appear as one or two transactions. We sincerely apologise for any inconvenience caused.
                </p>
            </div>
        </div>
    );
}
