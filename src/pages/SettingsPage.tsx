import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Laptop,
  Palette,
  Trash2,
  Sparkles,
  ShieldCheck,
  Info,
  Check,
  AlertTriangle,
  Smartphone,
  DownloadCloud,
  CheckCircle2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { AppSettings, ThemeMode } from '../types/settings';
import { ResumeData } from '../types/resume';
import { ACCENT_COLORS, APP_NAME, APP_VERSION } from '../config/constants';
import { sampleResumeData } from '../data/sampleResumeData';
import { usePwa } from '../hooks/usePwa';
import { PwaInstallModal } from '../components/pwa/PwaInstallModal';

interface SettingsPageProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onResetResume: () => void;
  onLoadSampleResume: (data: ResumeData) => void;
  onStartOnboarding?: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  onResetResume,
  onLoadSampleResume,
  onStartOnboarding,
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [showConfirmSample, setShowConfirmSample] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const {
    isInstalled,
    isStandalone,
    canInstall,
    isIos,
    isOnline,
    installApp,
    showIosModal,
    setShowIosModal,
  } = usePwa();

  const handleThemeChange = (theme: ThemeMode) => {
    onUpdateSettings({
      ...settings,
      theme,
    });
    showToast('Tema atualizado com sucesso.');
  };

  const handleAccentChange = (corDestaque: string) => {
    onUpdateSettings({
      ...settings,
      corDestaque,
    });
    showToast('Cor de destaque padrão atualizada.');
  };

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const confirmReset = () => {
    onResetResume();
    setShowConfirmReset(false);
    showToast('Todos os dados do currículo foram limpos.');
  };

  const confirmLoadSample = () => {
    onLoadSampleResume(sampleResumeData);
    setShowConfirmSample(false);
    showToast('Dados de exemplo carregados com sucesso.');
  };

  const appIsInstalled = isInstalled || isStandalone;

  return (
    <div id="settings-page-container" className="max-w-3xl mx-auto px-4 py-6 pb-24 space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Configurações & Armazenamento
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Personalize a aparência, tema e gerencie a memória local do seu dispositivo.
        </p>
      </div>

      {feedbackMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* 1. Aplicativo (PWA Status & Instalação) */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Aplicativo</span>
          </h3>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              appIsInstalled
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
            }`}
          >
            {appIsInstalled ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Instalado</span>
              </>
            ) : (
              <>
                <DownloadCloud className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Disponível para instalação</span>
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <h4 className="text-sm font-black text-slate-900 dark:text-white">
              Instalar AL Studio Tech
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              {appIsInstalled
                ? 'O aplicativo está instalado e configurado com suporte total a funcionamento offline.'
                : 'Instale na sua tela inicial para abrir como aplicativo nativo e criar currículos mesmo sem internet.'}
            </p>
          </div>

          {!appIsInstalled && (
            <button
              type="button"
              id="btn-settings-install-app"
              onClick={installApp}
              className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all cursor-pointer shrink-0"
            >
              <DownloadCloud className="w-4 h-4" />
              <span>Instalar aplicativo</span>
            </button>
          )}
        </div>

        {/* Offline & Cache status info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
            {isOnline ? (
              <Wifi className="w-4 h-4 text-emerald-500 shrink-0" />
            ) : (
              <WifiOff className="w-4 h-4 text-amber-500 shrink-0" />
            )}
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200">Rede:</span>{' '}
              <span className="text-slate-600 dark:text-slate-400">
                {isOnline ? 'Conectado à internet' : 'Modo Offline Ativo'}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
            <div>
              <span className="font-bold text-slate-800 dark:text-slate-200">IndexedDB:</span>{' '}
              <span className="text-slate-600 dark:text-slate-400">Persistência local segura</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Aparência & Tema */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
          <Sun className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Aparência e Tema</span>
        </h3>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            id="theme-btn-light"
            onClick={() => handleThemeChange('light')}
            className={`p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-2 transition-all ${
              settings.theme === 'light'
                ? 'border-2 border-indigo-600 bg-indigo-50/60 text-indigo-700 dark:text-indigo-300 shadow-xs'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Claro</span>
          </button>

          <button
            type="button"
            id="theme-btn-dark"
            onClick={() => handleThemeChange('dark')}
            className={`p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-2 transition-all ${
              settings.theme === 'dark'
                ? 'border-2 border-indigo-600 bg-indigo-50/60 text-indigo-700 dark:text-indigo-300 shadow-xs'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Moon className="w-5 h-5 text-indigo-500" />
            <span>Escuro</span>
          </button>

          <button
            type="button"
            id="theme-btn-system"
            onClick={() => handleThemeChange('system')}
            className={`p-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-2 transition-all ${
              settings.theme === 'system'
                ? 'border-2 border-indigo-600 bg-indigo-50/60 text-indigo-700 dark:text-indigo-300 shadow-xs'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Laptop className="w-5 h-5 text-slate-500" />
            <span>Auto</span>
          </button>
        </div>
      </div>

      {/* 2. Cor de Destaque Padrão */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Cor de Destaque Padrão</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Esta cor será aplicada aos títulos e elementos gráficos do currículo.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {ACCENT_COLORS.map((color) => {
            const isSelected = settings.corDestaque.toLowerCase() === color.hex.toLowerCase();
            return (
              <button
                key={color.id}
                type="button"
                id={`settings-accent-${color.id}`}
                onClick={() => handleAccentChange(color.hex)}
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                  isSelected
                    ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 shadow-xs"
                  style={{ backgroundColor: color.hex }}
                >
                  {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                </span>
                <span className="truncate">{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Gerenciamento de Dados */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-rose-500" />
          <span>Gerenciamento de Dados Locais</span>
        </h3>

        <div className="flex flex-col sm:flex-row gap-3">
          {onStartOnboarding && (
            <button
              type="button"
              id="settings-btn-start-wizard"
              onClick={onStartOnboarding}
              className="flex-1 inline-flex items-center justify-center gap-2 p-3 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/40 hover:bg-indigo-100/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Assistente de Criação</span>
            </button>
          )}

          <button
            type="button"
            id="settings-btn-load-sample"
            onClick={() => setShowConfirmSample(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Carregar exemplo</span>
          </button>

          <button
            type="button"
            id="settings-btn-clear-data"
            onClick={() => setShowConfirmReset(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 p-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/30 hover:bg-rose-100/60 dark:hover:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4 text-rose-600" />
            <span>Limpar dados</span>
          </button>
        </div>

        {/* Confirmation dialogs */}
        {showConfirmReset && (
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 space-y-3">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Deseja realmente limpar todos os dados do currículo?</span>
            </div>
            <p className="text-[11px] text-rose-800/80 dark:text-rose-300">
              Esta ação apagará todas as informações digitadas neste aparelho.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold uppercase text-[10px] tracking-wider"
              >
                Cancelar
              </button>
              <button
                type="button"
                id="btn-confirm-clear"
                onClick={confirmReset}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase text-[10px] tracking-wider"
              >
                Sim, Limpar Tudo
              </button>
            </div>
          </div>
        )}

        {showConfirmSample && (
          <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900 text-xs text-indigo-900 dark:text-indigo-200 space-y-3">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Substituir pelo exemplo completo?</span>
            </div>
            <p className="text-[11px] text-indigo-800/80 dark:text-indigo-300">
              Os dados atuais serão substituídos pelo currículo de exemplo pré-configurado.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowConfirmSample(false)}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-bold uppercase text-[10px] tracking-wider"
              >
                Cancelar
              </button>
              <button
                type="button"
                id="btn-confirm-sample"
                onClick={confirmLoadSample}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase text-[10px] tracking-wider"
              >
                Carregar Exemplo
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. Privacidade e Segurança */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Privacidade e Armazenamento</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Seus dados e personalizações permanecem salvos no seu dispositivo através do IndexedDB local do navegador. Nenhuma informação pessoal é enviada para servidores.
        </p>
      </div>

      {/* 5. Informações do Produto */}
      <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 text-xs text-slate-500 dark:text-slate-400 space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
          <Info className="w-3.5 h-3.5" />
          <span>{APP_NAME}</span>
        </div>
        <p>Versão {APP_VERSION} — Progressive Web App (PWA) AL Studio Tech</p>
      </div>

      {/* PWA Install Guide Modal */}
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
