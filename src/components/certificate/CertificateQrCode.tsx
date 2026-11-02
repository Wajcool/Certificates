import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CertificateRecord } from '../../types/certificate';

interface CertificateQrCodeProps {
  certificate: CertificateRecord;
  size?: number;
  className?: string;
  onVerifyClick?: () => void;
  showCaption?: boolean;
}

export function buildVerificationUrl(cert: CertificateRecord): string {
  if (typeof window === 'undefined') return '';
  const origin = window.location.origin;
  const pathname = window.location.pathname;

  const params = new URLSearchParams();
  params.set('verify', cert.certificateNumber || 'LINL-CERT');
  params.set('type', cert.type);
  params.set('company', cert.client.companyName || '');
  params.set('date', cert.issueDate || '');
  params.set('nmdpra', cert.signatories.nmdpraRepresentativeName || '');
  params.set('rc', cert.issuer.rcNumber || '403416');

  return `${origin}${pathname}?${params.toString()}`;
}

export const CertificateQrCode: React.FC<CertificateQrCodeProps> = ({
  certificate,
  size = 76,
  className = '',
  onVerifyClick,
  showCaption = true,
}) => {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    // Generate verification URL for physical smartphone scanning
    const targetUrl = buildVerificationUrl(certificate);

    QRCode.toDataURL(targetUrl, {
      margin: 1,
      width: Math.max(size * 3, 240), // High resolution for crisp PDF rasterization
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0f172a', // Deep slate for high contrast print
        light: '#ffffff',
      },
    })
      .then((url) => setDataUrl(url))
      .catch((err) => console.error('Dynamic QR code generation failed:', err));
  }, [
    certificate.certificateNumber,
    certificate.type,
    certificate.issueDate,
    certificate.client.companyName,
    certificate.signatories.nmdpraRepresentativeName,
    size,
  ]);

  if (!dataUrl) {
    return (
      <div
        className={`bg-slate-100 animate-pulse border border-slate-300 rounded ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      onClick={onVerifyClick}
      title="Scan with phone camera or click to verify certificate authenticity"
      className={`group relative inline-flex flex-col items-center cursor-pointer p-1 bg-white border border-slate-300 shadow-2xs hover:border-red-500 rounded transition-all select-none ${className}`}
    >
      <img
        src={dataUrl}
        alt={`Dynamic Verification QR Code for ${certificate.certificateNumber}`}
        style={{ width: size, height: size }}
        className="block image-rendering-pixelated"
        crossOrigin="anonymous"
      />
      {showCaption && (
        <div className="text-center mt-0.5">
          <span className="block text-[7.5px] font-mono font-bold text-slate-700 tracking-tight group-hover:text-red-700 leading-none">
            SCAN TO VERIFY
          </span>
          <span className="block text-[6.5px] font-mono text-slate-500 tracking-tighter truncate max-w-[85px]">
            {certificate.certificateNumber}
          </span>
        </div>
      )}
    </div>
  );
};
