
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useLectureStore } from '@/hooks/use-lecture-store';
import { useNotificationStore } from '@/hooks/use-notification-store';
import { useUserStore } from '@/hooks/use-user-store';
import { Label } from './ui/label';

interface DoubtModalProps {
    lectureId: string;
    lectureTitle: string;
    onClose: () => void;
}

export function DoubtModal({ lectureId, lectureTitle, onClose }: DoubtModalProps) {
    const { toast } = useToast();
    const { addDoubt } = useLectureStore();
    const { addNotification } = useNotificationStore();
    const { user } = useUserStore();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [doubtText, setDoubtText] = useState('');
    

    const handleSubmit = () => {
        if (!doubtText.trim()) {
            toast({
                title: 'Question is empty',
                description: 'Please write your question before submitting.',
                variant: 'destructive',
            });
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            const studentName = user?.displayName || user?.email || 'Anonymous Student';
            addDoubt(lectureId, { question: doubtText, studentName });
            
            addNotification(`New doubt on "${lectureTitle}" from ${studentName}`);
            
            setIsSubmitting(false);
            onClose();
            toast({
                title: 'Doubt Submitted',
                description: 'Your question has been sent to the lecturer.',
            });
        }, 1000);
    };

    return (
        <Dialog open onOpenChange={onClose}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Ask a Doubt</DialogTitle>
                    <DialogDescription>
                        Your question about "{lectureTitle}" will be sent to the lecturer.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="doubt-question">Your Question</Label>
                        <Textarea 
                            id="doubt-question" 
                            placeholder="Type your question here..." 
                            rows={5}
                            value={doubtText}
                            onChange={(e) => setDoubtText(e.target.value)}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting || !doubtText.trim()}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Submit Doubt
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
