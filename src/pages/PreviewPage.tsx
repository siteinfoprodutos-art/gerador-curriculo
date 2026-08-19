import React, { useState, useEffect } from 'react';
import {
  Edit3,
  Printer,
  Download,
  Share2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Eye,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { ResumeData } from '../types/resume';
import { ResumePreview } from '../components/preview/ResumePreview';
import { TemplateSelector } from '../components/preview/templates/TemplateSelector';
import { ShareModal } from '../components/preview/ShareModal';
import { generateResumePdf, getSanitizedResumeFileName } from '../services/pdfService';
import {
  isNativeShareSupported,
  shareResumeDocument,
  openWhatsAppShare,
} from '../services/shareService';

interface PreviewPageProps {
  resumeData: ResumeData;
  onChange: (updated: ResumeData) => void;
  onNavigateToForm: () => void;
}

export const PreviewPage: React.FC<PreviewPageProps> = ({
  resumeData,
  onChange,
  onNavigateToForm,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'both' | 'customize' | 'document'>('both');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [isSharing, setIsSharing] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isFallbackModalOnly, setIsFallbackModalOnly] = useState<boolean>(false);
  const [nativeShareAvailable, setNativeShareAvailable] = useState<boolean>(false);

  // Status notification object
  const [statusNotification, setStatusNotification] = useState<{
    text: string;
    type: 'success' | 'info' | 'error';
  } | null>(null);

  useEffect(() => {
    setNativeShareAvailable(isNativeShareSupported());
  }, []);

  const showNotification = (
    text: string,
    type: 'success' | 'info' | 'error' = 'info',
    duration = 5000
  ) => {
    setStatusNotification({ text, type });
    if (duration > 0) {
      setTimeout(() => {
        setStatusNotification((current) => (current?.text === text ? null : current));
      }, duration);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf || isSharing) return;

    try {
      setIsGeneratingPdf(true);
      showNotification('Preparando seu currículo...', 'info', 0);

      const element = document.getElementById('resume-printable-document');
      if (!element) {
        throw new Error('Documento não encontrado na tela.');
      }

      const fileName = getSanitizedResumeFileName(resumeData.dadosPessoais.nomeCompleto);
      await generateResumePdf(element, fileName);

      showNotification('Currículo pronto para compartilhar.', 'success', 5000);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      showNotification('Não foi possível gerar o PDF. Tente usar a opção Imprimir.', 'error', 6000);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleShareResume = async () => {
    if (isSharing || isGeneratingPdf) return;

    const element = document.getElementById('resume-printable-document');
    if (!element) {
      showNotification('Documento não encontrado para compartilhamento.', 'error', 4000);
      return;
    }

    // If Web Share API is not supported in the browser, open fallback modal immediately
    if (!isNativeShareSupported()) {
      setIsFallbackModalOnly(true);
      setIsShareModalOpen(true);
      return;
    }

    try {
      setIsSharing(true);
      showNotification('Preparando seu currículo...', 'info', 0);

      const result = await shareResumeDocument(
        element,
        resumeData.dadosPessoais.nomeCompleto
      );

      if (result.success) {
        showNotification('Currículo compartilhado.', 'success', 5000);
      } else if (result.cancelled) {
        // User voluntarily dismissed share sheet
        setStatusNotification(null);
      } else if (result.method === 'fallback') {
        // Fallback needed
        setStatusNotification(null);
        setIsFallbackModalOnly(true);
        setIsShareModalOpen(true);
      } else {
        showNotification('Não foi possível compartilhar o currículo. Tente baixar o PDF.', 'error', 6000);
      }
    } catch (err) {
      console.error('Erro no fluxo de compartilhamento:', err);
      showNotification('Não foi possível compartilhar o currículo. Tente baixar o PDF.', 'error', 6000);
    } finally {
      setIsSharing(false);
    }
  };

  const handleOpenWhatsApp = () => {
    const candidateName = resumeData.dadosPessoais.nomeCompleto;
    openWhatsAppShare({
      customMessage: candidateName
        ? `Olá! Estou enviando o currículo de ${candidateName} em anexo.`
        : undefined,
      candidateName,
    });
    showNotification('Abrindo o WhatsApp no seu celular para selecionar o contato...', 'info', 4000);
  };

  const handleOpenOptionsModal = () => {
    setIsFallbackModalOnly(false);
    setIsShareModalOpen(true);
  };

  const isBusy = isGeneratingPdf || isSharing;

  return (
    <div id="preview-page-container" className="max-w-6xl mx-auto px-4 py-6 pb-36 sm:pb-24 space-y-6">
      {/* Toast Notification Alert */}
      {statusNotification && (
        <div
          id="pdf-toast-container"
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-md w-[92%] p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-200 print:hidden ${
            statusNotification.type === 'success'
              ? 'bg-emerald-600 text-white'
              : statusNotification.type === 'error'
              ? 'bg-rose-600 text-white'
              : 'bg-indigo-600 text-white'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusNotification.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
            ) : statusNotification.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-200 shrink-0" />
            ) : (
              <Loader2 className="w-5 h-5 animate-spin text-indigo-200 shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-bold tracking-tight">
              {statusNotification.text}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setStatusNotification(null)}
            className="text-xs font-black uppercase tracking-wider px-2 py-1 rounded-lg bg-black/20 hover:bg-black/30 transition-colors"
          >
            OK
          </button>
        </div>
      )}

      {/* Top Action Header Bar */}
      <div
        id="preview-page-header"
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm print:hidden"
      >
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Visualização & Compartilhamento
          </span>
          <h2 className="text-base sm:text-xl font-black text-slate-900 dark:text-white tracking-tight">
            {resumeData.dadosPessoais.nomeCompleto || 'Currículo Profissional'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Formato A4 profissional pronto para compartilhar, enviar por WhatsApp e baixar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Back to Edit */}
          <button
            type="button"
            id="btn-preview-back-to-edit"
            onClick={onNavigateToForm}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            <span className="hidden md:inline">Editar Dados</span>
            <span className="md:hidden">Editar</span>
          </button>

          {/* Action: Enviar pelo WhatsApp */}
          <button
            type="button"
            id="btn-preview-header-whatsapp"
            onClick={handleOpenWhatsApp}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 text-xs font-bold uppercase tracking-wider transition-colors"
            title="Enviar pelo WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden lg:inline">WhatsApp</span>
          </button>

          {/* Action: Compartilhar Currículo (Primary on mobile/Web Share) */}
          <button
            type="button"
            id="btn-preview-header-share"
            onClick={handleShareResume}
            disabled={isBusy}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 dark:bg-slate-100 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
            title="Compartilhar currículo"
          >
            {isSharing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
            <span>Compartilhar</span>
          </button>

          {/* Action: Imprimir */}
          <button
            type="button"
            id="btn-preview-print"
            onClick={handlePrint}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors"
            title="Imprimir currículo"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir</span>
          </button>

          {/* Primary Action: Download PDF */}
          <button
            type="button"
            id="btn-preview-download-pdf-main"
            onClick={handleDownloadPdf}
            disabled={isBusy}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider shadow-sm shadow-indigo-200 dark:shadow-none transition-all"
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Gerando...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Baixar PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile View Toggle (Personalizar vs Documento) */}
      <div className="flex sm:hidden p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 print:hidden">
        <button
          type="button"
          onClick={() => setActiveSubTab('customize')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
            activeSubTab === 'customize' || activeSubTab === 'both'
              ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Personalizar</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('document')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
            activeSubTab === 'document'
              ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Ver Currículo</span>
        </button>
      </div>

      {/* Template & Visual Customizer */}
      <div className={`print:hidden ${activeSubTab === 'document' ? 'hidden sm:block' : 'block'}`}>
        <TemplateSelector
          data={resumeData}
          onChange={onChange}
        />
      </div>

      {/* Main Resume Canvas Document */}
      <div
        className={`bg-slate-200/90 dark:bg-slate-900/80 p-3 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 flex justify-center ${
          activeSubTab === 'customize' ? 'hidden sm:flex' : 'flex'
        }`}
      >
        <ResumePreview
          data={resumeData}
          onGenerateSuccess={() => showNotification('Seu currículo foi gerado com sucesso.', 'success')}
          onShareRequest={handleShareResume}
        />
      </div>

      {/* Mobile Priority Action Area (Directly beneath preview) */}
      <div
        id="resume-mobile-actions-area"
        className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 print:hidden"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200">
            Ações Rápidas do Currículo
          </span>
          <button
            type="button"
            onClick={handleOpenOptionsModal}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Outras opções
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {/* Main Action 1: Compartilhar currículo */}
          <button
            type="button"
            id="btn-inline-share-resume"
            onClick={handleShareResume}
            disabled={isBusy}
            className="w-full flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
          >
            {isSharing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Gerando PDF...</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>Compartilhar (PDF)</span>
              </>
            )}
          </button>

          {/* Action 2: Baixar PDF */}
          <button
            type="button"
            id="btn-inline-download-pdf"
            onClick={handleDownloadPdf}
            disabled={isBusy}
            className="w-full flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed text-white dark:text-slate-900 text-xs sm:text-sm font-black uppercase tracking-wider shadow-sm transition-all cursor-pointer"
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Baixando PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Baixar PDF (A4)</span>
              </>
            )}
          </button>

          {/* Action 3: Imprimir */}
          <button
            type="button"
            id="btn-inline-print"
            onClick={handlePrint}
            disabled={isBusy}
            className="w-full flex items-center justify-center gap-2.5 p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-[0.98] disabled:opacity-75 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-black uppercase tracking-wider transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Mobile Floating Bottom Bar */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 p-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shadow-xl z-40 flex items-center justify-between gap-2 print:hidden">
        <button
          type="button"
          id="btn-mobile-share"
          onClick={handleShareResume}
          disabled={isBusy}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-75 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-indigo-200 dark:shadow-none transition-all cursor-pointer"
        >
          {isSharing ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Share2 className="w-4 h-4" />
          )}
          <span>Compartilhar</span>
        </button>

        <button
          type="button"
          id="btn-mobile-download-pdf"
          onClick={handleDownloadPdf}
          disabled={isBusy}
          className="inline-flex items-center justify-center gap-1.5 py-3 px-3.5 rounded-2xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 text-white dark:text-slate-900 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
        >
          {isGeneratingPdf ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>PDF</span>
        </button>

        <button
          type="button"
          id="btn-mobile-print"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          title="Imprimir"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimir</span>
        </button>
      </div>

      {/* Share / Fallback Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        onDownloadPdf={handleDownloadPdf}
        onShareNative={handleShareResume}
        onPrint={handlePrint}
        isGeneratingPdf={isGeneratingPdf}
        isSharing={isSharing}
        candidateName={resumeData.dadosPessoais.nomeCompleto}
        isFallbackOnly={isFallbackModalOnly}
      />
    </div>
  );
};

