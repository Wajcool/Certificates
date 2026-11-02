import React from 'react';
import { CertificateRecord, CalibrationChartData } from '../../../types/certificate';
import { LatrightLogo } from '../LatrightLogo';
import { OfficialStamp } from '../OfficialStamp';
import { CertificateQrCode } from '../CertificateQrCode';

interface Props {
  cert: CertificateRecord;
  pageNumber?: number; // 1 for Calibration Certificate, 2+ for Calibration Charts (PMS 1, PMS 2, AGO, etc.)
  showWatermark?: boolean;
  onVerifyClick?: () => void;
}

export const CalibrationTemplate: React.FC<Props> = ({
  cert,
  pageNumber = 1,
  showWatermark = false,
  onVerifyClick,
}) => {
  const isPage1 = pageNumber === 1;
  const chartIndex = pageNumber - 2;
  const activeChart: CalibrationChartData | undefined =
    cert.calibrationCharts && cert.calibrationCharts[chartIndex]
      ? cert.calibrationCharts[chartIndex]
      : cert.calibrationCharts?.[0];

  // Split chart rows into two balanced columns if page > 1
  const rows = activeChart?.rows || [];
  const midPoint = Math.ceil(rows.length / 2);
  const leftColRows = rows.slice(0, midPoint);
  const rightColRows = rows.slice(midPoint);

  return (
    <div className="relative bg-white text-slate-900 w-[210mm] min-h-[297mm] mx-auto p-10 sm:p-12 shadow-xl print:shadow-none print:m-0 print:p-8 flex flex-col justify-between font-sans box-border text-[11px] leading-tight select-text overflow-hidden">
      {/* Precision Stepped Angular Border in Red & Black matching sample */}
      <div className="absolute top-4 left-4 right-4 h-6 border-t-4 border-l-4 border-r-4 border-red-600 pointer-events-none" />
      <div className="absolute top-6 left-6 right-6 h-4 border-t-2 border-l-2 border-r-2 border-slate-900 pointer-events-none" />
      <div className="absolute bottom-4 left-4 right-4 h-6 border-b-4 border-l-4 border-r-4 border-slate-900 pointer-events-none" />
      <div className="absolute bottom-6 left-6 right-6 h-4 border-b-2 border-l-2 border-r-2 border-red-600 pointer-events-none" />

      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 rotate-[-35deg] text-8xl font-black text-slate-900 select-none">
          CALIBRATED API 2555
        </div>
      )}

      {isPage1 ? (
        /* PAGE 1: CALIBRATION CERTIFICATE */
        <div className="relative z-10 flex-1 flex flex-col justify-between py-2">
          {/* Top Header */}
          <div className="flex justify-between items-center border-b border-slate-200 pb-3">
            <LatrightLogo size="md" />
            <div className="text-right">
              <span className="font-mono text-xs text-slate-600 block">
                NO: <strong className="text-slate-900">{cert.certificateNumber}</strong>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                DATE: <strong>{cert.issueDate}</strong>
              </span>
            </div>
          </div>

          {/* Certificate Main Headings */}
          <div className="text-center my-auto space-y-3">
            <h1 className="text-2xl sm:text-3xl font-black text-red-600 tracking-wider uppercase font-serif">
              CALIBRATION CERTIFICATE
            </h1>
            <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              BY
            </p>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide">
              {cert.issuer.name}
            </h2>
            <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              FOR
            </p>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-wide px-4">
              {cert.client.companyName}
            </h2>
            <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              {cert.client.facilityLocation}, {cert.client.lga}, {cert.client.state}
            </p>

            {/* Test Type Badge */}
            <div className="pt-2">
              <span className="inline-block bg-red-600 text-white font-black text-xs uppercase px-4 py-1 tracking-widest rounded-xs">
                TYPE OF TEST: CALIBRATION CHART
              </span>
            </div>

            {/* API Attestation Statement */}
            <div className="bg-slate-50 p-4 rounded border border-slate-200 text-center max-w-xl mx-auto my-3 text-[10.5px] font-bold text-slate-800 leading-relaxed uppercase">
              THIS IS TO CERTIFY THAT THE FOLLOWING UNDERGROUND TANKS OF THE ABOVE NAMED COMPANY WERE SUCCESSFULLY CALIBRATED. ALL CALIBRATION WERE CARRIED OUT IN ACCORDANCE WITH {cert.apiStandard || 'THE LATEST OF API STANDARD 2555'}
            </div>

            {/* Calibration Tanks Table */}
            <div className="overflow-hidden border border-slate-900 my-4">
              <table className="w-full border-collapse text-[10.5px]">
                <thead>
                  <tr className="bg-slate-100 font-black text-slate-900 uppercase text-center border-b border-slate-900">
                    <th className="py-2 px-2 border-r border-slate-900">TANK NO</th>
                    <th className="py-2 px-3 border-r border-slate-900">PRODUCT</th>
                    <th className="py-2 px-3 border-r border-slate-900">TANK CAPACITY</th>
                    <th className="py-2 px-3 border-r border-slate-900">TANK TYPE</th>
                    <th className="py-2 px-3">TEST DATE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 font-semibold text-center">
                  {cert.tanks.map((tank, idx) => (
                    <tr key={tank.id || idx}>
                      <td className="py-2 px-2 border-r border-slate-900 font-bold">{tank.tankNo || `${idx + 1}.`}</td>
                      <td className="py-2 px-3 border-r border-slate-900 uppercase">{tank.product}</td>
                      <td className="py-2 px-3 border-r border-slate-900">{tank.capacity.toLocaleString()}</td>
                      <td className="py-2 px-3 border-r border-slate-900 uppercase">{tank.tankType || 'UNDERGROUND'}</td>
                      <td className="py-2 px-3">{tank.dateTested || cert.issueDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Signatures & Footer Contacts */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex justify-between items-end">
              {/* Left Signatory */}
              <div className="w-56 text-center">
                <div className="h-12 flex items-center justify-center">
                  {cert.signatories.authorizedSignatureImage ? (
                    <img
                      src={cert.signatories.authorizedSignatureImage}
                      alt="Authorized Signature"
                      className="max-h-11 max-w-[170px] object-contain drop-shadow-2xs select-none"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <svg className="w-32 h-8 text-blue-900 opacity-80" viewBox="0 0 160 40">
                      <path d="M 15 28 Q 40 8 70 24 T 115 12 T 148 22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <div className="border-t border-slate-800 pt-1">
                  <p className="font-bold text-[10px] uppercase text-slate-900">
                    {cert.signatories.authorizedSignatoryTitle || 'COMPANY AUTHORIZED'}
                  </p>
                </div>
              </div>

              {/* Center Official Stamp & QR Code */}
              <div className="flex items-center gap-3">
                {cert.signatories.showQrCode && (
                  <CertificateQrCode certificate={cert} size={64} onVerifyClick={onVerifyClick} />
                )}
                {cert.signatories.showOfficialStamp && (
                  <OfficialStamp size={90} />
                )}
              </div>

              {/* Right Signatory: NMDPRA */}
              <div className="w-60 text-center">
                <div className="h-10 flex items-end justify-center pb-1">
                  <span className="font-serif italic font-bold text-xs text-slate-900">
                    {cert.signatories.nmdpraRepresentativeName || 'MR. ANDREW OVIE'}
                  </span>
                </div>
                <div className="border-t border-slate-800 pt-1">
                  <p className="font-bold text-[10px] uppercase text-slate-900">
                    {cert.signatories.nmdpraRepresentativeTitle || 'NMDPRA AUTHORIZED'}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Footer Contact line matching original */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center text-[9.5px] text-slate-600 gap-1">
              <div className="flex items-center gap-3">
                <span>🌐 {cert.issuer.email}</span>
                <span>📞 {cert.issuer.phones}</span>
              </div>
              <div className="text-right">
                <span>📍 {cert.issuer.address}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* PAGE 2+: CALIBRATION CHART DIPSTICK LOOKUP TABLE */
        <div className="relative z-10 flex-1 flex flex-col justify-between py-2">
          {/* Top Date Header */}
          <div className="text-right font-mono text-xs font-bold text-slate-800 pb-1">
            {cert.issueDate}
          </div>

          {/* Title */}
          <div className="text-center my-2 space-y-1">
            <h2 className="text-xl font-black text-slate-950 uppercase tracking-widest font-serif">
              CALIBRATION CHART
            </h2>
            <div className="text-[10px] font-bold text-slate-800 uppercase flex flex-wrap justify-center gap-2 pt-1 font-mono">
              <span>PRODUCT USED: ......{cert.productUsed || 'WATER'}......</span>
              <span>[{activeChart?.product || 'PMS'}]</span>
              <span>......TEMPERATURE......{cert.temperature || '27°C'}........</span>
              <span>DEAD STOCK...{cert.deadStock || '0 CM'}</span>
            </div>
            <div className="pt-1 text-center">
              <p className="text-xs font-black text-slate-900 uppercase">
                COMPANY NAME: {cert.client.companyName}
              </p>
              <p className="text-[10px] font-semibold text-slate-700 uppercase">
                COMPANY ADDRESS: {cert.client.companyAddress}, {cert.client.lga}, {cert.client.state}
              </p>
              <div className="inline-block mt-1 bg-slate-900 text-white text-[10px] font-black px-3 py-0.5 rounded uppercase">
                TANK: {activeChart?.tankNo || 'PMS 1'} (CAPACITY: {activeChart?.capacity.toLocaleString() || '16,500'} LTRS)
              </div>
            </div>
          </div>

          {/* Dual Parallel Dipping Table */}
          <div className="my-2 grid grid-cols-2 gap-4 max-w-xl mx-auto w-full flex-1">
            {/* Left Column Table */}
            <div className="border border-slate-900 overflow-hidden">
              <table className="w-full text-center text-[9.5px]">
                <thead className="bg-slate-100 font-black border-b border-slate-900 text-slate-900">
                  <tr>
                    <th className="py-1 px-2 border-r border-slate-900">Quantity Litres</th>
                    <th className="py-1 px-2">Line Measure "CM"</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300 font-mono">
                  {leftColRows.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-0.5 px-2 border-r border-slate-900 font-bold text-slate-900">
                        {r.litres.toLocaleString()}
                      </td>
                      <td className="py-0.5 px-2 font-semibold text-slate-800">
                        {r.lineMeasureCm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right Column Table */}
            <div className="border border-slate-900 overflow-hidden">
              <table className="w-full text-center text-[9.5px]">
                <thead className="bg-slate-100 font-black border-b border-slate-900 text-slate-900">
                  <tr>
                    <th className="py-1 px-2 border-r border-slate-900">Quantity Litres</th>
                    <th className="py-1 px-2">Line Measure "CM"</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-300 font-mono">
                  {rightColRows.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-0.5 px-2 border-r border-slate-900 font-bold text-slate-900">
                        {r.litres.toLocaleString()}
                      </td>
                      <td className="py-0.5 px-2 font-semibold text-slate-800">
                        {r.lineMeasureCm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Signatures */}
          <div className="pt-3 border-t border-slate-200 mt-auto flex justify-between items-end">
            <div className="w-52 text-center">
              <div className="h-10 flex items-center justify-center">
                {cert.signatories.authorizedSignatureImage ? (
                  <img
                    src={cert.signatories.authorizedSignatureImage}
                    alt="Authorized Signature"
                    className="max-h-9 max-w-[150px] object-contain drop-shadow-2xs select-none"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <svg className="w-28 h-6 text-blue-900 opacity-80" viewBox="0 0 160 30">
                    <path d="M 10 20 Q 30 5 60 18 T 110 10 T 145 18" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
              </div>
              <div className="border-t border-slate-800 pt-1">
                <p className="font-bold text-[10px] uppercase text-slate-900">COMPANY AUTHORIZED</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cert.signatories.showQrCode && (
                <CertificateQrCode certificate={cert} size={54} onVerifyClick={onVerifyClick} />
              )}
            </div>

            <div className="w-52 text-center">
              <div className="h-8 flex items-end justify-center pb-0.5">
                <span className="font-serif italic font-bold text-[11px] text-slate-900">
                  {cert.signatories.nmdpraRepresentativeName || 'MR. ANDREW OVIE'}
                </span>
              </div>
              <div className="border-t border-slate-800 pt-1">
                <p className="font-bold text-[10px] uppercase text-slate-900">NMDPRA AUTHORIZED</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
