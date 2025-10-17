
'use client';

import { useUserStore } from '@/hooks/use-user-store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import StudentDashboard from '@/components/student-dashboard';
import LecturerDashboard from '@/components/lecturer-dashboard';
import { Loader2 } from 'lucide-react';
import { useUser } from '@/firebase';

export default function DashboardPage() {
    const { role, setUser, user: storedUser } = useUserStore();
    const { user: firebaseUser, isUserLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        // Sync firebase auth state with zustand store
        if (firebaseUser && !storedUser) {
            setUser(firebaseUser);
        }
        
        if (!isUserLoading && !firebaseUser) {
            router.push('/login');
        }
    }, [firebaseUser, isUserLoading, storedUser, setUser, router]);

    if (isUserLoading || !firebaseUser) {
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
