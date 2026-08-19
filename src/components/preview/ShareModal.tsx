import React, { useState } from 'react';
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
  Printer,
  ShieldCheck,
  Loader2,
  FileCheck,
} from 'lucide-react';
import {
  DEFAULT_SHARE_MESSAGE,
  copyShareMessage,
} from '../../services/shareService';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPdf: () => Promise<void>;
  onShareNative?: () => Promise<void>;
  onPrint: () => void;
  isGeneratingPdf: boolean;
  isSharing?: boolean;
  candidateName?: string;
  isFallbackOnly?: boolean;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  onDownloadPdf,
  onShareNative,
  onPrint,
  isGeneratingPdf,
  isSharing = false,
  candidateName,
  isFallbackOnly = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [customMsg, setCustomMsg] = useState(
    candidateName
      ? `Olá! Estou enviando o currículo de ${candidateName} em anexo.`
      : DEFAULT_SHARE_MESSAGE
  );

  if (!isOpen) return null;

  const handleCopyMessage = async () => {
    const success = await copyShareMessage(customMsg);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareClick = async () => {
    if (onShareNative) {
      onClose();
      await onShareNative();
    }
  };

  return (
    <div
      id="share-modal-overlay"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="share-modal-content"
        className="w-full sm:max-w-lg bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden transition-all animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {isFallbackOnly ? 'Compartilhar Currículo' : 'Opções de Compartilhamento'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {candidateName ? `Currículo de ${candidateName}` : 'Seu currículo está pronto!'}
              </p>
            </div>
          </div>
          <button
            type="button"
            id="btn-close-share-modal"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[78vh] overflow-y-auto">
          {/* Action 1: Native Share (WhatsApp / System) */}
          {onShareNative && !isFallbackOnly && (
            <button
              type="button"
              id="btn-modal-native-share"
              onClick={handleShareClick}
              disabled={isSharing || isGeneratingPdf}
              className="w-full flex items-center justify-between p-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all shadow-md shadow-indigo-200 dark:shadow-none active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed group cursor-pointer"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="p-2.5 bg-white/20 rounded-xl">
                  {isSharing ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Share2 className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="text-sm font-extrabold">
                    {isSharing ? 'Gerando arquivo...' : 'Compartilhar no Celular'}
                  </div>
                  <div className="text-xs text-indigo-100 font-normal">
                    Abre o compartilhamento nativo para WhatsApp, Email ou Apps
                  </div>
                </div>
              </div>
              <span className="text-[10px] uppercase font-black tracking-wider bg-white/20 px-2.5 py-1 rounded-lg">
                Direto
              </span>
            </button>
          )}

          {/* Action 2: Download PDF A4 */}
          <button
            type="button"
            id="btn-modal-download-pdf"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold transition-all active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed group cursor-pointer ${
              isFallbackOnly
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 dark:shadow-none'
                : 'bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white border border-slate-200 dark:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <div className="p-2.5 bg-white/15 rounded-xl">
                {isGeneratingPdf ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="text-sm font-extrabold">
                  {isGeneratingPdf ? 'Gerando arquivo PDF...' : 'Baixar Arquivo PDF'}
                </div>
                <div className="text-xs text-slate-300 font-normal">
                  Salva o PDF oficial A4 direto no seu dispositivo
                </div>
              </div>
            </div>
            <span className="text-xs uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-lg">
              A4
            </span>
          </button>

          {/* Message Customizer & Copy */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Mensagem de Apresentação</span>
              </span>
              <button
                type="button"
                id="btn-modal-copy-message"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="textarea-share-message"
              rows={2}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
              placeholder="Digite a mensagem que acompanhará o currículo..."
            />
          </div>

          {/* Print Option */}
          <button
            type="button"
            id="btn-modal-print"
            onClick={() => {
              onClose();
              setTimeout(onPrint, 200);
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir Documento</span>
          </button>
        </div>

        {/* Footer Privacy Guarantee */}
        <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>Privacidade total: seus dados não são enviados a nenhum servidor</span>
        </div>
      </div>
    </div>
  );
};
