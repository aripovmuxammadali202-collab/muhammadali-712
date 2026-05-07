import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function ShapeMaster() {
  const [shapes, setShapes] = useState<string[]>([]);
  const [target, setTarget] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);

  const shapeOptions = ['🍎', '🍌', '🍉', '🥥', '🥭', '🍍', '🍒', '🍇'];

  const initTurn = () => {
    const nextTarget = shapeOptions[Math.floor(Math.random() * shapeOptions.length)];
    const options = [...shapeOptions].sort(() => Math.random() - 0.5);
    setTarget(nextTarget);
    setShapes(options);
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft]);

  const handleChoice = (shape: string) => {
    if (!isActive) return;
    if (shape === target) {
      setScore(s => s + 1);
    } else {
      setScore(s => Math.max(0, s - 1));
    }
    initTurn();
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsActive(true);
    initTurn();
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10 w-full">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-emerald-500 mb-2">Meva Topish</h2>
        <p className="text-gray-500 font-display">Tepadagi mevani pastdagilar orasidan toping!</p>
      </div>

      <div className="flex gap-8 bg-white p-6 rounded-3xl shadow-lg">
        <span className="text-2xl font-funny text-emerald-500">Vaqt: {timeLeft}s</span>
        <span className="text-2xl font-funny text-yellow-500">Ball: {score}</span>
      </div>

      {!isActive && timeLeft === 30 ? (
        <button onClick={startGame} className="btn-bouncy bg-emerald-500 text-white text-2xl px-12">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-emerald-500">
          <h3 className="text-3xl font-funny mb-4">Natijangiz!</h3>
          <p className="text-7xl font-funny text-emerald-500 mb-6">{score}</p>
          <button onClick={startGame} className="btn-bouncy bg-emerald-500 text-white">Yana o'yin</button>
        </div>
      ) : (
        <div className="w-full max-w-md space-y-12">
           <div className="bg-white p-10 rounded-[3rem] shadow-2xl text-center border-b-8 border-emerald-100">
             <motion.span 
               key={target}
               initial={{ scale: 0.5, rotate: -20 }}
               animate={{ scale: 1, rotate: 0 }}
               className="text-9xl block"
             >
               {target}
             </motion.span>
           </div>

           <div className="grid grid-cols-4 gap-4">
             {shapes.map((s, i) => (
               <motion.button
                 key={i}
                 whileHover={{ scale: 1.1, rotate: 5 }}
                 whileTap={{ scale: 0.9 }}
                 onClick={() => handleChoice(s)}
                 className="aspect-square bg-white rounded-2xl text-4xl shadow-lg flex items-center justify-center border-4 border-transparent hover:border-emerald-300 transition-all"
               >
                 {s}
               </motion.button>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
