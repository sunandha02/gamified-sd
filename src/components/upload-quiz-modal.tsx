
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export function UploadQuizModal({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
    const { toast } = useToast();
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = () => {
        setIsUploading(true);
        // Simulate upload process
        setTimeout(() => {
            setIsUploading(false);
            onOpenChange(false);
            toast({
                title: 'Quiz Uploaded Successfully',
                description: 'The new quiz has been added.',
            });
        }, 1500);
    };

    return (
        <Dialog open onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Upload Quiz</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new quiz.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto px-6">
                    <div className="space-y-2">
                        <Label htmlFor="topic">Topic</Label>
                        <Input id="topic" placeholder="e.g., Renewable Energy" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="num-questions">Number of Questions</Label>
                        <Input id="num-questions" type="number" placeholder="e.g., 10" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="marks">Marks per Question</Label>
                        <Input id="marks" type="number" placeholder="e.g., 5" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mcqs">Multiple-Choice Questions (MCQs)</Label>
                        <Textarea id="mcqs" placeholder="Enter your questions here, one per line. For each question, provide options and indicate the correct one." rows={6} />
                        <p className="text-xs text-muted-foreground">
                            Example: What is 2+2? A) 3, B) 4, C) 5. Correct: B
                        </p>
                    </div>
                     <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="materials-file">Supporting Materials (Optional)</Label>
                        <Input id="materials-file" type="file" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={isUploading}>
                        {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Upload Quiz
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
