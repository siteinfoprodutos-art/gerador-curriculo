import React, { useState } from 'react';
import { Target, X, Check, FileText, Lightbulb, ShieldCheck } from 'lucide-react';
import { generateLocalObjectiveSuggestions } from '../../services/aiService';

interface ObjectiveAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyObjective: (objectiveText: string) => void;
  initialRole?: string;
}

export const ObjectiveAssistantModal: React.FC<ObjectiveAssistantModalProps> = ({
  isOpen,
  onClose,
  onApplyObjective,
  initialRole = '',
}) => {
  const [roleOrArea, setRoleOrArea] = useState<string>(initialRole);
  const [skills, setSkills] = useState<string>('');
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState<number>(0);
  const [editableText, setEditableText] = useState<string>('');

  const suggestions = generateLocalObjectiveSuggestions(
    roleOrArea || 'minha área de atuação',
    skills || 'minhas competências'
  );

  React.useEffect(() => {
    if (suggestions[selectedSuggestionIndex]) {
      setEditableText(suggestions[selectedSuggestionIndex]);
    }
  }, [roleOrArea, skills, selectedSuggestionIndex]);

  if (!isOpen) return null;

  const handleApply = () => {
    const textToApply = editableText.trim() || suggestions[0];
    if (textToApply) {
      onApplyObjective(textToApply);
      onClose();
    }
  };

  return (
    <div
      id="objective-assistant-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="objective-assistant-modal-content"
        className="w-full sm:max-w-xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden transition-all animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-250 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Sugestões de Objetivo Profissional
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Escolha uma sugestão de modelo, edite e aplique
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
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Inputs for customization */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Área ou cargo desejado
              </label>
              <input
                type="text"
                placeholder="Ex: Administrativo, Vendas, TI..."
                value={roleOrArea}
                onChange={(e) => setRoleOrArea(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Competências em destaque (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: organização e atendimento..."
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>
          </div>

          {/* List of suggestions */}
          <div className="space-y-2 pt-1">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Selecione o modelo mais alinhado com seu objetivo:
            </label>

            <div className="space-y-2">
              {suggestions.map((sug, idx) => {
                const isSelected = selectedSuggestionIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setSelectedSuggestionIndex(idx);
                      setEditableText(sug);
                    }}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 dark:border-indigo-500 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 bg-slate-50/50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                      <p className="leading-relaxed">"{sug}"</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editable Box */}
          <div className="space-y-1.5 pt-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                Texto final (Você pode editar antes de aplicar):
              </label>
              <span className="text-[10px] text-slate-400 font-mono">{editableText.length} caracteres</span>
            </div>
            <textarea
              rows={3}
              value={editableText}
              onChange={(e) => setEditableText(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-indigo-500 text-slate-900 dark:text-white text-xs leading-relaxed focus:outline-none resize-none"
            />
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="button"
              id="btn-apply-objective-suggestion"
              onClick={handleApply}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Aplicar ao meu currículo</span>
            </button>
          </div>
        </div>

        {/* Footer Privacy Guarantee */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-medium shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Geração local sem envio de dados</span>
        </div>
      </div>
    </div>
  );
};
