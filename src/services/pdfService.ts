import jsPDF from 'jspdf';
import html2canvas from 'html2canvas-pro';

/**
 * Sanitizes the user's name into a clean filename like:
 * Nome-Sobrenome-Curriculo.pdf
 * E.g.: "João da Silva" -> "Joao-da-Silva-Curriculo.pdf"
 * Fallback: "curriculo.pdf"
 */
export function getSanitizedResumeFileName(fullName?: string): string {
  if (!fullName || !fullName.trim()) {
    return 'curriculo.pdf';
  }

  // Normalize accented characters (e.g. ã -> a, é -> e)
  const normalized = fullName
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^a-zA-Z0-9\s-_]/g, '') // remove illegal characters
    .split(/\s+/)
    .join('-');

  if (!normalized) {
    return 'curriculo.pdf';
  }

  return `${normalized}-Curriculo.pdf`;
}

/**
 * Generates the jsPDF document instance from the resume DOM element.
 */
export async function generateResumePdfInstance(
  element: HTMLElement
): Promise<jsPDF> {
  // Ensure background is solid white and clone styling is pristine
  const canvas = await html2canvas(element, {
    scale: 2, // 2x Retina scale for ultra-sharp typography
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: 800,
    onclone: (clonedDoc) => {
      // Find the cloned element in the snapshot iframe/document
      const clonedElement =
        clonedDoc.getElementById(element.id) ||
        clonedDoc.querySelector('.resume-document');
      if (clonedElement) {
        // Reset any interactive transform/scaling so canvas capture is 1:1 crisp
        (clonedElement as HTMLElement).style.transform = 'none';
        (clonedElement as HTMLElement).style.boxShadow = 'none';
        (clonedElement as HTMLElement).style.margin = '0 auto';
      }
    },
  });

  // Calculate A4 dimensions (210mm x 297mm)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = 210;
  const pdfPageHeight = 297;

  // Calculate proportional image height in mm
  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  const imgData = canvas.toDataURL('image/jpeg', 0.98);

  // If content fits within standard 1 page (or with minimal margin of tolerance < 305mm)
  if (imgHeight <= pdfPageHeight + 5) {
    pdf.addImage(
      imgData,
      'JPEG',
      0,
      0,
      imgWidth,
      Math.min(imgHeight, pdfPageHeight),
      undefined,
      'FAST'
    );
  } else {
    // Multi-page document support for extensive resumes
    let heightLeft = imgHeight;
    let position = 0;

    // First Page
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
    heightLeft -= pdfPageHeight;

    // Subsequent Pages
    while (heightLeft > 5) {
      position = position - pdfPageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfPageHeight;
    }
  }

  return pdf;
}

/**
 * Generates and downloads the PDF directly in the user's browser.
 */
export async function generateResumePdf(
  element: HTMLElement,
  fileName: string
): Promise<void> {
  const pdf = await generateResumePdfInstance(element);
  pdf.save(fileName);
}

/**
 * Generates a Blob of the resume PDF for sharing or local previews.
 */
export async function generateResumePdfBlob(
  element: HTMLElement
): Promise<Blob> {
  const pdf = await generateResumePdfInstance(element);
  return pdf.output('blob');
}

/**
 * Generates a standard File instance for Web Share API file sharing.
 */
export async function generateResumePdfFile(
  element: HTMLElement,
  fileName: string
): Promise<File> {
  const blob = await generateResumePdfBlob(element);
  return new File([blob], fileName, { type: 'application/pdf' });
}


