
'use client';

import { useUserStore } from '@/hooks/use-user-store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import StudentDashboard from '@/components/student-dashboard';
import LecturerDashboard from '@/components/lecturer-dashboard';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
    const { role, name } = useUserStore();
    const router = useRouter();

    useEffect(() => {
        if (!name) {
            router.push('/login');
        }
    }, [name, router]);

    if (!role) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }
    
    if (role === 'lecturer') {
        return <LecturerDashboard />;
    }

    return <StudentDashboard />;
}
