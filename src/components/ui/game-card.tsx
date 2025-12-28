import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface GameCardProps {
  expression: string;
  onClick: () => void;
  status?: 'idle' | 'correct' | 'wrong';
  disabled?: boolean;
}
export function GameCard({ expression, onClick, status = 'idle', disabled }: GameCardProps) {
  const getStatusClasses = () => {
    if (status === 'correct') return 'bg-green-400 border-green-600';
    if (status === 'wrong') return 'bg-red-400 border-red-600';
    return 'bg-white border-black';
  };
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05, y: -5 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      animate={status === 'wrong' ? { x: [-10, 10, -10, 10, 0] } : {}}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full aspect-square md:aspect-video flex items-center justify-center p-8 rounded-[2rem] border-4 text-4xl md:text-6xl font-bold shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer disabled:cursor-default",
        getStatusClasses()
      )}
    >
      <span className="select-none">{expression}</span>
    </motion.button>
  );
}