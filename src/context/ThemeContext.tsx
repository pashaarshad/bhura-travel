'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'royal' | 'mono' | 'modern';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    isOpen: boolean;
    togglePanel: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setThemeState] = useState<Theme>('royal');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Initial Load
        const saved = localStorage.getItem('bhuraro-theme') as Theme;
        if (saved) {
            setThemeState(saved);
            document.documentElement.setAttribute('data-theme', saved);
        }
    }, []);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        localStorage.setItem('bhuraro-theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);

        // Add transition class for smooth effect
        document.body.classList.add('theme-transitioning');
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 300);
    };

    const togglePanel = () => setIsOpen(!isOpen);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, isOpen, togglePanel }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
