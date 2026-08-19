import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, MessageSquare, Calendar } from 'lucide-react';
import { ResumeData, FontSizeOption, PhotoStyleOption } from '../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    dadosPessoais,
    objetivoProfissional,
    resumoProfissional,
    experiencias,
    formacao,
    cursos,
    habilidades,
    idiomas,
    corDestaque = '#4f46e5',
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
      h1: 'text-2xl font-black',
      h2: 'text-xs font-bold',
      h3: 'text-[11px] font-black',
    },
    normal: {
      base: 'text-[13px] leading-relaxed',
      h1: 'text-3xl font-black',
      h2: 'text-sm font-bold',
      h3: 'text-xs font-black',
    },
    grande: {
      base: 'text-[14.5px] leading-relaxed',
      h1: 'text-4xl font-black',
      h2: 'text-base font-bold',
      h3: 'text-sm font-black',
    },
  };

  const currentFont = fontClasses[tamanhoFonte] || fontClasses.normal;

  const isVisible = (key: keyof typeof secoesVisiveis) => {
    return secoesVisiveis[key] !== false;
  };

  const hasContacts =
    dadosPessoais.email ||
    dadosPessoais.telefone ||
    dadosPessoais.whatsapp ||
    dadosPessoais.cidade ||
    dadosPessoais.linkedin ||
    dadosPessoais.sitePortfolio ||
    dadosPessoais.endereco;

  const shouldRenderPhoto = estiloFoto !== 'sem_foto' && dadosPessoais.foto;

  const photoBorderClass =
    estiloFoto === 'circular' ? 'rounded-full' : 'rounded-lg';

  // Section renderers
  const renderSection = (key: string) => {
    switch (key) {
      case 'objetivo':
        if (!isVisible('objetivo') || !objetivoProfissional?.trim()) return null;
        return (
          <section key="objetivo" className="space-y-1.5">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Objetivo Profissional
            </h3>
            <p className="text-slate-700 leading-relaxed text-justify">
              {objetivoProfissional}
            </p>
          </section>
        );

      case 'resumo':
        if (!isVisible('resumo') || !resumoProfissional?.trim()) return null;
        return (
          <section key="resumo" className="space-y-1.5">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Resumo Profissional
            </h3>
            <p className="text-slate-700 leading-relaxed text-justify whitespace-pre-line">
              {resumoProfissional}
            </p>
          </section>
        );

      case 'experiencias':
        if (!isVisible('experiencias') || !experiencias || experiencias.length === 0) return null;
        return (
          <section key="experiencias" className="space-y-3">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Experiência Profissional
            </h3>
            <div className="space-y-4">
              {experiencias.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                    <h4 className="font-bold text-slate-900">{exp.empresa}</h4>
                    {(exp.dataInicio || exp.dataTermino || exp.cidade) && (
                      <span className="text-[10px] font-bold text-slate-500 shrink-0 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400 inline" />
                        {[exp.dataInicio, exp.empregoAtual ? 'Atualmente' : exp.dataTermino]
                          .filter(Boolean)
                          .join(' — ')}
                        {exp.cidade ? ` (${exp.cidade})` : ''}
                      </span>
                    )}
                  </div>
                  <p
                    className="font-bold italic mb-1 text-xs"
                    style={{ color: corDestaque }}
                  >
                    {exp.cargo}
                  </p>
                  {exp.descricao && (
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line text-justify">
                      {exp.descricao}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'formacao':
        if (!isVisible('formacao') || !formacao || formacao.length === 0) return null;
        return (
          <section key="formacao" className="space-y-2.5">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Formação Acadêmica
            </h3>
            <div className="space-y-2.5">
              {formacao.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="font-bold text-slate-900">{edu.curso}</span>
                    <span className="text-slate-600 ml-1.5">
                      ({edu.nivel}) — {edu.instituicao}
                    </span>
                  </div>
                  {(edu.dataInicio || edu.dataConclusao || edu.cidade) && (
                    <span className="text-[10px] font-bold text-slate-500 shrink-0">
                      {[edu.dataInicio, edu.dataConclusao].filter(Boolean).join(' — ')}
                      {edu.cidade ? ` | ${edu.cidade}` : ''}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'cursos':
        if (!isVisible('cursos') || !cursos || cursos.length === 0) return null;
        return (
          <section key="cursos" className="space-y-2.5">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Cursos e Certificações
            </h3>
            <div className="space-y-2">
              {cursos.map((cur) => (
                <div key={cur.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {cur.nome} {cur.instituicao ? `— ${cur.instituicao}` : ''}
                    </span>
                    {cur.ano && (
                      <span className="text-[10px] font-bold text-slate-500 shrink-0">
                        {cur.ano}
                      </span>
                    )}
                  </div>
                  {cur.descricao && (
                    <p className="text-[11px] text-slate-600 mt-0.5">{cur.descricao}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'habilidades':
        if (!isVisible('habilidades') || !habilidades || habilidades.length === 0) return null;
        return (
          <section key="habilidades" className="space-y-2">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Habilidades
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {habilidades.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        );

      case 'idiomas':
        if (!isVisible('idiomas') || !idiomas || idiomas.length === 0) return null;
        return (
          <section key="idiomas" className="space-y-2">
            <h3
              className={`${currentFont.h3} uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1`}
            >
              Idiomas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {idiomas.map((lang) => (
                <div key={lang.id} className="flex items-center justify-between border-b border-slate-100 pb-1">
                  <span className="font-bold text-slate-800">{lang.idioma}</span>
                  <span className="text-[11px] text-slate-500 italic font-medium">
                    {lang.nivel}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id="resume-printable-document"
      className={`resume-document bg-white text-slate-900 shadow-xl print:shadow-none w-full max-w-[800px] min-h-[1130px] p-8 sm:p-12 mx-auto rounded-none font-sans ${currentFont.base} relative flex flex-col`}
    >
      {/* HEADER: Heavy top border, bold name and subtitle */}
      <header className="border-b-4 border-slate-900 pb-6 mb-6 break-inside-avoid">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className={`${currentFont.h1} uppercase tracking-tighter text-slate-900 mb-1`}>
              {dadosPessoais.nomeCompleto || 'Seu Nome Completo'}
            </h1>
            <h2
              className={`${currentFont.h2} uppercase tracking-widest`}
              style={{ color: corDestaque }}
            >
              {dadosPessoais.cargoProfissao || 'Título Profissional'}
            </h2>

            {/* Contacts Row */}
            {hasContacts && (
              <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600">
                {dadosPessoais.telefone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{dadosPessoais.telefone}</span>
                  </span>
                )}

                {dadosPessoais.whatsapp && dadosPessoais.whatsapp !== dadosPessoais.telefone && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>WhatsApp: {dadosPessoais.whatsapp}</span>
                    </span>
                  </>
                )}

                {dadosPessoais.email && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{dadosPessoais.email}</span>
                    </span>
                  </>
                )}

                {(dadosPessoais.cidade || dadosPessoais.estado) && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>
                        {[dadosPessoais.cidade, dadosPessoais.estado].filter(Boolean).join(' - ')}
                      </span>
                    </span>
                  </>
                )}

                {dadosPessoais.linkedin && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Linkedin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{dadosPessoais.linkedin}</span>
                    </span>
                  </>
                )}

                {dadosPessoais.sitePortfolio && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{dadosPessoais.sitePortfolio}</span>
                    </span>
                  </>
                )}

                {dadosPessoais.endereco && (
                  <div className="w-full text-[11px] text-slate-400 mt-0.5">
                    {dadosPessoais.endereco}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Optional Photo */}
          {shouldRenderPhoto && (
            <div className="shrink-0 self-center sm:self-start">
              <img
                src={dadosPessoais.foto}
                alt={dadosPessoais.nomeCompleto || 'Foto'}
                className={`w-24 h-24 sm:w-28 sm:h-28 object-cover border-2 border-slate-200 shadow-sm ${photoBorderClass}`}
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>
      </header>

      {/* BODY SECTIONS in custom ordered sequence */}
      <div className="flex-1 space-y-6">
        {ordemSecoes.map((secKey) => renderSection(secKey))}
      </div>
    </div>
  );
};
