import React, { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Printer,
  Download,
  Share2,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { ResumeData } from '../../types/resume';
import { ResumeRenderer } from '../../templates/ResumeRenderer';
import { generateResumePdf, getSanitizedResumeFileName } from '../../services/pdfService';

interface ResumePreviewProps {
  data: ResumeData;
  onGenerateSuccess?: () => void;
  onShareRequest?: () => void;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  data,
  onGenerateSuccess,
  onShareRequest,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isGenerating) return;

    try {
      setIsGenerating(true);
      setSuccessMessage(null);

      // Locate the printable element in DOM
      const element = document.getElementById('resume-printable-document');
      if (!element) {
        throw new Error('Elemento do currículo não encontrado para geração de PDF.');
      }

      const fileName = getSanitizedResumeFileName(data.dadosPessoais.nomeCompleto);
      await generateResumePdf(element, fileName);

      setSuccessMessage('Seu currículo foi gerado com sucesso.');
      if (onGenerateSuccess) {
        onGenerateSuccess();
      }

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Não foi possível gerar o PDF automaticamente. Você pode usar a opção "Imprimir" e selecionar "Salvar como PDF".');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div id="resume-preview-wrapper" className="flex flex-col items-center w-full">
      {/* Action Toolbar inside preview container */}
      <div
        id="resume-preview-toolbar"
        className="w-full flex flex-wrap items-center justify-between gap-3 mb-4 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs print:hidden"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">
            Visualização A4
          </span>
          <span className="text-[11px] text-slate-400 font-semibold">({zoomLevel}%)</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
            <button
              type="button"
              id="btn-zoom-out"
              onClick={() => setZoomLevel((prev) => Math.max(50, prev - 10))}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md transition-colors"
              title="Diminuir zoom"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              id="btn-zoom-reset"
              onClick={() => setZoomLevel(100)}
              className="px-2 py-1 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 rounded-md transition-colors"
              title="Ajustar tamanho original (100%)"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              id="btn-zoom-in"
              onClick={() => setZoomLevel((prev) => Math.min(140, prev + 10))}
              className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md transition-colors"
              title="Aumentar zoom"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Share Button (if callback provided) */}
          {onShareRequest && (
            <button
              type="button"
              id="btn-toolbar-share"
              onClick={onShareRequest}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 dark:bg-slate-100 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider transition-colors"
              title="Compartilhar currículo"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Compartilhar</span>
            </button>
          )}

          {/* Quick Print Button */}
          <button
            type="button"
            id="btn-toolbar-print"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir</span>
          </button>

          {/* Primary Quick Download PDF Button */}
          <button
            type="button"
            id="btn-toolbar-download-pdf"
            onClick={handleDownloadPdf}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider shadow-xs transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Gerando PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Baixar PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Success Notification Alert */}
      {successMessage && (
        <div
          id="pdf-success-alert"
          className="w-full mb-4 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-2 shadow-xs transition-all print:hidden"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="text-[10px] text-emerald-700 dark:text-emerald-400 underline font-bold"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Render Document Container with Zoom */}
      <div id="resume-preview-canvas" className="w-full overflow-x-auto pb-8 flex justify-center">
        <div
          className="transition-transform origin-top duration-150 ease-out"
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
          }}
        >
          {/* Dynamic Template Renderer */}
          <ResumeRenderer data={data} />
        </div>
      </div>
    </div>
  );
};

