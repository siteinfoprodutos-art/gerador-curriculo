import React from 'react';
import { ResumeTemplateId } from '../../types/resume';
import { TEMPLATES } from '../../config/constants';
import { Sparkles, CheckCircle2, ArrowRight, User, Briefcase, Layout, Palette, Compass } from 'lucide-react';

interface OnboardingSummaryStepProps {
  name: string;
  role: string;
  goal: string;
  area: string;
  templateId: ResumeTemplateId;
  color: string;
  onCreateResume: () => void;
  isCreating?: boolean;
}

export const OnboardingSummaryStep: React.FC<OnboardingSummaryStepProps> = ({
  name,
  role,
  goal,
  area,
  templateId,
  color,
  onCreateResume,
  isCreating = false,
}) => {
  const currentTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Title & Celebration Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Passo 5 de 5 • Pronto para Começar</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Seu currículo está pronto para começar!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Criamos a estrutura inicial do seu currículo com base nas suas preferências.
        </p>
      </div>

      {/* Summary Recap Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Nome */}
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-slate-400">Nome:</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                {name.trim() || 'A definir no editor'}
              </p>
            </div>
          </div>

          {/* Cargo */}
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-slate-400">Cargo destacado:</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                {role.trim() || 'A definir no editor'}
              </p>
            </div>
          </div>

          {/* Modelo */}
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
              <Layout className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-slate-400">Modelo:</span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white capitalize">
                {currentTemplate.name}
              </p>
            </div>
          </div>

          {/* Cor */}
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
              <Palette className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-slate-400">Cor de destaque:</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-2xs"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white uppercase">
                  {color}
                </span>
              </div>
            </div>
          </div>
        </div>

        {(area || goal) && (
          <div className="pt-2.5 border-t border-slate-200 dark:border-slate-700/80 flex flex-wrap gap-2 text-[11px] text-slate-600 dark:text-slate-300">
            {area && (
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-medium">
                Área: <strong>{area}</strong>
              </span>
            )}
            {goal && goal !== 'Prefiro não informar' && (
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-medium">
                Objetivo: <strong>{goal}</strong>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Primary Action */}
      <div className="pt-2">
        <button
          type="button"
          id="btn-onboarding-create-resume"
          onClick={onCreateResume}
          disabled={isCreating}
          className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
        >
          {isCreating ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Criando seu currículo...</span>
            </div>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Criar meu currículo</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
