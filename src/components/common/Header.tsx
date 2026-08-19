import React, { useState } from 'react';
import {
  FileText,
  Eye,
  ShieldCheck,
  Check,
  ArrowLeft,
  MoreVertical,
  RotateCcw,
  Sparkles,
  Settings,
  Sun,
  Moon,
  DownloadCloud,
  Smartphone,
} from 'lucide-react';
import { ThemeMode } from '../../types/settings';
import { usePwa } from '../../hooks/usePwa';
import { PwaInstallModal } from '../pwa/PwaInstallModal';

interface HeaderProps {
  activeTab: 'home' | 'form' | 'preview' | 'settings';
  setActiveTab: (tab: 'home' | 'form' | 'preview' | 'settings') => void;
  isSaved?: boolean;
  progressPercent?: number;
  onResetResume?: () => void;
  onLoadSampleResume?: () => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isSaved = true,
  progressPercent = 0,
  onResetResume,
  onLoadSampleResume,
  theme = 'light',
  onToggleTheme,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const { isInstalled, isStandalone, canInstall, isIos, installApp, showIosModal, setShowIosModal } = usePwa();

  const getPageTitle = () => {
    switch (activeTab) {
      case 'form':
        return 'Meu Currículo';
      case 'preview':
        return 'Prévia do Currículo';
      case 'settings':
        return 'Configurações';
      default:
        return 'AL Studio Tech';
    }
  };

  const isDarkMode =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const isAppInstalled = isInstalled || isStandalone;

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors shrink-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Side: Back button on mobile when inside subpages, or Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          {activeTab !== 'home' ? (
            <button
              type="button"
              id="header-back-btn"
              onClick={() => setActiveTab('home')}
              className="p-2 -ml-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-2 cursor-pointer"
              title="Voltar ao início"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-bold text-slate-900 dark:text-white sm:hidden truncate max-w-[140px]">
                {getPageTitle()}
              </span>
            </button>
          ) : (
            <div
              id="header-brand-mobile"
              onClick={() => setActiveTab('home')}
              className="sm:hidden flex items-center gap-2 cursor-pointer select-none"
            >
              <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-xs tracking-tight">
                AL
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-slate-900 dark:text-white text-sm tracking-tight">
                  AL Studio <span className="text-indigo-600 dark:text-indigo-400">Tech</span>
                </span>
              </div>
            </div>
          )}

          {/* Desktop Brand Logo */}
          <div
            id="header-brand-desktop"
            onClick={() => setActiveTab('home')}
            className="hidden sm:flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-sm group-hover:scale-105 transition-transform tracking-tight">
              AL
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                  AL Studio <span className="text-indigo-600 dark:text-indigo-400">Tech</span>
                </h1>
                <span className="px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                  PWA
                </span>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                Currículo Profissional Inteligente
              </p>
            </div>
          </div>
        </div>

        {/* Center / Right Status & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
          {/* Progress Indicator on Desktop */}
          <div className="hidden lg:flex items-center gap-2.5">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Completude
              </span>
              <div className="w-28 xl:w-36 h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-0.5 overflow-hidden border border-slate-200/60 dark:border-slate-700/60">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(4, progressPercent)}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {progressPercent}%
            </span>
          </div>

          {/* Auto-Save Indicator */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs border border-slate-200/70 dark:border-slate-700">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Local</span>
            {isSaved && (
              <span className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider pl-1 border-l border-slate-200 dark:border-slate-700">
                <Check className="w-3 h-3" />
                Salvo
              </span>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-50 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700">
            <button
              type="button"
              id="desktop-nav-home"
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Início
            </button>
            <button
              type="button"
              id="desktop-nav-form"
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Currículo
            </button>
            <button
              type="button"
              id="desktop-nav-preview"
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'preview'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Prévia
            </button>
            <button
              type="button"
              id="desktop-nav-settings"
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Ajustes
            </button>
          </nav>

          {/* Quick Action Button on Desktop */}
          {activeTab === 'form' && (
            <button
              type="button"
              id="header-btn-to-preview"
              onClick={() => setActiveTab('preview')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold tracking-wide uppercase shadow-sm shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Ver Prévia</span>
            </button>
          )}

          {activeTab === 'preview' && (
            <button
              type="button"
              id="header-btn-to-form"
              onClick={() => setActiveTab('form')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 active:scale-95 text-white text-xs font-bold tracking-wide uppercase shadow-sm transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Editar Dados</span>
            </button>
          )}

          {/* Dedicated Prominent Theme Toggle Button (Mobile & Desktop) */}
          {onToggleTheme && (
            <button
              type="button"
              id="header-btn-theme-toggle"
              onClick={onToggleTheme}
              className="p-2 sm:px-3 sm:py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs group"
              title={isDarkMode ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
              aria-label="Alternar tema claro e escuro"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform" />
                  <span className="hidden sm:inline text-xs font-bold">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600 group-hover:-rotate-12 transition-transform" />
                  <span className="hidden sm:inline text-xs font-bold">Escuro</span>
                </>
              )}
            </button>
          )}

          {/* Options Menu (⋮) */}
          <div className="relative">
            <button
              type="button"
              id="header-options-menu-btn"
              onClick={() => setShowMenu((prev) => !prev)}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="Mais opções"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 text-xs font-semibold animate-in fade-in zoom-in-95 duration-150">
                  {onToggleTheme && (
                    <button
                      type="button"
                      onClick={() => {
                        onToggleTheme();
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        {isDarkMode ? (
                          <Sun className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Moon className="w-4 h-4 text-indigo-600" />
                        )}
                        <span>Tema {isDarkMode ? 'Claro' : 'Escuro'}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold">Alternar</span>
                    </button>
                  )}

                  {onLoadSampleResume && (
                    <button
                      type="button"
                      onClick={() => {
                        onLoadSampleResume();
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Carregar exemplo pronto</span>
                    </button>
                  )}

                  {!isAppInstalled && (
                    <button
                      type="button"
                      id="header-btn-install-pwa"
                      onClick={() => {
                        setShowMenu(false);
                        installApp();
                      }}
                      className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 font-bold border-b border-slate-100 dark:border-slate-700 cursor-pointer"
                    >
                      <DownloadCloud className="w-4 h-4" />
                      <span>Instalar aplicativo</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('settings');
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-slate-500" />
                    <span>Configurações completas</span>
                  </button>

                  {onResetResume && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Deseja limpar todos os dados do currículo?')) {
                          onResetResume();
                        }
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left flex items-center gap-2.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-t border-slate-100 dark:border-slate-700 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 text-rose-500" />
                      <span>Limpar todos os campos</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* PWA iOS Guide Modal */}
      <PwaInstallModal
        isOpen={showIosModal}
        onClose={() => setShowIosModal(false)}
        isIos={isIos}
        onNativeInstall={installApp}
        canInstall={canInstall}
      />
    </header>
  );
};
