/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import TypingTest from './components/TypingTest';
import MemoryMatch from './components/games/MemoryMatch';
import MathQuiz from './components/games/MathQuiz';
import WordScramble from './components/games/WordScramble';
import ReactionTest from './components/games/ReactionTest';
import FastClicker from './components/games/FastClicker';
import ColorMatch from './components/games/ColorMatch';
import SequenceMemory from './components/games/SequenceMemory';
import BubblePop from './components/games/BubblePop';
import WhackAMole from './components/games/WhackAMole';
import TicTacToe from './components/games/TicTacToe';
import ShapeMaster from './components/games/ShapeMaster';
import { Trophy, Star, ChevronLeft } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [user, setUser] = useState<any>(null); // To be synced with Firebase later

  const handleLogin = () => {
    // This will trigger the actual Google Sign-In once Firebase is configured
    console.log('Login initiated');
    // For now, mock a user
    setUser({
      displayName: 'Sardorbek',
      photoURL: null
    });
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return <Dashboard onSelectGame={setActivePage} />;
      case 'monkeytype':
        return (
          <div className="py-8">
            <button 
              onClick={() => setActivePage('home')}
              className="mb-8 flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-display font-medium ml-4 lg:ml-20"
            >
              <ChevronLeft size={20} />
              Bosh sahifa
            </button>
            <TypingTest />
          </div>
        );
      case 'memory-match':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <MemoryMatch />
          </div>
        );
      case 'math-quiz':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <MathQuiz />
          </div>
        );
      case 'word-scramble':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <WordScramble />
          </div>
        );
      case 'reaction-test':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <ReactionTest />
          </div>
        );
      case 'fast-clicker':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <FastClicker />
          </div>
        );
      case 'color-match':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <ColorMatch />
          </div>
        );
      case 'bubble-pop':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <BubblePop />
          </div>
        );
      case 'whack-a-mole':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <WhackAMole />
          </div>
        );
      case 'tic-tac-toe':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <TicTacToe />
          </div>
        );
      case 'shape-master':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <ShapeMaster />
          </div>
        );
      case 'keyboard-hero':
      case 'sim-sim':
        return (
          <div className="py-8">
            <button onClick={() => setActivePage('home')} className="back-btn"><ChevronLeft size={20} /> Orqaga</button>
            <SequenceMemory />
          </div>
        );
      case 'leaderboard':
        return <Leaderboard onBack={() => setActivePage('home')} />;
      case 'profile':
        return <Profile onBack={() => setActivePage('home')} />;
      default:
        return <Dashboard onSelectGame={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-kids-bg relative overflow-x-hidden">
      {/* Playful Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-20 -left-20 w-80 h-80 bg-primary rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary rounded-full blur-[150px]" />
        <div className="absolute -bottom-20 left-1/4 w-72 h-72 bg-yellow-300 rounded-full blur-[100px]" />
        
        {/* Decorative child-themed icons floating in background */}
        <div className="absolute top-[10%] left-[15%] text-6xl rotate-12 opacity-30">🎨</div>
        <div className="absolute top-[40%] left-[5%] text-6xl -rotate-12 opacity-30">🧸</div>
        <div className="absolute bottom-[20%] left-[10%] text-6xl rotate-45 opacity-30">🚀</div>
        <div className="absolute top-[15%] right-[10%] text-6xl -rotate-45 opacity-30">🍦</div>
        <div className="absolute bottom-[30%] right-[15%] text-6xl rotate-12 opacity-30">🦁</div>
        <div className="absolute top-[60%] right-[5%] text-6xl -rotate-12 opacity-30">🪁</div>
      </div>

      <Navbar 
        user={user} 
        onLogin={handleLogin} 
        onNavigate={setActivePage} 
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-12 px-6 border-t-2 border-primary/10 text-center">
        <div className="flex justify-center gap-2 mb-4">
           <Star className="text-yellow-400 fill-yellow-400" size={20} />
           <Star className="text-primary fill-primary" size={24} />
           <Star className="text-secondary fill-secondary" size={20} />
        </div>
        <p className="font-display text-gray-400">
          © 2026 TypingKids. Bolalar uchun eng qiziqarli o'yinlar maydoni.
        </p>
      </footer>
    </div>
  );
}

function Leaderboard({ onBack }: { onBack: () => void }) {
  const scores = [
    { name: 'Azamat', wpm: 72, acc: 98, rank: 1 },
    { name: 'Malika', wpm: 68, acc: 99, rank: 2 },
    { name: 'Diyor', wpm: 64, acc: 95, rank: 3 },
    { name: 'Sevinch', wpm: 58, acc: 97, rank: 4 },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-funny text-primary">Eng Zo'rlar!</h2>
          <Trophy className="text-yellow-500" size={48} />
        </div>
        
        <div className="space-y-4">
          {scores.map((score) => (
            <div key={score.rank} className="flex items-center justify-between p-6 bg-kids-bg rounded-2xl hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-6">
                <span className="text-2xl font-funny text-gray-400 w-8">{score.rank}</span>
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center">
                  <span className="text-xl">👶</span>
                </div>
                <span className="text-xl font-display font-bold">{score.name}</span>
              </div>
              <div className="flex gap-8 text-right">
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">WPM</p>
                  <p className="text-2xl font-display text-secondary">{score.wpm}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-gray-400">Acc</p>
                  <p className="text-2xl font-display text-primary">{score.acc}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onBack}
          className="mt-10 w-full btn-bouncy bg-secondary text-white"
        >
          Yana o'ynash
        </button>
      </div>
    </div>
  );
}

function Profile({ onBack }: { onBack: () => void }) {
  const history = JSON.parse(localStorage.getItem('typing_history') || '[]');
  const bestWpm = history.length > 0 ? Math.max(...history.map((h: any) => h.wpm)) : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl">
        <div className="flex items-center gap-6 mb-10">
          <div className="w-20 h-20 rounded-3xl bg-secondary flex items-center justify-center shadow-lg transform rotate-3">
            <span className="text-4xl">🚀</span>
          </div>
          <div>
            <h2 className="text-4xl font-funny text-secondary">Mening Hisobim</h2>
            <p className="text-gray-400 font-display font-bold mt-1">Sizning yutuqlaringiz</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-10">
          <div className="bg-primary/10 p-6 rounded-3xl text-center">
            <p className="text-xs uppercase font-bold text-primary mb-2">Eng yaxshi natija</p>
            <p className="text-5xl font-funny text-primary">{bestWpm} WPM</p>
          </div>
          <div className="bg-secondary/10 p-6 rounded-3xl text-center">
            <p className="text-xs uppercase font-bold text-secondary mb-2">O'yinlar soni</p>
            <p className="text-5xl font-funny text-secondary">{history.length}</p>
          </div>
        </div>
        
        <h3 className="text-2xl font-funny text-gray-800 mb-6">Oxirgi natijalar</h3>
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {history.length > 0 ? history.map((item: any, idx: number) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-kids-bg rounded-2xl border-2 border-white shadow-sm">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
                <span className="text-lg font-display font-bold text-gray-700">{item.mode} soniyalik test</span>
              </div>
              <div className="flex gap-4">
                <span className="text-xl font-funny text-secondary">{item.wpm} WPM</span>
                <span className="text-xl font-funny text-primary">{item.accuracy}%</span>
              </div>
            </div>
          )) : (
            <div className="text-center py-10 opacity-50 grayscale">
              <span className="text-6xl block mb-4">📭</span>
              <p className="font-display font-bold">Hozirda natijalar yo'q</p>
            </div>
          )}
        </div>

        <button 
          onClick={onBack}
          className="mt-10 w-full btn-bouncy bg-primary text-white"
        >
          O'yinga qaytish
        </button>
      </div>
    </div>
  );
}
