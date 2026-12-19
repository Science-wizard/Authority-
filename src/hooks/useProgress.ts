import { useCallback, useEffect, useState } from 'react';

export interface ProgressState {
  completed: string[];
  bookmarks: string[];
  quiz: Record<string, boolean>; // chapterId -> correct
  recent: string[];
  labVisits: string[];
  streak: string[]; // ISO dates visited
}
const KEY = 'authority-progress-v1';
const empty: ProgressState = { completed: [], bookmarks: [], quiz: {}, recent: [], labVisits: [], streak: [] };

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch { return empty; }
}
function today() { return new Date().toISOString().slice(0, 10); }

export function useProgress() {
  const [state, setState] = useState<ProgressState>(load);
  useEffect(() => {
    setState((s) => {
      const t = today();
      if (s.streak.includes(t)) return s;
      const next = { ...s, streak: [...s.streak, t] };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);
  const save = useCallback((next: ProgressState) => {
    setState(next); localStorage.setItem(KEY, JSON.stringify(next));
  }, []);
  const toggleComplete = (id: string) => save({ ...state, completed: state.completed.includes(id) ? state.completed.filter((x) => x !== id) : [...state.completed, id] });
  const toggleBookmark = (id: string) => save({ ...state, bookmarks: state.bookmarks.includes(id) ? state.bookmarks.filter((x) => x !== id) : [...state.bookmarks, id] });
  const visitChapter = (id: string) => {
    if (state.recent[0] === id) return;
    save({ ...state, recent: [id, ...state.recent.filter((x) => x !== id)].slice(0, 6) });
  };
  const recordQuiz = (id: string, correct: boolean) => save({ ...state, quiz: { ...state.quiz, [id]: correct } });
  const visitLab = (id: string) => { if (!state.labVisits.includes(id)) save({ ...state, labVisits: [...state.labVisits, id] }); };
  const reset = () => save({ ...empty, streak: [today()] });
  return { state, toggleComplete, toggleBookmark, visitChapter, recordQuiz, visitLab, reset };
}
export type ProgressApi = ReturnType<typeof useProgress>;
