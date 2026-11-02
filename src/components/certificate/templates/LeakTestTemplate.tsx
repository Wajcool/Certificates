import React from 'react';
import { CertificateRecord, TankItem } from '../../../types/certificate';
import { LatrightLogo } from '../LatrightLogo';
import { OfficialStamp } from '../OfficialStamp';
import { CertificateQrCode } from '../CertificateQrCode';

interface Props {
  cert: CertificateRecord;
  pageNumber?: number; // 1 for Certificate, 2+ for Ullage Acoustic Data Plots
  showWatermark?: boolean;
  onVerifyClick?: () => void;
}

export const LeakTestTemplate: React.FC<Props> = ({
  cert,
  pageNumber = 1,
  showWatermark = false,
  onVerifyClick,
}) => {
  const isPage1 = pageNumber === 1;
  const tankIndex = pageNumber - 2; // For plot pages
  const plotTank: TankItem | undefined =
    tankIndex >= 0 && tankIndex < cert.tanks.length ? cert.tanks[tankIndex] : cert.tanks[0];

  return (
    <div className="relative bg-white text-slate-900 w-[297mm] min-h-[210mm] mx-auto p-8 sm:p-10 shadow-xl print:shadow-none print:m-0 print:p-8 flex flex-col justify-between font-sans box-border text-[11px] leading-tight select-text overflow-hidden">
      {/* Precision Double Border with Offset Corner Geometric Brackets */}
      <div className="absolute inset-4 border border-slate-800 rounded-sm pointer-events-none" />
      <div className="absolute inset-5 border-2 border-slate-900 rounded-xs pointer-events-none" />
      
      {/* Geometric corner decorative accents in dark blue & scarlet */}
      <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-red-600 pointer-events-none" />
      <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-blue-900 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-blue-900 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-red-600 pointer-events-none" />

      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 rotate-[-25deg] text-8xl font-black text-slate-900 select-none">
          LEAK FREE TESTED
        </div>
      )}

      {isPage1 ? (
        /* PAGE 1: LEAK TEST CERTIFICATE (LANDSCAPE) */
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 py-2">
          {/* Header */}
          <div className="flex justify-between items-start border-b border-slate-200 pb-2">
            <LatrightLogo size="md" />

            <div className="text-right text-[10px] space-y-0.5">
              <p className="font-semibold text-slate-700 tracking-tight">
                {cert.issuer.servicesTagline}
              </p>
              <div className="flex justify-end gap-3 text-slate-600">
                <span>📞 {cert.issuer.phones}</span>
                <span>✉ {cert.issuer.email}</span>
                <span className="font-bold text-slate-800">{cert.issuer.rcNumber}</span>
              </div>
            </div>
          </div>

          {/* Certificate Title */}
          <div className="text-center my-1">
            <h1 className="text-3xl font-black text-red-600 tracking-widest uppercase font-serif drop-shadow-xs">
              LEAK TEST CERTIFICATE
            </h1>
            <p className="text-[10px] font-bold text-slate-700 uppercase tracking-wider mt-0.5">
              THIS IS TO CERTIFY THAT THE TANKS AND ASSOCIATED PIPELINES OF THE BELOW NAMED COMPANY WERE TESTED FOR LEAKAGES AND WERE FOUND TO BE LEAK FREE
            </p>
          </div>

          {/* Sponsoring Company Name & Location */}
          <div className="text-center space-y-1 my-1">
            <h2 className="text-xl font-black text-red-700 uppercase tracking-wide">
              {cert.client.companyName}
            </h2>
            <p className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
              {cert.client.facilityLocation}, {cert.client.lga}, {cert.client.state}
            </p>
            <div className="inline-block bg-amber-50 border border-amber-300 text-amber-900 font-extrabold px-3 py-1 rounded text-xs uppercase tracking-wider mt-1">
              TYPE OF TEST: {cert.testType || 'ULLAGE'}
            </div>
          </div>

          {/* Tanks Table Grid */}
          <div className="my-2 max-w-4xl mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {cert.tanks.map((tank, idx) => (
                <div
                  key={tank.id || idx}
                  className="border border-slate-900 rounded-xs overflow-hidden shadow-2xs"
                >
                  <table className="w-full text-center text-[10px]">
                    <thead className="bg-slate-100 font-black border-b border-slate-900 text-slate-900">
                      <tr>
                        <th className="py-1 px-2 border-r border-slate-900">TANK</th>
                        <th className="py-1 px-2 border-r border-slate-900">CAPACITY(L)</th>
                        <th className="py-1 px-2">TIME</th>
                      </tr>
                    </thead>
                    <tbody className="font-semibold text-slate-800">
                      <tr>
                        <td className="py-1 px-2 border-r border-slate-900 font-bold uppercase">
                          {tank.product} {tank.tankNo ? `#${tank.tankNo}` : ''}
                        </td>
                        <td className="py-1 px-2 border-r border-slate-900">
                          {tank.capacity.toLocaleString()}
                        </td>
                        <td className="py-1 px-2">{tank.time || '1:15PM'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ))}
            </div>

            {/* Parameter Badges */}
            <div className="grid grid-cols-3 gap-4 mt-3 text-center">
              <div className="border border-slate-900 py-1.5 px-3 rounded-xs bg-slate-50 flex justify-between items-center text-xs">
                <span className="font-black text-slate-700">DATE:</span>
                <span className="font-bold font-mono text-slate-900">{cert.issueDate}</span>
              </div>
              <div className="border border-slate-900 py-1.5 px-3 rounded-xs bg-slate-50 flex justify-between items-center text-xs">
                <span className="font-black text-slate-700">TANK AGE:</span>
                <span className="font-bold uppercase text-slate-900">{cert.tankAge || '1 YEAR'}</span>
              </div>
              <div className="border border-slate-900 py-1.5 px-3 rounded-xs bg-slate-50 flex justify-between items-center text-xs">
                <span className="font-black text-slate-700">REMARKS:</span>
                <span className="font-black uppercase text-emerald-800">{cert.remarksOverall || 'GOOD'}</span>
              </div>
            </div>
          </div>

          {/* Signatures & Official Stamp */}
          <div className="pt-3 border-t border-slate-200 mt-auto">
            <div className="flex justify-between items-end relative">
              {/* Left Signatory: NMDPRA */}
              <div className="w-64 text-center">
                <div className="h-10 flex items-end justify-center pb-1">
                  <span className="font-serif italic font-bold text-xs text-slate-900">
                    {cert.signatories.nmdpraRepresentativeName || 'MR ADEWUNMI OLUWASEUN'}
                  </span>
                </div>
                <div className="border-t border-slate-900 pt-1">
                  <p className="font-black text-[10px] uppercase text-slate-900">
                    {cert.signatories.nmdpraRepresentativeTitle || 'NMDPRA AUTHORIZED SIGNATURE'}
                  </p>
                  <p className="text-[9px] text-slate-500 font-medium">Regulatory Representative</p>
                </div>
              </div>

              {/* Center Stamp & QR Code */}
              <div className="flex items-center gap-3">
                {cert.signatories.showQrCode && (
                  <CertificateQrCode certificate={cert} size={64} onVerifyClick={onVerifyClick} />
                )}
                {cert.signatories.showOfficialStamp && (
                  <OfficialStamp size={92} />
                )}
              </div>

              {/* Right Signatory: Latright Authorized */}
              <div className="w-64 text-center">
                <div className="h-12 flex items-center justify-center">
                  {cert.signatories.authorizedSignatureImage ? (
                    <img
                      src={cert.signatories.authorizedSignatureImage}
                      alt="Authorized Signature"
                      className="max-h-11 max-w-[170px] object-contain drop-shadow-2xs select-none"
                      crossOrigin="anonymous"
                    />
                  ) : (
                    <svg className="w-36 h-8 text-blue-900 opacity-80" viewBox="0 0 160 40">
                      <path
                        d="M 12 28 Q 38 12 60 22 T 105 14 T 148 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </div>
                <div className="border-t border-slate-900 pt-1">
                  <p className="font-black text-[10px] uppercase text-slate-900">
                    {cert.signatories.authorizedSignatoryTitle || 'AUTHORIZED SIGNATURE'}
                  </p>
                  <p className="text-[9px] text-slate-500 font-medium">{cert.issuer.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* PAGE 2+: ALERT TECHNOLOGIES PLOT OF ULLAGE TEST DATA */
        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 py-2">
          {/* Header */}
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-black text-slate-950 uppercase tracking-widest font-serif">
              ALERT TECHNOLOGIES
            </h2>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
              PLOT OF ULLAGE TEST DATA
            </h3>
            <p className="text-sm font-black text-slate-900 uppercase">
              {cert.client.companyName}
            </p>
            <p className="text-[10.5px] font-semibold text-slate-600 uppercase">
              {cert.client.facilityLocation}, {cert.client.lga}, {cert.client.state}
            </p>
            <div className="inline-block bg-slate-900 text-white font-black px-4 py-1 text-sm uppercase tracking-widest rounded mt-1">
              TANK: {plotTank ? `${plotTank.product} (${plotTank.tankNo})` : 'PMS 1'}
            </div>
          </div>

          {/* Dual Ultrasonic Waveform Acoustic Graphs (12kHz and 25kHz) */}
          <div className="grid grid-cols-2 gap-6 my-2 max-w-4xl mx-auto w-full">
            {/* 12 kHz Acoustic Plot */}
            <div className="border-2 border-slate-800 p-3 bg-white">
              <div className="flex justify-between items-center mb-1 text-[9px] font-mono text-slate-500">
                <span>12 kHz AMPLITUDE RATIO</span>
                <span>MINUTES (0.0 - 1.3)</span>
              </div>
              <div className="relative h-40 border border-slate-400 bg-slate-50/50 flex flex-col justify-between p-1">
                {/* Y-axis grid marks */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-1 text-[8px] text-slate-400 font-mono">
                  <div className="border-b border-slate-200">5.00</div>
                  <div className="border-b border-slate-200">4.00</div>
                  <div className="border-b border-slate-200">3.00</div>
                  <div className="border-b border-slate-200">2.00</div>
                  <div className="border-b border-slate-200">1.00</div>
                  <div>0.00</div>
                </div>
                {/* SVG Curve showing stable ultrasonic baseline (ratio ~ 0.97) */}
                <svg className="w-full h-full relative z-10" viewBox="0 0 300 120" preserveAspectRatio="none">
                  {/* Safe threshold fill */}
                  <rect x="0" y="90" width="300" height="30" fill="#e2e8f0" opacity="0.4" />
                  {/* Stable waveform line */}
                  <path
                    d="M 0 96 Q 25 94 50 96 T 100 95 T 150 97 T 200 95 T 250 96 T 300 95"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <div className="text-center font-black text-xs font-mono mt-2 text-slate-900">
                12kHz DETECTION RATIO = {plotTank?.ratio12kHz ?? 0.97}
              </div>
            </div>

            {/* 25 kHz Acoustic Plot */}
            <div className="border-2 border-slate-800 p-3 bg-white">
              <div className="flex justify-between items-center mb-1 text-[9px] font-mono text-slate-500">
                <span>25 kHz AMPLITUDE RATIO</span>
                <span>MINUTES (0.0 - 1.3)</span>
              </div>
              <div className="relative h-40 border border-slate-400 bg-slate-50/50 flex flex-col justify-between p-1">
                {/* Y-axis grid marks */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-1 text-[8px] text-slate-400 font-mono">
                  <div className="border-b border-slate-200">5.00</div>
                  <div className="border-b border-slate-200">4.00</div>
                  <div className="border-b border-slate-200">3.00</div>
                  <div className="border-b border-slate-200">2.00</div>
                  <div className="border-b border-slate-200">1.00</div>
                  <div>0.00</div>
                </div>
                {/* Stable waveform line */}
                <svg className="w-full h-full relative z-10" viewBox="0 0 300 120" preserveAspectRatio="none">
                  <rect x="0" y="90" width="300" height="30" fill="#e2e8f0" opacity="0.4" />
                  <path
                    d="M 0 95 Q 30 96 60 94 T 120 96 T 180 94 T 240 96 T 300 95"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <div className="text-center font-black text-xs font-mono mt-2 text-slate-900">
                25kHz DETECTION RATIO = {plotTank?.ratio25kHz ?? 0.97}
              </div>
            </div>
          </div>

          {/* Verdict & Test Parameters */}
          <div className="space-y-2 text-center my-1">
            <div className="text-sm font-black text-emerald-800 tracking-widest uppercase">
              TEST RESULT = GOOD
            </div>
            <div className="text-xs font-bold font-mono text-slate-700">
              DATE OF TEST: {cert.issueDate}
            </div>

            <div className="grid grid-cols-2 gap-8 max-w-xl mx-auto pt-2 text-xs font-mono font-bold text-slate-800">
              <div className="space-y-1 text-left">
                <p>BEGINNING BOTTLE PRESSURE = {plotTank?.bottlePressureStart ?? 46.5}</p>
                <p>BEGINNING TANK PRESSURE = {plotTank?.tankPressureStart ?? 0.0}</p>
              </div>
              <div className="space-y-1 text-right">
                <p>ENDING BOTTLE PRESSURE = {plotTank?.bottlePressureEnd ?? 45.0}</p>
                <p>ENDING TANK PRESSURE = {plotTank?.tankPressureEnd ?? 1.5}</p>
              </div>
            </div>
          </div>

          {/* Signatures */}
          <div className="pt-3 border-t border-slate-200 mt-auto flex justify-between items-end">
            <div className="w-56 text-center">
              <div className="h-10 flex items-center justify-center">
                {cert.signatories.authorizedSignatureImage ? (
                  <img
                    src={cert.signatories.authorizedSignatureImage}
                    alt="Authorized Signature"
                    className="max-h-9 max-w-[150px] object-contain drop-shadow-2xs select-none"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <svg className="w-32 h-6 text-blue-900 opacity-80" viewBox="0 0 160 30">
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
                <CertificateQrCode certificate={cert} size={56} onVerifyClick={onVerifyClick} />
              )}
            </div>

            <div className="w-56 text-center">
              <div className="h-8 flex items-end justify-center pb-0.5">
                <span className="font-serif italic font-bold text-[11px] text-slate-900">
                  {cert.signatories.nmdpraRepresentativeName || 'MR ADEWUNMI OLUWASEUN'}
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
