import React from 'react';
import { motion } from 'motion/react';
import { User, LogIn, Trophy, Gamepad2, Settings } from 'lucide-react';

interface NavbarProps {
  user: any;
  onLogin: () => void;
  onNavigate: (page: string) => void;
}

export default function Navbar({ user, onLogin, onNavigate }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto px-6 py-3 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl border-2 border-white flex justify-between items-center">
        
        {/* Logo */}
        <motion.div 
          onClick={() => onNavigate('home')}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg transform -rotate-3">
            <span className="text-white font-funny text-xl">K</span>
          </div>
          <span className="text-2xl font-funny text-gray-800 tracking-tighter">TypingKids</span>
        </motion.div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('home')} className="nav-link">O'yinlar</button>
          <button onClick={() => onNavigate('leaderboard')} className="nav-link">Reyting</button>
          <button onClick={() => onNavigate('about')} className="nav-link">O'rganish</button>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <motion.div 
              onClick={() => onNavigate('profile')}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 bg-secondary/10 px-4 py-2 rounded-2xl cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-secondary shadow-sm">
                 <img src={user.photoURL || 'https://api.dicebear.com/7.x/pixel-art/svg?seed=kids'} alt="User" referrerPolicy="no-referrer" />
              </div>
              <span className="font-display font-medium text-secondary hidden sm:block">{user.displayName || 'O\'yinchi'}</span>
            </motion.div>
          ) : (
            <button 
              onClick={onLogin}
              className="btn-bouncy py-2 bg-primary text-white flex items-center gap-2"
            >
              <LogIn size={18} />
              Kirish
            </button>
          )}
          <button className="p-2 text-gray-400 hover:text-primary transition-colors">
            <Settings size={24} />
          </button>
        </div>
      </div>

      <style>{`
        .nav-link {
          @apply font-display font-semibold text-gray-500 hover:text-primary transition-colors cursor-pointer;
        }
      `}</style>
    </nav>
  );
}
