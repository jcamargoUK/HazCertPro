"use client";

import React from 'react';
import { Question } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  selectedAnswerId?: string;
  onSelect: (answerId: string) => void;
  isReviewMode?: boolean;
}

export function QuestionCard({ question, selectedAnswerId, onSelect, isReviewMode }: QuestionCardProps) {
  return (
    <div className="w-full space-y-6">
      <div className="flex justify-between items-start gap-4">
        <Badge variant="outline" className="text-muted-foreground bg-muted/50 border-none px-3 py-1">
          {question.category}
        </Badge>
        <Badge className={cn(
          "capitalize",
          question.difficulty === 'easy' ? "bg-green-100 text-green-700 hover:bg-green-100" :
          question.difficulty === 'medium' ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100" :
          "bg-red-100 text-red-700 hover:bg-red-100"
        )}>
          {question.difficulty}
        </Badge>
      </div>

      <h2 className="text-xl md:text-2xl font-headline font-semibold leading-tight text-foreground">
        {question.question}
      </h2>

      <RadioGroup
        value={selectedAnswerId}
        onValueChange={onSelect}
        className="grid gap-4"
        disabled={isReviewMode}
      >
        {question.options.map((option, index) => {
          const isCorrect = option.id === question.correctAnswerId;
          const isSelected = option.id === selectedAnswerId;
          
          let optionStyles = "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer hover:border-primary/50 bg-white dark:bg-card shadow-sm";
          
          if (isSelected) {
            optionStyles = cn(optionStyles, "border-primary bg-primary/5 shadow-md");
          }

          if (isReviewMode) {
            if (isCorrect) {
              optionStyles = cn(optionStyles, "border-green-500 bg-green-50 dark:bg-green-950/20");
            } else if (isSelected) {
              optionStyles = cn(optionStyles, "border-destructive bg-destructive/5");
            }
          }

          return (
            <div key={option.id}>
              <Label
                className={optionStyles}
              >
                <RadioGroupItem value={option.id} id={option.id} className="sr-only" />
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-bold shrink-0",
                  isSelected ? "bg-primary border-primary text-white" : "border-muted text-muted-foreground"
                )}>
                  {/* Map index to A, B, C, D for consistent visual labels regardless of ID shuffle */}
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="text-base font-medium leading-normal">{option.text}</span>
              </Label>
            </div>
          );
        })}
      </RadioGroup>

      {isReviewMode && (
        <Card className="bg-primary/5 border-primary/20 mt-8 overflow-hidden">
          <CardHeader className="bg-primary/10 py-3">
            <CardTitle className="text-sm font-headline uppercase tracking-wider text-primary">Explanation</CardTitle>
          </CardHeader>
          <CardContent className="p-4 text-muted-foreground leading-relaxed">
            {question.explanation}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
