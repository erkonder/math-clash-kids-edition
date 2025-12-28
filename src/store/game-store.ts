import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface UserState {
  id: string;
  name: string;
}
interface GameState {
  language: string;
  user: UserState | null;
  difficulty: 'slow' | 'medium' | 'fast';
  level: number;
  score: number;
  highScore: number;
  setLanguage: (lang: string) => void;
  setUser: (user: UserState | null) => void;
  setDifficulty: (diff: 'slow' | 'medium' | 'fast') => void;
  incrementLevel: () => void;
  addScore: (points: number) => void;
  resetGame: () => void;
  logout: () => void;
}
export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      language: 'en',
      user: null,
      difficulty: 'medium',
      level: 1,
      score: 0,
      highScore: 0,
      setLanguage: (language) => set({ language }),
      setUser: (user) => set({ user }),
      setDifficulty: (difficulty) => set({ difficulty }),
      incrementLevel: () => set((state) => ({ level: state.level + 1 })),
      addScore: (points) => set((state) => {
        const newScore = state.score + points;
        return {
          score: newScore,
          highScore: Math.max(state.highScore, newScore)
        };
      }),
      resetGame: () => set({ level: 1, score: 0 }),
      logout: () => set({ user: null, level: 1, score: 0 }),
    }),
    {
      name: 'math-clash-storage',
    }
  )
);