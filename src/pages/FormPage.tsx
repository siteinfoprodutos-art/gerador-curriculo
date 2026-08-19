import React, { useState } from 'react';
import {
  User,
  Target,
  AlignLeft,
  Briefcase,
  GraduationCap,
  Award,
  Wrench,
  Languages,
  ChevronDown,
  ChevronUp,
  Eye,
  CheckCircle2,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { ResumeData } from '../types/resume';
import { calculateResumeProgress } from '../services/resumeUtils';
import { ImprovementCard } from '../components/improvement/ImprovementCard';
import { SummaryAssistantModal } from '../components/improvement/SummaryAssistantModal';
import { ObjectiveAssistantModal } from '../components/improvement/ObjectiveAssistantModal';
import { PersonalInfoSection } from '../components/form/PersonalInfoSection';
import { ObjectiveSection } from '../components/form/ObjectiveSection';
import { SummarySection } from '../components/form/SummarySection';
import { ExperienceSection } from '../components/form/ExperienceSection';
import { EducationSection } from '../components/form/EducationSection';
import { CoursesSection } from '../components/form/CoursesSection';
import { SkillsSection } from '../components/form/SkillsSection';
import { LanguagesSection } from '../components/form/LanguagesSection';

interface FormPageProps {
  resumeData: ResumeData;
  onChange: (updated: ResumeData) => void;
  onNavigateToPreview: () => void;
  showWelcomeBanner?: boolean;
  onDismissWelcomeBanner?: () => void;
}

type SectionKey =
  | 'pessoais'
  | 'objetivo'
  | 'resumo'
  | 'experiencias'
  | 'formacao'
  | 'cursos'
  | 'habilidades'
  | 'idiomas';

export const FormPage: React.FC<FormPageProps> = ({
  resumeData,
  onChange,
  onNavigateToPreview,
  showWelcomeBanner = false,
  onDismissWelcomeBanner,
}) => {
  const progress = calculateResumeProgress(resumeData);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    pessoais: true,
    objetivo: true,
    resumo: true,
    experiencias: true,
    formacao: true,
    cursos: false,
    habilidades: true,
    idiomas: false,
  });

  const [showAddSectionModal, setShowAddSectionModal] = useState(false);
  const [showSummaryAssistant, setShowSummaryAssistant] = useState(false);
  const [showObjectiveAssistant, setShowObjectiveAssistant] = useState(false);

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const openAndScrollToSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: true }));
    setShowAddSectionModal(false);
    setTimeout(() => {
      const el = document.getElementById(`form-card-${key}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const sectionsList: {
    key: SectionKey;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    countText?: string;
    isFilled: boolean;
    description: string;
  }[] = [
    {
      key: 'pessoais',
      title: 'Informações pessoais',
      icon: User,
      countText: resumeData.dadosPessoais.nomeCompleto ? 'Preenchido' : 'Pendente',
      isFilled: Boolean(resumeData.dadosPessoais.nomeCompleto && resumeData.dadosPessoais.email),
      description: 'Nome, foto, contatos, cidade e links profissionais',
    },
    {
      key: 'experiencias',
      title: 'Experiência profissional',
      icon: Briefcase,
      countText: `${resumeData.experiencias.length} item(ns)`,
      isFilled: resumeData.experiencias.length > 0,
      description: 'Cargos, empresas, períodos e principais realizações',
    },
    {
      key: 'formacao',
      title: 'Formação acadêmica',
      icon: GraduationCap,
      countText: `${resumeData.formacao.length} item(ns)`,
      isFilled: resumeData.formacao.length > 0,
      description: 'Graduação, cursos técnicos, ensino médio e pós',
    },
    {
      key: 'habilidades',
      title: 'Habilidades e competências',
      icon: Wrench,
      countText: `${resumeData.habilidades.length} item(ns)`,
      isFilled: resumeData.habilidades.length > 0,
      description: 'Competências técnicas, ferramentas e comportamentais',
    },
    {
      key: 'objetivo',
      title: 'Objetivo profissional',
      icon: Target,
      countText: resumeData.objetivoProfissional ? 'Preenchido' : 'Opcional',
      isFilled: Boolean(resumeData.objetivoProfissional.trim()),
      description: 'Área ou cargo desejado de forma clara e objetiva',
    },
    {
      key: 'resumo',
      title: 'Resumo profissional',
      icon: AlignLeft,
      countText: resumeData.resumoProfissional ? 'Preenchido' : 'Opcional',
      isFilled: Boolean(resumeData.resumoProfissional.trim()),
      description: 'Síntese das suas principais qualificações e trajetória',
    },
    {
      key: 'cursos',
      title: 'Cursos e certificações',
      icon: Award,
      countText: `${resumeData.cursos.length} item(ns)`,
      isFilled: resumeData.cursos.length > 0,
      description: 'Workshops, especializações, licenças e cursos extras',
    },
    {
      key: 'idiomas',
      title: 'Idiomas',
      icon: Languages,
      countText: `${resumeData.idiomas.length} item(ns)`,
      isFilled: resumeData.idiomas.length > 0,
      description: 'Línguas e nível de domínio ou conversação',
    },
  ];

  return (
    <div id="form-page-container" className="max-w-4xl mx-auto px-4 py-6 pb-24 space-y-6">
      {/* Post-Onboarding Celebratory Banner */}
      {showWelcomeBanner && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 p-4 sm:p-5 text-white shadow-lg shadow-emerald-500/10 animate-in fade-in slide-in-from-top-3 duration-300">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-black tracking-tight">
                  Perfeito! Agora vamos completar seu currículo.
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50 font-medium">
                  Seu currículo está <strong>{progress.percent}% completo</strong>. Preencha as seções abaixo para deixá-lo impecável para as vagas.
                </p>
              </div>
            </div>

            {onDismissWelcomeBanner && (
              <button
                type="button"
                onClick={onDismissWelcomeBanner}
                className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                title="Fechar aviso"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 1. Melhore seu Currículo Card (Completeness analysis, checklist, suggestions & assistants) */}
      <ImprovementCard
        resumeData={resumeData}
        onNavigateSection={openAndScrollToSection}
        onOpenSummaryAssistant={() => setShowSummaryAssistant(true)}
        onOpenObjectiveAssistant={() => setShowObjectiveAssistant(true)}
      />

      {/* Quick Jump Horizontal Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {sectionsList.map((sec) => (
          <button
            key={sec.key}
            type="button"
            onClick={() => openAndScrollToSection(sec.key)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 ${
              sec.isFilled
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
            }`}
          >
            {sec.isFilled && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
            <span>{sec.title}</span>
          </button>
        ))}
      </div>

      {/* SECTIONS ACCORDION CARDS */}
      <div className="space-y-4">
        {/* 1. Informações Pessoais */}
        <div
          id="form-card-pessoais"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.pessoais
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-pessoais"
            onClick={() => toggleSection('pessoais')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Informações pessoais
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.dadosPessoais.nomeCompleto || 'Nome, foto, contatos e redes'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.dadosPessoais.nomeCompleto && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
              {openSections.pessoais ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.pessoais && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <PersonalInfoSection
                data={resumeData.dadosPessoais}
                onChange={(dadosPessoais) => onChange({ ...resumeData, dadosPessoais })}
              />
            </div>
          )}
        </div>

        {/* 2. Experiência Profissional */}
        <div
          id="form-card-experiencias"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.experiencias
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-experiencias"
            onClick={() => toggleSection('experiencias')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Experiência profissional
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.experiencias.length > 0
                    ? `${resumeData.experiencias.length} experiência(s) adicionada(s)`
                    : 'Cargos, empresas, períodos e realizações'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.experiencias.length > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {resumeData.experiencias.length}
                </span>
              )}
              {openSections.experiencias ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.experiencias && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <ExperienceSection
                items={resumeData.experiencias}
                onChange={(experiencias) => onChange({ ...resumeData, experiencias })}
              />
            </div>
          )}
        </div>

        {/* 3. Formação Acadêmica */}
        <div
          id="form-card-formacao"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.formacao
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-formacao"
            onClick={() => toggleSection('formacao')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Formação acadêmica
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.formacao.length > 0
                    ? `${resumeData.formacao.length} formação(ões) cadastrada(s)`
                    : 'Cursos, graduação, pós e instituições'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.formacao.length > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {resumeData.formacao.length}
                </span>
              )}
              {openSections.formacao ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.formacao && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <EducationSection
                items={resumeData.formacao}
                onChange={(formacao) => onChange({ ...resumeData, formacao })}
              />
            </div>
          )}
        </div>

        {/* 4. Habilidades */}
        <div
          id="form-card-habilidades"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.habilidades
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-habilidades"
            onClick={() => toggleSection('habilidades')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Habilidades
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.habilidades.length > 0
                    ? `${resumeData.habilidades.length} habilidade(s)`
                    : 'Competências técnicas e comportamentais'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.habilidades.length > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {resumeData.habilidades.length}
                </span>
              )}
              {openSections.habilidades ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.habilidades && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <SkillsSection
                skills={resumeData.habilidades}
                onChange={(habilidades) => onChange({ ...resumeData, habilidades })}
              />
            </div>
          )}
        </div>

        {/* 5. Objetivo Profissional */}
        <div
          id="form-card-objetivo"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.objetivo
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-objetivo"
            onClick={() => toggleSection('objetivo')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Objetivo profissional
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  Cargo ou área de atuação
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.objetivoProfissional.trim() && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
              {openSections.objetivo ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.objetivo && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <ObjectiveSection
                value={resumeData.objetivoProfissional}
                onChange={(objetivoProfissional) =>
                  onChange({ ...resumeData, objetivoProfissional })
                }
                onOpenAssistant={() => setShowObjectiveAssistant(true)}
              />
            </div>
          )}
        </div>

        {/* 6. Resumo Profissional */}
        <div
          id="form-card-resumo"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.resumo
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-resumo"
            onClick={() => toggleSection('resumo')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <AlignLeft className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Resumo profissional
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  Síntese da trajetória e diferenciais
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.resumoProfissional.trim() && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
              {openSections.resumo ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.resumo && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <SummarySection
                value={resumeData.resumoProfissional}
                onChange={(resumoProfissional) =>
                  onChange({ ...resumeData, resumoProfissional })
                }
                onOpenAssistant={() => setShowSummaryAssistant(true)}
              />
            </div>
          )}
        </div>

        {/* 7. Cursos e Certificações */}
        <div
          id="form-card-cursos"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.cursos
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-cursos"
            onClick={() => toggleSection('cursos')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Cursos e certificações
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.cursos.length > 0
                    ? `${resumeData.cursos.length} curso(s)`
                    : 'Workshops e especializações'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.cursos.length > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {resumeData.cursos.length}
                </span>
              )}
              {openSections.cursos ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.cursos && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <CoursesSection
                items={resumeData.cursos}
                onChange={(cursos) => onChange({ ...resumeData, cursos })}
              />
            </div>
          )}
        </div>

        {/* 8. Idiomas */}
        <div
          id="form-card-idiomas"
          className={`rounded-xl transition-all overflow-hidden ${
            openSections.idiomas
              ? 'p-4 sm:p-5 border-2 border-indigo-500 bg-white dark:bg-slate-800 shadow-sm'
              : 'p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-400'
          }`}
        >
          <button
            type="button"
            id="toggle-idiomas"
            onClick={() => toggleSection('idiomas')}
            className="w-full flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white block">
                  Idiomas
                </span>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                  {resumeData.idiomas.length > 0
                    ? `${resumeData.idiomas.length} idioma(s)`
                    : 'Línguas e nível de proficiência'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {resumeData.idiomas.length > 0 && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {resumeData.idiomas.length}
                </span>
              )}
              {openSections.idiomas ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {openSections.idiomas && (
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-700/60">
              <LanguagesSection
                items={resumeData.idiomas}
                onChange={(idiomas) => onChange({ ...resumeData, idiomas })}
              />
            </div>
          )}
        </div>
      </div>

      {/* "+ Adicionar" trigger button matching wireframe */}
      <div className="pt-2 flex justify-center">
        <button
          type="button"
          id="btn-add-section-trigger"
          onClick={() => setShowAddSectionModal(true)}
          className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider shadow-xs hover:text-indigo-600 dark:hover:text-indigo-400 transition-all w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Adicionar Seção ou Conteúdo</span>
        </button>
      </div>

      {/* Floating Bottom Action for Quick Preview */}
      <div className="pt-2">
        <button
          type="button"
          id="btn-form-to-preview"
          onClick={onNavigateToPreview}
          className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2 transition-all"
        >
          <Eye className="w-4 h-4" />
          <span>Salvar e Visualizar Prévia</span>
        </button>
      </div>

      {/* Add Section Modal / Drawer */}
      {showAddSectionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  Adicionar ou Abrir Seção
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddSectionModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕ Fechar
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Selecione uma seção para preencher e adicionar ao seu currículo:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto pr-1">
              {sectionsList.map((sec) => {
                const Icon = sec.icon;
                return (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() => openAndScrollToSection(sec.key)}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/60 hover:border-indigo-500 hover:bg-indigo-50/40 text-left transition-all flex items-start gap-2.5"
                  >
                    <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                        {sec.title}
                      </span>
                      <p className="text-[10px] text-slate-400 leading-tight mt-0.5">
                        {sec.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Assistente de Resumo Profissional Modal */}
      <SummaryAssistantModal
        isOpen={showSummaryAssistant}
        onClose={() => setShowSummaryAssistant(false)}
        initialRole={resumeData.dadosPessoais.cargoProfissao}
        initialArea={resumeData.dadosPessoais.cargoProfissao}
        onApplySummary={(summaryText) => {
          onChange({ ...resumeData, resumoProfissional: summaryText });
          openAndScrollToSection('resumo');
        }}
      />

      {/* Assistente de Objetivo Profissional Modal */}
      <ObjectiveAssistantModal
        isOpen={showObjectiveAssistant}
        onClose={() => setShowObjectiveAssistant(false)}
        initialRole={resumeData.dadosPessoais.cargoProfissao}
        onApplyObjective={(objectiveText) => {
          onChange({ ...resumeData, objetivoProfissional: objectiveText });
          openAndScrollToSection('objetivo');
        }}
      />
    </div>
  );
};
