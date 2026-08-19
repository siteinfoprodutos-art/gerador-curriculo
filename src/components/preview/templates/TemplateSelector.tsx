import React from 'react';
import {
  Palette,
  LayoutTemplate,
  Check,
  Type,
  Image as ImageIcon,
  Layers,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import {
  ResumeData,
  ResumeTemplateId,
  FontSizeOption,
  PhotoStyleOption,
  SectionKey,
} from '../../../types/resume';
import {
  TEMPLATES,
  ACCENT_COLORS,
  SECTION_NAMES_MAP,
  DEFAULT_SECTION_ORDER,
} from '../../../config/constants';
import { TemplateMiniature } from '../TemplateMiniature';

interface TemplateSelectorProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  data,
  onChange,
}) => {
  const currentTemplate = data.modeloEscolhido || 'classico';
  const currentColor = data.corDestaque || '#2563eb';
  const currentFontSize: FontSizeOption = data.tamanhoFonte || 'normal';
  const currentPhotoStyle: PhotoStyleOption = data.estiloFoto || 'circular';
  const visibleSections = data.secoesVisiveis || {};
  const sectionOrder: SectionKey[] = data.ordemSecoes && data.ordemSecoes.length > 0
    ? data.ordemSecoes
    : (DEFAULT_SECTION_ORDER as SectionKey[]);

  // Update handlers
  const handleTemplateSelect = (templateId: ResumeTemplateId) => {
    onChange({
      ...data,
      modeloEscolhido: templateId,
    });
  };

  const handleColorChange = (hex: string) => {
    onChange({
      ...data,
      corDestaque: hex,
    });
  };

  const handleFontSizeChange = (size: FontSizeOption) => {
    onChange({
      ...data,
      tamanhoFonte: size,
    });
  };

  const handlePhotoStyleChange = (style: PhotoStyleOption) => {
    onChange({
      ...data,
      estiloFoto: style,
    });
  };

  const handleToggleSection = (secKey: keyof typeof visibleSections) => {
    const isCurrentlyVisible = visibleSections[secKey] !== false;
    onChange({
      ...data,
      secoesVisiveis: {
        ...visibleSections,
        [secKey]: !isCurrentlyVisible,
      },
    });
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...sectionOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newOrder.length) return;

    const [moved] = newOrder.splice(index, 1);
    newOrder.splice(targetIndex, 0, moved);

    onChange({
      ...data,
      ordemSecoes: newOrder,
    });
  };

  return (
    <div id="template-customizer-panel" className="space-y-6">
      {/* 1. SELEÇÃO DE MODELO COM MINIATURAS REAIS */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                Escolha seu modelo
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selecione o estilo visual do seu currículo. Todos os seus dados são preservados.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
            4 Modelos Reais
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-1">
          {TEMPLATES.map((tmpl) => {
            const isSelected = currentTemplate === tmpl.id;
            return (
              <button
                key={tmpl.id}
                type="button"
                id={`btn-model-${tmpl.id}`}
                onClick={() => handleTemplateSelect(tmpl.id)}
                className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between group relative cursor-pointer ${
                  isSelected
                    ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/80 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                {/* Miniature Visual */}
                <div className="mb-2.5 relative">
                  <TemplateMiniature
                    templateId={tmpl.id}
                    accentColor={currentColor}
                    isSelected={isSelected}
                  />

                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-indigo-600 text-white rounded-full p-1 shadow-md">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                {/* Model Info */}
                <div>
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-xs font-black text-slate-900 dark:text-white block">
                      {tmpl.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                    {tmpl.subtitle}
                  </span>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                    {tmpl.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. PERSONALIZAR CURRÍCULO */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Personalizar currículo
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ajuste as cores, tipografia, foto e exibição das seções em tempo real
            </p>
          </div>
        </div>

        {/* 2.1 COR DE DESTAQUE */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <Palette className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Cor de destaque</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {ACCENT_COLORS.map((color) => {
              const isSelected = currentColor.toLowerCase() === color.hex.toLowerCase();
              return (
                <button
                  key={color.id}
                  type="button"
                  id={`btn-color-${color.id}`}
                  onClick={() => handleColorChange(color.hex)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-slate-900 dark:text-white shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: color.hex }}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                  </span>
                  <span className="truncate">{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2.2 TAMANHO DA FONTE & ESTILO DA FOTO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100 dark:border-slate-700">
          {/* Tamanho da Fonte */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <Type className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Tamanho da fonte</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'pequeno', label: 'Pequeno', desc: 'Mais denso' },
                  { id: 'normal', label: 'Normal', desc: 'Recomendado' },
                  { id: 'grande', label: 'Grande', desc: 'Mais legível' },
                ] as const
              ).map((f) => {
                const isSelected = currentFontSize === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    id={`btn-fontsize-${f.id}`}
                    onClick={() => handleFontSizeChange(f.id)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-slate-900 dark:text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-bold">{f.label}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{f.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Estilo da Foto */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Estilo da foto</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'sem_foto', label: 'Sem foto', desc: 'Ocultar foto' },
                  { id: 'circular', label: 'Circular', desc: 'Arredondada' },
                  { id: 'quadrada', label: 'Quadrada', desc: 'Canto reto' },
                ] as const
              ).map((p) => {
                const isSelected = currentPhotoStyle === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    id={`btn-photostyle-${p.id}`}
                    onClick={() => handlePhotoStyleChange(p.id)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-slate-900 dark:text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <span className="block text-xs font-bold">{p.label}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{p.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2.3 CONTROLE DE SEÇÕES VISÍVEIS E REORDENAÇÃO */}
        <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-700">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Seções e Ordem de Exibição</span>
            </div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              Use as setas ↑ ↓ para reorganizar a ordem no currículo
            </span>
          </div>

          <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
            Desativar uma seção não apaga seus dados. Ela apenas deixará de aparecer visualmente no documento.
          </p>

          <div className="space-y-2 pt-1">
            {sectionOrder.map((secKey, index) => {
              const isVisible = visibleSections[secKey] !== false;
              const name = SECTION_NAMES_MAP[secKey] || secKey;

              return (
                <div
                  key={secKey}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                    isVisible
                      ? 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 shadow-2xs'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200/60 dark:border-slate-800 text-slate-400'
                  }`}
                >
                  {/* Left: Checkbox / Toggle */}
                  <label className="flex items-center gap-3 cursor-pointer select-none flex-1">
                    <input
                      type="checkbox"
                      checked={isVisible}
                      onChange={() => handleToggleSection(secKey)}
                      className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
                    />
                    <div className="flex items-center gap-2">
                      {isVisible ? (
                        <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      <span
                        className={`text-xs font-bold ${
                          isVisible
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-400 dark:text-slate-500 line-through'
                        }`}
                      >
                        {name}
                      </span>
                    </div>
                  </label>

                  {/* Right: Reorder Up/Down buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMoveSection(index, 'up')}
                      className={`p-1.5 rounded-lg border text-xs font-bold transition-all ${
                        index === 0
                          ? 'border-transparent text-slate-300 dark:text-slate-600 cursor-not-allowed'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                      title="Mover para cima"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === sectionOrder.length - 1}
                      onClick={() => handleMoveSection(index, 'down')}
                      className={`p-1.5 rounded-lg border text-xs font-bold transition-all ${
                        index === sectionOrder.length - 1
                          ? 'border-transparent text-slate-300 dark:text-slate-600 cursor-not-allowed'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                      title="Mover para baixo"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
