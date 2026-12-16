import { Question } from '../types/game';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];

export const QUESTIONS_BY_WALLPAPER: Record<string, Question[]> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    if (!acc[q.wallpaperId]) acc[q.wallpaperId] = [];
    acc[q.wallpaperId].push(q);
    return acc;
  },
  {} as Record<string, Question[]>
);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.questionId, q])
);
