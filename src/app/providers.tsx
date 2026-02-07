'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { ToastProvider } from '@/components/common/Toast';
import { APIStatus } from '@/components/common/APIStatus';
import PayPalProvider from '@/components/providers/PayPalProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 60 * 1000, // 1 minute
                        refetchOnWindowFocus: false,
                    },
                },
            })
    );

    return (
        <QueryClientProvider client={queryClient}>
            <ToastProvider>
                <PayPalProvider>
                    {children}
                    <APIStatus />
                </PayPalProvider>
            </ToastProvider>
        </QueryClientProvider>
    );
}

