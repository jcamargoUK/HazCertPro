# **App Name**: HazCert Pro

## Core Features:

- Exam Session Management: Dynamically generates unique 40-question mock exams from the question bank, ensuring random selection, varied categories, and optionally avoiding repetition across sessions.
- Interactive Question Interface: Presents one question at a time with multiple choice options, allows answer selection, navigation between questions, and marking questions for review.
- Timed Exam Mechanism: Implements a 60-minute countdown timer with visual indicators for remaining time (red under 10 mins), automatically submitting the exam upon time expiration.
- Scoring & Feedback System: Provides instant scores upon completion, highlights correct/incorrect answers, displays explanations for answers, and allows retaking exams with new questions.
- Question Bank Management: Stores and retrieves a comprehensive question bank (120-150 questions minimum) via Firestore, including questions, options, correct answers, explanations, and categories.
- Progress Persistence: Saves exam progress to local storage, allowing users to resume an interrupted exam session without losing their work.
- AI Study Recommendations: A generative AI tool that, after an exam, analyzes user performance based on question categories and provides tailored recommendations for areas to focus on for future study.

## Style Guidelines:

- Primary action color: A deep, balanced green (#33996B) to evoke safety, professionalism, and clarity for main buttons and highlights.
- Background color: A very subtle, calming off-white with a hint of green (#F0F6F3) for a clean, non-distracting study environment.
- Accent color: A vibrant cyan-green (#14CCDB) to draw attention to important feedback, warnings (e.g., low timer), and secondary interactive elements.
- Headlines and prominent text: 'Space Grotesk' (sans-serif) for a modern, clear, and slightly technical feel. Body text and longer descriptions: 'Inter' (sans-serif) for high readability and neutrality.
- Utilize clear, minimalist line icons for navigation (e.g., arrows for next/previous), progress indicators, and interactive elements, ensuring immediate understanding.
- A responsive single-column layout centered on questions, featuring a persistent header for the timer and progress bar, and a distinct footer for navigation and action buttons. Ample whitespace for reduced cognitive load.
- Subtle and quick transitions for changing questions or submitting answers, with simple loading indicators to ensure a smooth and responsive user experience.