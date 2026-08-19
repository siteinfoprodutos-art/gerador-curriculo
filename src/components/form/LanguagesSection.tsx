import React from 'react';
import { Plus, Trash2, Languages } from 'lucide-react';
import { LanguageItem } from '../../types/resume';
import { LANGUAGE_LEVELS } from '../../config/constants';

interface LanguagesSectionProps {
  items: LanguageItem[];
  onChange: (items: LanguageItem[]) => void;
}

export const LanguagesSection: React.FC<LanguagesSectionProps> = ({ items, onChange }) => {
  const handleAddItem = () => {
    const newItem: LanguageItem = {
      id: `lang-${Date.now()}`,
      idioma: '',
      nivel: 'Intermediário',
    };
    onChange([...items, newItem]);
  };

  const handleUpdateItem = (id: string, field: keyof LanguageItem, value: string) => {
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
    <div id="section-languages" className="space-y-4">
      {items.length === 0 ? (
        <div className="p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-800/40">
          <Languages className="w-10 h-10 mx-auto text-slate-400 mb-2 stroke-[1.5]" />
          <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">
            Nenhum idioma cadastrado
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
            Adicione sua língua nativa e idiomas adicionais como Inglês, Espanhol, etc.
          </p>
          <button
            type="button"
            id="btn-add-first-language"
            onClick={handleAddItem}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            + Adicionar idioma
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <div className="flex-1">
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Idioma
                </label>
                <input
                  type="text"
                  placeholder="Ex: Português, Inglês, Espanhol..."
                  value={item.idioma}
                  onChange={(e) => handleUpdateItem(item.id, 'idioma', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                />
              </div>

              <div className="w-full sm:w-48">
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Nível de Proficiência
                </label>
                <select
                  value={item.nivel}
                  onChange={(e) => handleUpdateItem(item.id, 'nivel', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                >
                  {LANGUAGE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end sm:pt-4">
                <button
                  type="button"
                  id={`btn-remove-lang-${item.id}`}
                  onClick={() => handleRemoveItem(item.id)}
                  aria-label="Remover idioma"
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            id="btn-add-another-language"
            onClick={handleAddItem}
            className="w-full py-2.5 rounded-xl border border-dashed border-blue-400 dark:border-blue-600/70 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-4 h-4" />
            + Adicionar outro idioma
          </button>
        </div>
      )}
    </div>
  );
};
