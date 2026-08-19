import React from 'react';
import { Plus, Trash2, Award, Building, Calendar } from 'lucide-react';
import { CourseItem } from '../../types/resume';

interface CoursesSectionProps {
  items: CourseItem[];
  onChange: (items: CourseItem[]) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ items, onChange }) => {
  const handleAddItem = () => {
    const newItem: CourseItem = {
      id: `cur-${Date.now()}`,
      nome: '',
      instituicao: '',
      ano: '',
      descricao: '',
    };
    onChange([...items, newItem]);
  };

  const handleUpdateItem = (id: string, field: keyof CourseItem, value: string) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleRemoveItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div id="section-courses" className="space-y-4">
      {items.length === 0 ? (
        <div className="p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40">
          <Award className="w-10 h-10 mx-auto text-slate-400 mb-2 stroke-[1.5]" />
          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Nenhum curso ou certificação adicional
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
            Cursos livres, workshops, certificações técnicas e treinamentos enriquecem seu currículo.
          </p>
          <button
            type="button"
            id="btn-add-first-course"
            onClick={handleAddItem}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            + Adicionar curso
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
                    {item.nome || `Curso #${index + 1}`}
                  </h4>
                </div>

                <button
                  type="button"
                  id={`btn-remove-course-${item.id}`}
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remover curso"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {/* Nome do Curso */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Nome do Curso ou Certificação <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Excel Avançado para Negócios"
                    value={item.nome}
                    onChange={(e) => handleUpdateItem(item.id, 'nome', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                  />
                </div>

                {/* Ano */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Ano / Carga Horária
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-3 h-3" />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: 2023 (40h)"
                      value={item.ano}
                      onChange={(e) => handleUpdateItem(item.id, 'ano', e.target.value)}
                      className="w-full pl-7 pr-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Instituição */}
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Instituição Emissora
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Building className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: Fundação Bradesco, Udemy, Coursera, Sebrae..."
                      value={item.instituicao}
                      onChange={(e) => handleUpdateItem(item.id, 'instituicao', e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Descrição Opcional */}
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Breve Descrição ou Tópicos <span className="text-slate-400 font-normal">(Opcional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Fórmulas complexas, Tabelas Dinâmicas e Dashboards gerenciais."
                    value={item.descricao || ''}
                    onChange={(e) => handleUpdateItem(item.id, 'descricao', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            id="btn-add-another-course"
            onClick={handleAddItem}
            className="w-full py-3 rounded-xl border border-dashed border-blue-400 dark:border-blue-600/70 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            + Adicionar outro curso ou certificação
          </button>
        </div>
      )}
    </div>
  );
};
