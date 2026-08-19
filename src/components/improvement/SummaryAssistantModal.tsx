import React, { useState } from 'react';
import { Sparkles, X, Check, ArrowRight, Lightbulb, FileText, ShieldCheck } from 'lucide-react';
import { generateLocalSummarySuggestion, ResumeHelperInput } from '../../services/aiService';

interface SummaryAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplySummary: (summaryText: string) => void;
  initialRole?: string;
  initialArea?: string;
}

export const SummaryAssistantModal: React.FC<SummaryAssistantModalProps> = ({
  isOpen,
  onClose,
  onApplySummary,
  initialRole = '',
  initialArea = '',
}) => {
  const [formData, setFormData] = useState<ResumeHelperInput>({
    cargoProfissao: initialRole,
    anosExperiencia: '1 a 2 anos',
    principaisHabilidades: '',
    areaAtuacao: initialArea,
    objetivoProfissional: 'aprimorar processos e gerar valor',
    diferencial: '',
  });

  const [generatedSuggestion, setGeneratedSuggestion] = useState<string>('');
  const [isEditingSuggestion, setIsEditingSuggestion] = useState<boolean>(false);
  const [editableText, setEditableText] = useState<string>('');

  if (!isOpen) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const suggestion = generateLocalSummarySuggestion(formData);
    setGeneratedSuggestion(suggestion);
    setEditableText(suggestion);
    setIsEditingSuggestion(true);
  };

  const handleApply = () => {
    const textToApply = editableText.trim() || generatedSuggestion;
    if (textToApply) {
      onApplySummary(textToApply);
      onClose();
    }
  };

  return (
    <div
      id="summary-assistant-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="summary-assistant-modal-content"
        className="w-full sm:max-w-xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden transition-all animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-250 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Assistente de Resumo Profissional
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gere uma sugestão estruturada e edite antes de salvar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5 overflow-y-auto flex-1">
          {!isEditingSuggestion ? (
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Como funciona?</p>
                  <p className="text-[11px] text-indigo-800/80 dark:text-indigo-300">
                    Preencha as informações abaixo e geraremos uma sugestão local e clara para seu perfil. Você poderá editar o texto livremente.
                  </p>
                </div>
              </div>

              {/* Cargo / Profissão */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Cargo ou Profissão desejada <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Assistente Administrativo, Vendedor, Desenvolvedor..."
                  value={formData.cargoProfissao}
                  onChange={(e) => setFormData({ ...formData, cargoProfissao: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              {/* Tempo de Experiência */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Tempo de experiência
                  </label>
                  <select
                    value={formData.anosExperiencia}
                    onChange={(e) => setFormData({ ...formData, anosExperiencia: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                  >
                    <option value="início de carreira">Início de carreira / Em busca do 1º emprego</option>
                    <option value="estágio / formação">Estágio / Formação recente</option>
                    <option value="1 a 2 anos">1 a 2 anos de vivência</option>
                    <option value="3 a 5 anos">3 a 5 anos de experiência</option>
                    <option value="mais de 5 anos">Mais de 5 anos de experiência consolidada</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                    Área de atuação
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Administrativa, Vendas, Tecnologia..."
                    value={formData.areaAtuacao}
                    onChange={(e) => setFormData({ ...formData, areaAtuacao: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                  />
                </div>
              </div>

              {/* Principais Habilidades */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Principais habilidades ou ferramentas
                </label>
                <input
                  type="text"
                  placeholder="Ex: Excel intermediário, atendimento, organização, gestão de equipe..."
                  value={formData.principaisHabilidades}
                  onChange={(e) => setFormData({ ...formData, principaisHabilidades: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              {/* Diferencial ou Foco */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                  Diferencial ou objetivo (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: foco em pontualidade, facilidade para aprender novos softwares..."
                  value={formData.diferencial}
                  onChange={(e) => setFormData({ ...formData, diferencial: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  id="btn-generate-summary-suggestion"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar Sugestão de Resumo</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <Check className="w-4 h-4" />
                  <span>Sugestão Gerada Localmente</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingSuggestion(false)}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  ← Ajustar dados
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  Revise e edite a sugestão abaixo antes de aplicar:
                </label>
                <textarea
                  rows={5}
                  value={editableText}
                  onChange={(e) => setEditableText(e.target.value)}
                  className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-indigo-500 text-slate-900 dark:text-white text-xs leading-relaxed focus:outline-none resize-none font-normal"
                />
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
                <button
                  type="button"
                  id="btn-apply-summary-suggestion"
                  onClick={handleApply}
                  className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Aplicar ao meu currículo</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const fresh = generateLocalSummarySuggestion({
                      ...formData,
                      diferencial: formData.diferencial ? '' : 'proatividade e trabalho em equipe',
                    });
                    setGeneratedSuggestion(fresh);
                    setEditableText(fresh);
                  }}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Gerar outra variação
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Privacy Guarantee */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-medium shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Geração local sem envio de dados para servidores</span>
        </div>
      </div>
    </div>
  );
};
