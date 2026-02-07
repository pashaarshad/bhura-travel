import React from 'react';

// Common Gradient Definitions
const Gradients = () => (
    <defs>
        <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4facfe" />
            <stop offset="100%" stopColor="#00f2fe" />
        </linearGradient>
        <linearGradient id="darkBlueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0052b3" />
            <stop offset="100%" stopColor="#0770e3" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="2" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.15" />
        </filter>
    </defs>
);

export const SearchingIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        <circle cx="32" cy="32" r="20" fill="#e0f2fe" stroke="url(#darkBlueGradient)" strokeWidth="2" filter="url(#shadow)" />
        {/* Continents */}
        <path d="M20 32C20 32 24 28 28 32C32 36 36 30 40 34" stroke="#4facfe" strokeWidth="2" strokeLinecap="round" />
        {/* Magnifying Glass */}
        <circle cx="28" cy="28" r="10" stroke="url(#darkBlueGradient)" strokeWidth="3" fill="rgba(255,255,255,0.4)" />
        <path d="M36 36L44 44" stroke="url(#darkBlueGradient)" strokeWidth="4" strokeLinecap="round" />
    </svg>
);

export const PricesIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        {/* Coin */}
        <circle cx="44" cy="44" r="12" fill="url(#blueGradient)" filter="url(#shadow)" />
        <text x="39" y="49" fill="white" fontSize="14" fontWeight="bold">₹</text>
        {/* Tag */}
        <path d="M12 32L32 12L48 12L48 28L28 48L12 32Z" fill="white" stroke="url(#darkBlueGradient)" strokeWidth="2" filter="url(#shadow)" />
        <circle cx="40" cy="20" r="3" fill="#0770e3" />
    </svg>
);

export const BookingsIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        {/* Clipboard */}
        <rect x="16" y="12" width="32" height="40" rx="4" fill="white" stroke="url(#darkBlueGradient)" strokeWidth="2" filter="url(#shadow)" />
        <path d="M24 24H40M24 32H40M24 40H32" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
        {/* Checkmark */}
        <circle cx="44" cy="48" r="10" fill="url(#blueGradient)" filter="url(#shadow)" />
        <path d="M39 48L42 51L49 44" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const TravellingIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        {/* Suitcase */}
        <rect x="14" y="20" width="36" height="28" rx="2" fill="url(#blueGradient)" filter="url(#shadow)" />
        <path d="M24 20V16H40V20" stroke="url(#darkBlueGradient)" strokeWidth="2" />
        <path d="M14 30H50" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* Plane */}
        <path d="M48 18L58 22L48 26" fill="white" filter="url(#shadow)" /> {/* Simplified plane wing */}
    </svg>
);

export const AboutIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        {/* Building */}
        <rect x="20" y="16" width="24" height="36" fill="white" stroke="url(#darkBlueGradient)" strokeWidth="2" filter="url(#shadow)" />
        <rect x="26" y="24" width="4" height="4" fill="#bae6fd" />
        <rect x="34" y="24" width="4" height="4" fill="#bae6fd" />
        <rect x="26" y="32" width="4" height="4" fill="#bae6fd" />
        <rect x="34" y="32" width="4" height="4" fill="#bae6fd" />
        <path d="M16 52H48" stroke="url(#darkBlueGradient)" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const PrivacyIcon = () => (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Gradients />
        {/* Shield */}
        <path d="M32 10L14 18V30C14 42 22 52 32 58C42 52 50 42 50 30V18L32 10Z" fill="white" stroke="url(#darkBlueGradient)" strokeWidth="2" filter="url(#shadow)" />
        {/* Lock */}
        <rect x="26" y="28" width="12" height="10" rx="2" fill="url(#blueGradient)" />
        <path d="M32 24V28" stroke="url(#blueGradient)" strokeWidth="2" />
    </svg>
);
