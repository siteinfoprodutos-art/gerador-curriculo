import React from 'react';
import { AlignLeft, Lightbulb, Sparkles } from 'lucide-react';

interface SummarySectionProps {
  value: string;
  onChange: (value: string) => void;
  onOpenAssistant?: () => void;
}

export const SummarySection: React.FC<SummarySectionProps> = ({
  value,
  onChange,
  onOpenAssistant,
}) => {
  const sampleSummaries = [
    'Profissional com sólida vivência em rotinas administrativas, atendimento ao público e gestão de documentos. Reconhecido pela organização, facilidade no trabalho em equipe e compromisso com prazos.',
    'Experiência consistente em vendas consultivas e pós-venda, com habilidade em negociação, metas comerciais e fidelização de clientes.',
    'Analista focado em processos e melhoria contínua, com domínio de ferramentas de produtividade, organização de estoques e fluxos de trabalho.',
  ];

  return (
    <div id="section-summary" className="space-y-4">
      {onOpenAssistant && (
        <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
              Precisa de ajuda para estruturar seu resumo?
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenAssistant}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3" />
            <span>Gerar com Assistente</span>
          </button>
        </div>
      )}

      <div>
        <label htmlFor="input-professional-summary" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <AlignLeft className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Resumo Profissional
          </span>
          <span className="text-slate-400 font-normal">{value.length}/700</span>
        </label>
        <textarea
          id="input-professional-summary"
          rows={4}
          maxLength={800}
          placeholder="Ex: Profissional com mais de 5 anos de experiência em gestão de rotinas administrativas e atendimento. Habilidade em organização de arquivos, elaboração de relatórios e atendimento ao cliente com excelência..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
        />
      </div>

      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>Exemplos para se inspirar (toque para preencher):</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {sampleSummaries.map((summary, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onChange(summary)}
              className="text-left text-xs p-2 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400 border border-slate-200/80 dark:border-slate-600 hover:text-blue-700 dark:hover:text-blue-300 transition-all"
            >
              "{summary}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
