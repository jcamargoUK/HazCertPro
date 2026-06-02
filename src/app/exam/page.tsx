"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  generateExamSession, 
  saveSession, 
  loadSession, 
  clearSession 
} from '@/lib/exam-service';
import { ExamSession } from '@/lib/types';
import { Timer } from '@/components/exam/Timer';
import { QuestionCard } from '@/components/exam/QuestionCard';
import { Results } from '@/components/exam/Results';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Flag, 
  CheckCircle, 
  AlertTriangle,
  LayoutGrid,
  History,
  Home
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';

function ExamContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = searchParams.get('mode') || 'timed';
  
  const [session, setSession] = useState<ExamSession | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewOverlay, setShowReviewOverlay] = useState(false);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);

  useEffect(() => {
    const saved = loadSession();
    if (saved && !saved.isSubmitted) {
      setSession(saved);
    } else {
      const newSession = generateExamSession({
        count: 40,
        isTimed: mode === 'timed',
        durationMinutes: 60
      });
      setSession(newSession);
      saveSession(newSession);
    }
  }, [mode]);

  if (!session) return null;

  const handleAnswerSelect = (answerId: string) => {
    const updated = {
      ...session,
      answers: {
        ...session.answers,
        [session.questions[currentIndex].id]: answerId
      }
    };
    setSession(updated);
    saveSession(updated);
  };

  const toggleMarked = () => {
    const qId = session.questions[currentIndex].id;
    const updated = { ...session };
    if (updated.markedForReview.includes(qId)) {
      updated.markedForReview = updated.markedForReview.filter(id => id !== qId);
    } else {
      updated.markedForReview.push(qId);
    }
    setSession(updated);
    saveSession(updated);
  };

  const handleSubmit = () => {
    const updated = { ...session, isSubmitted: true, completedTime: Date.now() };
    setSession(updated);
    saveSession(updated);
    setIsSubmitDialogOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    clearSession();
    window.location.reload();
  };

  const currentQuestion = session.questions[currentIndex];
  const progress = ((Object.keys(session.answers).length) / session.questions.length) * 100;
  const answeredCount = Object.keys(session.answers).length;

  if (session.isSubmitted) {
    return (
      <div className="min-h-screen py-12 px-4 bg-background">
        <Results 
          session={session} 
          onRetake={handleRetake} 
          onReview={() => {
            const updated = { ...session, isSubmitted: false };
            setSession(updated);
            setCurrentIndex(0);
          }} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Persistent Header */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full">
                <Home className="w-5 h-5" />
              </Button>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <span className="font-headline font-bold text-primary">HazCert Pro</span>
              </div>
            </div>

            {session.isTimed && (
              <Timer 
                startTime={session.startTime} 
                durationSeconds={session.durationSeconds} 
                onTimeUp={handleSubmit} 
              />
            )}

            <Dialog open={isSubmitDialogOpen} onOpenChange={setIsSubmitDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-primary hover:bg-primary/90 font-bold px-6">
                  Submit
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-2xl">
                <DialogHeader>
                  <DialogTitle className="font-headline text-2xl">Finish Exam?</DialogTitle>
                  <DialogDescription className="text-base pt-2">
                    {answeredCount < session.questions.length ? (
                      <div className="flex items-center gap-2 text-destructive font-medium">
                        <AlertTriangle className="w-5 h-5" />
                        Warning: You have {session.questions.length - answeredCount} unanswered questions.
                      </div>
                    ) : (
                      "You've answered all questions. Are you ready to see your results?"
                    )}
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" onClick={() => setIsSubmitDialogOpen(false)} className="rounded-xl h-11">Go Back</Button>
                  <Button onClick={handleSubmit} className="rounded-xl h-11 bg-primary">Yes, Submit Exam</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest">
              <span>Progress</span>
              <span>Question {currentIndex + 1} of {session.questions.length}</span>
            </div>
            <Progress value={((currentIndex + 1) / session.questions.length) * 100} className="h-1.5" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-primary/5 min-h-[500px] flex flex-col">
          <QuestionCard 
            question={currentQuestion} 
            selectedAnswerId={session.answers[currentQuestion.id]} 
            onSelect={handleAnswerSelect}
            isReviewMode={session.completedTime !== undefined}
          />
          
          {/* Question Grid Overlay Toggle */}
          <div className="mt-auto pt-8 border-t flex items-center justify-between gap-4">
             <Button 
               variant="outline" 
               onClick={() => setShowReviewOverlay(!showReviewOverlay)}
               className={cn(
                 "rounded-xl h-12 flex-1 md:flex-none",
                 showReviewOverlay ? "bg-primary text-white" : ""
               )}
             >
               <LayoutGrid className="w-5 h-5 mr-2" />
               <span className="hidden md:inline">Grid</span> View
             </Button>

             <Button 
               variant="outline" 
               onClick={toggleMarked}
               className={cn(
                 "rounded-xl h-12 flex-1 md:flex-none",
                 session.markedForReview.includes(currentQuestion.id) ? "border-orange-500 text-orange-600 bg-orange-50" : ""
               )}
             >
               <Flag className={cn("w-5 h-5 mr-2", session.markedForReview.includes(currentQuestion.id) ? "fill-orange-500" : "")} />
               Mark <span className="hidden md:inline">for Review</span>
             </Button>
          </div>
        </div>

        {/* Quick Access Grid */}
        {showReviewOverlay && (
          <div className="mt-6 grid grid-cols-5 sm:grid-cols-10 gap-2 animate-in fade-in zoom-in-95 duration-200">
            {session.questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setShowReviewOverlay(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={cn(
                  "h-10 w-full rounded-lg text-xs font-bold transition-all border-2",
                  currentIndex === idx ? "border-primary bg-primary text-white scale-110 z-10" : "border-transparent",
                  session.answers[q.id] ? "bg-primary/20 text-primary border-primary/20" : "bg-muted text-muted-foreground",
                  session.markedForReview.includes(q.id) ? "ring-2 ring-orange-400 ring-offset-2" : ""
                )}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Persistent Footer Navigation */}
      <footer className="sticky bottom-0 bg-white border-t p-4 sm:p-6 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto max-w-3xl flex justify-between items-center gap-4">
          <Button 
            disabled={currentIndex === 0} 
            onClick={() => {
              setCurrentIndex(currentIndex - 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            variant="ghost" 
            className="rounded-xl h-14 px-6 text-lg font-bold"
          >
            <ChevronLeft className="w-6 h-6 mr-2" /> Previous
          </Button>

          <div className="hidden sm:flex items-center gap-6">
             <div className="flex items-center gap-1.5">
               <div className="w-3 h-3 rounded-full bg-primary" />
               <span className="text-xs font-bold text-muted-foreground uppercase">Answered</span>
             </div>
             <div className="flex items-center gap-1.5">
               <div className="w-3 h-3 rounded-full bg-orange-400" />
               <span className="text-xs font-bold text-muted-foreground uppercase">Review</span>
             </div>
          </div>

          <Button 
            disabled={currentIndex === session.questions.length - 1} 
            onClick={() => {
              setCurrentIndex(currentIndex + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-xl h-14 px-6 text-lg font-bold bg-primary hover:bg-primary/90"
          >
            Next <ChevronRight className="w-6 h-6 ml-2" />
          </Button>
        </div>
      </footer>
    </div>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <ShieldCheck className="w-12 h-12 text-primary animate-pulse" />
          <p className="text-muted-foreground font-medium">Loading Exam Session...</p>
        </div>
      </div>
    }>
      <ExamContent />
    </Suspense>
  );
}
