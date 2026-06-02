"use client";

import React, { useEffect, useState } from 'react';
import { ExamSession, Question } from '@/lib/types';
import { calculateScore } from '@/lib/exam-service';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { aiStudyRecommendations } from '@/ai/flows/ai-study-recommendations-flow';
import { Trophy, CheckCircle, XCircle, BookOpen, RotateCcw, Sparkles, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ResultsProps {
  session: ExamSession;
  onRetake: () => void;
  onReview: () => void;
}

export function Results({ session, onRetake, onReview }: ResultsProps) {
  const score = calculateScore(session);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    async function getAIAdvice() {
      setLoadingAI(true);
      try {
        const examResults = session.questions.map(q => ({
          category: q.category,
          isCorrect: session.answers[q.id] === q.correctAnswerId
        }));
        const advice = await aiStudyRecommendations({ examResults });
        setRecommendations(advice);
      } catch (error) {
        console.error("AI recommendations error:", error);
      } finally {
        setLoadingAI(false);
      }
    }
    getAIAdvice();
  }, [session]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-2">
          <Trophy className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-4xl font-headline font-bold">Exam Completed</h1>
        <p className="text-muted-foreground text-lg max-w-lg mx-auto">
          Well done on finishing the HazCert Pro mock exam. Review your performance below.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 shadow-lg border-none bg-white">
          <CardContent className="pt-6 flex flex-col items-center text-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-muted/30"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={364.4}
                  strokeDashoffset={364.4 * (1 - score.percentage / 100)}
                  className="text-primary transition-all duration-1000 ease-out"
                />
              </svg>
              <span className="absolute text-3xl font-bold">{score.percentage}%</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Final Score</p>
              <p className="text-2xl font-bold text-foreground">{score.correct} / {score.total}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 shadow-lg border-none bg-white">
          <CardHeader>
            <CardTitle className="font-headline">Performance by Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(
              session.questions.reduce((acc, q) => {
                const cat = q.category;
                if (!acc[cat]) acc[cat] = { total: 0, correct: 0 };
                acc[cat].total++;
                if (session.answers[q.id] === q.correctAnswerId) acc[cat].correct++;
                return acc;
              }, {} as Record<string, { total: number; correct: number }>)
            ).map(([category, stats]) => (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{category}</span>
                  <span className="text-muted-foreground">{stats.correct}/{stats.total}</span>
                </div>
                <Progress value={(stats.correct / stats.total) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-none bg-gradient-to-br from-white to-secondary/5">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <Sparkles className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <CardTitle className="font-headline">AI Study Recommendations</CardTitle>
            <CardDescription>Tailored feedback based on your responses</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {loadingAI ? (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-3">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p>Analyzing your performance...</p>
            </div>
          ) : recommendations ? (
            <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
              {recommendations}
            </div>
          ) : (
            <p className="text-muted-foreground italic">Unable to generate recommendations at this time.</p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button onClick={onReview} size="lg" variant="outline" className="flex-1 rounded-xl h-14 border-2 hover:bg-muted font-bold">
          <BookOpen className="w-5 h-5 mr-2" /> Review Answers
        </Button>
        <Button onClick={onRetake} size="lg" className="flex-1 rounded-xl h-14 font-bold bg-primary hover:bg-primary/90">
          <RotateCcw className="w-5 h-5 mr-2" /> Start New Exam
        </Button>
      </div>
    </div>
  );
}
