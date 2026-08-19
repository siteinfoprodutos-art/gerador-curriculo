import React from 'react';
import { ResumeData, ResumeTemplateId } from '../../types/resume';
import { TEMPLATES } from '../../config/constants';
import { TemplateMiniature } from '../preview/TemplateMiniature';
import { ResumePreview } from '../preview/ResumePreview';

interface OnboardingLivePreviewProps {
  name: string;
  role: string;
  templateId: ResumeTemplateId;
  color: string;
  goal?: string;
  area?: string;
}

export const OnboardingLivePreview: React.FC<OnboardingLivePreviewProps> = ({
  name,
  role,
  templateId,
  color,
  goal,
  area,
}) => {
  const currentTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  // Dummy mock resume data tailored to current inputs
  const mockResumeData: ResumeData = {
    updatedAt: new Date().toISOString(),
    modeloEscolhido: templateId,
    corDestaque: color,
    tamanhoFonte: 'normal',
    estiloFoto: 'circular',
    secoesVisiveis: {
      resumo: true,
      objetivo: true,
      experiencias: true,
      formacao: true,
      cursos: true,
      habilidades: true,
      idiomas: true,
    },
    ordemSecoes: ['objetivo', 'resumo', 'experiencias', 'formacao', 'habilidades', 'cursos', 'idiomas'],
    dadosPessoais: {
      nomeCompleto: name.trim() || 'Seu Nome Completo',
      cargoProfissao: role.trim() || (area ? `Profissional de ${area}` : 'Seu Cargo Desejado'),
      telefone: '(11) 98765-4321',
      whatsapp: '(11) 98765-4321',
      email: 'seu.email@exemplo.com',
      cidade: 'São Paulo',
      estado: 'SP',
      endereco: '',
      linkedin: 'linkedin.com/in/perfil',
      sitePortfolio: '',
    },
    objetivoProfissional:
      goal && goal !== 'Prefiro não informar'
        ? `Atuar com foco em ${role || area || 'crescimento profissional'}, contribuindo para resultados de excelência.`
        : 'Atuar na área profissional aplicando conhecimentos e comprometimento com metas.',
    resumoProfissional:
      'Profissional dedicado e organizado, focado em resultados, melhoria contínua de processos e trabalho em equipe.',
    experiencias: [
      {
        id: 'mock-1',
        empresa: 'Empresa de Referência',
        cargo: role.trim() || 'Cargo Principal',
        cidade: 'São Paulo, SP',
        dataInicio: '02/2022',
        dataTermino: 'Atual',
        empregoAtual: true,
        descricao: 'Responsável pelo desenvolvimento de projetos, organização de rotinas e acompanhamento de indicadores.',
      },
    ],
    formacao: [
      {
        id: 'mock-edu-1',
        instituicao: 'Universidade / Instituição de Ensino',
        curso: area ? `Formação em ${area}` : 'Graduação / Curso Técnico',
        nivel: 'Graduação',
        cidade: 'São Paulo, SP',
        dataInicio: '2019',
        dataConclusao: '2023',
      },
    ],
    cursos: [],
    habilidades: [
      'Organização',
      'Comunicação',
      'Trabalho em Equipe',
      'Foco em Resultados',
      'Proatividade',
    ],
    idiomas: [
      {
        id: 'mock-lang-1',
        idioma: 'Inglês',
        nivel: 'Intermediário',
      },
    ],
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-3xl text-white shadow-xl border border-indigo-500/20 overflow-hidden relative">
      {/* Background ambient glow */}
      <div
        className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ backgroundColor: color }}
      />
      <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none" />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between mb-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full shadow-sm"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
            Prévia em Tempo Real
          </span>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-white backdrop-blur-xs">
          Modelo: {currentTemplate.name}
        </span>
      </div>

      {/* Mini Sheet Preview */}
      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        <div className="w-full max-w-[280px] shadow-2xl rounded-xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
          <ResumePreview data={mockResumeData} />
        </div>
      </div>

      {/* Bottom Live Summary Info */}
      <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
        <div className="truncate max-w-[180px]">
          <p className="font-bold text-white truncate">{name || 'Seu Nome'}</p>
          <p className="text-[11px] text-indigo-300 truncate">{role || 'Cargo Desejado'}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] text-slate-400">Estilo:</span>
          <span className="text-xs font-bold text-white capitalize">{templateId}</span>
        </div>
      </div>
    </div>
  );
};
