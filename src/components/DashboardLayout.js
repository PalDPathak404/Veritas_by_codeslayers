import { Sidebar } from '@/components/Sidebar';

export function DashboardLayout({ children }) {
    return (
        <>
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
        </>
    );
}
