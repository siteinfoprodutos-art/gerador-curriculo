import React from 'react';
import { Briefcase, GraduationCap, Rocket, Laptop, FileText, User, HelpCircle, Check } from 'lucide-react';

interface OnboardingGoalStepProps {
  selectedGoal: string;
  onSelectGoal: (goal: string) => void;
}

interface GoalOption {
  id: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  emoji: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'Emprego',
    label: 'Emprego',
    subtitle: 'Buscar novas oportunidades no mercado',
    icon: Briefcase,
    emoji: '💼',
  },
  {
    id: 'Primeiro emprego',
    label: 'Primeiro emprego',
    subtitle: 'Entrada no mercado ou jovem aprendiz',
    icon: GraduationCap,
    emoji: '🎓',
  },
  {
    id: 'Mudar de carreira',
    label: 'Mudar de carreira',
    subtitle: 'Transição para uma nova área profissional',
    icon: Rocket,
    emoji: '🚀',
  },
  {
    id: 'Trabalho freelancer',
    label: 'Trabalho freelancer',
    subtitle: 'Prestação de serviços e projetos autônomos',
    icon: Laptop,
    emoji: '💻',
  },
  {
    id: 'Atualizar meu currículo',
    label: 'Atualizar meu currículo',
    subtitle: 'Renovar dados e melhorar a apresentação visual',
    icon: FileText,
    emoji: '📄',
  },
  {
    id: 'Outro',
    label: 'Outro',
    subtitle: 'Outro objetivo pessoal ou profissional',
    icon: User,
    emoji: '👤',
  },
];

export const OnboardingGoalStep: React.FC<OnboardingGoalStepProps> = ({
  selectedGoal,
  onSelectGoal,
}) => {
  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Title & Subtitle */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Passo 1 de 5 • Seu Momento
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          O que você está procurando?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Selecione a opção que melhor descreve seu objetivo atual:
        </p>
      </div>

      {/* Grid of Goal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
        {GOAL_OPTIONS.map((item) => {
          const isSelected = selectedGoal === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGoal(item.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 ring-2 ring-indigo-500/20 shadow-sm'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span>{item.emoji}</span>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{item.label}</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                  isSelected
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                }`}
              >
                {isSelected && <Check className="w-3 h-3" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* "Prefiro não informar" option */}
      <div className="pt-1 flex justify-center">
        <button
          type="button"
          onClick={() => onSelectGoal('Prefiro não informar')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border flex items-center gap-1.5 cursor-pointer ${
            selectedGoal === 'Prefiro não informar'
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600'
              : 'text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Prefiro não informar</span>
        </button>
      </div>
    </div>
  );
};
