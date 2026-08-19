import React from 'react';
import { FileText, Eye, ShieldCheck, ArrowRight, Sparkles, Smartphone, Layers, CheckCircle2 } from 'lucide-react';
import { ResumeData } from '../types/resume';
import { calculateResumeProgress } from '../services/resumeUtils';
import { sampleResumeData } from '../data/sampleResumeData';
import { TEMPLATES, APP_NAME } from '../config/constants';
import { TemplateMiniature } from '../components/preview/TemplateMiniature';
import { usePwa } from '../hooks/usePwa';
import { PwaInstallCard } from '../components/pwa/PwaInstallCard';
import { PwaInstallModal } from '../components/pwa/PwaInstallModal';

interface HomePageProps {
  resumeData: ResumeData;
  onNavigateToForm: () => void;
  onNavigateToPreview: () => void;
  onLoadSample: (sampleData: ResumeData) => void;
  onStartOnboarding?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  resumeData,
  onNavigateToForm,
  onNavigateToPreview,
  onLoadSample,
  onStartOnboarding,
}) => {
  const progress = calculateResumeProgress(resumeData);
  const hasStarted = progress.percent > 0 || Boolean(resumeData.dadosPessoais.nomeCompleto.trim());

  const {
    isInstalled,
    isStandalone,
    isBannerDismissed,
    canInstall,
    isIos,
    installApp,
    dismissInstallBanner,
    showIosModal,
    setShowIosModal,
  } = usePwa();

  return (
    <div id="home-page" className="max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-8">
      {/* PWA Installation Card */}
      <PwaInstallCard
        isInstalled={isInstalled}
        isStandalone={isStandalone}
        isBannerDismissed={isBannerDismissed}
        onInstall={installApp}
        onDismiss={dismissInstallBanner}
      />

      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>{APP_NAME}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          Crie seu currículo profissional com 4 modelos elegantes.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
          Preencha seus dados uma única vez e alterne instantaneamente entre os modelos <strong>Clássico</strong>, <strong>Moderno</strong>, <strong>Minimalista</strong> e <strong>Executivo</strong>.
        </p>

        {/* Privacy Highlight Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Funciona offline • Dados 100% seguros no seu aparelho.</span>
        </div>
      </div>

      {/* Current Resume Status Card */}
      {hasStarted ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 sm:p-7 border-2 border-indigo-500 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Continue seu currículo
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {resumeData.dadosPessoais.nomeCompleto || 'Currículo sem nome'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {resumeData.dadosPessoais.cargoProfissao || 'Cargo a definir'} • Modelo: <span className="capitalize font-bold text-indigo-600 dark:text-indigo-400">{resumeData.modeloEscolhido || 'Clássico'}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">
                {progress.percent}% Completo
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progress.percent}%` }}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              id="home-btn-continue-edit"
              onClick={onNavigateToForm}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-bold uppercase tracking-wider shadow-sm shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Continuar editando</span>
            </button>

            <button
              type="button"
              id="home-btn-view-preview"
              onClick={onNavigateToPreview}
              className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 active:scale-[0.98] text-slate-800 dark:text-slate-100 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Ver Modelos & Prévia</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 text-center space-y-4 max-w-xl mx-auto shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Você ainda não criou seu currículo.
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Comece agora mesmo com nosso assistente rápido ou carregue um exemplo completo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              id="home-btn-start-resume"
              onClick={onStartOnboarding || onNavigateToForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-bold uppercase tracking-widest shadow-md shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
            >
              <span>Criar meu currículo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              id="home-btn-load-sample"
              onClick={() => onLoadSample(sampleResumeData)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-slate-50 dark:bg-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Carregar exemplo</span>
            </button>
          </div>
        </div>
      )}

      {/* 4 Models Showcase Cards with Miniature */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
              4 Modelos Profissionais Disponíveis
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha e alterne o modelo a qualquer momento sem precisar redigitar nenhuma informação.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToPreview}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 uppercase tracking-wider self-start sm:self-auto"
          >
            Ver todos na prévia →
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.id}
              onClick={onNavigateToPreview}
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="mb-2.5">
                <TemplateMiniature
                  templateId={tmpl.id}
                  accentColor={resumeData.corDestaque || '#2563eb'}
                  isSelected={resumeData.modeloEscolhido === tmpl.id}
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white">
                    {tmpl.name}
                  </h4>
                  {resumeData.modeloEscolhido === tmpl.id && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      Atual
                    </span>
                  )}
                </div>
                <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                  {tmpl.subtitle}
                </p>
                <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                  {tmpl.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
            <Smartphone className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Fácil pelo Celular
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Interface otimizada para você preencher rapidamente com campos confortáveis, atalhos rápidos e auto-salvamento.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Privacidade Total
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Sem cadastro e sem envio de dados para servidores. Tudo fica salvo localmente no banco IndexedDB do seu aparelho.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Personalização Instantânea
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Ajuste cores, tamanho da fonte, estilo da foto e a ordem das seções com prévia em tempo real.
          </p>
        </div>
      </div>

      {/* PWA iOS / Instructions Modal */}
      <PwaInstallModal
        isOpen={showIosModal}
        onClose={() => setShowIosModal(false)}
        isIos={isIos}
        onNativeInstall={installApp}
        canInstall={canInstall}
      />
    </div>
  );
};
