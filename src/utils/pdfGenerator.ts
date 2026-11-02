import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import QRCode from 'qrcode';
import { CertificateRecord } from '../types/certificate';
import { buildVerificationUrl } from '../components/certificate/CertificateQrCode';

export function getDownloadFilename(cert: CertificateRecord): string {
  const sanitize = (str: string) =>
    str.replace(/[^a-zA-Z0-9_-]/g, '_').replace(/_+/g, '_').slice(0, 32);

  const compName = sanitize(cert.client.companyName || 'Company');
  const typeMap: Record<string, string> = {
    pressure_test: 'PressureTest',
    trainee_attendant: 'TraineeAttendant',
    leak_test: 'LeakTest',
    calibration: 'Calibration',
  };
  const typeStr = typeMap[cert.type] || 'Certificate';
  const dateStr = (cert.issueDate || 'date').replace(/\//g, '-');

  return `${compName}_${typeStr}_${dateStr}.pdf`;
}

// Ensure all images are fully loaded before capturing canvas
async function waitForImagesToLoad(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll<HTMLImageElement>('img'));
  const promises = images.map((img) => {
    if (img.complete && img.naturalHeight !== 0) {
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve(); // resolve anyway so we don't stall
      // Safety timeout after 2 seconds
      setTimeout(resolve, 2000);
    });
  });
  await Promise.all(promises);
}

export async function exportCertificateToPdf(
  containerElement: HTMLElement,
  cert: CertificateRecord,
  onProgress?: (progressText: string) => void
): Promise<void> {
  const pageElements = Array.from(
    containerElement.querySelectorAll<HTMLElement>('.cert-page-sheet')
  );

  if (pageElements.length === 0) {
    throw new Error('No certificate pages found to render.');
  }

  onProgress?.('Verifying dynamic QR code and image assets...');
  await waitForImagesToLoad(containerElement);

  // Pre-generate dynamic high-res QR code verification URL data
  const verificationUrl = buildVerificationUrl(cert);
  let qrDataUrl = '';
  try {
    qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      margin: 1,
      width: 320,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    });
  } catch (err) {
    console.warn('Fallback QR generation failed:', err);
  }

  // Initialize jsPDF
  let pdf: jsPDF | null = null;

  for (let i = 0; i < pageElements.length; i++) {
    const pageEl = pageElements[i];
    onProgress?.(`Rendering high-resolution Page ${i + 1} of ${pageElements.length}...`);

    // Check if element is landscape or portrait based on client bounding rect
    const rect = pageEl.getBoundingClientRect();
    const isLandscape = rect.width > rect.height;
    const orientation = isLandscape ? 'landscape' : 'portrait';

    // Capture with html2canvas at 2.5x scale (crisp 300 DPI print quality)
    const canvas = await html2canvas(pageEl, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: pageEl.scrollWidth,
      windowHeight: pageEl.scrollHeight,
      imageTimeout: 15000,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);

    if (i === 0) {
      pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
        compress: true,
      });
    } else if (pdf) {
      pdf.addPage('a4', orientation);
    }

    if (pdf) {
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
    }
  }

  if (pdf) {
    onProgress?.('Finalizing and saving PDF...');
    const filename = getDownloadFilename(cert);
    pdf.save(filename);
  }
}

export async function exportBatchPagesToPdf(
  batchContainerElement: HTMLElement,
  filename: string,
  onProgress?: (progressText: string) => void
): Promise<void> {
  const pageElements = Array.from(
    batchContainerElement.querySelectorAll<HTMLElement>('.cert-page-sheet')
  );

  if (pageElements.length === 0) {
    throw new Error('No certificate pages found to render in batch container.');
  }

  onProgress?.('Preparing bulk certificate pages and assets...');
  await waitForImagesToLoad(batchContainerElement);

  let pdf: jsPDF | null = null;

  for (let i = 0; i < pageElements.length; i++) {
    const pageEl = pageElements[i];
    onProgress?.(`Rendering bulk page ${i + 1} of ${pageElements.length}...`);

    const rect = pageEl.getBoundingClientRect();
    const isLandscape = rect.width > rect.height;
    const orientation = isLandscape ? 'landscape' : 'portrait';

    const canvas = await html2canvas(pageEl, {
      scale: 2.2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: pageEl.scrollWidth,
      windowHeight: pageEl.scrollHeight,
      imageTimeout: 15000,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    if (i === 0) {
      pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
        compress: true,
      });
    } else if (pdf) {
      pdf.addPage('a4', orientation);
    }

    if (pdf) {
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
    }
  }

  if (pdf) {
    onProgress?.('Finalizing and downloading batch PDF...');
    pdf.save(filename);
  }
}
