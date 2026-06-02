export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctAnswerId: string;
  explanation: string;
  category: string;
  difficulty: Difficulty;
}

export interface ExamSession {
  id: string;
  startTime: number;
  durationSeconds: number;
  isTimed: boolean;
  questions: Question[];
  answers: Record<string, string>; // questionId -> optionId
  markedForReview: string[]; // questionId[]
  isSubmitted: boolean;
  completedTime?: number;
}
