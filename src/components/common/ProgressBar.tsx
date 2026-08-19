import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { ProgressBreakdown } from '../../services/resumeUtils';

interface ProgressBarProps {
  breakdown: ProgressBreakdown;
  onPreviewClick?: () => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ breakdown, onPreviewClick }) => {
  const { percent } = breakdown;

  let headline = 'Comece a montar seu currículo';
  let subtitle = 'Preencha seus dados de contato e experiências';

  if (percent >= 90) {
    headline = 'Seu currículo está excelente!';
    subtitle = 'Pronto para impressionar recrutadores e empresas';
  } else if (percent >= 70) {
    headline = 'Seu currículo está ficando ótimo';
    subtitle = 'Quase lá! Adicione os toques finais para destacar seu perfil';
  } else if (percent >= 40) {
    headline = 'Seu currículo está ganhando forma';
    subtitle = 'Continue adicionando experiências, formação e habilidades';
  } else if (percent > 0) {
    headline = 'Bom começo!';
    subtitle = 'Preencha suas experiências e cursos para aumentar sua pontuação';
  }

  return (
    <div
      id="resume-progress-card"
      className="bg-white dark:bg-slate-800 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
    >
      {/* Top Headline + Subtitle matching wireframe */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
            <span>Nível de Preenchimento</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
            {headline}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {subtitle}
          </p>
        </div>

        {onPreviewClick && (
          <button
            type="button"
            id="btn-quick-preview-header"
            onClick={onPreviewClick}
            className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-sm shadow-indigo-200 dark:shadow-none transition-all"
          >
            <span>Ver Prévia</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Progress Bar & Percentage: ████████████░░ 78% */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[10px]">
            Progresso Geral
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm sm:text-base">
            {percent}%
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 dark:bg-slate-700/80 rounded-full overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out shadow-xs"
            style={{ width: `${Math.max(3, percent)}%` }}
          />
        </div>
      </div>

      {/* Missing items tips or completed badge */}
      {percent >= 90 ? (
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider pt-1">
          <CheckCircle2 className="w-4 h-4" />
          <span>Currículo completo e pronto para download</span>
        </div>
      ) : (
        breakdown.missingItems.length > 0 && (
          <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 pt-1">
            <span className="font-bold text-slate-700 dark:text-slate-300">Dica:</span>
            <span>Preencha {breakdown.missingItems.slice(0, 2).join(' e ')} para atingir 100%.</span>
          </div>
        )
      )}
    </div>
  );
};
