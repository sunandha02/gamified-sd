
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { useChallengeStore } from '@/hooks/use-challenge-store';

const ChallengeItem = ({ challenge }: { challenge: { id: string, question: string, xp: number } }) => {
    const [answer, setAnswer] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();
    const { submitAnswer } = useChallengeStore();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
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
            submitAnswer(challenge.id, answer);
            setIsSubmitting(false);
            toast({
                title: 'Challenge Submitted!',
                description: `Congratulations! You've earned ${challenge.xp} XP.`,
            });
            setAnswer('');
        }, 1000);
    };

    return (
        <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-xl font-bold">Daily Challenge</CardTitle>
                    <span className="text-lg font-bold text-yellow-500">+{challenge.xp} XP</span>
                </div>
                <CardDescription>{challenge.question}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <Textarea
                        placeholder="Type your answer here..."
                        rows={5}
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
    );
};

export default function ChallengesPage() {
    const { challenges } = useChallengeStore();

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="max-w-2xl mx-auto space-y-6">
                {challenges.length > 0 ? (
                    challenges.map((challenge) => (
                        <ChallengeItem key={challenge.id} challenge={challenge} />
                    )).reverse() // Show newest challenges first
                ) : (
                    <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg text-center">
                        <CardHeader>
                            <CardTitle>No Challenges Yet</CardTitle>
                            <CardDescription>Check back later for new challenges from your lecturer!</CardDescription>
                        </CardHeader>
                    </Card>
                )}
            </div>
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
