
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useChallengeStore } from '@/hooks/use-challenge-store';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, MessageSquare, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

export default function SubmissionsPage() {
  const { submissions, challenges } = useChallengeStore();

  const getChallengeQuestion = (challengeId: string) => {
    return challenges.find((c) => c.id === challengeId)?.question || 'Unknown Challenge';
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Challenge Submissions</CardTitle>
            <CardDescription>
              Review all student submissions for the daily challenges.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submissions.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <User className="inline-block mr-2" />
                      Student
                    </TableHead>
                    <TableHead>
                       <MessageSquare className="inline-block mr-2" />
                       Submission
                    </TableHead>
                    <TableHead>
                      <Calendar className="inline-block mr-2" />
                      Time
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((submission, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{submission.studentName}</TableCell>
                      <TableCell>
                        <p className="font-semibold text-muted-foreground">
                          {getChallengeQuestion(submission.challengeId)}
                        </p>
                        <p>{submission.answer}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {formatDistanceToNow(submission.submittedAt, { addSuffix: true })}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No submissions have been made yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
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
