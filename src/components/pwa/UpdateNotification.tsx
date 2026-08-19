import React from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';

interface UpdateNotificationProps {
  hasUpdate: boolean;
  onUpdate: () => void;
}

export const UpdateNotification: React.FC<UpdateNotificationProps> = ({
  hasUpdate,
  onUpdate,
}) => {
  if (!hasUpdate) return null;

  return (
    <div
      id="pwa-update-notification"
      className="fixed top-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in slide-in-from-top-4 fade-in duration-300"
    >
      <div className="flex items-center justify-between gap-3 p-3.5 bg-indigo-900/95 dark:bg-indigo-950/95 border border-indigo-500/60 rounded-2xl shadow-2xl text-white backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/30 text-indigo-200 rounded-xl">
            <Sparkles className="w-5 h-5 text-indigo-300" />
          </div>
          <div>
            <p className="text-xs font-bold leading-tight">Nova versão disponível</p>
            <p className="text-[11px] text-indigo-200 font-normal">
              Atualize para obter as últimas melhorias.
            </p>
          </div>
        </div>

        <button
          type="button"
          id="btn-pwa-update-app"
          onClick={onUpdate}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 active:scale-95 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Atualizar</span>
        </button>
      </div>
    </div>
  );
};
