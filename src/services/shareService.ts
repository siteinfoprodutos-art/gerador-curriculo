import { generateResumePdfFile, getSanitizedResumeFileName } from './pdfService';

export const DEFAULT_SHARE_MESSAGE = 'Olá! Estou enviando meu currículo em anexo.';

/**
 * Checks if the Web Share API is available in the current browser/environment.
 */
export function isNativeShareSupported(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

/**
 * Checks if the Web Share API supports file sharing.
 */
export function canShareFiles(file?: File): boolean {
  if (!isNativeShareSupported()) return false;
  if (typeof navigator.canShare !== 'function') return false;

  try {
    const testFile = file || new File([''], 'test.pdf', { type: 'application/pdf' });
    return navigator.canShare({ files: [testFile] });
  } catch {
    return false;
  }
}

export interface ShareResumeResult {
  success: boolean;
  method?: 'native-file' | 'native-text' | 'fallback';
  cancelled?: boolean;
  error?: string;
}

/**
 * Executes native resume sharing with PDF attachment.
 * Prioritizes native file sharing via Web Share API.
 * On mobile devices, this directly opens the native sharing sheet showing WhatsApp, Telegram, Gmail, etc.
 */
export async function shareResumeDocument(
  element: HTMLElement,
  fullName?: string,
  customMessage?: string
): Promise<ShareResumeResult> {
  const message = customMessage?.trim() || DEFAULT_SHARE_MESSAGE;
  const fileName = getSanitizedResumeFileName(fullName);
  const shareTitle = `Currículo - ${fullName?.trim() || 'Profissional'}`;

  // If Web Share is not available at all, signal fallback requirement
  if (!isNativeShareSupported()) {
    return { success: false, method: 'fallback', error: 'Web Share API not supported' };
  }

  try {
    // Generate the PDF file locally in memory
    const file = await generateResumePdfFile(element, fileName);

    // Try sharing with file if supported
    if (canShareFiles(file)) {
      await navigator.share({
        title: shareTitle,
        text: message,
        files: [file],
      });
      return { success: true, method: 'native-file' };
    }

    // Otherwise try sharing with title and message
    await navigator.share({
      title: shareTitle,
      text: message,
    });
    return { success: true, method: 'native-text' };
  } catch (err: unknown) {
    // If user simply closed/cancelled the share sheet, treat as cancelled (not an error)
    if (
      err instanceof Error &&
      (err.name === 'AbortError' || err.message.includes('abort') || err.message.includes('canceled'))
    ) {
      return { success: false, cancelled: true };
    }

    console.warn('Native share failed or was blocked by environment:', err);
    return { success: false, method: 'fallback', error: err instanceof Error ? err.message : 'Unknown share error' };
  }
}

export interface WhatsAppShareOptions {
  customMessage?: string;
  phone?: string;
  candidateName?: string;
}

/**
 * Formata um telefone para o formato padrão: (00) 00000-0000 ou (00) 0000-0000
 */
export function formatPhoneNumber(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/**
 * Opens WhatsApp (Native Mobile App or WhatsApp Web) with pre-filled message and target contact.
 * On mobile devices, utilizes `whatsapp://send` to directly open the WhatsApp app and prompt the user to pick a contact.
 */
export function openWhatsAppShare(options?: string | WhatsAppShareOptions): void {
  let message = DEFAULT_SHARE_MESSAGE;
  let rawPhone = '';

  if (typeof options === 'string') {
    message = options.trim() || DEFAULT_SHARE_MESSAGE;
  } else if (options) {
    message = options.customMessage?.trim() || DEFAULT_SHARE_MESSAGE;
    rawPhone = options.phone?.replace(/\D/g, '') || '';
  }

  // Se o telefone foi digitado (ex: DDD + número 11987654321), normaliza com código do Brasil (55) se necessário
  let targetPhone = '';
  if (rawPhone.length >= 10) {
    targetPhone = rawPhone.startsWith('55') ? rawPhone : `55${rawPhone}`;
  }

  const isMobile =
    typeof navigator !== 'undefined' &&
    (/android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 1));

  // Constrói URLs para protocolo do app e web
  let appUrl = '';
  let webUrl = '';

  if (targetPhone) {
    appUrl = `whatsapp://send?phone=${targetPhone}&text=${encodeURIComponent(message)}`;
    webUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(message)}`;
  } else {
    appUrl = `whatsapp://send?text=${encodeURIComponent(message)}`;
    webUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  }

  if (isMobile) {
    // Tenta abrir o aplicativo nativo do WhatsApp no celular para escolher o contato
    try {
      window.location.href = appUrl;
    } catch {
      window.open(webUrl, '_blank');
    }

    // Fallback: se por algum motivo o protocolo não disparar, abre a URL web
    setTimeout(() => {
      if (document.hidden) return;
      window.open(webUrl, '_blank');
    }, 1500);
  } else {
    // No desktop/computador, abre o WhatsApp Web
    window.open(webUrl, '_blank', 'noopener,noreferrer');
  }
}

/**
 * Copies the standard share message to clipboard.
 */
export async function copyShareMessage(customMessage?: string): Promise<boolean> {
  const message = customMessage?.trim() || DEFAULT_SHARE_MESSAGE;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(message);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
