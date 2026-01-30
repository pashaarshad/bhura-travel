'use client';

import React, { useState } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import { Passenger } from '@/types/booking';
import styles from './PassengerForm.module.css';

// Special assistance options
const SPECIAL_ASSISTANCE_OPTIONS = [
    { value: '', label: 'None' },
    { value: 'wheelchair', label: 'Wheelchair Assistance' },
    { value: 'blind', label: 'Blind/Visually Impaired' },
    { value: 'deaf', label: 'Deaf/Hearing Impaired' },
    { value: 'elderly', label: 'Elderly Assistance' },
    { value: 'medical', label: 'Medical Equipment' },
];

interface PassengerCardProps {
    passenger: Passenger;
    index: number;
    onUpdate: (updates: Partial<Passenger>) => void;
    isExpanded: boolean;
    onToggle: () => void;
}

function PassengerCard({ passenger, index, onUpdate, isExpanded, onToggle }: PassengerCardProps) {
    const passengerLabel = passenger.type === 'adult'
        ? `Adult ${index + 1}`
        : passenger.type === 'child'
            ? `Child ${index + 1}`
            : `Infant ${index + 1}`;

    const getAgeRange = () => {
        switch (passenger.type) {
            case 'adult': return '16+ years';
            case 'child': return '2-15 years';
            case 'infant': return '0-2 years';
        }
    };

    return (
        <div className={styles.passengerCard}>
            <div className={styles.cardHeader} onClick={onToggle}>
                <div className={styles.headerInfo}>
                    <h4 className={styles.passengerLabel}>{passengerLabel}</h4>
                    <span className={styles.ageRange}>{getAgeRange()}</span>
                    {passenger.firstName && !isExpanded && (
                        <span className={styles.filledName}>
                            {passenger.title} {passenger.firstName} {passenger.lastName}
                        </span>
                    )}
                </div>
                <button type="button" className={styles.toggleBtn}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="24"
                        height="24"
                        style={{ transform: isExpanded ? 'rotate(180deg)' : 'none' }}
                    >
                        <path d="M7 10l5 5 5-5z" />
                    </svg>
                </button>
            </div>

            {isExpanded && (
                <div className={styles.cardBody}>
                    {/* Gender Selection */}
                    <div className={styles.genderRow}>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name={`gender-${passenger.id}`}
                                checked={passenger.gender === 'male'}
                                onChange={() => onUpdate({
                                    gender: 'male',
                                    title: passenger.type === 'adult' ? 'Mr' : 'Master'
                                })}
                            />
                            <span className={styles.radioCircle}></span>
                            Male
                        </label>
                        <label className={styles.radioLabel}>
                            <input
                                type="radio"
                                name={`gender-${passenger.id}`}
                                checked={passenger.gender === 'female'}
                                onChange={() => onUpdate({
                                    gender: 'female',
                                    title: passenger.type === 'adult' ? 'Mrs' : 'Miss'
                                })}
                            />
                            <span className={styles.radioCircle}></span>
                            Female
                        </label>
                    </div>

                    {/* Important Notice */}
                    <p className={styles.notice}>
                        <strong>Important:</strong> *For International Travel - Enter your first, middle, and last name exactly as they appear on your Passport. *For Domestic Travel - Enter your name exactly as it appears on your Government ID.
                    </p>

                    {/* Name Fields */}
                    <div className={styles.nameRow}>
                        <div className={styles.field}>
                            <input
                                type="text"
                                placeholder="First And Middle Name"
                                value={passenger.firstName}
                                onChange={(e) => onUpdate({ firstName: e.target.value })}
                                className={styles.input}
                            />
                        </div>
                        <div className={styles.field}>
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={passenger.lastName}
                                onChange={(e) => onUpdate({ lastName: e.target.value })}
                                className={styles.input}
                            />
                        </div>
                    </div>

                    {/* Date of Birth */}
                    <div className={styles.field}>
                        <input
                            type="text"
                            placeholder="Date Of Birth (Optional)"
                            value={passenger.dateOfBirth}
                            onChange={(e) => onUpdate({ dateOfBirth: e.target.value })}
                            onFocus={(e) => e.target.type = 'date'}
                            onBlur={(e) => !e.target.value && (e.target.type = 'text')}
                            className={styles.input}
                        />
                        <span className={styles.fieldHint}>
                            *Please enter date of birth in [DD-MM-YYYY] format i.e. 25-04-1998
                        </span>
                    </div>

                    {/* Special Assistance */}
                    <div className={styles.field}>
                        <div className={styles.selectWrapper}>
                            <select
                                value={passenger.specialAssistance || ''}
                                onChange={(e) => onUpdate({ specialAssistance: e.target.value })}
                                className={styles.select}
                            >
                                {SPECIAL_ASSISTANCE_OPTIONS.map(opt => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                            <span className={styles.selectIcon}>
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                                    <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </span>
                        </div>
                    </div>

                    {/* Frequent Flyer */}
                    <div className={styles.field}>
                        <div className={styles.selectWrapper}>
                            <input
                                type="text"
                                placeholder="Add IndiGo BluChip Membership Number"
                                value={passenger.frequentFlyerNumber || ''}
                                onChange={(e) => onUpdate({ frequentFlyerNumber: e.target.value })}
                                className={styles.input}
                            />
                            <span className={styles.selectIcon}>
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                                    <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function PassengerForm() {
    const { passengers, updatePassenger } = useBookingStore();
    const [expandedIds, setExpandedIds] = useState<string[]>(
        passengers.length > 0 ? [passengers[0].id] : []
    );
    const [hasMinors, setHasMinors] = useState<boolean | null>(null);

    const toggleExpanded = (id: string) => {
        setExpandedIds(prev =>
            prev.includes(id)
                ? prev.filter(i => i !== id)
                : [...prev, id]
        );
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <h2 className={styles.title}>Enter passenger details</h2>
                <p className={styles.subtitle}>Login to book with your saved details</p>
            </div>

            {/* Passenger Cards */}
            <div className={styles.passengerList}>
                {passengers.map((passenger, index) => (
                    <PassengerCard
                        key={passenger.id}
                        passenger={passenger}
                        index={index}
                        onUpdate={(updates) => updatePassenger(passenger.id, updates)}
                        isExpanded={expandedIds.includes(passenger.id)}
                        onToggle={() => toggleExpanded(passenger.id)}
                    />
                ))}
            </div>

            {/* Minor Passengers Question */}
            <div className={styles.minorQuestion}>
                <p className={styles.questionText}>
                    Are there any passengers EU citizens aged 12-15 years, or Indian/Non-EU citizens aged 12-17 years?
                </p>
                <div className={styles.radioGroup}>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="hasMinors"
                            checked={hasMinors === true}
                            onChange={() => setHasMinors(true)}
                        />
                        <span className={styles.radioCircle}></span>
                        Yes
                    </label>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="hasMinors"
                            checked={hasMinors === false}
                            onChange={() => setHasMinors(false)}
                        />
                        <span className={styles.radioCircle}></span>
                        No
                    </label>
                </div>
            </div>
        </div>
    );
}
