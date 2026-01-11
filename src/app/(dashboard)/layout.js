import { DashboardLayout } from '@/components/DashboardLayout';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export default async function DashboardLayoutWrapper({ children }) {
    const session = await getSession();
    
    if (!session) {
        redirect('/login');
    }

    return <DashboardLayout>{children}</DashboardLayout>;
}
