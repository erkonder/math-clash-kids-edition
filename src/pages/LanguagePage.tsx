import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/store/game-store';
import { NeoButton } from '@/components/ui/neo-button';
import { Globe } from 'lucide-react';
const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸', color: 'bg-blue-400' },
  { code: 'es', label: 'Español', flag: '🇪🇸', color: 'bg-red-400' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', color: 'bg-indigo-400' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', color: 'bg-yellow-400' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹', color: 'bg-green-400' },
  { code: 'pt', label: 'Português', flag: '🇵🇹', color: 'bg-emerald-400' },
  { code: 'jp', label: '日本語', flag: '🇯🇵', color: 'bg-pink-400' },
  { code: 'cn', label: '中文', flag: '🇨🇳', color: 'bg-orange-400' },
];
export function LanguagePage() {
  const navigate = useNavigate();
  const setLanguage = useGameStore((s) => s.setLanguage);
  const handleSelect = (code: string) => {
    setLanguage(code);
    navigate('/auth');
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 min-h-screen flex flex-col items-center justify-center">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block p-4 bg-yellow-300 border-4 border-black rounded-2xl mb-4 rotate-3">
             <Globe className="w-12 h-12" />
          </div>
          <h1 className="text-5xl font-black uppercase tracking-tighter">Choose Language</h1>
          <p className="text-xl font-medium">Pick your favorite language to play!</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl">
          {LANGUAGES.map((lang) => (
            <NeoButton
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              activeColor={lang.color}
              className="h-32 text-xl flex flex-col gap-2 group"
            >
              <span className="text-4xl group-hover:scale-125 transition-transform">{lang.flag}</span>
              <span className="font-bold text-black">{lang.label}</span>
            </NeoButton>
          ))}
        </div>
      </div>
    </div>
  );
}