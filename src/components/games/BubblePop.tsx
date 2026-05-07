import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export default function BubblePop() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const colors = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400', 'bg-pink-400'];

  const spawnBubble = () => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    const newBubble: Bubble = {
      id: Date.now() + Math.random(),
      x: Math.random() * (width - 100) + 50,
      y: Math.random() * (height - 100) + 50,
      size: Math.random() * 40 + 40,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setBubbles(prev => [...prev, newBubble]);
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      const spawner = setInterval(spawnBubble, 600);
      return () => {
        clearInterval(timer);
        clearInterval(spawner);
      };
    } else if (timeLeft === 0) {
      setIsActive(false);
      setBubbles([]);
    }
  }, [isActive, timeLeft]);

  const popBubble = (id: number) => {
    setScore(s => s + 1);
    setBubbles(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10 w-full h-[600px]">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-blue-400 mb-2">Pufakchalarni Yorish</h2>
        <p className="text-gray-500 font-display">Pufakchalar qochib ketmasidan ularni yoring! Ball: {score}</p>
      </div>

      {!isActive && timeLeft === 30 ? (
        <button onClick={() => setIsActive(true)} className="btn-bouncy bg-blue-400 text-white text-2xl px-12 z-10">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-blue-400 z-10">
          <h3 className="text-3xl font-funny mb-4">Ballaringiz:</h3>
          <p className="text-7xl font-funny text-blue-400 mb-6">{score}</p>
          <button onClick={() => { setTimeLeft(30); setScore(0); setIsActive(true); }} className="btn-bouncy bg-blue-400 text-white">Qayta o'ynash</button>
        </div>
      ) : (
        <div ref={containerRef} className="relative w-full flex-1 bg-white rounded-[3rem] shadow-inner border-4 border-dashed border-blue-100 overflow-hidden">
          <div className="absolute top-6 right-6 bg-blue-400 text-white px-6 py-2 rounded-full font-funny text-2xl">
            {timeLeft}s
          </div>
          <AnimatePresence>
            {bubbles.map(bubble => (
              <motion.div
                key={bubble.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                onClick={() => popBubble(bubble.id)}
                className={`absolute rounded-full cursor-pointer shadow-lg border-4 border-white/50 ${bubble.color}`}
                style={{
                  left: bubble.x,
                  top: bubble.y,
                  width: bubble.size,
                  height: bubble.size,
                  marginLeft: -bubble.size/2,
                  marginTop: -bubble.size/2
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
