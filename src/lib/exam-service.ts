import questionsData from './questions.json';
import { Question, ExamSession, Difficulty } from './types';

const STORAGE_KEY = 'hazcert_pro_session';

export function getQuestions(): Question[] {
  return (questionsData.questions as any) as Question[];
}

export function generateExamSession(config: {
  count: number;
  isTimed: boolean;
  durationMinutes: number;
  difficulty?: Difficulty;
  category?: string;
}): ExamSession {
  const allQuestions = getQuestions();
  let filtered = [...allQuestions];

  if (config.category) {
    filtered = filtered.filter(q => q.category === config.category);
  }

  if (config.difficulty) {
    filtered = filtered.filter(q => q.difficulty === config.difficulty);
  }

  // If we don't have enough specific questions, fall back to all but inform the logic
  if (filtered.length < config.count) {
    // We could potentially log this or handle it, but for now we just take what we have
    // or fallback if absolutely empty
    if (filtered.length === 0) filtered = [...allQuestions];
  }

  const shuffled = filtered.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, Math.min(config.count, shuffled.length));

  return {
    id: crypto.randomUUID(),
    startTime: Date.now(),
    durationSeconds: config.durationMinutes * 60,
    isTimed: config.isTimed,
    questions: selected,
    answers: {},
    markedForReview: [],
    isSubmitted: false,
  };
}

export function saveSession(session: ExamSession) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }
}

export function loadSession(): ExamSession | null {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  }
  return null;
}

export function clearSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function calculateScore(session: ExamSession) {
  let correct = 0;
  session.questions.forEach(q => {
    if (session.answers[q.id] === q.correctAnswerId) {
      correct++;
    }
  });
  return {
    total: session.questions.length,
    correct,
    percentage: session.questions.length > 0 ? Math.round((correct / session.questions.length) * 100) : 0,
  };
}
