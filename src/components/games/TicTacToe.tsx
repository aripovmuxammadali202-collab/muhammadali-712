import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function TicTacToe() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return squares.every(s => s) ? 'Durang' : null;
  };

  const handleClick = (i: number) => {
    if (winner || board[i]) return;
    const nextBoard = board.slice();
    nextBoard[i] = 'X';
    setBoard(nextBoard);
    
    const win = calculateWinner(nextBoard);
    if (win) {
      setWinner(win);
      return;
    }

    // Simple AI moves after a delay
    setIsXNext(false);
    setTimeout(() => {
      const emptySquares = nextBoard.map((s, idx) => s === null ? idx : null).filter(s => s !== null) as number[];
      if (emptySquares.length > 0) {
        const aiMove = emptySquares[Math.floor(Math.random() * emptySquares.length)];
        nextBoard[aiMove] = 'O';
        setBoard([...nextBoard]);
        const aiWin = calculateWinner(nextBoard);
        if (aiWin) setWinner(aiWin);
        setIsXNext(true);
      }
    }, 500);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="text-center">
        <h2 className="text-4xl font-funny text-indigo-500 mb-2">X-O O'yini</h2>
        <p className="text-gray-500 font-display">Kompyuterga qarshi o'ynang!</p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-lg mb-4">
        <h3 className={`text-2xl font-funny ${winner ? 'text-primary' : 'text-gray-500'}`}>
          {winner ? (winner === 'Durang' ? 'Durang bo\'ldi!' : `G'olib: ${winner}`) : (isXNext ? 'Sizning navbatingiz (X)' : 'Kompyuter o\'ylamoqda...')}
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-4 bg-indigo-100 p-6 rounded-[2rem] shadow-xl border-4 border-white">
        {board.map((square, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleClick(i)}
            className={`w-24 h-24 bg-white rounded-2xl flex items-center justify-center text-5xl font-funny cursor-pointer shadow-md border-4 border-transparent hover:border-indigo-300 transition-all ${
              square === 'X' ? 'text-primary' : 'text-secondary'
            }`}
          >
            {square}
          </motion.div>
        ))}
      </div>

      <button onClick={resetGame} className="btn-bouncy bg-indigo-500 text-white flex items-center gap-2">
        Qayta boshlash
      </button>
    </div>
  );
}
