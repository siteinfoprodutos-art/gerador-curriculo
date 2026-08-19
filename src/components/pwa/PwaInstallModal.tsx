import React from 'react';
import { X, Share, PlusSquare, CheckCircle, Smartphone, ShieldCheck } from 'lucide-react';

interface PwaInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isIos: boolean;
  onNativeInstall?: () => void;
  canInstall?: boolean;
}

export const PwaInstallModal: React.FC<PwaInstallModalProps> = ({
  isOpen,
  onClose,
  isIos,
  onNativeInstall,
  canInstall = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="pwa-install-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="pwa-install-modal-content"
        className="w-full sm:max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Instale o AL Studio Tech
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tenha seu currículo sempre à mão.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* App Preview Card */}
          <div className="flex items-center gap-3.5 p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
            <img
              src="/icons/icon-192x192.png"
              alt="AL Studio Tech"
              className="w-12 h-12 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700"
              onError={(e) => {
                // Fallback to SVG if png not ready
                (e.currentTarget as HTMLImageElement).src = '/icons/icon.svg';
              }}
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-black text-slate-900 dark:text-white truncate">
                AL Studio Tech — Currículo
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Funciona 100% offline e em tela cheia
              </p>
            </div>
          </div>

          {/* Conditional Instructions: iOS vs Android/Desktop */}
          {isIos ? (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Como instalar no iPhone / iPad:
              </p>

              <ol className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg shrink-0">
                    <Share className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">1. Toque em Compartilhar</span>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                      Toque no ícone de compartilhamento na barra inferior do Safari.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg shrink-0">
                    <PlusSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      2. Escolha "Adicionar à Tela de Início"
                    </span>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                      Role para baixo e selecione a opção com o ícone "+".
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
                  <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-lg shrink-0">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">3. Confirme</span>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                      Toque em "Adicionar" no canto superior direito para concluir.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Instale o aplicativo no seu dispositivo para ter acesso rápido direto da sua tela inicial, com funcionamento offline completo e sem barras do navegador.
              </p>

              {canInstall && onNativeInstall ? (
                <button
                  type="button"
                  id="btn-modal-trigger-install"
                  onClick={() => {
                    onNativeInstall();
                    onClose();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
                >
                  Instalar aplicativo agora
                </button>
              ) : (
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                  Para instalar, abra o menu do navegador (três pontinhos) e toque em <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.
                </div>
              )}
            </div>
          )}

          {/* Privacy Note */}
          <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Seus dados ficam 100% salvos no seu aparelho (offline-first).</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};
