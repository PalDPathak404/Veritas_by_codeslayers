'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export function AuthWrapper({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isChecking, setIsChecking] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        async function checkAuth() {
            // Skip check for login page
            if (pathname === '/login') {
                setIsChecking(false);
                return;
            }

            try {
                const response = await fetch('/api/auth/session');
                if (response.ok) {
                    setIsAuthenticated(true);
                } else {
                    router.push('/login');
                }
            } catch (error) {
                router.push('/login');
            } finally {
                setIsChecking(false);
            }
        }

        checkAuth();
    }, [pathname, router]);

    if (isChecking && pathname !== '/login') {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text-muted)',
            }}>
                Loading...
            </div>
        );
    }

    return children;
}
