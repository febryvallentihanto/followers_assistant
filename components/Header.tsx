import React from 'react';
import { RefreshCw, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
  hasData: boolean;
  isDark: boolean;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onReset, hasData, isDark, toggleTheme }) => {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors duration-200">
            Followers <span className="text-blue-600 dark:text-blue-500 transition-colors duration-200">Assistant</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200 transform active:scale-95 group"
            title={isDark ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
          >
            <div className="relative w-5 h-5">
              <Sun 
                size={20} 
                className={`absolute inset-0 transition-all duration-500 ease-out transform ${isDark ? 'rotate-90 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`} 
              />
              <Moon 
                size={20} 
                className={`absolute inset-0 transition-all duration-500 ease-out transform ${isDark ? 'rotate-0 opacity-100 scale-100' : '-rotate-90 opacity-0 scale-50'}`} 
              />
            </div>
          </button>

          {hasData && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 bg-slate-50 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors duration-200 border border-slate-200 dark:border-slate-700 transform active:scale-95"
            >
              <RefreshCw size={16} />
              <span className="hidden sm:inline">Reset Data</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;