import React from 'react';
import { Target, Lightbulb, Sparkles } from 'lucide-react';

interface ObjectiveSectionProps {
  value: string;
  onChange: (value: string) => void;
  onOpenAssistant?: () => void;
}

export const ObjectiveSection: React.FC<ObjectiveSectionProps> = ({
  value,
  onChange,
  onOpenAssistant,
}) => {
  const sampleSuggestions = [
    'Atuar na área de atendimento ao cliente, colaborando com foco na satisfação e resolução rápida de demandas.',
    'Integrar a equipe de vendas comerciais para expandir a carteira de clientes e alcançar metas com excelência.',
    'Desenvolver atividades na área administrativa e financeira, aplicando organização, controle e pontualidade.',
  ];

  return (
    <div id="section-objective" className="space-y-4">
      {onOpenAssistant && (
        <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-slate-800/80 border border-blue-200/80 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Quer ver mais opções de objetivos profissionais?
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenAssistant}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3" />
            <span>Sugestões Prontas</span>
          </button>
        </div>
      )}

      <div>
        <label htmlFor="input-professional-objective" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Objetivo Profissional
          </span>
          <span className="text-slate-400 font-normal">{value.length}/300</span>
        </label>
        <textarea
          id="input-professional-objective"
          rows={3}
          maxLength={400}
          placeholder="Ex: Atuar na área administrativa, contribuindo com organização de processos, pontualidade e otimização de rotinas operacionais."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
        />
      </div>

      {/* Fast suggestions */}
      <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700/60">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-300 mb-2">
          <Lightbulb className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Sugestões rápidas de objetivo (toque para usar):</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {sampleSuggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onChange(suggestion)}
              className="text-left text-xs p-2 rounded-lg bg-white dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 hover:border-blue-400 border border-slate-200/80 dark:border-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-all"
            >
              "{suggestion}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
