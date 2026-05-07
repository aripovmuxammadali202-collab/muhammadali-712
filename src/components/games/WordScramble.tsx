import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, Star } from 'lucide-react';
import { ENGLISH_WORDS } from '../../utils/words';

export default function WordScramble() {
  const [word, setWord] = useState('');
  const [scrambled, setScrambled] = useState('');
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const initGame = () => {
    const randomWord = ENGLISH_WORDS[Math.floor(Math.random() * ENGLISH_WORDS.length)];
    const scrambledWord = randomWord.split('').sort(() => Math.random() - 0.5).join('');
    
    // Ensure it's actually scrambled
    if (scrambledWord === randomWord) {
      initGame();
      return;
    }
    
    setWord(randomWord);
    setScrambled(scrambledWord);
    setInput('');
    setIsCorrect(null);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase() === word.toLowerCase()) {
      setIsCorrect(true);
      setScore(s => s + 1);
      setTimeout(initGame, 1000);
    } else {
      setIsCorrect(false);
      setTimeout(() => setIsCorrect(null), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-yellow-500 mb-2">So'z Topishmoq</h2>
        <p className="text-gray-500 font-display">Harflarni tartibga soling va so'zni toping!</p>
      </div>

      <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
        <Star className="text-yellow-500 fill-yellow-500" />
        <span className="text-2xl font-funny text-yellow-500">{score} ball</span>
      </div>

      <div className="bg-white p-12 rounded-[3rem] shadow-2xl border-b-8 border-yellow-500/20 max-w-lg w-full text-center">
        <div className="flex gap-2 justify-center mb-10">
          {scrambled.split('').map((char, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="w-14 h-20 bg-yellow-100 rounded-2xl flex items-center justify-center text-4xl font-funny text-yellow-600 shadow-inner border-2 border-yellow-200"
            >
              {char.toUpperCase()}
            </motion.div>
          ))}
        </div>

        <form onSubmit={handleCheck} className="space-y-6">
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`w-full p-6 bg-gray-50 rounded-2xl text-3xl font-display text-center outline-none border-4 transition-all ${
              isCorrect === true ? 'border-secondary bg-secondary/10' : 
              isCorrect === false ? 'border-primary bg-primary/10' : 'border-transparent focus:border-yellow-300'
            }`}
            placeholder="Javobni yozing..."
          />
          <div className="flex gap-4">
            <button type="submit" className="flex-1 btn-bouncy bg-yellow-500 text-white text-xl">
              Tekshirish
            </button>
            <button type="button" onClick={initGame} className="p-4 bg-gray-100 rounded-2xl text-gray-400 hover:text-yellow-500 transition-colors shadow-lg">
              <RefreshCw size={32} />
            </button>
          </div>
        </form>
      </div>

      <div className="bg-yellow-50 p-6 rounded-2xl border-2 border-dashed border-yellow-200 flex items-center gap-4 text-yellow-700">
        <HelpCircle />
        <p className="font-display">Maslahat: Bu qisqa inglizcha so'z!</p>
      </div>
    </div>
  );
}
