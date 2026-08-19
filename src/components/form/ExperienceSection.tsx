import React, { useState } from 'react';
import { Plus, Trash2, Briefcase, Calendar, Building, MapPin, Sparkles, Lightbulb, Zap } from 'lucide-react';
import { ExperienceItem } from '../../types/resume';
import { GENERIC_EXPERIENCE_EXAMPLES } from '../../services/aiService';

interface ExperienceSectionProps {
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
}

const QUICK_ACTION_VERBS = [
  'Desenvolvi',
  'Organizei',
  'Gerenciei',
  'Implementei',
  'Coordenei',
  'Atendi',
  'Analisei',
  'Criei',
  'Otimizei',
  'Elaborei',
];

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ items, onChange }) => {
  const [activeGuideExpId, setActiveGuideExpId] = useState<string | null>(null);

  const handleAddItem = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      empresa: '',
      cargo: '',
      cidade: '',
      dataInicio: '',
      dataTermino: '',
      empregoAtual: false,
      descricao: '',
    };
    onChange([...items, newItem]);
  };

  const handleUpdateItem = (id: string, field: keyof ExperienceItem, value: any) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAppendVerb = (id: string, verb: string) => {
    const item = items.find((it) => it.id === id);
    if (!item) return;
    const currentDesc = item.descricao.trim();
    let newDesc = '';
    if (!currentDesc) {
      newDesc = `${verb} `;
    } else {
      newDesc = `${currentDesc}\n${verb} `;
    }
    handleUpdateItem(id, 'descricao', newDesc);
  };

  const handleRemoveItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div id="section-experience" className="space-y-4">
      {items.length === 0 ? (
        <div className="p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40">
          <Briefcase className="w-10 h-10 mx-auto text-slate-400 mb-2 stroke-[1.5]" />
          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Nenhuma experiência adicionada
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
            Adicione seus empregos anteriores, estágios ou projetos mais relevantes para destacar suas conquistas.
          </p>
          <button
            type="button"
            id="btn-add-first-experience"
            onClick={handleAddItem}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            + Adicionar experiência
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-xs relative group"
            >
              <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {item.cargo || item.empresa ? `${item.cargo || 'Cargo'} - ${item.empresa || 'Empresa'}` : `Experiência #${index + 1}`}
                  </h4>
                </div>

                <button
                  type="button"
                  id={`btn-remove-exp-${item.id}`}
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remover experiência"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Cargo */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Cargo / Função <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Assistente Administrativo"
                    value={item.cargo}
                    onChange={(e) => handleUpdateItem(item.id, 'cargo', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                  />
                </div>

                {/* Empresa */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Empresa / Organização <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: Confiança Distribuidora"
                      value={item.empresa}
                      onChange={(e) => handleUpdateItem(item.id, 'empresa', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Cidade */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Cidade / UF <span className="text-slate-400 font-normal">(Opcional)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: São Paulo, SP"
                      value={item.cidade}
                      onChange={(e) => handleUpdateItem(item.id, 'cidade', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Datas & Emprego Atual */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Início (Mês/Ano)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                        <Calendar className="w-3 h-3" />
                      </div>
                      <input
                        type="text"
                        placeholder="Ex: 03/2021"
                        value={item.dataInicio}
                        onChange={(e) => handleUpdateItem(item.id, 'dataInicio', e.target.value)}
                        className="w-full pl-7 pr-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                      Término (Mês/Ano)
                    </label>
                    <input
                      type="text"
                      placeholder={item.empregoAtual ? 'Presente' : 'Ex: 11/2023'}
                      disabled={item.empregoAtual}
                      value={item.empregoAtual ? 'Presente' : item.dataTermino}
                      onChange={(e) => handleUpdateItem(item.id, 'dataTermino', e.target.value)}
                      className={`w-full px-2.5 py-2 rounded-xl border text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 ${
                        item.empregoAtual
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white'
                      }`}
                    />
                  </div>
                </div>

                {/* Checkbox Emprego Atual */}
                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={item.empregoAtual}
                      onChange={(e) => {
                        handleUpdateItem(item.id, 'empregoAtual', e.target.checked);
                        if (e.target.checked) {
                          handleUpdateItem(item.id, 'dataTermino', 'Presente');
                        } else if (item.dataTermino === 'Presente') {
                          handleUpdateItem(item.id, 'dataTermino', '');
                        }
                      }}
                      className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300 dark:border-slate-600"
                    />
                    Trabalho atualmente nesta empresa (Emprego atual)
                  </label>
                </div>

                {/* Descrição das Atividades */}
                <div className="sm:col-span-2 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Principais Atividades e Conquistas
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveGuideExpId(activeGuideExpId === item.id ? null : item.id)
                      }
                      className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline self-start sm:self-auto"
                    >
                      <Sparkles className="w-3 h-3 text-indigo-500" />
                      <span>{activeGuideExpId === item.id ? 'Fechar guia' : 'Guia de redação & verbos'}</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Descreva suas principais atividades, responsabilidades e resultados alcançados.
                  </p>

                  <textarea
                    rows={3}
                    placeholder="Ex: Responsável pelo controle de entrada e saída de materiais, elaboração de relatórios semanais em Excel e atendimento a fornecedores."
                    value={item.descricao}
                    onChange={(e) => handleUpdateItem(item.id, 'descricao', e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 resize-none"
                  />

                  {/* Guia interativo e verbos de ação para esta experiência */}
                  {activeGuideExpId === item.id && (
                    <div className="p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-slate-900 border border-indigo-100 dark:border-slate-700 space-y-3 animate-in fade-in duration-200">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 dark:text-indigo-200 mb-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span>Use verbos de ação (toque para adicionar à descrição):</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {QUICK_ACTION_VERBS.map((verb) => (
                            <button
                              key={verb}
                              type="button"
                              onClick={() => handleAppendVerb(item.id, verb)}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 shadow-2xs transition-all active:scale-95"
                            >
                              + {verb}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-indigo-100 dark:border-slate-800">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                          <span>Exemplos de atividades comuns (toque para usar):</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {GENERIC_EXPERIENCE_EXAMPLES.slice(0, 4).map((ex, exIdx) => (
                            <button
                              key={exIdx}
                              type="button"
                              onClick={() => {
                                const current = item.descricao.trim();
                                const updated = current ? `${current}\n• ${ex}` : `• ${ex}`;
                                handleUpdateItem(item.id, 'descricao', updated);
                              }}
                              className="text-left text-[11px] p-1.5 px-2.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400 border border-slate-200 dark:border-slate-700 transition-colors"
                            >
                              "{ex}"
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            id="btn-add-another-experience"
            onClick={handleAddItem}
            className="w-full py-3 rounded-xl border border-dashed border-blue-400 dark:border-blue-600/70 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            + Adicionar outra experiência
          </button>
        </div>
      )}
    </div>
  );
};
