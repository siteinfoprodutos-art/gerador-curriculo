import React from 'react';
import { ResumeTemplateId } from '../../types/resume';
import { TEMPLATES } from '../../config/constants';
import { TemplateMiniature } from '../preview/TemplateMiniature';
import { Check } from 'lucide-react';

interface OnboardingStyleStepProps {
  selectedTemplate: ResumeTemplateId;
  onSelectTemplate: (template: ResumeTemplateId) => void;
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

const DISCREET_COLORS = [
  { name: 'Azul', hex: '#2563eb', bgClass: 'bg-blue-600' },
  { name: 'Roxo', hex: '#7c3aed', bgClass: 'bg-purple-600' },
  { name: 'Verde', hex: '#059669', bgClass: 'bg-emerald-600' },
  { name: 'Laranja', hex: '#ea580c', bgClass: 'bg-orange-600' },
  { name: 'Preto', hex: '#0f172a', bgClass: 'bg-slate-900' },
];

export const OnboardingStyleStep: React.FC<OnboardingStyleStepProps> = ({
  selectedTemplate,
  onSelectTemplate,
  selectedColor,
  onSelectColor,
}) => {
  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Title & Subtitle */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Passo 4 de 5 • Estilo Visual
        </span>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          Escolha o modelo e a cor
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Selecione uma aparência inicial. Você poderá trocar o modelo e as cores a qualquer momento:
        </p>
      </div>

      {/* 4 Models Grid with Real Miniatures */}
      <div>
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
          Escolha um estilo:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TEMPLATES.map((tmpl) => {
            const isSelected = selectedTemplate === tmpl.id;
            return (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => onSelectTemplate(tmpl.id)}
                className={`p-2.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/60 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="mb-2">
                  <TemplateMiniature
                    templateId={tmpl.id}
                    accentColor={selectedColor}
                    isSelected={isSelected}
                  />
                </div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {tmpl.name}
                  </span>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Discreet Color Palette */}
      <div className="pt-2">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
          Escolha uma cor de destaque:
        </label>
        <div className="flex flex-wrap items-center gap-2.5">
          {DISCREET_COLORS.map((col) => {
            const isSelected = selectedColor.toLowerCase() === col.hex.toLowerCase();
            return (
              <button
                key={col.hex}
                type="button"
                onClick={() => onSelectColor(col.hex)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-slate-900 dark:text-white ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shadow-xs shrink-0 flex items-center justify-center text-white"
                  style={{ backgroundColor: col.hex }}
                >
                  {isSelected && <Check className="w-2.5 h-2.5" />}
                </span>
                <span>{col.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
