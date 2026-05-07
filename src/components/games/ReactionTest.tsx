import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Zap, Timer } from 'lucide-react';

type GameState = 'waiting' | 'ready' | 'result' | 'fast';

export default function ReactionTest() {
  const [state, setState] = useState<GameState>('waiting');
  const [time, setTime] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const startWaiting = () => {
    setState('waiting');
    const delay = Math.random() * 3000 + 2000;
    timerRef.current = setTimeout(() => {
      setState('ready');
      startTimeRef.current = Date.now();
    }, delay);
  };

  const handleClick = () => {
    if (state === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState('fast');
    } else if (state === 'ready') {
      const reactionTime = Date.now() - startTimeRef.current;
      setTime(reactionTime);
      setHistory(h => [reactionTime, ...h].slice(0, 5));
      setState('result');
    } else {
      startWaiting();
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-blue-500 mb-2">Reaksiya Tezligi</h2>
        <p className="text-gray-500 font-display">Rangi o'zgarganda tezda bosing!</p>
      </div>

      <div 
        onClick={handleClick}
        className={`w-full max-w-2xl h-[400px] rounded-[3rem] cursor-pointer flex flex-col items-center justify-center text-center p-12 transition-all duration-75 shadow-2xl ${
          state === 'waiting' ? 'bg-primary' : 
          state === 'ready' ? 'bg-secondary' : 
          state === 'result' ? 'bg-blue-500' : 'bg-red-500'
        }`}
      >
        <div className="text-white space-y-4">
          {state === 'waiting' && (
            <>
              <Timer size={100} className="mx-auto animate-pulse" />
              <h3 className="text-5xl font-funny">Kuting...</h3>
              <p className="text-xl opacity-80">Yashil bo'lishini poying</p>
            </>
          )}
          {state === 'ready' && (
            <>
              <Zap size={120} className="mx-auto animate-bounce" />
              <h3 className="text-7xl font-funny">BOSING!</h3>
            </>
          )}
          {state === 'result' && (
            <>
              <h3 className="text-8xl font-funny">{time} ms</h3>
              <p className="text-2xl font-display opacity-80">Yana o'ynash uchun bosing</p>
            </>
          )}
          {state === 'fast' && (
            <>
              <h3 className="text-5xl font-funny">Juda tez!</h3>
              <p className="text-2xl font-display opacity-80">Avvalroq bosib yubordingiz. Qayta urinish uchun bosing.</p>
            </>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-xl">
           <h3 className="text-xl font-funny text-gray-400 mb-4 uppercase tracking-widest">Oxirgi natijalar</h3>
           <div className="space-y-2">
             {history.map((h, i) => (
               <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                 <span className="font-display font-bold text-gray-500">#{history.length - i}</span>
                 <span className="text-2xl font-funny text-blue-500">{h} ms</span>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}
