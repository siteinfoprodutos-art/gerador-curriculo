import React, { useState } from 'react';
import { ResumeData, ResumeTemplateId } from '../../types/resume';
import { createEmptyResumeData } from '../../data/initialResumeData';
import { OnboardingWelcomeStep } from './OnboardingWelcomeStep';
import { OnboardingGoalStep } from './OnboardingGoalStep';
import { OnboardingAreaStep } from './OnboardingAreaStep';
import { OnboardingInfoStep } from './OnboardingInfoStep';
import { OnboardingStyleStep } from './OnboardingStyleStep';
import { OnboardingSummaryStep } from './OnboardingSummaryStep';
import { OnboardingLivePreview } from './OnboardingLivePreview';
import { ArrowLeft, ArrowRight, ShieldCheck, X } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (createdResume: ResumeData) => void;
  onSkip: () => void;
  onExit?: () => void;
  hasSavedResume?: boolean;
  onOpenSavedResume?: () => void;
  initialTemplate?: ResumeTemplateId;
  initialColor?: string;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onComplete,
  onSkip,
  onExit,
  hasSavedResume = false,
  onOpenSavedResume,
  initialTemplate = 'classico',
  initialColor = '#2563eb',
}) => {
  // Step 0 = Welcome screen; Steps 1..5 = wizard steps
  const [currentStep, setCurrentStep] = useState<number>(0);

  // Form State
  const [goal, setGoal] = useState<string>('Emprego');
  const [area, setArea] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<string>('');
  const [template, setTemplate] = useState<ResumeTemplateId>(initialTemplate);
  const [color, setColor] = useState<string>(initialColor);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const totalSteps = 5;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinalize = () => {
    setIsSubmitting(true);
    const newResume = createEmptyResumeData();
    newResume.modeloEscolhido = template;
    newResume.corDestaque = color;
    newResume.dadosPessoais.nomeCompleto = name.trim();
    newResume.dadosPessoais.cargoProfissao = role.trim() || (area ? `Profissional de ${area}` : '');

    // Set a smart professional objective based on selected goal and role
    if (goal && goal !== 'Prefiro não informar') {
      const roleOrArea = role.trim() || area.trim();
      if (goal === 'Primeiro emprego') {
        newResume.objetivoProfissional = roleOrArea
          ? `Busco oportunidade de primeiro emprego na área de ${roleOrArea}, com dedicação, vontade de aprender e foco em resultados.`
          : 'Busco oportunidade de primeiro emprego com dedicação, vontade de aprender e comprometimento com as atividades.';
      } else if (goal === 'Mudar de carreira') {
        newResume.objetivoProfissional = roleOrArea
          ? `Em transição profissional para a área de ${roleOrArea}, aplicando minha bagagem de competências e dedicação.`
          : 'Em transição de carreira, buscando aplicar competências e dedicação para novos desafios.';
      } else if (goal === 'Trabalho freelancer') {
        newResume.objetivoProfissional = roleOrArea
          ? `Atuar como profissional autônomo / freelancer em ${roleOrArea}, entregando soluções com qualidade e pontualidade.`
          : 'Prestar serviços autônomos com foco em excelência, prazos e qualidade.';
      } else {
        newResume.objetivoProfissional = roleOrArea
          ? `Atuar na área de ${roleOrArea}, colaborando para o crescimento da empresa e excelência nos resultados.`
          : 'Atuar com profissionalismo, responsabilidade e foco no cumprimento de metas organizacionais.';
      }
    }

    setTimeout(() => {
      onComplete(newResume);
    }, 250);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-between py-4 sm:py-8 px-4 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Bar with Brand & Exit */}
      <header className="max-w-5xl mx-auto w-full flex items-center justify-between pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-md shadow-indigo-500/20">
            AL
          </div>
          <div>
            <span className="text-xs font-black tracking-tight text-slate-900 dark:text-white block">
              AL Studio Tech
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              Gerador de Currículo
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {currentStep > 0 && (
            <button
              type="button"
              id="btn-onboarding-skip-top"
              onClick={onSkip}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors py-1 px-2"
            >
              Pular configuração
            </button>
          )}

          {onExit && (
            <button
              type="button"
              onClick={onExit}
              title="Sair do assistente"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Main Container - 1 Column on Mobile, 2 Columns on Desktop */}
      <main className="max-w-5xl mx-auto w-full my-auto py-2">
        {currentStep === 0 ? (
          <div className="max-w-xl mx-auto bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-none">
            <OnboardingWelcomeStep
              onStart={() => setCurrentStep(1)}
              onSkip={onSkip}
              onOpenSavedResume={onOpenSavedResume}
              hasSavedResume={hasSavedResume}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: Step Card & Controls */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-7 border border-slate-200/80 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-none min-h-[480px]">
              <div>
                {/* Step Progress Indicator */}
                <div className="mb-5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 mb-2">
                    <span className="uppercase tracking-wider">
                      Passo {currentStep} de {totalSteps}
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400">
                      {Math.round((currentStep / totalSteps) * 100)}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                      style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step Views */}
                {currentStep === 1 && (
                  <OnboardingGoalStep
                    selectedGoal={goal}
                    onSelectGoal={(g) => setGoal(g)}
                  />
                )}

                {currentStep === 2 && (
                  <OnboardingAreaStep
                    selectedArea={area}
                    onSelectArea={(a) => setArea(a)}
                  />
                )}

                {currentStep === 3 && (
                  <OnboardingInfoStep
                    name={name}
                    onChangeName={setName}
                    role={role}
                    onChangeRole={setRole}
                    area={area}
                  />
                )}

                {currentStep === 4 && (
                  <OnboardingStyleStep
                    selectedTemplate={template}
                    onSelectTemplate={setTemplate}
                    selectedColor={color}
                    onSelectColor={setColor}
                  />
                )}

                {currentStep === 5 && (
                  <OnboardingSummaryStep
                    name={name}
                    role={role}
                    goal={goal}
                    area={area}
                    templateId={template}
                    color={color}
                    onCreateResume={handleFinalize}
                    isCreating={isSubmitting}
                  />
                )}
              </div>

              {/* Bottom Navigation Buttons */}
              <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-700/80 flex items-center justify-between gap-3">
                <button
                  type="button"
                  id="btn-onboarding-back"
                  onClick={handleBack}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Voltar</span>
                </button>

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    id="btn-onboarding-next"
                    onClick={handleNext}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Avançar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    id="btn-onboarding-create-trigger"
                    onClick={handleFinalize}
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
                  >
                    <span>Concluir e Criar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Desktop Live Miniature & Sheet Preview */}
            <div className="hidden lg:block lg:col-span-5 h-full">
              <OnboardingLivePreview
                name={name}
                role={role}
                templateId={template}
                color={color}
                goal={goal}
                area={area}
              />
            </div>
          </div>
        )}
      </main>

      {/* Discrete Privacy Guarantee */}
      <footer className="max-w-5xl mx-auto w-full pt-4 text-center">
        <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Seus dados ficam armazenados exclusivamente no seu dispositivo.</span>
        </div>
      </footer>
    </div>
  );
};
