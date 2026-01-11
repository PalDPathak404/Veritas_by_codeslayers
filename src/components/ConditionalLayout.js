'use client';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';

export function ConditionalLayout({ children }) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    if (isLoginPage) {
        return children;
    }

    return (
        <>
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
        </>
    );
}
