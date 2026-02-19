'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
// Fallback icons used below

// If lucide-react not present, we can use SVG directly inline to avoid import errors for now
// If lucide-react not present, we can use SVG directly inline to avoid import errors for now
const IconPalette = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.744 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg>
);

const IconX = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);

const IconCheck = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
);

import styles from './ThemeSwitcher.module.css';

export function ThemeSwitcher() {
    const { theme, setTheme, isOpen, togglePanel } = useTheme();

    const themes = [
        {
            id: 'royal',
            name: 'Royal Trust',
            desc: 'Corporate & Classic',
            color: '#0B3C5D',
            accent: '#D4AF37',
            icon: <img src="https://cdn-icons-png.flaticon.com/512/2953/2953363.png" width="32" alt="Royal" style={{ filter: 'invert(1)' }} onError={(e) => e.currentTarget.style.display = 'none'} /> // Using fallback or generic
        },
        {
            id: 'mono',
            name: 'Mono Elite',
            desc: 'Minimal & Luxury',
            color: '#0B0B0B',
            accent: '#D1D5DB',
            icon: null
        },
        {
            id: 'modern',
            name: 'Modern Voyage',
            desc: 'Vibrant & Fresh',
            color: '#1E3A8A',
            accent: '#F59E0B',
            icon: null
        },
    ] as const;

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={togglePanel}
                className={styles.fab}
                title="Change Theme"
                style={{ color: 'var(--color-primary)' }}
            >
                {isOpen ? <IconX /> : <IconPalette />}
            </button>

            {/* Theme Panel Drawer */}
            <div className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}>
                <h3 className={styles.title}>Choose Look</h3>
                <p className={styles.subtitle}>Select a personality for your journey.</p>

                <div className={styles.themeList}>
                    {themes.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setTheme(t.id)}
                            className={`${styles.themeBtn} ${theme === t.id ? styles.themeBtnActive : ''}`}
                        >
                            <div className={styles.btnContent}>
                                <div
                                    className={styles.colorCircle}
                                    style={{ backgroundColor: t.color }}
                                >
                                    <div className="w-4 h-4 rounded-full bg-white" style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'white', opacity: 0.8 }} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700, color: '#1e293b' }}>{t.name}</h4>
                                    <p style={{ fontSize: '12px', color: '#64748b' }}>{t.desc}</p>
                                </div>
                                {theme === t.id && (
                                    <div className={styles.checkIcon}>
                                        <IconCheck />
                                    </div>
                                )}
                            </div>

                            {/* Background Accent Splash */}
                            <div
                                className={styles.accentSplash}
                                style={{ backgroundColor: t.accent }}
                            />
                        </button>
                    ))}
                </div>

                <div className={styles.footerText}>
                    Experiencing Bhuraro Renowned UI
                </div>
            </div>

            {/* Backdrop for mobile */}
            {isOpen && (
                <div
                    className={styles.backdrop}
                    onClick={togglePanel}
                />
            )}
        </>
    );
}
