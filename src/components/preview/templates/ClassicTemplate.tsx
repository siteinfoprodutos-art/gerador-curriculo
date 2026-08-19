import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, MessageSquare, Calendar } from 'lucide-react';
import { ResumeData } from '../../../types/resume';

interface ClassicTemplateProps {
  data: ResumeData;
  scale?: number;
}

export const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ data }) => {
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
  } = data;

  const hasContacts =
    dadosPessoais.email ||
    dadosPessoais.telefone ||
    dadosPessoais.whatsapp ||
    dadosPessoais.cidade ||
    dadosPessoais.linkedin ||
    dadosPessoais.sitePortfolio ||
    dadosPessoais.endereco;

  return (
    <div
      id="resume-document-classic"
      className="bg-white text-slate-900 shadow-2xl print:shadow-none w-full max-w-[800px] min-h-[1130px] p-8 sm:p-12 mx-auto rounded-none transition-all font-sans text-[13px] leading-relaxed relative flex flex-col selection:bg-slate-200"
      style={{ boxSizing: 'border-box' }}
    >
      {/* HEADER: Heavy top border, bold name and subtitle matching Professional Polish */}
      <header className="border-b-4 border-slate-900 pb-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-slate-900 mb-1">
              {dadosPessoais.nomeCompleto || 'Rodrigo Silva dos Santos'}
            </h1>
            <h2
              className="text-sm sm:text-base font-bold uppercase tracking-widest"
              style={{ color: corDestaque }}
            >
              {dadosPessoais.cargoProfissao || 'Engenheiro de Software Sênior'}
            </h2>

            {/* Contacts Row */}
            {hasContacts && (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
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
          {dadosPessoais.foto && (
            <div className="shrink-0 self-center sm:self-start">
              <img
                src={dadosPessoais.foto}
                alt={dadosPessoais.nomeCompleto || 'Foto do perfil'}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover border-2 border-slate-200 shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </div>
      </header>

      {/* BODY SECTIONS */}
      <div className="flex-1 space-y-6">
        {/* 1. OBJETIVO PROFISSIONAL */}
        {objetivoProfissional && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
              Objetivo Profissional
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed text-justify">
              {objetivoProfissional}
            </p>
          </section>
        )}

        {/* 2. RESUMO PROFISSIONAL */}
        {resumoProfissional && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-2.5">
              Resumo Profissional
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed text-justify whitespace-pre-line">
              {resumoProfissional}
            </p>
          </section>
        )}

        {/* 3. EXPERIÊNCIA PROFISSIONAL */}
        {experiencias && experiencias.length > 0 && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-3">
              Experiência Profissional
            </h3>
            <div className="space-y-4">
              {experiencias.map((exp) => (
                <div key={exp.id} className="text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-0.5">
                    <h4 className="text-xs font-bold text-slate-900">
                      {exp.empresa || 'Empresa'}
                    </h4>
                    {(exp.dataInicio || exp.dataTermino || exp.cidade) && (
                      <span className="text-[10px] font-bold text-slate-400 shrink-0 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400 inline" />
                        {[exp.dataInicio, exp.empregoAtual ? 'Atualmente' : exp.dataTermino]
                          .filter(Boolean)
                          .join(' — ')}
                        {exp.cidade ? ` (${exp.cidade})` : ''}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-[11px] font-bold italic mb-1"
                    style={{ color: corDestaque }}
                  >
                    {exp.cargo || 'Cargo'}
                  </p>
                  {exp.descricao && (
                    <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-line text-justify">
                      {exp.descricao}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. FORMAÇÃO ACADÊMICA */}
        {formacao && formacao.length > 0 && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-3">
              Formação Acadêmica
            </h3>
            <div className="space-y-2.5">
              {formacao.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <span className="font-bold text-slate-900 text-xs">
                        {edu.curso || 'Curso'}
                      </span>
                      <span className="text-slate-600 ml-1.5 text-xs">
                        ({edu.nivel}) — {edu.instituicao || 'Instituição'}
                      </span>
                    </div>
                    {(edu.dataInicio || edu.dataConclusao || edu.cidade) && (
                      <span className="text-[10px] font-bold text-slate-400 shrink-0">
                        {[edu.dataInicio, edu.dataConclusao].filter(Boolean).join(' — ')}
                        {edu.cidade ? ` | ${edu.cidade}` : ''}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. CURSOS E CERTIFICAÇÕES */}
        {cursos && cursos.length > 0 && (
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-3">
              Cursos e Certificações
            </h3>
            <div className="space-y-2">
              {cursos.map((cur) => (
                <div key={cur.id} className="text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {cur.nome} {cur.instituicao ? `— ${cur.instituicao}` : ''}
                    </span>
                    {cur.ano && (
                      <span className="text-[10px] font-bold text-slate-400 shrink-0">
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
        )}

        {/* 6. HABILIDADES & IDIOMAS (COLUNAS) */}
        {((habilidades && habilidades.length > 0) || (idiomas && idiomas.length > 0)) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            {/* HABILIDADES */}
            {habilidades && habilidades.length > 0 && (
              <section>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-3">
                  Habilidades
                </h3>
                <ul className="text-xs font-bold text-slate-700 space-y-1">
                  {habilidades.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* IDIOMAS */}
            {idiomas && idiomas.length > 0 && (
              <section>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-200 pb-1 mb-3">
                  Idiomas
                </h3>
                <div className="space-y-2">
                  {idiomas.map((lang) => (
                    <div key={lang.id} className="text-xs">
                      <p className="font-bold text-slate-800">{lang.idioma || 'Idioma'}</p>
                      <p className="text-[10px] text-slate-400 italic font-medium">
                        {lang.nivel}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* FOOTER: Professional Polish Footer */}
      <footer className="mt-auto pt-6 border-t border-slate-200 flex justify-between items-center text-[9px] text-slate-400 uppercase tracking-widest font-semibold">
        <span>Modelo Clássico — AL Studio Tech</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
        </div>
      </footer>
    </div>
  );
};
