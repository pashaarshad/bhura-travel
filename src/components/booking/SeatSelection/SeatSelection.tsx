'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useBookingStore } from '@/store/bookingStore';
import { Seat, SeatRow, SeatMap } from '@/types/booking';
import styles from './SeatSelection.module.css';

// Generate a mock seat map for an aircraft
function generateSeatMap(aircraftType: string = 'A321'): SeatMap {
    const configs: Record<string, { rows: number; xlRows: number[]; exitRows: number[] }> = {
        'A320': { rows: 30, xlRows: [1, 2, 10, 11], exitRows: [10, 11] },
        'A321': { rows: 36, xlRows: [1, 2, 3, 14, 15], exitRows: [14, 15] },
        'B737': { rows: 32, xlRows: [1, 2, 12, 13], exitRows: [12, 13] },
    };

    const config = configs[aircraftType] || configs['A321'];
    const columns = ['A', 'B', 'C', 'D', 'E', 'F'];

    const rows: SeatRow[] = [];

    for (let rowNum = 1; rowNum <= config.rows; rowNum++) {
        const isExitRow = config.exitRows.includes(rowNum);
        const isXLRow = config.xlRows.includes(rowNum);
        const isFrontRow = rowNum <= 3;

        const seats: Seat[] = columns.map(col => {
            const seatId = `${rowNum}${col}`;
            const isWindow = col === 'A' || col === 'F';
            const isAisle = col === 'C' || col === 'D';

            // Random occupation (about 40%)
            const isOccupied = Math.random() < 0.4;

            // Pricing logic
            let price = 0;
            let type: Seat['type'] = 'standard';

            if (isXLRow) {
                price = 600;
                type = 'xl';
            } else if (isExitRow) {
                price = 800;
                type = 'exit';
            } else if (isFrontRow) {
                price = 400;
            } else if (isWindow) {
                price = 200;
                type = 'window';
            } else if (isAisle) {
                price = 150;
                type = 'aisle';
            }

            return {
                id: seatId,
                row: rowNum,
                column: col,
                type,
                price,
                isOccupied,
                isSelected: false,
            };
        });

        rows.push({
            rowNumber: rowNum,
            isExitRow,
            seats,
        });
    }

    return {
        aircraftType,
        configuration: '3-3',
        totalRows: config.rows,
        rows,
    };
}

// Icons
const ChevronIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M7 10l5 5 5-5z" />
    </svg>
);

interface PassengerSeatCardProps {
    name: string;
    passengerId: string;
    seatNumber?: string;
    isActive: boolean;
    onClick: () => void;
}

function PassengerSeatCard({ name, passengerId, seatNumber, isActive, onClick }: PassengerSeatCardProps) {
    return (
        <div
            className={`${styles.passengerCard} ${isActive ? styles.active : ''}`}
            onClick={onClick}
        >
            <div className={styles.passengerInfo}>
                <span className={styles.passengerName}>{name}</span>
                <span className={styles.seatStatus}>
                    {seatNumber || 'No seat selected'}
                </span>
            </div>
        </div>
    );
}

interface SeatButtonProps {
    seat: Seat;
    isSelectedByOther: boolean;
    selectedPassengerId: string;
    onSelect: () => void;
}

function SeatButton({ seat, isSelectedByOther, selectedPassengerId, onSelect }: SeatButtonProps) {
    const { selectedSeats } = useBookingStore();

    const isSelectedByCurrent = selectedSeats[selectedPassengerId] === seat.id;
    const isDisabled = seat.isOccupied || isSelectedByOther;

    const getSeatClass = () => {
        if (seat.isOccupied) return styles.occupied;
        if (isSelectedByCurrent) return styles.selected;
        if (isSelectedByOther) return styles.selectedOther;
        if (seat.type === 'xl' || seat.type === 'exit') return styles.xl;
        return styles.available;
    };

    return (
        <button
            type="button"
            className={`${styles.seat} ${getSeatClass()}`}
            onClick={onSelect}
            disabled={isDisabled}
            title={seat.isOccupied ? 'Occupied' : `Seat ${seat.id} - ₹${seat.price}`}
        >
            <span className={styles.seatLabel}>{seat.id}</span>
        </button>
    );
}

export default function SeatSelection() {
    const {
        passengers,
        seatMap,
        setSeatMap,
        selectedSeats,
        selectSeat,
        selectedFlight,
    } = useBookingStore();

    const [activePassengerId, setActivePassengerId] = useState<string>(
        passengers[0]?.id || ''
    );

    // Generate seat map on mount
    useEffect(() => {
        if (!seatMap) {
            const aircraft = selectedFlight?.aircraft || 'A321';
            setSeatMap(generateSeatMap(aircraft));
        }
    }, [seatMap, setSeatMap, selectedFlight]);

    // All seats selected by any passenger
    const allSelectedSeatIds = useMemo(() =>
        Object.values(selectedSeats),
        [selectedSeats]
    );

    const handleSeatSelect = (seat: Seat) => {
        if (activePassengerId) {
            selectSeat(activePassengerId, seat.id, seat.price);

            // Auto-move to next passenger without seat
            const nextPassenger = passengers.find(p =>
                p.id !== activePassengerId && !selectedSeats[p.id]
            );
            if (nextPassenger) {
                setActivePassengerId(nextPassenger.id);
            }
        }
    };

    if (!seatMap) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Loading seat map...</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <h2 className={styles.title}>
                    XL (Extra legroom) seats starting at <span className={styles.price}>₹500</span>.
                </h2>
            </div>

            {/* Passenger Selection Cards */}
            <div className={styles.passengerCards}>
                {passengers.map((passenger, idx) => (
                    <PassengerSeatCard
                        key={passenger.id}
                        name={passenger.firstName || `Passenger ${idx + 1}`}
                        passengerId={passenger.id}
                        seatNumber={selectedSeats[passenger.id]}
                        isActive={activePassengerId === passenger.id}
                        onClick={() => setActivePassengerId(passenger.id)}
                    />
                ))}
            </div>

            {/* Legend */}
            <div className={styles.legend}>
                <h4 className={styles.legendTitle}>
                    Seat types <span className={styles.saleBadge}>Sale</span>
                </h4>
                <div className={styles.legendItems}>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendSeat} ${styles.legendAssigned}`}></span>
                        <span>Assigned</span>
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendSeat} ${styles.legendOccupied}`}></span>
                        <span>Occupied</span>
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendSeat} ${styles.legendXL}`}></span>
                        <span>XL (Extra Legroom)</span>
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendSeat} ${styles.legendAvailable}`}></span>
                        <span>Available</span>
                    </div>
                </div>
            </div>

            {/* Seat Map */}
            <div className={styles.seatMapContainer}>
                {/* Aircraft Nose */}
                <div className={styles.aircraftNose}>
                    <div className={styles.cockpit}></div>
                </div>

                {/* Column Headers */}
                <div className={styles.columnHeaders}>
                    <span>A</span>
                    <span>B</span>
                    <span>C</span>
                    <span className={styles.aisle}></span>
                    <span>D</span>
                    <span>E</span>
                    <span>F</span>
                </div>

                {/* Seat Rows */}
                <div className={styles.seatMap}>
                    {seatMap.rows.map((row) => (
                        <div key={row.rowNumber} className={styles.seatRow}>
                            {/* Exit Row Label */}
                            {row.isExitRow && (
                                <span className={styles.exitLabel}>EXIT</span>
                            )}

                            {/* Left Section (A, B, C) */}
                            <div className={styles.seatSection}>
                                {row.seats.slice(0, 3).map(seat => (
                                    <SeatButton
                                        key={seat.id}
                                        seat={seat}
                                        isSelectedByOther={
                                            allSelectedSeatIds.includes(seat.id) &&
                                            selectedSeats[activePassengerId] !== seat.id
                                        }
                                        selectedPassengerId={activePassengerId}
                                        onSelect={() => handleSeatSelect(seat)}
                                    />
                                ))}
                            </div>

                            {/* Row Number (Aisle) */}
                            <span className={styles.rowNumber}>{row.rowNumber}</span>

                            {/* Right Section (D, E, F) */}
                            <div className={styles.seatSection}>
                                {row.seats.slice(3).map(seat => (
                                    <SeatButton
                                        key={seat.id}
                                        seat={seat}
                                        isSelectedByOther={
                                            allSelectedSeatIds.includes(seat.id) &&
                                            selectedSeats[activePassengerId] !== seat.id
                                        }
                                        selectedPassengerId={activePassengerId}
                                        onSelect={() => handleSeatSelect(seat)}
                                    />
                                ))}
                            </div>

                            {/* Exit Row Label Right */}
                            {row.isExitRow && (
                                <span className={`${styles.exitLabel} ${styles.exitRight}`}>EXIT</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Aircraft Tail */}
                <div className={styles.aircraftTail}></div>
            </div>
        </div>
    );
}
