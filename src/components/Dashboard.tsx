import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Keyboard, Trophy, Star, Lightbulb, Puzzle, Zap, Target, Palette } from 'lucide-react';

interface Game {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  category: string;
}

const GAMES: Game[] = [
  {
    id: 'monkeytype',
    title: 'Tez Yozish',
    description: '15s, 30s va 60s rejimlari bilan tezligingizni tekshiring!',
    icon: <Keyboard className="text-white" size={32} />,
    color: 'bg-primary',
    category: 'Speed'
  },
  {
    id: 'memory-match',
    title: 'Xotira Mashqi',
    description: 'Emoji kartalarini juftligini toping va xotirangizni charxlang!',
    icon: <Puzzle className="text-white" size={32} />,
    color: 'bg-secondary',
    category: 'Memory'
  },
  {
    id: 'math-quiz',
    title: 'Matematika Uztozi',
    description: 'Qiziqarli misollarni tezda yeching va ball to\'plang!',
    icon: <Lightbulb className="text-white" size={32} />,
    color: 'bg-blue-500',
    category: 'Learning'
  },
  {
    id: 'word-scramble',
    title: 'So\'z Topishmoq',
    description: 'Harflarni tartibga soling va yashiringan so\'zni toping!',
    icon: <Gamepad2 className="text-white" size={32} />,
    color: 'bg-yellow-500',
    category: 'Logic'
  },
  {
    id: 'reaction-test',
    title: 'Reaksiya Tezligi',
    description: 'Rangi o\'zgarganda tezda bosing. Reaksiyangiz qanchalik tez?',
    icon: <Zap className="text-white" size={32} />,
    color: 'bg-purple-500',
    category: 'Reflex'
  },
  {
    id: 'fast-clicker',
    title: 'Merganlik Sinovi',
    description: 'Harakatlanayotgan targetlarni tezda bosing!',
    icon: <Target className="text-white" size={32} />,
    color: 'bg-red-500',
    category: 'Action'
  },
  {
    id: 'color-match',
    title: 'Ranglar Sirlari',
    description: 'So\'zga emas, so\'zning rangiga qarang. Diqqatni jamlang!',
    icon: <Palette className="text-white" size={32} />,
    color: 'bg-pink-500',
    category: 'Focus'
  },
  {
    id: 'bubble-pop',
    title: 'Pufakchalarni Yorish',
    description: 'Pufakchalar qochib ketmasidan ularni yoring va ball to\'plang!',
    icon: <Star className="text-white" size={32} />,
    color: 'bg-blue-400',
    category: 'Action'
  },
  {
    id: 'whack-a-mole',
    title: 'Krotni Ur!',
    description: 'Teshikdan chiqqan krotni tezda bosing. Reaksiyangizni sinang!',
    icon: <Gamepad2 className="text-white" size={32} />,
    color: 'bg-amber-700',
    category: 'Reflex'
  },
  {
    id: 'tic-tac-toe',
    title: 'X-O O\'yini',
    description: 'Kompyuterga qarshi o\'ynang va uni mag\'lub eting!',
    icon: <Star className="text-white" size={32} />,
    color: 'bg-indigo-500',
    category: 'Strategy'
  },
  {
    id: 'shape-master',
    title: 'Meva Topish',
    description: 'Tepadagi mevani pastdagilar orasidan tezda toping!',
    icon: <Star className="text-white" size={32} />,
    color: 'bg-emerald-500',
    category: 'Focus'
  },
  {
    id: 'sim-sim',
    title: 'Sim-Sim Aytdi',
    description: 'Ketma-ketlikni eslab qoling va xotirangizni sinang!',
    icon: <Star className="text-white" size={32} />,
    color: 'bg-orange-500',
    category: 'Memory'
  }
];

export default function Dashboard({ onSelectGame }: { onSelectGame: (id: string) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-12 relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-secondary to-blue-500 p-12 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-6xl font-funny mb-4 tracking-tighter"
          >
            TypingKids Dunyosiga Xush Kelibsiz!
          </motion.h1>
          <p className="text-xl font-display opacity-90 mb-8 leading-relaxed">
            Klaviaturada yozishni o'yinlar orqali o'rganing. 100 dan ortiq qiziqarli va foydali o'yinlar kutmoqda!
          </p>
          <button 
            onClick={() => onSelectGame('monkeytype')}
            className="btn-bouncy bg-white text-secondary hover:scale-105 active:scale-95"
          >
            Hozir Boshlash
          </button>
        </div>
        
        {/* Abstract shapes for kids theme */}
        <div className="absolute top-0 right-0 p-8 hidden lg:block">
           <img 
            src="https://cdn-icons-png.flaticon.com/512/3069/3069172.png" 
            alt="Kid with laptop" 
            className="w-80 h-80 object-contain animate-bounce"
            style={{ animationDuration: '4s' }}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GAMES.map((game, idx) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSelectGame(game.id)}
            className="card-playful group cursor-pointer hover:scale-[1.02]"
          >
            <div className={`w-16 h-16 ${game.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:rotate-6 transition-transform`}>
              {game.icon}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                 <span className="text-xs font-bold uppercase tracking-widest text-gray-400">{game.category}</span>
                 <Trophy size={16} className="text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{game.title}</h3>
              <p className="text-sm text-gray-500 leading-snug">{game.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* External Resources */}
      <div className="mt-20">
        <h2 className="text-4xl font-funny text-gray-800 mb-8 px-4">Boshqa Foydali Saytlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
          {[
            { name: '10FastFingers', url: 'https://10fastfingers.com' },
            { name: 'Keybr', url: 'https://keybr.com' },
            { name: 'TypeRacer', url: 'https://play.typeracer.com' }
          ].map((site) => (
            <a 
              key={site.name}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 bg-white rounded-[2rem] shadow-lg border-2 border-transparent hover:border-secondary transition-all flex items-center justify-between group"
            >
              <span className="text-xl font-display font-bold text-gray-700">{site.name}</span>
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                 <Star size={20} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
