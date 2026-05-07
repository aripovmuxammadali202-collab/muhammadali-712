import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, RefreshCw } from 'lucide-react';

const COLORS = [
  { name: 'Qizil', value: '#FF6B6B' },
  { name: 'Yashil', value: '#4ECDC4' },
  { name: 'Ko\'k', value: '#45B7D1' },
  { name: 'Sariq', value: '#FFE66D' },
  { name: 'Pushti', value: '#FF8EBB' }
];

export default function ColorMatch() {
  const [target, setTarget] = useState({ text: '', color: '' });
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isActive, setIsActive] = useState(false);

  const generateTarget = useCallback(() => {
    const textIdx = Math.floor(Math.random() * COLORS.length);
    const colorIdx = Math.floor(Math.random() * COLORS.length);
    setTarget({
      text: COLORS[textIdx].name,
      color: COLORS[colorIdx].value
    });
  }, []);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft]);

  const handleChoice = (colorValue: string) => {
    if (!isActive) return;
    if (colorValue === target.color) {
      setScore(s => s + 5);
    } else {
      setScore(s => Math.max(0, s - 2));
    }
    generateTarget();
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setIsActive(true);
    generateTarget();
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10 w-full">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-purple-500 mb-2">Ranglar Sirlari</h2>
        <p className="text-gray-500 font-display">So'zga emas, so'zning RANGIGA qarang!</p>
      </div>

      <div className="flex gap-8 items-center bg-white p-6 rounded-3xl shadow-xl">
        <div className="text-3xl font-funny text-purple-500">Vaqt: {timeLeft}s</div>
        <div className="text-3xl font-funny text-yellow-500">Ball: {score}</div>
      </div>

      {!isActive && timeLeft === 20 ? (
        <button onClick={startGame} className="btn-bouncy bg-purple-500 text-white text-2xl px-12">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-purple-500">
          <h3 className="text-3xl font-funny mb-4">O'yin tugadi!</h3>
          <p className="text-7xl font-funny text-purple-500 mb-6">{score}</p>
          <button onClick={startGame} className="btn-bouncy bg-purple-500 text-white">Qayta o'ynash</button>
        </div>
      ) : (
        <div className="w-full max-w-md space-y-12">
          <div className="bg-white p-16 rounded-[3rem] shadow-2xl text-center">
            <motion.h2 
              key={target.text + target.color}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-7xl font-funny"
              style={{ color: target.color }}
            >
              {target.text}
            </motion.h2>
          </div>

          <div className="grid grid-cols-5 gap-3">
            {COLORS.map((color, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleChoice(color.value)}
                className="aspect-square rounded-2xl shadow-lg border-4 border-white"
                style={{ backgroundColor: color.value }}
              />
            ))}
          </div>
          
          <p className="text-center font-display text-gray-400 font-bold uppercase tracking-widest">
            Tepadagi so'z qaysi rangda yozilgan?
          </p>
        </div>
      )}
    </div>
  );
}
