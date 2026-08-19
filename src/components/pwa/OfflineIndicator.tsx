import React from 'react';
import { WifiOff, Wifi, CheckCircle2 } from 'lucide-react';

interface OfflineIndicatorProps {
  isOnline: boolean;
  showToast: boolean;
  message?: string;
  onDismiss?: () => void;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  isOnline,
  showToast,
  message,
  onDismiss,
}) => {
  if (!showToast && isOnline) return null;

  return (
    <div
      id="pwa-offline-indicator"
      className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:max-w-md z-50 animate-in slide-in-from-bottom-5 fade-in duration-300"
    >
      <div
        className={`flex items-center gap-3 p-3.5 rounded-2xl shadow-xl border backdrop-blur-md transition-all ${
          isOnline
            ? 'bg-emerald-900/95 dark:bg-emerald-950/95 border-emerald-500 text-white'
            : 'bg-slate-900/95 dark:bg-slate-800/95 border-amber-500/50 text-white'
        }`}
      >
        <div
          className={`p-2 rounded-xl shrink-0 ${
            isOnline ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
          }`}
        >
          {isOnline ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <WifiOff className="w-5 h-5 animate-pulse" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold leading-tight">
            {isOnline ? 'Conexão Restaurada' : 'Você está offline'}
          </p>
          <p className="text-[11px] text-slate-300 font-normal leading-normal">
            {message ||
              (isOnline
                ? 'Conexão restabelecida com sucesso.'
                : 'Suas alterações continuam sendo salvas com segurança no seu dispositivo.')}
          </p>
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-xs font-bold text-slate-400 hover:text-white px-2 py-1 rounded-lg transition-colors cursor-pointer"
          >
            OK
          </button>
        )}
      </div>
    </div>
  );
};
