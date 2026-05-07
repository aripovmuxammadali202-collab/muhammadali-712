import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Star, CheckCircle2, XCircle } from 'lucide-react';

export default function MathQuiz() {
  const [problem, setProblem] = useState({ a: 0, b: 0, op: '+', ans: 0 });
  const [options, setOptions] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const generateProblem = useCallback(() => {
    const ops = ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b;
    if (op === '+') {
      a = Math.floor(Math.random() * 20);
      b = Math.floor(Math.random() * 20);
    } else {
      a = Math.floor(Math.random() * 30) + 10;
      b = Math.floor(Math.random() * a);
    }
    const ans = op === '+' ? a + b : a - b;
    
    // Generate options
    const others = new Set<number>();
    while (others.size < 3) {
      const offset = Math.floor(Math.random() * 10) - 5;
      if (offset !== 0 && ans + offset >= 0) others.add(ans + offset);
    }
    const allOptions = [...Array.from(others), ans].sort(() => Math.random() - 0.5);
    
    setProblem({ a, b, op, ans });
    setOptions(allOptions);
    setFeedback(null);
  }, []);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft]);

  const handleAnswer = (ans: number) => {
    if (!isActive) return;
    if (ans === problem.ans) {
      setScore(s => s + 10);
      setFeedback('correct');
      setTimeout(generateProblem, 500);
    } else {
      setFeedback('wrong');
      setTimeout(generateProblem, 500);
    }
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsActive(true);
    generateProblem();
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-primary mb-2">Matematika Uztozi</h2>
        <p className="text-gray-500 font-display">Tog'ri javobni tanlang va ball to'plang!</p>
      </div>

      <div className="flex gap-8 items-center bg-white p-6 rounded-3xl shadow-xl border-b-8 border-primary/10">
        <div className="flex items-center gap-2">
          <Timer className="text-primary" />
          <span className="text-3xl font-funny text-primary">{timeLeft}s</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="text-yellow-500 fill-yellow-500" />
          <span className="text-3xl font-funny text-yellow-500">{score}</span>
        </div>
      </div>

      {!isActive && timeLeft === 30 ? (
        <button onClick={startGame} className="btn-bouncy bg-primary text-white text-2xl px-12">
          Boshlash!
        </button>
      ) : !isActive && timeLeft === 0 ? (
        <div className="text-center bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-primary">
          <h3 className="text-3xl font-funny mb-4">O'yin tugadi!</h3>
          <p className="text-6xl font-funny text-primary mb-6">{score}</p>
          <button onClick={startGame} className="btn-bouncy bg-primary text-white">Qayta o'ynash</button>
        </div>
      ) : (
        <div className="w-full max-w-md space-y-8">
          <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center relative overflow-hidden">
             <div className="text-7xl font-funny text-gray-800 tracking-widest">
               {problem.a} {problem.op === '+' ? '➕' : '➖'} {problem.b} 🟰 ❓
             </div>
             
             <AnimatePresence>
               {feedback && (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.5 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   className="absolute inset-0 flex items-center justify-center bg-white/80"
                 >
                   {feedback === 'correct' ? <CheckCircle2 size={100} className="text-secondary" /> : <XCircle size={100} className="text-primary" />}
                 </motion.div>
               )}
             </AnimatePresence>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {options.map((opt, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAnswer(opt)}
                className="p-8 bg-white border-4 border-primary/20 rounded-3xl text-4xl font-funny text-primary hover:border-primary transition-all shadow-lg"
              >
                {opt}
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
