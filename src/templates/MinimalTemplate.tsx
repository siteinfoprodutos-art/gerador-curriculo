import React from 'react';
import { ResumeData, FontSizeOption } from '../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    dadosPessoais,
    objetivoProfissional,
    resumoProfissional,
    experiencias,
    formacao,
    cursos,
    habilidades,
    idiomas,
    corDestaque = '#0f172a',
    tamanhoFonte = 'normal',
    estiloFoto = 'circular',
    secoesVisiveis = {},
    ordemSecoes = [
      'resumo',
      'objetivo',
      'experiencias',
      'formacao',
      'cursos',
      'habilidades',
      'idiomas',
    ],
  } = data;

  const fontClasses: Record<FontSizeOption, { base: string; h1: string; h2: string; h3: string }> = {
    pequeno: {
      base: 'text-[11.5px] leading-relaxed',
      h1: 'text-2xl font-light tracking-tight',
      h2: 'text-xs font-medium tracking-widest',
      h3: 'text-[10px] font-bold tracking-[0.25em]',
    },
    normal: {
      base: 'text-[13px] leading-relaxed',
      h1: 'text-3xl font-light tracking-tight',
      h2: 'text-sm font-medium tracking-widest',
      h3: 'text-[11px] font-bold tracking-[0.25em]',
    },
    grande: {
      base: 'text-[14.5px] leading-relaxed',
      h1: 'text-4xl font-light tracking-tight',
      h2: 'text-base font-medium tracking-widest',
      h3: 'text-xs font-bold tracking-[0.25em]',
    },
  };

  const currentFont = fontClasses[tamanhoFonte] || fontClasses.normal;

  const isVisible = (key: keyof typeof secoesVisiveis) => {
    return secoesVisiveis[key] !== false;
  };

  const shouldRenderPhoto = estiloFoto !== 'sem_foto' && dadosPessoais.foto;

  const photoBorderClass =
    estiloFoto === 'circular' ? 'rounded-full' : 'rounded-none';

  const contactsList = [
    dadosPessoais.telefone,
    dadosPessoais.whatsapp && dadosPessoais.whatsapp !== dadosPessoais.telefone
      ? `Whats: ${dadosPessoais.whatsapp}`
      : null,
    dadosPessoais.email,
    [dadosPessoais.cidade, dadosPessoais.estado].filter(Boolean).join(' - ') || null,
    dadosPessoais.linkedin,
    dadosPessoais.sitePortfolio,
  ].filter(Boolean);

  const renderSection = (key: string) => {
    switch (key) {
      case 'objetivo':
        if (!isVisible('objetivo') || !objetivoProfissional?.trim()) return null;
        return (
          <div key="objetivo" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2 break-inside-avoid">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold`}>
                Objetivo
              </h3>
            </div>
            <div className="sm:col-span-9">
              <p className="text-slate-800 leading-relaxed text-justify">
                {objetivoProfissional}
              </p>
            </div>
          </div>
        );

      case 'resumo':
        if (!isVisible('resumo') || !resumoProfissional?.trim()) return null;
        return (
          <div key="resumo" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2 break-inside-avoid">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold`}>
                Perfil
              </h3>
            </div>
            <div className="sm:col-span-9">
              <p className="text-slate-800 leading-relaxed text-justify whitespace-pre-line">
                {resumoProfissional}
              </p>
            </div>
          </div>
        );

      case 'experiencias':
        if (!isVisible('experiencias') || !experiencias || experiencias.length === 0) return null;
        return (
          <div key="experiencias" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold break-after-avoid`}>
                Experiência
              </h3>
            </div>
            <div className="sm:col-span-9 space-y-5">
              {experiencias.map((exp) => (
                <div key={exp.id} className="space-y-1 break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-bold text-slate-900 tracking-tight">{exp.cargo}</h4>
                    <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                      {[exp.dataInicio, exp.empregoAtual ? 'Presente' : exp.dataTermino]
                        .filter(Boolean)
                        .join(' — ')}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    {exp.empresa} {exp.cidade ? `• ${exp.cidade}` : ''}
                  </p>
                  {exp.descricao && (
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line text-justify pt-0.5">
                      {exp.descricao}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'formacao':
        if (!isVisible('formacao') || !formacao || formacao.length === 0) return null;
        return (
          <div key="formacao" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold break-after-avoid`}>
                Formação
              </h3>
            </div>
            <div className="sm:col-span-9 space-y-3">
              {formacao.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 break-inside-avoid">
                  <div>
                    <span className="font-bold text-slate-900">{edu.curso}</span>
                    <span className="text-slate-500 ml-1.5 font-light">
                      ({edu.nivel}) — {edu.instituicao}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                    {[edu.dataInicio, edu.dataConclusao].filter(Boolean).join(' — ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cursos':
        if (!isVisible('cursos') || !cursos || cursos.length === 0) return null;
        return (
          <div key="cursos" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold break-after-avoid`}>
                Cursos
              </h3>
            </div>
            <div className="sm:col-span-9 space-y-2">
              {cursos.map((cur) => (
                <div key={cur.id} className="flex items-baseline justify-between gap-2 break-inside-avoid">
                  <span className="text-slate-800">
                    <strong className="font-bold">{cur.nome}</strong>{' '}
                    {cur.instituicao ? `(${cur.instituicao})` : ''}
                  </span>
                  {cur.ano && (
                    <span className="text-[10px] text-slate-400 font-medium">{cur.ano}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'habilidades':
        if (!isVisible('habilidades') || !habilidades || habilidades.length === 0) return null;
        return (
          <div key="habilidades" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2 break-inside-avoid">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold`}>
                Competências
              </h3>
            </div>
            <div className="sm:col-span-9">
              <p className="text-slate-800 leading-relaxed">
                {habilidades.join('  •  ')}
              </p>
            </div>
          </div>
        );

      case 'idiomas':
        if (!isVisible('idiomas') || !idiomas || idiomas.length === 0) return null;
        return (
          <div key="idiomas" className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-2 break-inside-avoid">
            <div className="sm:col-span-3">
              <h3 className={`${currentFont.h3} uppercase text-slate-400 font-extrabold`}>
                Idiomas
              </h3>
            </div>
            <div className="sm:col-span-9 flex flex-wrap gap-x-6 gap-y-1">
              {idiomas.map((lang) => (
                <span key={lang.id} className="text-slate-800">
                  <strong className="font-bold">{lang.idioma}</strong>{' '}
                  <span className="text-slate-400 text-xs">({lang.nivel})</span>
                </span>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id="resume-printable-document"
      className={`resume-document bg-white text-slate-900 shadow-xl print:shadow-none w-full max-w-[800px] min-h-[1130px] p-10 sm:p-14 mx-auto font-sans ${currentFont.base} relative flex flex-col`}
    >
      {/* HEADER: Spacious and editorial */}
      <header className="pb-8 mb-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start gap-6 break-inside-avoid">
        <div className="space-y-1.5 max-w-xl">
          <h1 className={`${currentFont.h1} text-slate-900`}>
            {dadosPessoais.nomeCompleto || 'Seu Nome Completo'}
          </h1>
          <h2
            className={`${currentFont.h2} uppercase font-semibold`}
            style={{ color: corDestaque }}
          >
            {dadosPessoais.cargoProfissao || 'Título Profissional'}
          </h2>

          {/* Minimalist Inline Contacts */}
          {contactsList.length > 0 && (
            <p className="text-xs text-slate-500 pt-2 font-normal leading-relaxed">
              {contactsList.join('   /   ')}
            </p>
          )}

          {dadosPessoais.endereco && (
            <p className="text-[11px] text-slate-400 font-light">
              {dadosPessoais.endereco}
            </p>
          )}
        </div>

        {shouldRenderPhoto && (
          <div className="shrink-0">
            <img
              src={dadosPessoais.foto}
              alt={dadosPessoais.nomeCompleto || 'Foto'}
              className={`w-24 h-24 object-cover grayscale contrast-110 shadow-xs ${photoBorderClass}`}
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </header>

      {/* SECTIONS with generous whitespace */}
      <div className="flex-1 space-y-5 divide-y divide-slate-100">
        {ordemSecoes.map((secKey) => renderSection(secKey))}
      </div>
    </div>
  );
};
