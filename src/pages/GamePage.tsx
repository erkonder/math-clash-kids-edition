import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/game-store';
import { GameCard } from '@/components/ui/game-card';
import { NeoButton } from '@/components/ui/neo-button';
import { generateProblem, type Problem } from '@/lib/math-engine';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Home, RotateCcw } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
export function GamePage() {
  const navigate = useNavigate();
  const level = useGameStore((s) => s.level);
  const score = useGameStore((s) => s.score);
  const highScore = useGameStore((s) => s.highScore);
  const incrementLevel = useGameStore((s) => s.incrementLevel);
  const addScore = useGameStore((s) => s.addScore);
  const resetGame = useGameStore((s) => s.resetGame);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [feedback, setFeedback] = useState<{ side: 'left' | 'right' | null; status: 'idle' | 'correct' | 'wrong' }>({ side: null, status: 'idle' });
  const [isGameOver, setIsGameOver] = useState(false);
  const nextProblem = useCallback(() => {
    setProblem(generateProblem(level));
    setFeedback({ side: null, status: 'idle' });
  }, [level]);
  useEffect(() => {
    nextProblem();
  }, [nextProblem]);
  const handleChoice = (side: 'left' | 'right') => {
    if (feedback.status !== 'idle' || !problem) return;
    if (problem.correct === side) {
      setFeedback({ side, status: 'correct' });
      addScore(10 * level);
      setTimeout(() => {
        incrementLevel();
      }, 600);
    } else {
      setFeedback({ side, status: 'wrong' });
      setTimeout(() => {
        setIsGameOver(true);
      }, 600);
    }
  };
  if (isGameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-red-50">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white border-8 border-black p-10 rounded-[3rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] text-center max-w-md w-full">
          <h2 className="text-6xl font-black mb-4 uppercase">Oh No!</h2>
          <div className="flex justify-center mb-6">
            <div className="p-6 bg-yellow-400 border-4 border-black rounded-full">
               <Trophy className="w-16 h-16" />
            </div>
          </div>
          <div className="space-y-2 mb-8">
            <p className="text-2xl font-bold">Final Score: {score}</p>
            <p className="text-lg font-bold text-muted-foreground">Level Reached: {level}</p>
          </div>
          <div className="flex flex-col gap-4">
            <NeoButton onClick={() => { setIsGameOver(false); resetGame(); }} className="h-16 text-2xl font-black bg-green-400">
              <RotateCcw className="mr-2" /> TRY AGAIN
            </NeoButton>
            <NeoButton onClick={() => navigate('/')} variant="ghost" className="h-16 text-xl font-bold border-2">
              <Home className="mr-2" /> EXIT
            </NeoButton>
          </div>
        </motion.div>
      </div>
    );
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 min-h-screen flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <p className="font-black text-2xl uppercase tracking-tighter">Level {level}</p>
          <Progress value={(level % 5) * 20 || 100} className="w-32 h-4 border-2 border-black bg-white" />
        </div>
        <div className="text-right">
          <p className="font-black text-3xl text-purple-600">{score}</p>
          <p className="text-xs font-bold uppercase opacity-50">Best: {highScore}</p>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center gap-12">
        <h3 className="text-3xl font-black uppercase text-center bg-yellow-300 border-4 border-black px-6 py-2 rounded-xl rotate-[-2deg]">Which is bigger?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          <AnimatePresence mode="wait">
            {problem && (
              <>
                <GameCard
                  key={`left-${level}`}
                  expression={problem.left.text}
                  onClick={() => handleChoice('left')}
                  status={feedback.side === 'left' ? feedback.status : 'idle'}
                  disabled={feedback.status !== 'idle'}
                />
                <GameCard
                  key={`right-${level}`}
                  expression={problem.right.text}
                  onClick={() => handleChoice('right')}
                  status={feedback.side === 'right' ? feedback.status : 'idle'}
                  disabled={feedback.status !== 'idle'}
                />
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}