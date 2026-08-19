import React from 'react';
import { ResumeTemplateId } from '../../types/resume';

interface TemplateMiniatureProps {
  templateId: ResumeTemplateId;
  accentColor: string;
  isSelected?: boolean;
}

export const TemplateMiniature: React.FC<TemplateMiniatureProps> = ({
  templateId,
  accentColor,
  isSelected,
}) => {
  return (
    <div
      className={`w-full aspect-[210/297] rounded-lg overflow-hidden bg-white border ${
        isSelected
          ? 'border-indigo-600 shadow-md ring-2 ring-indigo-500/20'
          : 'border-slate-200 shadow-2xs'
      } relative select-none transition-all flex flex-col p-2.5 sm:p-3 text-[5px]`}
    >
      {/* 1. CLÁSSICO MINIATURE */}
      {templateId === 'classico' && (
        <div className="w-full h-full flex flex-col justify-between">
          <div>
            {/* Top heavy black border + Title */}
            <div className="border-b-2 border-slate-900 pb-1 mb-1.5 flex justify-between items-start">
              <div>
                <div className="w-16 h-1.5 bg-slate-900 rounded-2xs mb-0.5" />
                <div
                  className="w-10 h-1 rounded-2xs"
                  style={{ backgroundColor: accentColor }}
                />
              </div>
              <div className="w-4 h-4 rounded-full bg-slate-200 shrink-0" />
            </div>

            {/* Contacts line */}
            <div className="flex gap-1 mb-2">
              <div className="w-6 h-0.5 bg-slate-300 rounded-2xs" />
              <div className="w-6 h-0.5 bg-slate-300 rounded-2xs" />
              <div className="w-6 h-0.5 bg-slate-300 rounded-2xs" />
            </div>

            {/* Section 1: Resumo */}
            <div className="space-y-1 mb-2">
              <div className="w-12 h-1 bg-slate-800 rounded-2xs border-b border-slate-200 pb-0.5" />
              <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
              <div className="w-5/6 h-0.5 bg-slate-200 rounded-2xs" />
            </div>

            {/* Section 2: Experiências */}
            <div className="space-y-1 mb-2">
              <div className="w-14 h-1 bg-slate-800 rounded-2xs border-b border-slate-200 pb-0.5" />
              <div className="flex justify-between">
                <div className="w-10 h-0.5 bg-slate-700 rounded-2xs" />
                <div className="w-6 h-0.5 bg-slate-300 rounded-2xs" />
              </div>
              <div
                className="w-8 h-0.5 rounded-2xs"
                style={{ backgroundColor: accentColor }}
              />
              <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
              <div className="w-4/5 h-0.5 bg-slate-200 rounded-2xs" />
            </div>

            {/* Section 3: Formação */}
            <div className="space-y-1">
              <div className="w-12 h-1 bg-slate-800 rounded-2xs border-b border-slate-200 pb-0.5" />
              <div className="w-3/4 h-0.5 bg-slate-300 rounded-2xs" />
            </div>
          </div>

          <div className="w-full pt-1 border-t border-slate-100 flex justify-between">
            <div className="w-8 h-0.5 bg-slate-200" />
            <div className="w-4 h-0.5 bg-slate-200" />
          </div>
        </div>
      )}

      {/* 2. MODERNO MINIATURE */}
      {templateId === 'moderno' && (
        <div className="w-full h-full flex flex-col">
          {/* Vibrant header banner with accent color */}
          <div
            className="w-full -mx-2.5 -mt-2.5 p-1.5 sm:p-2 mb-1.5 flex justify-between items-center text-white"
            style={{ backgroundColor: accentColor }}
          >
            <div>
              <div className="w-14 h-1.5 bg-white rounded-2xs mb-0.5" />
              <div className="w-8 h-1 bg-white/70 rounded-2xs" />
            </div>
            <div className="w-4 h-4 rounded-full bg-white/40 shrink-0" />
          </div>

          {/* 2-Column Grid */}
          <div className="grid grid-cols-12 gap-1 flex-1">
            {/* Sidebar Column */}
            <div className="col-span-4 bg-slate-50 -ml-2.5 p-1 space-y-1.5 border-r border-slate-100">
              <div className="w-6 h-1 rounded-2xs" style={{ backgroundColor: accentColor }} />
              <div className="w-full h-0.5 bg-slate-300 rounded-2xs" />
              <div className="w-full h-0.5 bg-slate-300 rounded-2xs" />

              <div className="w-6 h-1 rounded-2xs mt-1" style={{ backgroundColor: accentColor }} />
              <div className="flex flex-wrap gap-0.5">
                <div className="w-4 h-1 bg-slate-200 rounded-2xs" />
                <div className="w-3 h-1 bg-slate-200 rounded-2xs" />
              </div>
            </div>

            {/* Main Column */}
            <div className="col-span-8 p-0.5 space-y-1.5">
              <div className="w-12 h-1 rounded-2xs" style={{ backgroundColor: accentColor }} />
              <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
              <div className="w-4/5 h-0.5 bg-slate-200 rounded-2xs" />

              <div className="w-12 h-1 rounded-2xs mt-1" style={{ backgroundColor: accentColor }} />
              <div className="pl-1 border-l border-slate-300 space-y-0.5">
                <div className="w-10 h-0.5 bg-slate-700 rounded-2xs" />
                <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MINIMALISTA MINIATURE */}
      {templateId === 'minimalista' && (
        <div className="w-full h-full flex flex-col justify-between p-0.5">
          <div>
            {/* Editorial Title */}
            <div className="border-b border-slate-100 pb-1.5 mb-2">
              <div className="w-20 h-1.5 bg-slate-800 rounded-2xs mb-0.5 font-light" />
              <div
                className="w-10 h-0.5 rounded-2xs"
                style={{ backgroundColor: accentColor }}
              />
              <div className="w-full h-0.5 bg-slate-200 mt-1" />
            </div>

            {/* Asymmetric Section 1 */}
            <div className="grid grid-cols-12 gap-1 mb-2">
              <div className="col-span-4">
                <div className="w-8 h-1 bg-slate-400 rounded-2xs" />
              </div>
              <div className="col-span-8 space-y-0.5">
                <div className="w-full h-0.5 bg-slate-300 rounded-2xs" />
                <div className="w-5/6 h-0.5 bg-slate-200 rounded-2xs" />
              </div>
            </div>

            {/* Asymmetric Section 2 */}
            <div className="grid grid-cols-12 gap-1 mb-2">
              <div className="col-span-4">
                <div className="w-8 h-1 bg-slate-400 rounded-2xs" />
              </div>
              <div className="col-span-8 space-y-0.5">
                <div className="w-12 h-0.5 bg-slate-700 rounded-2xs" />
                <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
              </div>
            </div>

            {/* Asymmetric Section 3 */}
            <div className="grid grid-cols-12 gap-1">
              <div className="col-span-4">
                <div className="w-8 h-1 bg-slate-400 rounded-2xs" />
              </div>
              <div className="col-span-8 space-y-0.5">
                <div className="w-full h-0.5 bg-slate-300 rounded-2xs" />
              </div>
            </div>
          </div>

          <div className="w-full pt-1 flex justify-end">
            <div className="w-6 h-0.5 bg-slate-200" />
          </div>
        </div>
      )}

      {/* 4. EXECUTIVO MINIATURE */}
      {templateId === 'executivo' && (
        <div className="w-full h-full flex flex-col justify-between">
          {/* Top thick accent stripe */}
          <div
            className="w-full h-1 -mx-2.5 -mt-2.5 mb-1.5"
            style={{ backgroundColor: accentColor }}
          />

          <div>
            {/* Header with Monogram */}
            <div className="border-b border-slate-300 pb-1.5 mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div
                  className="w-4 h-4 rounded-xs flex items-center justify-center text-[4px] text-white font-bold"
                  style={{ backgroundColor: accentColor }}
                >
                  EX
                </div>
                <div>
                  <div className="w-14 h-1.5 bg-slate-900 rounded-2xs mb-0.5" />
                  <div
                    className="w-8 h-0.5 rounded-2xs"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>
              </div>
            </div>

            {/* Section 1: Síntese */}
            <div className="space-y-0.5 mb-1.5">
              <div className="w-14 h-1 bg-slate-900 border-b border-slate-900 pb-0.5" />
              <div className="bg-slate-50 p-1 border-l border-slate-900 space-y-0.5">
                <div className="w-full h-0.5 bg-slate-300 rounded-2xs" />
                <div className="w-4/5 h-0.5 bg-slate-200 rounded-2xs" />
              </div>
            </div>

            {/* Section 2: Trajetória */}
            <div className="space-y-0.5 mb-1.5">
              <div className="w-14 h-1 bg-slate-900 border-b border-slate-900 pb-0.5" />
              <div className="w-10 h-0.5 bg-slate-800" />
              <div className="w-full h-0.5 bg-slate-200" />
            </div>

            {/* Section 3: Competências */}
            <div className="space-y-0.5">
              <div className="w-14 h-1 bg-slate-900 border-b border-slate-900 pb-0.5" />
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-full h-0.5 bg-slate-200" />
                <div className="w-full h-0.5 bg-slate-200" />
              </div>
            </div>
          </div>

          <div className="w-full pt-1 border-t border-slate-200 flex justify-between">
            <div className="w-10 h-0.5 bg-slate-300" />
            <div className="w-4 h-0.5 bg-slate-300" />
          </div>
        </div>
      )}
    </div>
  );
};
