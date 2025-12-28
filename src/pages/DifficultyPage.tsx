import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/game-store';
import { NeoButton } from '@/components/ui/neo-button';
import { Rocket, Turtle, Zap } from 'lucide-react';
const DIFFICULTIES = [
  { id: 'slow', label: 'Slow', icon: Turtle, color: 'bg-emerald-400', desc: 'Chill & learn' },
  { id: 'medium', label: 'Medium', icon: Zap, color: 'bg-yellow-400', desc: 'Perfect balance' },
  { id: 'fast', label: 'Fast', icon: Rocket, color: 'bg-red-400', desc: 'Math speedrun!' },
] as const;
export function DifficultyPage() {
  const navigate = useNavigate();
  const setDifficulty = useGameStore((s) => s.setDifficulty);
  const resetGame = useGameStore((s) => s.resetGame);
  const handleSelect = (id: 'slow' | 'medium' | 'fast') => {
    setDifficulty(id);
    resetGame();
    navigate('/game');
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-5xl font-black uppercase mb-12 text-center tracking-tighter">Choose Speed</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
          {DIFFICULTIES.map((diff) => (
            <NeoButton
              key={diff.id}
              onClick={() => handleSelect(diff.id)}
              activeColor={diff.color}
              className="h-64 flex flex-col items-center justify-center gap-4 text-center"
            >
              <div className="p-6 bg-white border-4 border-black rounded-3xl">
                <diff.icon className="w-16 h-16" />
              </div>
              <div>
                <span className="block text-2xl font-black uppercase">{diff.label}</span>
                <span className="block text-sm font-bold opacity-70">{diff.desc}</span>
              </div>
            </NeoButton>
          ))}
        </div>
      </div>
    </div>
  );
}