'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    isAfter,
    isBefore,
    isToday,
    isSameYear,
} from 'date-fns';
import styles from './DatePicker.module.css';

interface DatePickerProps {
    departureDate: Date | null;
    returnDate: Date | null;
    onDepartureChange: (date: Date) => void;
    onReturnChange: (date: Date | null) => void;
    isRoundTrip?: boolean;
    onClose: () => void;
}

// Mock price data for calendar (in production, fetch from API)
const generateMockPrices = (month: Date): Map<string, { price: number; level: 'low' | 'medium' | 'high' }> => {
    const prices = new Map();
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const days = eachDayOfInterval({ start, end });

    days.forEach((day) => {
        if (isAfter(day, new Date()) || isToday(day)) {
            // Base price with some variation
            const basePrice = 4000 + Math.random() * 8000;
            // Weekend premium
            const isWeekend = day.getDay() === 0 || day.getDay() === 6;
            const weekendMultiplier = isWeekend ? 1.4 : 1;
            const price = Math.round(basePrice * weekendMultiplier);

            let level: 'low' | 'medium' | 'high';
            // More balanced distribution: ~40% low, ~35% medium, ~25% high
            if (price < 6000) level = 'low';
            else if (price < 9000) level = 'medium';
            else level = 'high';

            prices.set(format(day, 'yyyy-MM-dd'), { price, level });
        }
    });

    return prices;
};

export default function DatePicker({
    departureDate,
    returnDate,
    onDepartureChange,
    onReturnChange,
    isRoundTrip = true,
    onClose,
}: DatePickerProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectingReturn, setSelectingReturn] = useState(false);
    const [dateType, setDateType] = useState<'specific' | 'flexible'>('specific');
    const [month1Prices, setMonth1Prices] = useState<Map<string, { price: number; level: 'low' | 'medium' | 'high' }>>(new Map());
    const [month2Prices, setMonth2Prices] = useState<Map<string, { price: number; level: 'low' | 'medium' | 'high' }>>(new Map());
    const pickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Generate mock prices for both months
        setMonth1Prices(generateMockPrices(currentMonth));
        setMonth2Prices(generateMockPrices(addMonths(currentMonth, 1)));
    }, [currentMonth]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    const renderMonth = (month: Date, prices: Map<string, { price: number; level: 'low' | 'medium' | 'high' }>) => {
        const monthStart = startOfMonth(month);
        const monthEnd = endOfMonth(month);
        const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
        const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

        const days = eachDayOfInterval({ start: startDate, end: endDate });

        return (
            <div className={styles.month}>
                <div className={styles.monthHeader}>
                    {format(month, 'MMMM')}
                </div>
                <div className={styles.weekDays}>
                    {weekDays.map((day, i) => (
                        <div key={i} className={styles.weekDay}>{day}</div>
                    ))}
                </div>
                <div className={styles.daysGrid}>
                    {days.map((day, i) => {
                        const dateKey = format(day, 'yyyy-MM-dd');
                        const priceData = prices.get(dateKey);
                        const isCurrentMonth = isSameMonth(day, month);
                        const isPast = isBefore(day, new Date()) && !isToday(day);
                        const isSelected = (departureDate && isSameDay(day, departureDate)) ||
                            (returnDate && isSameDay(day, returnDate));
                        const isInRange = departureDate && returnDate &&
                            isAfter(day, departureDate) &&
                            isBefore(day, returnDate);
                        const isDeparture = departureDate && isSameDay(day, departureDate);
                        const isReturn = returnDate && isSameDay(day, returnDate);

                        return (
                            <button
                                key={i}
                                className={`
                                    ${styles.day}
                                    ${!isCurrentMonth ? styles.otherMonth : ''}
                                    ${isPast ? styles.past : ''}
                                    ${isSelected ? styles.selected : ''}
                                    ${isDeparture ? styles.departure : ''}
                                    ${isReturn ? styles.return : ''}
                                    ${isInRange ? styles.inRange : ''}
                                    ${priceData ? styles[priceData.level] : ''}
                                `}
                                onClick={() => handleDateClick(day)}
                                disabled={isPast || !isCurrentMonth}
                            >
                                <span className={styles.dayNumber}>{format(day, 'd')}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        );
    };

    const handleDateClick = (date: Date) => {
        if (!departureDate || (departureDate && returnDate) || isBefore(date, departureDate)) {
            // Set departure date
            onDepartureChange(date);
            onReturnChange(null);
            if (isRoundTrip) {
                setSelectingReturn(true);
            }
        } else {
            // Set return date
            onReturnChange(date);
            setSelectingReturn(false);
        }
    };

    const handleApply = () => {
        onClose();
    };

    const renderFlexibleMonths = () => {
        const months = [];
        for (let i = 0; i < 12; i++) {
            months.push(addMonths(new Date(), i));
        }
        return (
            <div className={styles.flexibleGrid}>
                {months.map((m, i) => {
                    const isSelected = (departureDate && isSameMonth(m, departureDate) && isSameYear(m, departureDate));
                    return (
                        <button
                            key={i}
                            className={`${styles.flexibleMonth} ${isSelected ? styles.selected : ''}`}
                            onClick={() => handleDateClick(startOfMonth(m))}
                        >
                            <div className={styles.flexMonthName}>{format(m, 'MMMM')}</div>
                            <div className={styles.flexYear}>{format(m, 'yyyy')}</div>
                        </button>
                    );
                })}
            </div>
        );
    };

    return (
        <div className={styles.overlay} onClick={(e) => {
            // Close on overlay click
            if (e.target === e.currentTarget) onClose();
        }}>
            <div className={styles.picker} ref={pickerRef}>
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.tripTypeToggle}>
                        <button className={styles.tripTypeBtn}>
                            {isRoundTrip ? 'Return' : 'One way'}
                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
                            </svg>
                        </button>
                    </div>
                    <div className={styles.dateTypeToggle}>
                        <button
                            className={`${styles.toggleBtn} ${dateType === 'specific' ? styles.active : ''}`}
                            onClick={() => setDateType('specific')}
                        >
                            Specific dates
                        </button>
                        <button
                            className={`${styles.toggleBtn} ${dateType === 'flexible' ? styles.active : ''}`}
                            onClick={() => setDateType('flexible')}
                        >
                            Flexible dates
                        </button>
                    </div>
                </div>

                {dateType === 'specific' ? (
                    <>
                        <div className={styles.priceLegend}>
                            <span className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.low}`}></span> ₹
                            </span>
                            <span className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.medium}`}></span> ₹₹
                            </span>
                            <span className={styles.legendItem}>
                                <span className={`${styles.legendDot} ${styles.high}`}></span> ₹₹₹
                            </span>
                        </div>

                        {/* Navigation */}
                        <div className={styles.navigation}>
                            <button
                                className={styles.navBtn}
                                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                            >
                                ‹
                            </button>
                            <div className={styles.monthTitle}>{format(currentMonth, 'MMMM yyyy')}</div>
                            <div className={styles.monthTitle}>{format(addMonths(currentMonth, 1), 'MMMM yyyy')}</div>
                            <button
                                className={styles.navBtn}
                                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                            >
                                ›
                            </button>
                        </div>

                        {/* Calendars */}
                        <div className={styles.calendars}>
                            {renderMonth(currentMonth, month1Prices)}
                            {renderMonth(addMonths(currentMonth, 1), month2Prices)}
                        </div>
                    </>
                ) : (
                    renderFlexibleMonths()
                )}

                {/* Footer */}
                <div className={styles.footer}>
                    <span className={styles.searchLabel}>
                        {dateType === 'specific'
                            ? (isRoundTrip ? 'Search return' : 'Search one way')
                            : `Search ${isRoundTrip ? 'return' : 'one way'}`}
                    </span>
                    <button className={styles.applyBtn} onClick={handleApply}>
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
}
