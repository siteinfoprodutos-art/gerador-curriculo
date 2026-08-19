import React from 'react';
import { ArrowRight, FileText, ShieldCheck, Sparkles, FolderOpen } from 'lucide-react';

interface OnboardingWelcomeStepProps {
  onStart: () => void;
  onSkip: () => void;
  onOpenSavedResume?: () => void;
  hasSavedResume?: boolean;
}

export const OnboardingWelcomeStep: React.FC<OnboardingWelcomeStepProps> = ({
  onStart,
  onSkip,
  onOpenSavedResume,
  hasSavedResume = false,
}) => {
  return (
    <div className="flex flex-col justify-between h-full space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Brand Header */}
      <div className="space-y-3 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>CurrículoPro</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Vamos criar seu currículo.
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Leva apenas alguns minutos. Você poderá editar tudo depois.
        </p>
      </div>

      {/* Feature Highlights Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              Criação guiada e rápida
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha seu modelo favorito, defina sua área e comece seu currículo com visual profissional.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              100% no seu dispositivo
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Seus dados ficam armazenados exclusivamente no seu aparelho. Sem necessidade de login ou senhas.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          id="btn-onboarding-start"
          onClick={onStart}
          className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Começar</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {hasSavedResume && onOpenSavedResume && (
          <button
            type="button"
            id="btn-onboarding-open-saved"
            onClick={onOpenSavedResume}
            className="w-full py-3 px-5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
          >
            <FolderOpen className="w-4 h-4 text-indigo-500" />
            <span>Já tenho um currículo salvo</span>
          </button>
        )}

        <div className="flex items-center justify-center pt-1">
          <button
            type="button"
            id="btn-onboarding-skip-welcome"
            onClick={onSkip}
            className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors py-1 px-3"
          >
            Pular configuração e ir ao editor
          </button>
        </div>
      </div>

      {/* Discrete Privacy Footer */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 text-center">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
        <span>Seus dados ficam armazenados no seu dispositivo.</span>
      </div>
    </div>
  );
};
