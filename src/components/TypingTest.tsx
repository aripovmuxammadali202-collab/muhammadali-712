import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getRandomWords } from '../utils/words';
import { RefreshCw, Zap, Target, Clock } from 'lucide-react';

type Mode = 15 | 30 | 60;

export default function TypingTest() {
  const [words, setWords] = useState<string[]>([]);
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [mode, setMode] = useState<Mode>(30);
  const [isFinished, setIsFinished] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [wordStates, setWordStates] = useState<('correct' | 'incorrect' | 'active' | 'none')[]>([]);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTest = useCallback(() => {
    const newWords = getRandomWords(50);
    setWords(newWords);
    setUserInput('');
    setStartTime(null);
    setTimeLeft(mode);
    setIsFinished(false);
    setWpm(0);
    setAccuracy(0);
    setWordStates(newWords.map((_, i) => (i === 0 ? 'active' : 'none')));
    if (timerRef.current) clearInterval(timerRef.current);
    if (inputRef.current) inputRef.current.focus();
  }, [mode]);

  useEffect(() => {
    resetTest();
  }, [resetTest]);

  const calculateStats = useCallback(() => {
    const timeElapsed = (mode - timeLeft) / 60; // in minutes
    if (timeElapsed === 0) return;

    const wordsTyped = userInput.trim().split(' ');
    let correctChars = 0;
    let totalChars = userInput.length;

    wordsTyped.forEach((word, idx) => {
      if (word === words[idx]) {
        correctChars += word.length + 1; // +1 for space
      }
    });

    const calculatedWpm = Math.round((correctChars / 5) / (mode / 60));
    setWpm(calculatedWpm);
    
    // Simple accuracy for now
    const acc = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    setAccuracy(Math.min(acc, 100));
  }, [userInput, words, mode, timeLeft]);

  useEffect(() => {
    if (startTime && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, timeLeft]);

  useEffect(() => {
    if (isFinished) {
      calculateStats();
      // Save result to local storage
      const result = {
        wpm: wpm,
        accuracy: accuracy,
        date: new Date().toISOString(),
        mode: mode
      };
      const history = JSON.parse(localStorage.getItem('typing_history') || '[]');
      localStorage.setItem('typing_history', JSON.stringify([result, ...history].slice(0, 50)));
    }
  }, [isFinished, calculateStats, wpm, accuracy, mode]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return;

    const value = e.target.value;
    if (!startTime) setStartTime(Date.now());

    setUserInput(value);

    // Update word states
    const typedWords = value.trim().split(' ');
    const currentWordIndex = typedWords.length - 1;
    
    const newWordStates = words.map((_, i) => {
      if (i < currentWordIndex) {
        return typedWords[i] === words[i] ? 'correct' : 'incorrect';
      }
      if (i === currentWordIndex) return 'active';
      return 'none';
    }) as any;
    
    setWordStates(newWordStates);

    // If typing space after last word or just lots of words, add more
    if (currentWordIndex >= words.length - 5) {
      setWords(prev => [...prev, ...getRandomWords(10)]);
      setWordStates(prev => [...prev, ...new Array(10).fill('none')]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      resetTest();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex flex-col items-center space-y-8">
        
        {/* Mode Selection */}
        <div className="flex gap-4 p-1 bg-white/50 backdrop-blur-md rounded-2xl border-2 border-primary/20 shadow-sm">
          {[15, 30, 60].map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m as Mode); }}
              className={`px-4 py-2 rounded-xl transition-all font-display font-medium ${
                mode === m ? 'bg-primary text-white shadow-md scale-105' : 'hover:bg-primary/10 text-gray-600'
              }`}
            >
              {m}s
            </button>
          ))}
        </div>

        {/* Stats Row */}
        <div className="flex justify-between w-full max-w-2xl px-6 py-4 bg-white rounded-3xl shadow-lg border-b-4 border-secondary/20">
          <div className="flex items-center gap-3">
            <Clock className="text-secondary" />
            <span className="text-2xl font-funny text-secondary">{timeLeft}s</span>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="text-primary" />
            <span className="text-2xl font-funny text-primary">{isFinished ? wpm : '?'} WPM</span>
          </div>
          <div className="flex items-center gap-3">
            <Target className="text-yellow-500" />
            <span className="text-2xl font-funny text-yellow-500">{isFinished ? accuracy : '?'}%</span>
          </div>
        </div>

        {/* Typing Area */}
        <div 
          className="relative w-full p-8 bg-white/80 backdrop-blur-sm rounded-[2rem] shadow-2xl border-4 border-transparent hover:border-secondary/10 transition-all cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-2xl font-display leading-relaxed h-[150px] overflow-hidden select-none">
            {words.map((word, idx) => {
              const typedWords = userInput.trim().split(' ');
              const currentTypedWord = typedWords[idx] || '';
              const state = wordStates[idx];
              
              return (
                <div key={idx} className="relative">
                  {/* Word Rendering */}
                  <span
                    className={`
                      ${state === 'correct' ? 'text-secondary' : ''}
                      ${state === 'incorrect' ? 'text-primary underline decoration-wavy' : ''}
                      ${state === 'active' ? 'text-gray-400' : 'text-gray-300'}
                      ${state === 'none' ? 'text-gray-300' : ''}
                    `}
                  >
                    {state === 'active' ? (
                      word.split('').map((char, i) => {
                        const typedChar = currentTypedWord[i];
                        const charColor = typedChar === undefined ? 'text-gray-400' : (typedChar === char ? 'text-secondary' : 'text-primary bg-primary/10');
                        return (
                          <span key={i} className={charColor}>
                            {char}
                          </span>
                        );
                      })
                    ) : (
                      word
                    )}
                  </span>
                </div>
              );
            })}
          </div>
          <input
            ref={inputRef}
            type="text"
            className="absolute opacity-0 pointer-events-none"
            value={userInput}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          {!startTime && !isFinished && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-[2rem] pointer-events-none">
              <motion.p 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-2xl font-funny text-secondary"
              >
                Yozishni boshlang...
              </motion.p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          <button 
            onClick={resetTest}
            className="btn-bouncy bg-secondary text-white flex items-center gap-2 hover:bg-secondary/90"
          >
            <RefreshCw size={20} />
            Yangi so'zlar
          </button>
          <p className="text-xs text-gray-400 font-display mt-auto pb-2">
            Enter tugmasini bosing yoki 'Yangi so'zlar'ni tanlang
          </p>
        </div>

        {/* Results Modal */}
        <AnimatePresence>
          {isFinished && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-primary text-white p-10 rounded-[3rem] shadow-2xl flex flex-col items-center gap-6"
            >
              <h2 className="text-4xl font-funny tracking-wider">Ajoyib!</h2>
              <div className="grid grid-cols-2 gap-8 w-full">
                <div className="text-center">
                  <p className="text-sm opacity-80 uppercase tracking-widest font-bold">WPM</p>
                  <p className="text-6xl font-funny">{wpm}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm opacity-80 uppercase tracking-widest font-bold">Accuracy</p>
                  <p className="text-6xl font-funny">{accuracy}%</p>
                </div>
              </div>
              <button 
                onClick={resetTest}
                className="btn-bouncy bg-white text-primary hover:scale-105 active:scale-95"
              >
                Qayta urinish
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
