import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Play } from 'lucide-react';

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'];

export default function MemoryMatch() {
  const [cards, setCards] = useState<{ id: number, emoji: string, isFlipped: boolean, isMatched: boolean }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initGame = () => {
    const selectedEmojis = EMOJIS.slice(0, 8);
    const pairs = [...selectedEmojis, ...selectedEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(pairs);
    setFlippedIndices([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          if (matchedCards.every(c => c.isMatched)) setIsWon(true);
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-secondary mb-2">Xotira Mashqi</h2>
        <p className="text-gray-500 font-display">Juftliklarni toping! Urinishlar: {moves}</p>
      </div>

      <div className="grid grid-cols-4 gap-4 max-w-md w-full px-4">
        {cards.map((card, idx) => (
          <motion.div
            key={card.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleCardClick(idx)}
            className={`aspect-square rounded-2xl flex items-center justify-center text-4xl cursor-pointer transition-all border-4 shadow-lg ${
              card.isFlipped || card.isMatched 
                ? 'bg-white border-secondary rotate-0' 
                : 'bg-secondary border-secondary/20 rotate-3'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.emoji : '❓'}
          </motion.div>
        ))}
      </div>

      <button onClick={initGame} className="btn-bouncy bg-primary text-white flex items-center gap-2">
        <RefreshCw size={20} /> Qayta boshlash
      </button>

      <AnimatePresence>
        {isWon && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-6 z-[60]"
          >
            <div className="bg-white rounded-[3rem] p-10 text-center shadow-2xl border-8 border-secondary">
              <span className="text-8xl block mb-6">🏆</span>
              <h2 className="text-5xl font-funny text-secondary mb-4">Ajoyib!</h2>
              <p className="text-xl font-display text-gray-600 mb-8">Siz hamma juftlikni {moves} ta urinishda topdingiz!</p>
              <button 
                onClick={initGame}
                className="btn-bouncy bg-secondary text-white text-xl"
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
