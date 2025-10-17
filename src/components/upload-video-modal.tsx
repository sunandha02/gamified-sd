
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
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useLectureStore } from '@/hooks/use-lecture-store';
import { useNotificationStore } from '@/hooks/use-notification-store';

export function UploadVideoModal({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
    const { toast } = useToast();
    const { addLecture } = useLectureStore();
    const { addNotification } = useNotificationStore();
    const [isUploading, setIsUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [duration, setDuration] = useState('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            setSelectedFile(event.target.files[0]);
        }
    };

    const handleUpload = () => {
        if (!selectedFile || !title.trim() || !duration.trim()) {
            toast({
                title: 'Missing Information',
                description: 'Please provide a title, duration, and select a video file.',
                variant: 'destructive',
            });
            return;
        }

        setIsUploading(true);
        // Simulate upload process
        setTimeout(() => {
            addLecture({
                id: `lecture-${Date.now()}`,
                title: title,
                duration: duration,
                xp: Math.floor(Math.random() * 50) + 80, // 80-130 XP
                progress: 0,
                status: 'Not Started',
            });
            addNotification(`A new lecture has been uploaded: "${title}"`);
            setIsUploading(false);
            onOpenChange(false);
            toast({
                title: 'Upload Successful',
                description: `${selectedFile.name} has been uploaded and is now available to students.`,
            });
        }, 1500);
    };

    return (
        <Dialog open onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Upload Video Lecture</DialogTitle>
                    <DialogDescription>
                        Fill in the details and select a video file to upload.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="video-title">Lecture Title</Label>
                        <Input id="video-title" placeholder="e.g., Introduction to Photosynthesis" value={title} onChange={e => setTitle(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="video-duration">Duration</Label>
                        <Input id="video-duration" placeholder="e.g., 12:45" value={duration} onChange={e => setDuration(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="video-file">Video File</Label>
                        <Input id="video-file" type="file" accept="video/*" onChange={handleFileChange} />
                    </div>
                    {selectedFile && <p className="text-sm text-muted-foreground">Selected: {selectedFile.name}</p>}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={isUploading || !selectedFile || !title.trim() || !duration.trim()}>
                        {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Upload Lecture
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
