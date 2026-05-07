import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Star } from 'lucide-react';

export default function FastClicker() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isActive, setIsActive] = useState(false);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const moveTarget = () => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    const x = Math.random() * (width - 100) + 50;
    const y = Math.random() * (height - 100) + 50;
    setTargetPos({ x, y });
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft]);

  const handleTargetClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isActive) return;
    setScore(s => s + 1);
    moveTarget();
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setIsActive(true);
    moveTarget();
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10 w-full h-[700px]">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-red-500 mb-2">Merganlik Sinovi</h2>
        <p className="text-gray-500 font-display">Targetni tezda bosing! Ball: {score}</p>
      </div>

      {!isActive && timeLeft === 20 ? (
        <button onClick={startGame} className="btn-bouncy bg-red-500 text-white text-2xl px-12 z-10">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-red-500 z-10">
          <h3 className="text-3xl font-funny mb-4">Ajoyib natija!</h3>
          <p className="text-7xl font-funny text-red-500 mb-6">{score}</p>
          <button onClick={startGame} className="btn-bouncy bg-red-500 text-white">Yana bir bor</button>
        </div>
      ) : (
        <div 
          ref={containerRef}
          className="relative w-full flex-1 bg-white rounded-[3rem] shadow-inner border-4 border-dashed border-red-100 overflow-hidden cursor-crosshair"
        >
          <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-500 px-6 py-2 rounded-full text-white shadow-lg">
            <span className="text-2xl font-funny">{timeLeft}s</span>
          </div>

          <motion.div
            animate={{ x: targetPos.x, y: targetPos.y }}
            transition={{ type: 'spring', damping: 15 }}
            onClick={handleTargetClick}
            className="absolute -ml-8 -mt-8 w-16 h-16 bg-red-500 rounded-full flex items-center justify-center cursor-pointer shadow-xl border-4 border-white"
          >
            <Target className="text-white" size={32} />
            <motion.div 
               animate={{ scale: [1, 1.2, 1] }}
               transition={{ repeat: Infinity, duration: 1 }}
               className="absolute inset-0 rounded-full border-2 border-red-300" 
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
