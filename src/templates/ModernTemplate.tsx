import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, MessageSquare, Briefcase, GraduationCap, Award, Wrench, Languages, User } from 'lucide-react';
import { ResumeData, FontSizeOption } from '../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  const {
    dadosPessoais,
    objetivoProfissional,
    resumoProfissional,
    experiencias,
    formacao,
    cursos,
    habilidades,
    idiomas,
    corDestaque = '#2563eb',
    tamanhoFonte = 'normal',
    estiloFoto = 'circular',
    secoesVisiveis = {},
  } = data;

  const fontClasses: Record<FontSizeOption, { base: string; h1: string; h2: string; h3: string }> = {
    pequeno: {
      base: 'text-[11.5px] leading-relaxed',
      h1: 'text-2xl font-black',
      h2: 'text-xs font-semibold',
      h3: 'text-[11px] font-bold',
    },
    normal: {
      base: 'text-[13px] leading-relaxed',
      h1: 'text-3xl font-black',
      h2: 'text-sm font-semibold',
      h3: 'text-xs font-bold',
    },
    grande: {
      base: 'text-[14.5px] leading-relaxed',
      h1: 'text-4xl font-black',
      h2: 'text-base font-semibold',
      h3: 'text-sm font-bold',
    },
  };

  const currentFont = fontClasses[tamanhoFonte] || fontClasses.normal;

  const isVisible = (key: keyof typeof secoesVisiveis) => {
    return secoesVisiveis[key] !== false;
  };

  const shouldRenderPhoto = estiloFoto !== 'sem_foto' && dadosPessoais.foto;

  const photoBorderClass =
    estiloFoto === 'circular' ? 'rounded-full' : 'rounded-2xl';

  return (
    <div
      id="resume-printable-document"
      className={`resume-document bg-white text-slate-900 shadow-xl print:shadow-none w-full max-w-[800px] min-h-[1130px] mx-auto font-sans ${currentFont.base} relative flex flex-col overflow-hidden`}
    >
      {/* 1. VIBRANT MODERN HEADER BANNER */}
      <header
        className="p-8 sm:p-10 text-white relative flex flex-col sm:flex-row items-center justify-between gap-6 break-inside-avoid"
        style={{ backgroundColor: corDestaque }}
      >
        <div className="flex-1 text-center sm:text-left space-y-1">
          <h1 className={`${currentFont.h1} uppercase tracking-tight font-black leading-none`}>
            {dadosPessoais.nomeCompleto || 'Seu Nome Completo'}
          </h1>
          <p className={`${currentFont.h2} text-white/90 uppercase tracking-widest font-semibold pt-1`}>
            {dadosPessoais.cargoProfissao || 'Título Profissional'}
          </p>
        </div>

        {shouldRenderPhoto && (
          <div className="shrink-0">
            <img
              src={dadosPessoais.foto}
              alt={dadosPessoais.nomeCompleto || 'Foto'}
              className={`w-24 h-24 sm:w-28 sm:h-28 object-cover border-4 border-white/40 shadow-lg ${photoBorderClass}`}
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </header>

      {/* 2. TWO-COLUMN MODERN BODY */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12">
        {/* SIDEBAR COLUMN (Left 4 cols) */}
        <aside className="sm:col-span-4 bg-slate-50/80 p-6 sm:p-7 border-r border-slate-200/80 space-y-6">
          {/* Contacts */}
          <div className="space-y-3 break-inside-avoid">
            <h3
              className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b border-slate-200 flex items-center gap-1.5`}
              style={{ color: corDestaque }}
            >
              <User className="w-3.5 h-3.5" />
              <span>Contato</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-700">
              {dadosPessoais.telefone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="break-all">{dadosPessoais.telefone}</span>
                </div>
              )}

              {dadosPessoais.whatsapp && dadosPessoais.whatsapp !== dadosPessoais.telefone && (
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="break-all">{dadosPessoais.whatsapp}</span>
                </div>
              )}

              {dadosPessoais.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="break-all">{dadosPessoais.email}</span>
                </div>
              )}

              {(dadosPessoais.cidade || dadosPessoais.estado) && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    {[dadosPessoais.cidade, dadosPessoais.estado].filter(Boolean).join(' - ')}
                  </span>
                </div>
              )}

              {dadosPessoais.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="break-all">{dadosPessoais.linkedin}</span>
                </div>
              )}

              {dadosPessoais.sitePortfolio && (
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="break-all">{dadosPessoais.sitePortfolio}</span>
                </div>
              )}

              {dadosPessoais.endereco && (
                <div className="text-[11px] text-slate-500 pt-1">
                  {dadosPessoais.endereco}
                </div>
              )}
            </div>
          </div>

          {/* Formação (Sidebar) */}
          {isVisible('formacao') && formacao && formacao.length > 0 && (
            <div className="space-y-3 break-inside-avoid">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b border-slate-200 flex items-center gap-1.5`}
                style={{ color: corDestaque }}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Formação</span>
              </h3>

              <div className="space-y-3">
                {formacao.map((edu) => (
                  <div key={edu.id} className="text-xs break-inside-avoid">
                    <p className="font-bold text-slate-900 leading-tight">{edu.curso}</p>
                    <p className="text-[11px] text-slate-600 font-medium">{edu.instituicao}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {[edu.dataInicio, edu.dataConclusao].filter(Boolean).join(' — ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Habilidades (Sidebar) */}
          {isVisible('habilidades') && habilidades && habilidades.length > 0 && (
            <div className="space-y-3 break-inside-avoid">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b border-slate-200 flex items-center gap-1.5`}
                style={{ color: corDestaque }}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Habilidades</span>
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {habilidades.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200/90 text-slate-800 shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Idiomas (Sidebar) */}
          {isVisible('idiomas') && idiomas && idiomas.length > 0 && (
            <div className="space-y-3 break-inside-avoid">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b border-slate-200 flex items-center gap-1.5`}
                style={{ color: corDestaque }}
              >
                <Languages className="w-3.5 h-3.5" />
                <span>Idiomas</span>
              </h3>

              <div className="space-y-2">
                {idiomas.map((lang) => (
                  <div key={lang.id} className="text-xs break-inside-avoid">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-bold text-slate-800">{lang.idioma}</span>
                      <span className="text-[10px] font-semibold text-slate-500">{lang.nivel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* MAIN COLUMN (Right 8 cols) */}
        <main className="sm:col-span-8 p-6 sm:p-8 space-y-6">
          {/* Objetivo */}
          {isVisible('objetivo') && objetivoProfissional?.trim() && (
            <section className="space-y-2 break-inside-avoid">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b-2 border-slate-100 flex items-center gap-2`}
                style={{ color: corDestaque }}
              >
                <span>Objetivo Profissional</span>
              </h3>
              <p className="text-slate-700 leading-relaxed text-justify">
                {objetivoProfissional}
              </p>
            </section>
          )}

          {/* Resumo */}
          {isVisible('resumo') && resumoProfissional?.trim() && (
            <section className="space-y-2 break-inside-avoid">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b-2 border-slate-100 flex items-center gap-2`}
                style={{ color: corDestaque }}
              >
                <span>Perfil Profissional</span>
              </h3>
              <p className="text-slate-700 leading-relaxed text-justify whitespace-pre-line">
                {resumoProfissional}
              </p>
            </section>
          )}

          {/* Experiências */}
          {isVisible('experiencias') && experiencias && experiencias.length > 0 && (
            <section className="space-y-3">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b-2 border-slate-100 flex items-center gap-2 break-after-avoid`}
                style={{ color: corDestaque }}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experiência Profissional</span>
              </h3>

              <div className="space-y-4">
                {experiencias.map((exp) => (
                  <div key={exp.id} className="relative pl-3 border-l-2 border-slate-200 break-inside-avoid">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                      <h4 className="font-bold text-slate-900 text-sm">{exp.cargo}</h4>
                      <span className="text-[10px] font-bold text-slate-500">
                        {[exp.dataInicio, exp.empregoAtual ? 'Atual' : exp.dataTermino]
                          .filter(Boolean)
                          .join(' — ')}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-600 mb-1">
                      {exp.empresa} {exp.cidade ? `• ${exp.cidade}` : ''}
                    </p>

                    {exp.descricao && (
                      <p className="text-slate-700 leading-relaxed whitespace-pre-line text-justify text-xs">
                        {exp.descricao}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cursos e Certificações */}
          {isVisible('cursos') && cursos && cursos.length > 0 && (
            <section className="space-y-3">
              <h3
                className={`${currentFont.h3} uppercase tracking-wider font-extrabold pb-1 border-b-2 border-slate-100 flex items-center gap-2 break-after-avoid`}
                style={{ color: corDestaque }}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Cursos e Certificações</span>
              </h3>

              <div className="space-y-2.5">
                {cursos.map((cur) => (
                  <div key={cur.id} className="text-xs break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900">
                        {cur.nome} {cur.instituicao ? `— ${cur.instituicao}` : ''}
                      </span>
                      {cur.ano && (
                        <span className="text-[10px] font-bold text-slate-500">{cur.ano}</span>
                      )}
                    </div>
                    {cur.descricao && (
                      <p className="text-[11px] text-slate-600 mt-0.5">{cur.descricao}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
