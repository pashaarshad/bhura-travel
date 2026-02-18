'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
// Fallback icons used below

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
                className="theme-fab fixed right-6 bottom-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-50 
                   w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center
                   hover:scale-110 transition-transform duration-300 border-2 border-slate-100"
                title="Change Theme"
                style={{ color: 'var(--color-primary)' }}
            >
                {isOpen ? <IconX /> : <IconPalette />}
            </button>

            {/* Theme Panel Drawer */}
            <div
                className={`fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out p-6 pt-20
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <h3 className="text-2xl font-bold mb-2 text-slate-900">Choose Look</h3>
                <p className="text-slate-500 mb-8 text-sm">Select a personality for your journey.</p>

                <div className="space-y-4">
                    {themes.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setTheme(t.id)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all relative overflow-hidden group
                          ${theme === t.id ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-300'}`}
                        >
                            <div className="flex items-center gap-4 relative z-10">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg"
                                    style={{ backgroundColor: t.color }}
                                >
                                    {/* Simple visual dot for color ref */}
                                    <div className="w-4 h-4 rounded-full bg-white" style={{ opacity: 0.8 }} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">{t.name}</h4>
                                    <p className="text-xs text-slate-500">{t.desc}</p>
                                </div>
                                {theme === t.id && (
                                    <div className="ml-auto text-blue-600">
                                        <IconCheck />
                                    </div>
                                )}
                            </div>

                            {/* Background Accent Splash */}
                            <div
                                className="absolute right-0 top-0 w-24 h-24 rounded-bl-full opacity-10 transition-opacity"
                                style={{ backgroundColor: t.accent }}
                            />
                        </button>
                    ))}
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-center text-xs text-slate-400">
                    Experiencing Bhuraro Renowned UI
                </div>
            </div>

            {/* Backdrop for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-30 backdrop-blur-sm"
                    onClick={togglePanel}
                />
            )}
        </>
    );
}
