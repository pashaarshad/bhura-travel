'use client';

import React from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps {
    width?: string | number;
    height?: string | number;
    borderRadius?: string;
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular';
}

export default function Skeleton({
    width = '100%',
    height = 20,
    borderRadius,
    className = '',
    variant = 'rectangular',
}: SkeletonProps) {
    const style: React.CSSProperties = {
        width,
        height,
        borderRadius: borderRadius || (variant === 'circular' ? '50%' : variant === 'text' ? '4px' : '8px'),
    };

    return <div className={`${styles.skeleton} ${className}`} style={style} />;
}

// Pre-built skeleton components for common use cases
export function FlightCardSkeleton() {
    return (
        <div className={styles.flightCard}>
            <div className={styles.flightInfo}>
                <Skeleton width={40} height={40} variant="circular" />
                <div className={styles.flightDetails}>
                    <Skeleton width={80} height={24} />
                    <Skeleton width={120} height={16} />
                </div>
                <div className={styles.flightDuration}>
                    <Skeleton width={60} height={14} />
                    <Skeleton width={100} height={4} />
                    <Skeleton width={40} height={14} />
                </div>
                <div className={styles.flightDetails}>
                    <Skeleton width={80} height={24} />
                    <Skeleton width={120} height={16} />
                </div>
            </div>
            <div className={styles.flightPrice}>
                <Skeleton width={100} height={28} />
                <Skeleton width={80} height={36} borderRadius="8px" />
            </div>
        </div>
    );
}

export function SearchBarSkeleton() {
    return (
        <div className={styles.searchBar}>
            <Skeleton width="20%" height={50} borderRadius="8px" />
            <Skeleton width="20%" height={50} borderRadius="8px" />
            <Skeleton width="15%" height={50} borderRadius="8px" />
            <Skeleton width="15%" height={50} borderRadius="8px" />
            <Skeleton width="20%" height={50} borderRadius="8px" />
            <Skeleton width={120} height={50} borderRadius="8px" />
        </div>
    );
}
