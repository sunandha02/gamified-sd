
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
        // Sync firebase auth state with zustand store for real users
        if (firebaseUser && !storedUser) {
            setUser(firebaseUser);
        }
        
        // For mock lecturer login, role is set but firebaseUser is null.
        // For real student logins, firebaseUser will exist.
        // Redirect only if there's no firebaseUser AND the role is not lecturer.
        if (!isUserLoading && !firebaseUser && role !== 'lecturer') {
            router.push('/login');
        }
    }, [firebaseUser, isUserLoading, storedUser, setUser, router, role]);

    if (role === 'lecturer') {
        return <LecturerDashboard />;
    }

    // This part now primarily serves student users with real Firebase auth.
    if (isUserLoading || !firebaseUser) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }
    
    // Default to student dashboard if role is not lecturer (and user is logged in)
    return <StudentDashboard />;
}
