import React, { useState } from 'react';
import { Search, Compass, Sparkles, Check, Plus } from 'lucide-react';

interface OnboardingAreaStepProps {
  selectedArea: string;
  onSelectArea: (area: string) => void;
}

const PRESET_AREAS = [
  'Tecnologia',
  'Administração',
  'Vendas',
  'Marketing',
  'Atendimento',
  'Educação',
  'Saúde',
  'Engenharia',
  'Finanças',
  'Design',
  'Logística',
  'Construção',
  'Gastronomia',
  'Recursos Humanos',
  'Direito',
];

export const OnboardingAreaStep: React.FC<OnboardingAreaStepProps> = ({
  selectedArea,
  onSelectArea,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCustomInputOpen, setIsCustomInputOpen] = useState(
    Boolean(selectedArea && !PRESET_AREAS.includes(selectedArea))
  );

  const filteredAreas = PRESET_AREAS.filter((area) =>
    area.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Title & Subtitle */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Passo 2 de 5 • Área de Atuação
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          Qual é sua área?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Selecione uma das opções abaixo ou digite sua profissão / área livremente:
        </p>
      </div>

      {/* Search and Custom Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          id="input-onboarding-area-search"
          placeholder="Buscar ou digitar sua área (ex: Enfermagem, Vendas...)"
          value={searchTerm || (isCustomInputOpen ? selectedArea : '')}
          onChange={(e) => {
            const val = e.target.value;
            setSearchTerm(val);
            if (val) {
              onSelectArea(val);
            }
          }}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
        />
      </div>

      {/* Selected Feedback pill if typed custom */}
      {selectedArea && (
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 p-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>Área selecionada: <strong>{selectedArea}</strong></span>
        </div>
      )}

      {/* Suggested Areas Grid */}
      <div>
        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-2">
          Sugestões rápidas:
        </span>
        <div className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto pr-1">
          {filteredAreas.map((area) => {
            const isSelected = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  onSelectArea(area);
                  setSearchTerm('');
                  setIsCustomInputOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-slate-700'
                }`}
              >
                {isSelected && <Check className="w-3 h-3 text-white" />}
                <span>{area}</span>
              </button>
            );
          })}

          {/* "Outra área" button */}
          <button
            type="button"
            onClick={() => {
              setIsCustomInputOpen(true);
              const customInput = document.getElementById('input-onboarding-area-search') as HTMLInputElement;
              if (customInput) customInput.focus();
            }}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Outra área</span>
          </button>
        </div>
      </div>
    </div>
  );
};
