import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Trophy } from 'lucide-react';

export default function SequenceMemory() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showGameOver, setShowGameOver] = useState(false);

  const startNewLevel = (currentSequence: number[]) => {
    const nextValue = Math.floor(Math.random() * 4);
    const newSequence = [...currentSequence, nextValue];
    setSequence(newSequence);
    setUserSequence([]);
    playSequence(newSequence);
  };

  const playSequence = async (seq: number[]) => {
    setIsPlaying(true);
    for (let i = 0; i < seq.length; i++) {
      await new Promise(r => setTimeout(r, 400));
      setActiveButton(seq[i]);
      await new Promise(r => setTimeout(r, 600));
      setActiveButton(null);
    }
    setIsPlaying(false);
  };

  const handleButtonClick = (idx: number) => {
    if (isPlaying || showGameOver) return;

    const newUserSequence = [...userSequence, idx];
    setUserSequence(newUserSequence);

    // Check if correct
    if (idx !== sequence[newUserSequence.length - 1]) {
      setShowGameOver(true);
      return;
    }

    // Check if level finished
    if (newUserSequence.length === sequence.length) {
      setScore(s => s + 1);
      setTimeout(() => startNewLevel(sequence), 1000);
    }
  };

  const startGame = () => {
    setScore(0);
    setShowGameOver(false);
    startNewLevel([]);
  };

  const colors = [
    'bg-primary border-primary/20',
    'bg-secondary border-secondary/20',
    'bg-yellow-400 border-yellow-500/20',
    'bg-blue-500 border-blue-600/20'
  ];

  const highlights = [
    'shadow-[0_0_40px_rgba(255,107,107,0.8)]',
    'shadow-[0_0_40px_rgba(78,205,196,0.8)]',
    'shadow-[0_0_40px_rgba(255,230,109,0.8)]',
    'shadow-[0_0_40px_rgba(69,183,209,0.8)]'
  ];

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-blue-600 mb-2">Sim-Sim Aytdi</h2>
        <p className="text-gray-500 font-display">Ketma-ketlikni eslab qoling!</p>
      </div>

      <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-3xl shadow-xl border-b-4 border-blue-100">
        <div className="flex items-center gap-2">
           <Brain className="text-blue-500" />
           <span className="text-2xl font-funny text-blue-500">Bosqich: {score + 1}</span>
        </div>
      </div>

      {!sequence.length && !showGameOver ? (
        <button onClick={startGame} className="btn-bouncy bg-blue-500 text-white text-2xl px-12">
          Boshlash!
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleButtonClick(i)}
              className={`aspect-square rounded-3xl cursor-pointer transition-all border-8 shadow-xl ${
                colors[i]
              } ${activeButton === i ? `${highlights[i]} scale-105 brightness-125` : 'brightness-90 opacity-60'}`}
            >
              <div className="w-full h-full bg-white/10 rounded-[1.5rem]" />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showGameOver && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
             <div className="bg-white rounded-[3rem] p-12 text-center max-w-md w-full shadow-2xl">
               <Trophy className="text-yellow-500 mx-auto mb-6" size={80} />
               <h3 className="text-4xl font-funny text-gray-800 mb-2">O'yin tugadi!</h3>
               <p className="text-xl font-display text-gray-500 mb-8">Siz {score} ta ketma-ketlikni to'g'ri topdingiz.</p>
               <button 
                 onClick={startGame}
                 className="w-full btn-bouncy bg-blue-500 text-white text-xl"
               >
                 Yana o'ynash
               </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
