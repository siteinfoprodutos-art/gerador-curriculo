import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Lightbulb,
  Zap,
  Star,
  ChevronDown,
  ChevronUp,
  FileText,
  Target,
  Layers,
  Info,
} from 'lucide-react';
import { ResumeData } from '../../types/resume';
import { analyzeCurriculumLocally, CurriculumAnalysis } from '../../services/aiService';

interface ImprovementCardProps {
  resumeData: ResumeData;
  onNavigateSection: (
    sectionKey:
      | 'pessoais'
      | 'objetivo'
      | 'resumo'
      | 'experiencias'
      | 'formacao'
      | 'cursos'
      | 'habilidades'
      | 'idiomas'
  ) => void;
  onOpenSummaryAssistant?: () => void;
  onOpenObjectiveAssistant?: () => void;
}

export const ImprovementCard: React.FC<ImprovementCardProps> = ({
  resumeData,
  onNavigateSection,
  onOpenSummaryAssistant,
  onOpenObjectiveAssistant,
}) => {
  const [showAllChecklist, setShowAllChecklist] = useState<boolean>(true);
  const [showProPreview, setShowProPreview] = useState<boolean>(false);
  const [showVerbs, setShowVerbs] = useState<boolean>(false);

  const analysis: CurriculumAnalysis = analyzeCurriculumLocally(resumeData);
  const { percent, checklist, sugestoes, avisosQualidade, verbosAcao } = analysis;

  const completedCount = checklist.filter((item) => item.isCompleted).length;
  const totalCount = checklist.length;

  return (
    <div
      id="melhore-seu-curriculo-card"
      className="bg-white dark:bg-slate-900 rounded-3xl border border-indigo-100 dark:border-slate-800 shadow-sm overflow-hidden space-y-0 transition-all"
    >
      {/* Top Banner Header */}
      <div className="p-5 sm:p-6 bg-gradient-to-r from-indigo-50/70 via-white to-blue-50/50 dark:from-slate-800/80 dark:via-slate-900 dark:to-indigo-950/30 border-b border-indigo-100/60 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 text-white text-[10.5px] font-black uppercase tracking-widest shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Melhore seu currículo</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {analysis.statusLabel}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-normal">
              {analysis.subtitle}
            </p>
          </div>

          {/* Score Badge */}
          <div className="flex items-center gap-3 self-start sm:self-center">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                Completude
              </span>
              <span className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400">
                {percent}%
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar Visual: ████████████░░ 82% */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
            <span>
              {completedCount} de {totalCount} seções essenciais preenchidas
            </span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{percent}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700">
            <div
              className={`h-full rounded-full transition-all duration-500 shadow-xs ${
                percent >= 85
                  ? 'bg-emerald-500'
                  : percent >= 50
                  ? 'bg-indigo-600 dark:bg-indigo-500'
                  : 'bg-amber-500'
              }`}
              style={{ width: `${Math.max(4, percent)}%` }}
            />
          </div>
        </div>

        {/* Local privacy guarantee note */}
        <div className="mt-3.5 pt-3 border-t border-indigo-100/50 dark:border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            <strong>Privacidade garantida:</strong> Esta análise acontece 100% no seu dispositivo. Nenhum dado é enviado para a internet.
          </span>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* Quality notices if any */}
        {avisosQualidade.length > 0 && (
          <div className="space-y-2">
            {avisosQualidade.map((aviso) => (
              <div
                key={aviso.id}
                onClick={() => aviso.sectionKey && onNavigateSection(aviso.sectionKey)}
                className={`p-3.5 rounded-2xl border text-xs flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  aviso.tipo === 'aviso'
                    ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 hover:bg-amber-100/60'
                    : 'bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200/70 dark:border-indigo-900/40 text-indigo-900 dark:text-indigo-200 hover:bg-indigo-100/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="font-medium">{aviso.mensagem}</span>
                </div>
                {aviso.sectionKey && (
                  <span className="text-[10.5px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0 flex items-center gap-1">
                    Preencher agora →
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 1. Interactive Checklist Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Checklist do Currículo (Toque para ir à seção)</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowAllChecklist(!showAllChecklist)}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5 hover:underline"
            >
              {showAllChecklist ? 'Recolher' : 'Expandir todos'}
              {showAllChecklist ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showAllChecklist && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {checklist.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  id={`checklist-item-${item.key}`}
                  onClick={() => onNavigateSection(item.sectionKey)}
                  className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start justify-between gap-2.5 group ${
                    item.isCompleted
                      ? 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/60 hover:border-emerald-400'
                      : 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200/80 dark:border-indigo-900/60 hover:border-indigo-500 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                        item.isCompleted
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300'
                      }`}
                    >
                      {item.isCompleted ? '✓' : '⚠'}
                    </div>

                    <div>
                      <h4
                        className={`text-xs font-bold leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors ${
                          item.isCompleted
                            ? 'text-slate-800 dark:text-slate-200'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {item.label}
                      </h4>
                      {item.advice && !item.isCompleted && (
                        <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {item.advice}
                        </p>
                      )}
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 2. Contextual Suggestions Section */}
        {sugestoes.length > 0 && (
          <div className="space-y-3 p-4 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/50 border border-indigo-100 dark:border-slate-700/60">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                Sugestões Práticas de Melhoria
              </h3>
            </div>

            <div className="space-y-2">
              {sugestoes.map((sug, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                  <span>{sug}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Quick Smart Assistants Bar (Resumo & Objetivo) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {onOpenSummaryAssistant && (
            <button
              type="button"
              id="btn-open-summary-assistant-card"
              onClick={onOpenSummaryAssistant}
              className="p-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-indigo-200 dark:border-indigo-900/60 hover:border-indigo-600 dark:hover:border-indigo-500 shadow-xs text-left group transition-all"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl group-hover:scale-105 transition-transform">
                  <FileText className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  Precisa de ajuda com o resumo?
                </h4>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Gere uma síntese profissional estruturada com base no seu cargo e anos de experiência.
              </p>
            </button>
          )}

          {onOpenObjectiveAssistant && (
            <button
              type="button"
              id="btn-open-objective-assistant-card"
              onClick={onOpenObjectiveAssistant}
              className="p-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-900/60 hover:border-blue-600 dark:hover:border-blue-500 shadow-xs text-left group transition-all"
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="p-2 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl group-hover:scale-105 transition-transform">
                  <Target className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  Sugestões de Objetivo
                </h4>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Modelos prontos e editáveis para definir sua meta profissional com clareza.
              </p>
            </button>
          )}
        </div>

        {/* 4. Action Verbs Drawer / Helper */}
        <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setShowVerbs(!showVerbs)}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Dica de Ouro: Use Verbos de Ação nas experiências</span>
            </div>
            {showVerbs ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>

          {showVerbs && (
            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in duration-200">
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Iniciar as frases de suas atividades com verbos de ação demonstra postura proativa e orientada a resultados:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {verbosAcao.map((cat, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
                    <h5 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1.5">
                      {cat.categoria}
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {cat.verbos.map((v, vIdx) => (
                        <span
                          key={vIdx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-medium"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 5. Free vs Future Pro Feature Showcase (Clean visual, no paywall) */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setShowProPreview(!showProPreview)}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 dark:from-indigo-950/40 dark:to-purple-950/40 border border-indigo-200/60 dark:border-indigo-800/60 hover:bg-indigo-50/80 text-xs font-bold text-indigo-900 dark:text-indigo-200 transition-all"
          >
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" />
              <span>Conheça os recursos atuais e o que está por vir</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300">
              {showProPreview ? 'Ocultar' : 'Ver comparativo'}
            </span>
          </button>

          {showProPreview && (
            <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Gratuito */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Versão Gratuita (Ativa)
                    </h4>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 uppercase">
                      100% Grátis & Local
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Análise de completude do currículo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Checklist interativo com navegação</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Sugestões contextuais básicas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>Assistente de resumo e objetivos locais</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>4 Modelos, PDF A4 e Compartilhamento</span>
                    </li>
                  </ul>
                </div>

                {/* Futura Versão Pro */}
                <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black uppercase tracking-wider text-indigo-900 dark:text-indigo-200">
                      Futura Versão Pro (Em breve)
                    </h4>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 uppercase">
                      Prévia
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-indigo-900/80 dark:text-indigo-200/80">
                    <li className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Reescrita e polimento de texto com IA</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Analisar e comparar descrição de vagas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Adaptação automática para vagas específicas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Recomendações avançadas por setor</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
