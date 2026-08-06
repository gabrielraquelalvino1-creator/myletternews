import { jsPDF } from 'jspdf';
import { ReportData } from '../types';
import { captureElementToCanvas, downloadBlobMobileSafe } from './exportUtils';

export async function generatePdfBlob(
  element: HTMLElement,
  onProgress?: (msg: string) => void
): Promise<Blob> {
  const canvas = await captureElementToCanvas(element, { backgroundColor: '#ffffff', onProgress });

  onProgress?.('Formatando documento A4 para impressão...');

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth(); // ~210mm
  const pdfHeight = pdf.internal.pageSize.getHeight(); // ~297mm

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  // Render first page
  pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
  heightLeft -= pdfHeight;

  // Add extra pages if long content
  while (heightLeft > 5) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;
  }

  return pdf.output('blob');
}

export async function downloadReportPdf(
  report: ReportData,
  containerId = 'pdf-render-target',
  onProgress?: (msg: string) => void
): Promise<void> {
  const element = document.getElementById(containerId);
  if (!element) {
    throw new Error('Elemento do relatório para PDF não foi encontrado na tela.');
  }

  const blob = await generatePdfBlob(element, onProgress);

  const cleanMonth = (report.month || 'Relatorio').replace(/[^a-zA-Z0-9]/g, '');
  const cleanYear = (report.year || '2026').replace(/[^a-zA-Z0-9]/g, '');
  const fileName = `Informativo_Missionario_${cleanMonth}_${cleanYear}.pdf`;

  await downloadBlobMobileSafe(blob, fileName, 'application/pdf', onProgress);
}

