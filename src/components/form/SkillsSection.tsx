import React, { useState } from 'react';
import { Plus, X, Wrench, Sparkles } from 'lucide-react';
import { SUGGESTED_SKILLS } from '../../config/constants';

interface SkillsSectionProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, onChange }) => {
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = (skillToAdd: string) => {
    const trimmed = skillToAdd.trim();
    if (!trimmed) return;
    if (!skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
    }
    setNewSkill('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill(newSkill);
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  // Filter suggested skills that are not already added
  const availableSuggestions = SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).slice(0, 12);

  return (
    <div id="section-skills" className="space-y-4">
      {/* Input to add skill */}
      <div>
        <label htmlFor="input-add-skill" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            Habilidades e Competências
          </span>
          <span className="text-slate-400 font-normal">{skills.length} adicionadas</span>
        </label>
        <div className="flex gap-2">
          <input
            id="input-add-skill"
            type="text"
            placeholder="Digite uma habilidade (Ex: Excel, Liderança, Vendas...)"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
          />
          <button
            type="button"
            id="btn-add-skill"
            onClick={() => handleAddSkill(newSkill)}
            disabled={!newSkill.trim()}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-white text-xs font-semibold flex items-center gap-1 shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            Adicionar
          </button>
        </div>
      </div>

      {/* Added Skills Tags */}
      {skills.length > 0 ? (
        <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Habilidades no seu currículo:
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800/80 text-xs font-medium group"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="p-0.5 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-400 transition-colors"
                  aria-label={`Remover habilidade ${skill}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 text-xs text-slate-500">
          Nenhuma habilidade adicionada ainda. Digite acima ou escolha uma das sugestões abaixo.
        </div>
      )}

      {/* Suggested Skills */}
      {availableSuggestions.length > 0 && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Sugestões mais valorizadas pelo mercado:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {availableSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleAddSkill(suggestion)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs bg-white dark:bg-slate-700 hover:bg-blue-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-blue-300 transition-colors"
              >
                <Plus className="w-3 h-3 text-slate-400" />
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
