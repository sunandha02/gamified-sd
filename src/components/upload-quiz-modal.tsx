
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
import { useState, ChangeEvent } from 'react';
import { Loader2, PlusCircle, Trash2 } from 'lucide-react';
import { Switch } from './ui/switch';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

type Question = {
  questionText: string;
  options: { a: string; b: string; c: string; d: string };
  correctAnswer: 'a' | 'b' | 'c' | 'd' | '';
  negativeMarking: boolean;
};

export function UploadQuizModal({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
    const { toast } = useToast();
    const [isUploading, setIsUploading] = useState(false);
    const [numQuestions, setNumQuestions] = useState(0);
    const [questions, setQuestions] = useState<Question[]>([]);

    const handleNumQuestionsChange = (e: ChangeEvent<HTMLInputElement>) => {
        const count = parseInt(e.target.value, 10) || 0;
        const newCount = Math.max(0, Math.min(20, count)); // Cap at 20 questions for performance
        setNumQuestions(newCount);

        const newQuestions = Array.from({ length: newCount }, (_, i) => {
            return questions[i] || {
                questionText: '',
                options: { a: '', b: '', c: '', d: '' },
                correctAnswer: '',
                negativeMarking: false,
            };
        });
        setQuestions(newQuestions);
    };

    const handleQuestionChange = (index: number, field: keyof Question, value: any) => {
        const newQuestions = [...questions];
        if (field === 'options') {
            newQuestions[index].options = { ...newQuestions[index].options, ...value };
        } else {
            (newQuestions[index] as any)[field] = value;
        }
        setQuestions(newQuestions);
    };

    const handleUpload = () => {
        setIsUploading(true);
        // Simulate upload process
        setTimeout(() => {
            setIsUploading(false);
            onOpenChange(false);
            console.log("Quiz Data:", { questions });
            toast({
                title: 'Quiz Uploaded Successfully',
                description: 'The new quiz has been created.',
            });
        }, 1500);
    };

    return (
        <Dialog open onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Create New Quiz</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new quiz.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-6 py-4 max-h-[70vh] overflow-y-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="topic">Topic</Label>
                            <Input id="topic" placeholder="e.g., Renewable Energy" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="num-questions">Number of Questions</Label>
                            <Input 
                                id="num-questions" 
                                type="number" 
                                placeholder="e.g., 5" 
                                value={numQuestions}
                                onChange={handleNumQuestionsChange}
                                min="0"
                                max="20"
                            />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="marks">Marks per Question</Label>
                            <Input id="marks" type="number" placeholder="e.g., 5" />
                        </div>
                    </div>
                    
                    {questions.map((q, index) => (
                        <div key={index} className="space-y-4 border p-4 rounded-lg bg-background/50">
                            <Label className="text-lg font-semibold">Question {index + 1}</Label>
                            <Textarea 
                                placeholder={`Enter question ${index + 1}...`}
                                value={q.questionText}
                                onChange={(e) => handleQuestionChange(index, 'questionText', e.target.value)}
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {(['a', 'b', 'c', 'd'] as const).map((optionKey) => (
                                    <div key={optionKey} className="flex items-center gap-2">
                                        <Label htmlFor={`q${index}-opt${optionKey}`} className="font-bold">{optionKey.toUpperCase()}:</Label>
                                        <Input
                                            id={`q${index}-opt${optionKey}`}
                                            placeholder={`Option ${optionKey.toUpperCase()}`}
                                            value={q.options[optionKey]}
                                            onChange={(e) => handleQuestionChange(index, 'options', { [optionKey]: e.target.value })}
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="space-y-2">
                                    <Label>Correct Answer</Label>
                                    <RadioGroup
                                        value={q.correctAnswer}
                                        onValueChange={(value) => handleQuestionChange(index, 'correctAnswer', value)}
                                        className="flex gap-4"
                                    >
                                        {(['a', 'b', 'c', 'd'] as const).map((optionKey) => (
                                            <div key={optionKey} className="flex items-center space-x-2">
                                                <RadioGroupItem value={optionKey} id={`q${index}-correct-${optionKey}`} />
                                                <Label htmlFor={`q${index}-correct-${optionKey}`}>{optionKey.toUpperCase()}</Label>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                </div>
                                <div className="flex items-center space-x-2 pt-2">
                                    <Switch 
                                        id={`negative-marking-${index}`}
                                        checked={q.negativeMarking}
                                        onCheckedChange={(checked) => handleQuestionChange(index, 'negativeMarking', checked)}
                                    />
                                    <Label htmlFor={`negative-marking-${index}`}>Enable Negative Marking</Label>
                                </div>
                            </div>
                        </div>
                    ))}

                     <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="materials-file">Supporting Materials (Optional)</Label>
                        <Input id="materials-file" type="file" />
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleUpload} disabled={isUploading}>
                        {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Upload Quiz'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
