
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const dailyChallenge = {
    id: 'challenge-1',
    question: 'What are three simple habits you can adopt this week to reduce your personal water consumption at home?',
    xp: 50,
};

export default function ChallengesPage() {
    const [answer, setAnswer] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const handleSubmit = () => {
        if (answer.trim().length < 20) {
            toast({
                title: 'Answer too short',
                description: 'Please provide a more detailed answer (at least 20 characters).',
                variant: 'destructive',
            });
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            toast({
                title: 'Challenge Submitted!',
                description: `Congratulations! You've earned ${dailyChallenge.xp} XP.`,
            });
            setAnswer('');
        }, 1000);
    };


    return (
        <div className="container mx-auto p-4 md:p-8">
            <Card className="max-w-2xl mx-auto bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-2xl font-bold">Daily Challenge</CardTitle>
                        <span className="text-lg font-bold text-yellow-500">+{dailyChallenge.xp} XP</span>
                    </div>
                    <CardDescription>{dailyChallenge.question}</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                        <Textarea
                            placeholder="Type your answer here..."
                            rows={6}
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            className="bg-white/80 mb-4"
                        />
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Submit Answer
                        </Button>
                    </form>
                </CardContent>
            </Card>
            <div className="mt-8 text-center">
                <Button asChild variant="outline">
                    <Link href="/dashboard">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </Button>
            </div>
        </div>
    );
}
