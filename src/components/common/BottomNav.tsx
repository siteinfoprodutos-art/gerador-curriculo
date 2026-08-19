import React from 'react';
import { Home, FileText, Eye, Settings } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'form' | 'preview' | 'settings';
  setActiveTab: (tab: 'home' | 'form' | 'preview' | 'settings') => void;
  progressPercent?: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <nav
      id="bottom-nav-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 h-16 flex items-center justify-around px-4 pb-safe shrink-0 shadow-lg print:hidden"
    >
      {/* 1. Início */}
      <button
        type="button"
        id="bottom-nav-home"
        onClick={() => setActiveTab('home')}
        className="flex flex-col items-center gap-1 group py-1 px-3 transition-transform active:scale-95"
      >
        <div
          className={`transition-colors ${
            activeTab === 'home'
              ? 'p-1.5 bg-indigo-600 dark:bg-indigo-500 rounded-lg shadow-md shadow-indigo-200 dark:shadow-none text-white'
              : 'p-1 text-slate-400 dark:text-slate-500 group-hover:bg-indigo-50 dark:group-hover:bg-slate-800 rounded-lg'
          }`}
        >
          <Home className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider ${
            activeTab === 'home'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          Início
        </span>
      </button>

      {/* 2. Currículo */}
      <button
        type="button"
        id="bottom-nav-form"
        onClick={() => setActiveTab('form')}
        className="flex flex-col items-center gap-1 group py-1 px-3 transition-transform active:scale-95"
      >
        <div
          className={`transition-colors ${
            activeTab === 'form'
              ? 'p-1.5 bg-indigo-600 dark:bg-indigo-500 rounded-lg shadow-md shadow-indigo-200 dark:shadow-none text-white'
              : 'p-1 text-slate-400 dark:text-slate-500 group-hover:bg-indigo-50 dark:group-hover:bg-slate-800 rounded-lg'
          }`}
        >
          <FileText className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider ${
            activeTab === 'form'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          Currículo
        </span>
      </button>

      {/* 3. Prévia */}
      <button
        type="button"
        id="bottom-nav-preview"
        onClick={() => setActiveTab('preview')}
        className="flex flex-col items-center gap-1 group py-1 px-3 transition-transform active:scale-95"
      >
        <div
          className={`transition-colors ${
            activeTab === 'preview'
              ? 'p-1.5 bg-indigo-600 dark:bg-indigo-500 rounded-lg shadow-md shadow-indigo-200 dark:shadow-none text-white'
              : 'p-1 text-slate-400 dark:text-slate-500 group-hover:bg-indigo-50 dark:group-hover:bg-slate-800 rounded-lg'
          }`}
        >
          <Eye className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider ${
            activeTab === 'preview'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          Prévia
        </span>
      </button>

      {/* 4. Configurações */}
      <button
        type="button"
        id="bottom-nav-settings"
        onClick={() => setActiveTab('settings')}
        className="flex flex-col items-center gap-1 group py-1 px-3 transition-transform active:scale-95"
      >
        <div
          className={`transition-colors ${
            activeTab === 'settings'
              ? 'p-1.5 bg-indigo-600 dark:bg-indigo-500 rounded-lg shadow-md shadow-indigo-200 dark:shadow-none text-white'
              : 'p-1 text-slate-400 dark:text-slate-500 group-hover:bg-indigo-50 dark:group-hover:bg-slate-800 rounded-lg'
          }`}
        >
          <Settings className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-wider ${
            activeTab === 'settings'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          Config
        </span>
      </button>
    </nav>
  );
};
