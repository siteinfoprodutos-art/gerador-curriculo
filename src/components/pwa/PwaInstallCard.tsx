import React from 'react';
import { Smartphone, X, DownloadCloud } from 'lucide-react';

interface PwaInstallCardProps {
  isInstalled: boolean;
  isStandalone: boolean;
  isBannerDismissed: boolean;
  onInstall: () => void;
  onDismiss: () => void;
}

export const PwaInstallCard: React.FC<PwaInstallCardProps> = ({
  isInstalled,
  isStandalone,
  isBannerDismissed,
  onInstall,
  onDismiss,
}) => {
  // Never show if already installed, standalone, or user dismissed it
  if (isInstalled || isStandalone || isBannerDismissed) {
    return null;
  }

  return (
    <div
      id="pwa-install-banner-card"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-4 sm:p-5 border border-indigo-700/50 shadow-lg"
    >
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-3 bg-indigo-600/40 border border-indigo-400/30 rounded-2xl shrink-0 text-indigo-300">
            <Smartphone className="w-6 h-6" />
          </div>

          <div className="space-y-0.5">
            <h4 className="text-sm sm:text-base font-black tracking-tight flex items-center gap-2">
              <span>📱 Tenha o currículo sempre com você</span>
            </h4>
            <p className="text-xs text-indigo-200/90 font-normal leading-relaxed">
              Instale o aplicativo para acessar seu currículo rapidamente e usar offline.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="btn-pwa-install-action"
            onClick={onInstall}
            className="inline-flex items-center gap-1.5 py-2 px-3.5 sm:py-2.5 sm:px-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 active:scale-95 text-white text-xs font-black uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            <DownloadCloud className="w-4 h-4" />
            <span>Instalar</span>
          </button>

          <button
            type="button"
            id="btn-pwa-dismiss-banner"
            onClick={onDismiss}
            className="p-2 rounded-xl text-indigo-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
