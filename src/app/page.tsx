"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, Clock, BookCheck, Zap, ArrowRight, Target, Award, Moon, Sun, UserCircle } from 'lucide-react';

export default function LandingPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-headline font-bold tracking-tight text-primary">HazCert Pro</span>
          </div>

          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsDark(!isDark)}
              className="rounded-full"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="ghost" className="hidden sm:flex items-center gap-2 font-bold">
              <UserCircle className="w-5 h-5" />
              Login
            </Button>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <UserCircle className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-16 text-center max-w-5xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4" />
          The Ultimate NEBOSH Simulator
        </div>
        
        <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight text-foreground">
          Master Your Health & Safety <span className="text-primary italic">Certification</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Prepare for the NEBOSH General Certificate with 40-question mock exams, AI-driven study insights, and realistic timed sessions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-4">
          <Link href="/exam?mode=timed" className="flex-1">
            <Button size="lg" className="w-full h-14 rounded-2xl font-bold text-lg bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
              Start Mock Exam <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/practice" className="flex-1">
            <Button size="lg" variant="outline" className="w-full h-14 rounded-2xl font-bold text-lg border-2 hover:bg-white dark:hover:bg-muted shadow-lg">
              Practice Mode
            </Button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 w-full pt-16">
          <Card className="border-none shadow-md bg-card hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold">60-Min Sessions</h3>
              <p className="text-muted-foreground">Realistic exam timing to build your speed and confidence under pressure.</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-secondary/10 rounded-2xl">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-headline font-bold">Smart Question Bank</h3>
              <p className="text-muted-foreground">Dynamic 40-question sets ensuring balanced coverage of all NEBOSH categories.</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card hover:shadow-xl transition-all duration-300">
            <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold">AI Feedback</h3>
              <p className="text-muted-foreground">Personalized study recommendations to focus on your weakest safety topics.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t mt-auto bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
              <ShieldCheck className="text-white w-4 h-4" />
            </div>
            <span className="font-headline font-bold text-primary">HazCert Pro</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 HazCert Pro - Professional Health & Safety Study Tool</p>
        </div>
      </footer>
    </div>
  );
}
