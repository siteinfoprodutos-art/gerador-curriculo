import React, { useState, useEffect, useRef } from 'react';
import { ResumeData } from './types/resume';
import { AppSettings } from './types/settings';
import { createEmptyResumeData } from './data/initialResumeData';
import { sampleResumeData } from './data/sampleResumeData';
import {
  carregarCurriculo,
  salvarCurriculo,
  carregarConfiguracoes,
  salvarConfiguracoes,
  resetarDados,
  isOnboardingCompleted,
  setOnboardingCompleted,
} from './services/storageService';
import { calculateResumeProgress } from './services/resumeUtils';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { HomePage } from './pages/HomePage';
import { FormPage } from './pages/FormPage';
import { PreviewPage } from './pages/PreviewPage';
import { SettingsPage } from './pages/SettingsPage';
import { ResumePreview } from './components/preview/ResumePreview';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { usePwa } from './hooks/usePwa';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { UpdateNotification } from './components/pwa/UpdateNotification';
import { APP_NAME } from './config/constants';

type NavTab = 'home' | 'form' | 'preview' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [resumeData, setResumeData] = useState<ResumeData>(createEmptyResumeData());
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'light',
    corDestaque: '#4f46e5',
    autoSave: true,
    fontSize: 'standard',
  });
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(true);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [hasExistingSavedResume, setHasExistingSavedResume] = useState<boolean>(false);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState<boolean>(false);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // PWA Hook
  const {
    isOnline,
    showOfflineToast,
    offlineToastMessage,
    setShowOfflineToast,
    hasUpdate,
    updateApp,
  } = usePwa();

  // 1. Initial load from storage (IndexedDB)
  useEffect(() => {
    async function initData() {
      try {
        const [savedResume, savedSettings] = await Promise.all([
          carregarCurriculo(),
          carregarConfiguracoes(),
        ]);

        const hasCompletedOnboarding = isOnboardingCompleted();
        const hasValidSavedResume = Boolean(
          savedResume &&
            (savedResume.dadosPessoais.nomeCompleto.trim().length > 0 ||
              savedResume.experiencias.length > 0 ||
              savedResume.formacao.length > 0)
        );

        setHasExistingSavedResume(hasValidSavedResume);

        if (savedResume) {
          setResumeData(savedResume);
        }

        if (savedSettings) {
          setSettings(savedSettings);
        }

        // If first access and no resume saved, launch onboarding
        if (!hasCompletedOnboarding && !hasValidSavedResume) {
          setShowOnboarding(true);
        }
      } catch (err) {
        console.error('Erro ao inicializar dados locais:', err);
      } finally {
        setIsLoaded(true);
      }
    }

    initData();
  }, []);

  // 2. Handle theme application
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    const applyTheme = (isDark: boolean) => {
      if (isDark) {
        root.classList.add('dark');
        body.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
      } else {
        root.classList.remove('dark');
        body.classList.remove('dark');
        root.setAttribute('data-theme', 'light');
      }
    };

    if (settings.theme === 'dark') {
      applyTheme(true);
    } else if (settings.theme === 'light') {
      applyTheme(false);
    } else {
      // System preference
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(mediaQuery.matches);

      const listener = (e: MediaQueryListEvent) => {
        applyTheme(e.matches);
      };

      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [settings.theme]);

  // 3. Auto-save resume data with small debounce
  const handleResumeChange = (updated: ResumeData) => {
    setResumeData(updated);
    setIsSaved(false);

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(async () => {
      try {
        await salvarCurriculo(updated);
        setIsSaved(true);
      } catch (e) {
        console.error('Erro ao salvar currículo:', e);
      }
    }, 400);
  };

  // 4. Update settings & save to IndexedDB
  const handleSettingsUpdate = async (newSettings: AppSettings) => {
    setSettings(newSettings);
    // Also update current resume color if accent color changed
    if (newSettings.corDestaque !== resumeData.corDestaque) {
      const updatedResume = { ...resumeData, corDestaque: newSettings.corDestaque };
      setResumeData(updatedResume);
      await salvarCurriculo(updatedResume);
    }
    await salvarConfiguracoes(newSettings);
  };

  // 5. Reset resume
  const handleResetResume = async () => {
    const fresh = createEmptyResumeData();
    fresh.corDestaque = settings.corDestaque;
    setResumeData(fresh);
    await resetarDados();
    setOnboardingCompleted(false);
    setHasExistingSavedResume(false);
    setActiveTab('home');
  };

  // 6. Load sample resume
  const handleLoadSample = async (sampleData?: ResumeData) => {
    const dataToLoad = sampleData || sampleResumeData;
    setResumeData(dataToLoad);
    await salvarCurriculo(dataToLoad);
    setOnboardingCompleted(true);
    setHasExistingSavedResume(true);
    setActiveTab('form');
  };

  // 7. Onboarding completion handlers
  const handleOnboardingComplete = async (createdResume: ResumeData) => {
    setResumeData(createdResume);
    await salvarCurriculo(createdResume);
    setOnboardingCompleted(true);
    setHasExistingSavedResume(true);
    setShowOnboarding(false);
    setShowWelcomeBanner(true);
    setActiveTab('form');
  };

  const handleOnboardingSkip = () => {
    setOnboardingCompleted(true);
    setShowOnboarding(false);
    setActiveTab('form');
  };

  const handleToggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    const nextTheme = isCurrentlyDark ? 'light' : 'dark';
    handleSettingsUpdate({ ...settings, theme: nextTheme });
  };

  const progress = calculateResumeProgress(resumeData);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 animate-pulse flex items-center justify-center text-white font-black text-sm mb-3 shadow-lg shadow-indigo-500/20">
          AL
        </div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Carregando AL Studio Tech...
        </p>
      </div>
    );
  }

  // If Onboarding is active, display the full onboarding experience
  if (showOnboarding) {
    return (
      <OnboardingFlow
        onComplete={handleOnboardingComplete}
        onSkip={handleOnboardingSkip}
        onExit={hasExistingSavedResume ? () => setShowOnboarding(false) : undefined}
        hasSavedResume={hasExistingSavedResume}
        onOpenSavedResume={() => {
          setOnboardingCompleted(true);
          setShowOnboarding(false);
          setActiveTab('home');
        }}
        initialTemplate={resumeData.modeloEscolhido || 'classico'}
        initialColor={resumeData.corDestaque || '#2563eb'}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      {/* PWA Update Banner */}
      <UpdateNotification hasUpdate={hasUpdate} onUpdate={updateApp} />

      {/* PWA Offline / Online Status Indicator */}
      <OfflineIndicator
        isOnline={isOnline}
        showToast={showOfflineToast}
        toastMessage={offlineToastMessage}
        onCloseToast={() => setShowOfflineToast(false)}
      />

      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSaved={isSaved}
        progressPercent={progress.percent}
        onResetResume={handleResetResume}
        onLoadSampleResume={() => handleLoadSample()}
        theme={settings.theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomePage
            resumeData={resumeData}
            onNavigateToForm={() => setActiveTab('form')}
            onNavigateToPreview={() => setActiveTab('preview')}
            onLoadSample={handleLoadSample}
            onStartOnboarding={() => setShowOnboarding(true)}
          />
        )}

        {activeTab === 'form' && (
          <div className="max-w-7xl mx-auto">
            {/* Split view on very large screens (xl+), standard mobile/tablet view otherwise */}
            <div className="xl:grid xl:grid-cols-12 xl:gap-8 xl:px-6">
              <div className="xl:col-span-7">
                <FormPage
                  resumeData={resumeData}
                  onChange={handleResumeChange}
                  onNavigateToPreview={() => setActiveTab('preview')}
                  showWelcomeBanner={showWelcomeBanner}
                  onDismissWelcomeBanner={() => setShowWelcomeBanner(false)}
                />
              </div>

              {/* Desktop Live Preview Pane */}
              <div className="hidden xl:block xl:col-span-5 sticky top-20 h-[calc(100vh-6rem)] overflow-y-auto py-6">
                <div className="p-4 bg-slate-100/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Prévia em Tempo Real
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('preview')}
                      className="text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 cursor-pointer"
                    >
                      Tela cheia →
                    </button>
                  </div>
                  <div className="scale-[0.62] origin-top -mb-72">
                    <ResumePreview data={resumeData} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'preview' && (
          <PreviewPage
            resumeData={resumeData}
            onChange={handleResumeChange}
            onNavigateToForm={() => setActiveTab('form')}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsPage
            settings={settings}
            onUpdateSettings={handleSettingsUpdate}
            onResetResume={handleResetResume}
            onLoadSampleResume={handleLoadSample}
            onStartOnboarding={() => setShowOnboarding(true)}
          />
        )}
      </main>

      {/* Bottom Navigation for Mobile Devices */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progressPercent={progress.percent}
      />
    </div>
  );
}
