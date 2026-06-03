"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getQuestions } from '@/lib/exam-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ShieldCheck, Home, Target, Zap, Clock, BookOpen, ChevronRight } from 'lucide-react';

export default function PracticeSelectionPage() {
  const router = useRouter();
  const allQuestions = getQuestions();
  const categories = Array.from(new Set(allQuestions.map(q => q.category))).sort();

  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [catQuestions, setCatQuestions] = useState(10);
  const [catTime, setCatTime] = useState(15);

  const [miniQuestions, setMiniQuestions] = useState(15);
  const [miniTime, setMiniTime] = useState(15);

  const handleStartCategoryTest = () => {
    if (!selectedCategory) return;
    router.push(`/exam?mode=practice&category=${encodeURIComponent(selectedCategory)}&limit=${catQuestions}&time=${catTime}`);
  };

  const handleStartMiniTest = () => {
    router.push(`/exam?mode=practice&limit=${miniQuestions}&time=${miniTime}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-headline font-bold text-primary">HazCert Pro</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => router.push('/')} className="rounded-full">
            <Home className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Custom <span className="text-primary italic">Practice</span></h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tailor your study session by focusing on specific safety categories or taking a quick random assessment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Category Focused Test */}
          <Card className="flex flex-col border-2 shadow-xl hover:border-primary/50 transition-all bg-card">
            <CardHeader>
              <div className="p-3 bg-primary/10 w-fit rounded-2xl mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-headline">Category Mastery</CardTitle>
              <CardDescription>Target specific NEBOSH modules to strengthen your knowledge.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 flex-1">
              <div className="space-y-3">
                <Label className="text-base font-bold">Select Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Choose a safety topic..." />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="text-base font-bold">Questions</Label>
                  <span className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-sm">
                    {catQuestions} Questions
                  </span>
                </div>
                <Slider 
                  value={[catQuestions]} 
                  onValueChange={([v]) => setCatQuestions(v)} 
                  min={5} 
                  max={25} 
                  step={1} 
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="text-base font-bold">Time Limit</Label>
                  <span className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-full text-sm">
                    {catTime} Minutes
                  </span>
                </div>
                <Slider 
                  value={[catTime]} 
                  onValueChange={([v]) => setCatTime(v)} 
                  min={1} 
                  max={15} 
                  step={1} 
                />
              </div>
            </CardContent>
            <CardFooter className="pt-6">
              <Button 
                disabled={!selectedCategory}
                onClick={handleStartCategoryTest}
                className="w-full h-14 rounded-2xl text-lg font-bold bg-primary hover:bg-primary/90"
              >
                Start Category Test <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </CardFooter>
          </Card>

          {/* Mini Random Test */}
          <Card className="flex flex-col border-2 shadow-xl hover:border-secondary/50 transition-all bg-card">
            <CardHeader>
              <div className="p-3 bg-secondary/10 w-fit rounded-2xl mb-4">
                <Zap className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="text-2xl font-headline">Mini Random Test</CardTitle>
              <CardDescription>A quick, randomized mix of questions from all modules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 flex-1">
              <div className="p-4 bg-muted/30 rounded-2xl text-sm text-muted-foreground">
                <div className="flex items-center gap-2 mb-2 font-bold text-foreground">
                  <BookOpen className="w-4 h-4" /> All Categories Included
                </div>
                Questions will be randomly selected from the entire question bank to simulate a general exam section.
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="text-base font-bold">Questions</Label>
                  <span className="bg-secondary/10 text-secondary font-bold px-3 py-1 rounded-full text-sm">
                    {miniQuestions} Questions
                  </span>
                </div>
                <Slider 
                  value={[miniQuestions]} 
                  onValueChange={([v]) => setMiniQuestions(v)} 
                  min={5} 
                  max={25} 
                  step={1} 
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className="text-base font-bold">Time Limit</Label>
                  <span className="bg-secondary/10 text-secondary font-bold px-3 py-1 rounded-full text-sm">
                    {miniTime} Minutes
                  </span>
                </div>
                <Slider 
                  value={[miniTime]} 
                  onValueChange={([v]) => setMiniTime(v)} 
                  min={1} 
                  max={15} 
                  step={1} 
                />
              </div>
            </CardContent>
            <CardFooter className="pt-6">
              <Button 
                onClick={handleStartMiniTest}
                className="w-full h-14 rounded-2xl text-lg font-bold bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                Start Mini Test <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
