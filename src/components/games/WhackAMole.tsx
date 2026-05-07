import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhackAMole() {
  const [activeMole, setActiveMole] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);

  const spawnMole = () => {
    setActiveMole(Math.floor(Math.random() * 9));
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      const moleTimer = setInterval(spawnMole, 800);
      return () => {
        clearInterval(timer);
        clearInterval(moleTimer);
      };
    } else if (timeLeft === 0) {
      setIsActive(false);
      setActiveMole(null);
    }
  }, [isActive, timeLeft]);

  const whack = (idx: number) => {
    if (idx === activeMole) {
      setScore(s => s + 10);
      setActiveMole(null);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-amber-700 mb-2">Krotni Ur!</h2>
        <p className="text-gray-500 font-display">Teshikdan chiqqan krotni tezda bosing! Ball: {score}</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-lg flex gap-8">
         <span className="text-2xl font-funny text-amber-700">Vaqt: {timeLeft}s</span>
         <span className="text-2xl font-funny text-yellow-500">Ball: {score}</span>
      </div>

      {!isActive && timeLeft === 30 ? (
        <button onClick={() => setIsActive(true)} className="btn-bouncy bg-amber-700 text-white text-2xl px-12">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-amber-700">
          <h3 className="text-3xl font-funny mb-4">O'yin tugadi!</h3>
          <p className="text-7xl font-funny text-amber-700 mb-6">{score}</p>
          <button onClick={() => { setTimeLeft(30); setScore(0); setIsActive(true); }} className="btn-bouncy bg-amber-700 text-white">Qayta o'ynash</button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4 bg-green-500 p-8 rounded-[3rem] shadow-2xl border-b-[12px] border-green-600">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="relative w-24 h-24 bg-amber-900 rounded-full shadow-inner overflow-hidden border-4 border-green-400">
              <AnimatePresence>
                {activeMole === i && (
                  <motion.div
                    initial={{ y: 80 }}
                    animate={{ y: 0 }}
                    exit={{ y: 80 }}
                    onClick={() => whack(i)}
                    className="absolute inset-0 cursor-pointer flex flex-col items-center justify-end"
                  >
                    <div className="w-20 h-20 bg-amber-600 rounded-t-full relative">
                      <div className="absolute top-4 left-4 w-2 h-2 bg-black rounded-full" />
                      <div className="absolute top-4 right-4 w-2 h-2 bg-black rounded-full" />
                      <div className="absolute top-8 left-1/2 -ml-2 w-4 h-2 bg-pink-300 rounded-full" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
