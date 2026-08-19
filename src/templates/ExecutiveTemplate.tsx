import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, MessageSquare, Briefcase, GraduationCap, Award, Shield, CheckCircle2 } from 'lucide-react';
import { ResumeData, FontSizeOption } from '../types/resume';

interface TemplateProps {
  data: ResumeData;
}

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ data }) => {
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
      h1: 'text-2xl font-serif font-black tracking-tight',
      h2: 'text-xs font-bold tracking-wider',
      h3: 'text-[11px] font-serif font-black tracking-widest',
    },
    normal: {
      base: 'text-[13px] leading-relaxed',
      h1: 'text-3xl font-serif font-black tracking-tight',
      h2: 'text-sm font-bold tracking-wider',
      h3: 'text-xs font-serif font-black tracking-widest',
    },
    grande: {
      base: 'text-[14.5px] leading-relaxed',
      h1: 'text-4xl font-serif font-black tracking-tight',
      h2: 'text-base font-bold tracking-wider',
      h3: 'text-sm font-serif font-black tracking-widest',
    },
  };

  const currentFont = fontClasses[tamanhoFonte] || fontClasses.normal;

  const isVisible = (key: keyof typeof secoesVisiveis) => {
    return secoesVisiveis[key] !== false;
  };

  const shouldRenderPhoto = estiloFoto !== 'sem_foto' && dadosPessoais.foto;

  const photoBorderClass =
    estiloFoto === 'circular' ? 'rounded-full' : 'rounded-md';

  // Get Initials for Executive Monogram
  const getInitials = (name: string) => {
    if (!name) return 'EX';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const renderSection = (key: string) => {
    switch (key) {
      case 'objetivo':
        if (!isVisible('objetivo') || !objetivoProfissional?.trim()) return null;
        return (
          <section key="objetivo" className="space-y-2 break-inside-avoid">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900">
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Objetivo Executivo
              </h3>
            </div>
            <p className="text-slate-800 leading-relaxed text-justify">
              {objetivoProfissional}
            </p>
          </section>
        );

      case 'resumo':
        if (!isVisible('resumo') || !resumoProfissional?.trim()) return null;
        return (
          <section key="resumo" className="space-y-2 break-inside-avoid">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900">
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Perfil & Síntese Executiva
              </h3>
            </div>
            <p className="text-slate-800 leading-relaxed text-justify whitespace-pre-line bg-slate-50/70 p-3.5 rounded-lg border-l-4 border-slate-900">
              {resumoProfissional}
            </p>
          </section>
        );

      case 'experiencias':
        if (!isVisible('experiencias') || !experiencias || experiencias.length === 0) return null;
        return (
          <section key="experiencias" className="space-y-3">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900 break-after-avoid">
              <Briefcase className="w-3.5 h-3.5 text-slate-900" />
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Trajetória Profissional
              </h3>
            </div>

            <div className="space-y-4">
              {experiencias.map((exp) => (
                <div key={exp.id} className="space-y-1 break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-bold text-slate-900 text-sm">{exp.cargo}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                      {[exp.dataInicio, exp.empregoAtual ? 'Atualidade' : exp.dataTermino]
                        .filter(Boolean)
                        .join(' — ')}
                    </span>
                  </div>

                  <p className="text-xs font-semibold" style={{ color: corDestaque }}>
                    {exp.empresa} {exp.cidade ? `• ${exp.cidade}` : ''}
                  </p>

                  {exp.descricao && (
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line text-justify text-xs pt-1">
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
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900 break-after-avoid">
              <GraduationCap className="w-3.5 h-3.5 text-slate-900" />
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Formação Acadêmica & Titulações
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {formacao.map((edu) => (
                <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 break-inside-avoid">
                  <div>
                    <span className="font-bold text-slate-900">{edu.curso}</span>
                    <span className="text-slate-700 ml-1.5 font-medium">
                      ({edu.nivel}) — {edu.instituicao}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 shrink-0">
                    {[edu.dataInicio, edu.dataConclusao].filter(Boolean).join(' — ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'cursos':
        if (!isVisible('cursos') || !cursos || cursos.length === 0) return null;
        return (
          <section key="cursos" className="space-y-2">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900 break-after-avoid">
              <Award className="w-3.5 h-3.5 text-slate-900" />
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Especializações & Certificações
              </h3>
            </div>

            <div className="space-y-2">
              {cursos.map((cur) => (
                <div key={cur.id} className="flex items-baseline justify-between gap-2 text-xs break-inside-avoid">
                  <span className="font-bold text-slate-900">
                    {cur.nome} {cur.instituicao ? `— ${cur.instituicao}` : ''}
                  </span>
                  {cur.ano && (
                    <span className="text-[10px] font-bold text-slate-500">{cur.ano}</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'habilidades':
        if (!isVisible('habilidades') || !habilidades || habilidades.length === 0) return null;
        return (
          <section key="habilidades" className="space-y-2 break-inside-avoid">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900">
              <Shield className="w-3.5 h-3.5 text-slate-900" />
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Competências de Liderança & Técnicas
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {habilidades.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: corDestaque }} />
                  <span className="font-semibold">{skill}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'idiomas':
        if (!isVisible('idiomas') || !idiomas || idiomas.length === 0) return null;
        return (
          <section key="idiomas" className="space-y-2 break-inside-avoid">
            <div className="flex items-center gap-2 pb-1 border-b-2 border-slate-900">
              <h3 className={`${currentFont.h3} uppercase text-slate-900`}>
                Idiomas & Fluência
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
              {idiomas.map((lang) => (
                <div key={lang.id} className="text-xs">
                  <span className="font-bold text-slate-900">{lang.idioma}: </span>
                  <span className="text-slate-600 font-medium">{lang.nivel}</span>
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
      className={`resume-document bg-white text-slate-900 shadow-xl print:shadow-none w-full max-w-[800px] min-h-[1130px] p-8 sm:p-12 mx-auto font-sans ${currentFont.base} relative flex flex-col border-t-8`}
      style={{ borderTopColor: corDestaque }}
    >
      {/* EXECUTIVE HEADER: Monogram + Name + Title + Contacts Bar */}
      <header className="pb-6 mb-6 border-b border-slate-300 break-inside-avoid">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex items-center gap-5 text-center sm:text-left">
            {/* Monogram Crest */}
            {!shouldRenderPhoto && (
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-serif font-extrabold text-2xl shadow-sm shrink-0"
                style={{ backgroundColor: corDestaque }}
              >
                {getInitials(dadosPessoais.nomeCompleto)}
              </div>
            )}

            <div>
              <h1 className={`${currentFont.h1} text-slate-900 uppercase`}>
                {dadosPessoais.nomeCompleto || 'Seu Nome Completo'}
              </h1>
              <h2
                className={`${currentFont.h2} uppercase font-bold tracking-widest`}
                style={{ color: corDestaque }}
              >
                {dadosPessoais.cargoProfissao || 'Executivo / Liderança'}
              </h2>
            </div>
          </div>

          {shouldRenderPhoto && (
            <div className="shrink-0">
              <img
                src={dadosPessoais.foto}
                alt={dadosPessoais.nomeCompleto || 'Foto'}
                className={`w-24 h-24 object-cover border-2 border-slate-900 shadow-md ${photoBorderClass}`}
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>

        {/* Contacts Strip */}
        <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs text-slate-700 font-medium">
          {dadosPessoais.telefone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>{dadosPessoais.telefone}</span>
            </span>
          )}

          {dadosPessoais.whatsapp && (
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>{dadosPessoais.whatsapp}</span>
            </span>
          )}

          {dadosPessoais.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>{dadosPessoais.email}</span>
            </span>
          )}

          {(dadosPessoais.cidade || dadosPessoais.estado) && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>
                {[dadosPessoais.cidade, dadosPessoais.estado].filter(Boolean).join(' - ')}
              </span>
            </span>
          )}

          {dadosPessoais.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5 text-slate-500" />
              <span>{dadosPessoais.linkedin}</span>
            </span>
          )}

          {dadosPessoais.sitePortfolio && (
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{dadosPessoais.sitePortfolio}</span>
            </span>
          )}
        </div>
      </header>

      {/* SECTIONS */}
      <div className="flex-1 space-y-6">
        {ordemSecoes.map((secKey) => renderSection(secKey))}
      </div>
    </div>
  );
};
