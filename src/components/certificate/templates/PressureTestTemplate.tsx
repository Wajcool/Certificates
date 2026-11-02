import React from 'react';
import { CertificateRecord } from '../../../types/certificate';
import { LatrightLogo } from '../LatrightLogo';
import { OfficialStamp } from '../OfficialStamp';
import { CertificateQrCode } from '../CertificateQrCode';

interface Props {
  cert: CertificateRecord;
  pageNumber?: number; // 1 for certificate, 2 for underground report
  showWatermark?: boolean;
  onVerifyClick?: () => void;
}

export const PressureTestTemplate: React.FC<Props> = ({
  cert,
  pageNumber = 1,
  showWatermark = false,
  onVerifyClick,
}) => {
  const isPage1 = pageNumber === 1;

  return (
    <div className="relative bg-white text-slate-900 w-[210mm] min-h-[297mm] mx-auto p-8 sm:p-12 shadow-xl print:shadow-none print:m-0 print:p-8 flex flex-col justify-between font-sans box-border text-[11px] leading-tight select-text overflow-hidden">
      {/* Background Watermark if enabled */}
      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 rotate-[-35deg] text-8xl font-black text-slate-900 select-none">
          LATRIGHT NIG LTD
        </div>
      )}

      {/* Top Graphic Geometric Bars (Teal / Dark Slate / Cyan angled bands) */}
      <div className="absolute top-0 left-0 right-0 h-9 overflow-hidden flex items-start pointer-events-none">
        <svg
          className="w-full h-9"
          viewBox="0 0 800 36"
          preserveAspectRatio="none"
          fill="none"
        >
          <polygon points="0,0 800,0 800,10 0,10" fill="#0f172a" />
          <polygon points="0,14 420,14 470,24 0,24" fill="#0284c7" />
          <polygon points="460,14 800,14 800,34 520,34" fill="#0369a1" />
          <polygon points="490,26 800,26 800,36 540,36" fill="#0ea5e9" />
          <polygon points="560,0 600,0 650,22 610,22" fill="#0284c7" />
          <polygon points="620,0 680,0 720,28 660,28" fill="#38bdf8" />
        </svg>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 pt-4 flex-1 flex flex-col">
        {/* Header with Logo and Contacts */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 pb-3 gap-3">
          <LatrightLogo size="md" />
          
          <div className="text-right text-[10px] text-slate-600 flex flex-col items-end">
            <div className="flex items-center gap-1 font-semibold text-slate-700">
              <span className="text-[#0284c7]">☎</span>
              <span>{cert.issuer.phones}</span>
            </div>
            <div className="flex items-center gap-1 max-w-[280px] text-right mt-0.5">
              <span className="text-[#0284c7]">📍</span>
              <span>{cert.issuer.address}</span>
            </div>
          </div>
        </div>

        {/* Certificate Number & Date Bar */}
        <div className="flex justify-between items-center py-2 text-[10px] text-slate-500 font-mono border-b border-slate-100 mb-3">
          <span>CERT NO: <strong className="text-slate-800">{cert.certificateNumber}</strong></span>
          <span>DATE: <strong className="text-slate-800">{cert.issueDate}</strong></span>
        </div>

        {isPage1 ? (
          /* PAGE 1: PRESSURE TEST CERTIFICATE */
          <div className="flex-1 flex flex-col">
            {/* Title */}
            <div className="text-center my-3">
              <h1 className="text-2xl font-black text-[#006e89] tracking-wider uppercase font-serif">
                PRESSURE TEST CERTIFICATE
              </h1>
              <p className="text-[10px] font-bold tracking-widest text-slate-700 uppercase mt-1">
                IT IS HEREBY CERTIFIED THAT UNDERGROUND TANKS INSTALLED AT
              </p>
            </div>

            {/* Client Station Name & Location */}
            <div className="text-center my-2 space-y-1">
              <h2 className="text-lg font-black text-[#0f4357] uppercase tracking-wide px-4">
                {cert.client.companyName}
              </h2>
              <p className="text-xs font-semibold text-slate-700 uppercase">
                {cert.client.facilityLocation}
              </p>
              <p className="text-xs font-semibold text-slate-700 uppercase">
                {cert.client.lga}, {cert.client.state}
              </p>
            </div>

            {/* Attestation Paragraph */}
            <div className="text-center text-[10.5px] leading-relaxed text-slate-700 max-w-[90%] mx-auto font-medium space-y-1 my-3 bg-sky-50/40 p-3 rounded-lg border border-sky-100">
              <p className="font-bold text-slate-900">
                WERE PRESSURE TESTED BY LATRIGHT INVESTMENT NIGERIA LIMITED
              </p>
              <p className="uppercase text-slate-800 font-medium">
                THE PRESSURE TESTED EXERCISE WAS WITNESSED BY
              </p>
              <p className="font-bold text-slate-900 uppercase">
                {cert.witnessAuthority || 'THE NIGERIA MIDSTREAM & DOWNSTREAM PETROLEUM REGULATORY AUTHORITY, OYO STATE'}
              </p>
              <p className="font-bold text-[#006e89] uppercase tracking-wider pt-1">
                TANKS WERE OBSERVED SATISFACTORY SUBJECTED TO TEST
              </p>
            </div>

            {/* Tanks Table */}
            <div className="my-3 overflow-hidden rounded-md border border-slate-900">
              <table className="w-full border-collapse text-[10.5px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 font-black uppercase text-center border-b border-slate-900">
                    <th className="py-2 px-2 border-r border-slate-900 w-16">TANKS</th>
                    <th className="py-2 px-3 border-r border-slate-900">PRODUCT STORED</th>
                    <th className="py-2 px-3 border-r border-slate-900">CAPACITY (LITRES)</th>
                    <th className="py-2 px-3 border-r border-slate-900">DATE OF TEST</th>
                    <th className="py-2 px-3 border-r border-slate-900">TANK YEAR</th>
                    <th className="py-2 px-3">REMARK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 font-semibold text-center">
                  {cert.tanks.map((tank, idx) => (
                    <tr key={tank.id || idx} className="hover:bg-slate-50">
                      <td className="py-2 px-2 border-r border-slate-900 font-bold">{tank.tankNo || `${idx + 1}.`}</td>
                      <td className="py-2 px-3 border-r border-slate-900 uppercase">{tank.product}</td>
                      <td className="py-2 px-3 border-r border-slate-900">{tank.capacity.toLocaleString()}</td>
                      <td className="py-2 px-3 border-r border-slate-900">{tank.dateTested}</td>
                      <td className="py-2 px-3 border-r border-slate-900 uppercase">{tank.tankYear || 'NEW'}</td>
                      <td className="py-2 px-3 font-bold text-emerald-800 uppercase">{tank.remark || 'GOOD'}</td>
                    </tr>
                  ))}
                  {cert.tanks.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-4 text-center text-slate-400 italic">No tanks added yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Suitability Statement */}
            <p className="text-center font-bold text-xs uppercase tracking-wide text-slate-900 my-3">
              THE TANKS BEEN FOUND SUITABLE FOR STORAGE OF PETROLEUM PRODUCT
            </p>
          </div>
        ) : (
          /* PAGE 2: UNDERGROUND TANKS REPORT */
          <div className="flex-1 flex flex-col">
            {/* Boxed Title */}
            <div className="border-2 border-slate-900 py-1.5 px-4 text-center my-2 font-black uppercase text-base tracking-wider bg-slate-50">
              UNDERGROUND TANKS REPORT
            </div>

            {/* Sponsoring Company Header Details */}
            <div className="text-center my-2 space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">SPONSORING COMPANY</span>
              <h2 className="text-base font-black text-[#006e89] uppercase tracking-wide">
                {cert.client.companyName}
              </h2>
              <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 block pt-1">ADDRESS OF COMPANY</span>
              <p className="text-xs font-semibold text-slate-800 uppercase">
                {cert.client.companyAddress}, {cert.client.lga}, {cert.client.state}
              </p>
              <p className="text-[10px] font-mono font-bold text-slate-600 mt-1">
                CURRENT LICENSE: <span className="text-slate-900">{cert.client.licenseNumber || 'N/A'}</span>
              </p>
            </div>

            {/* Extended Tank Engineering Test Table */}
            <div className="my-3 overflow-hidden border border-slate-900">
              <table className="w-full border-collapse text-[9.5px]">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 font-black uppercase text-center border-b border-slate-900">
                    <th className="py-2 px-1 border-r border-slate-900">TANKS</th>
                    <th className="py-2 px-2 border-r border-slate-900">PRODUCT STORED</th>
                    <th className="py-2 px-2 border-r border-slate-900">CAPACITY (LITRES)</th>
                    <th className="py-2 px-2 border-r border-slate-900">DATE OF TEST</th>
                    <th className="py-2 px-2 border-r border-slate-900">TANK YEAR</th>
                    <th className="py-2 px-2 border-r border-slate-900">TEST PRESSURE (PSI)</th>
                    <th className="py-1 px-1 border-r border-slate-900">
                      <div className="border-b border-slate-900 pb-0.5 mb-0.5">TEST TIME</div>
                      <div className="flex justify-between px-1 text-[8.5px]">
                        <span>INITIAL</span>
                        <span>FINAL</span>
                      </div>
                    </th>
                    <th className="py-2 px-2">REMARK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 font-semibold text-center">
                  {cert.tanks.map((tank, idx) => (
                    <tr key={tank.id || idx}>
                      <td className="py-1.5 px-1 border-r border-slate-900 font-bold">{tank.tankNo || `${idx + 1}.`}</td>
                      <td className="py-1.5 px-2 border-r border-slate-900">{tank.product}</td>
                      <td className="py-1.5 px-2 border-r border-slate-900">{tank.capacity.toLocaleString()}</td>
                      <td className="py-1.5 px-2 border-r border-slate-900">{tank.dateTested}</td>
                      <td className="py-1.5 px-2 border-r border-slate-900">{tank.tankYear || 'NEW'}</td>
                      <td className="py-1.5 px-2 border-r border-slate-900">{tank.testPressurePsi ?? 5}</td>
                      <td className="py-1.5 px-1 border-r border-slate-900">
                        <div className="flex justify-around text-[9px]">
                          <span>{tank.startTime || '8:00AM'}</span>
                          <span>-</span>
                          <span>{tank.endTime || '10:00AM'}</span>
                        </div>
                      </td>
                      <td className="py-1.5 px-2 font-bold text-emerald-800">{tank.remark || 'OK'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recommendations & Engineering Procedures */}
            <div className="my-2 space-y-2 text-center">
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-800 underline decoration-2">
                RECOMMENDATIONS
              </span>
              <p className="text-[10px] italic font-semibold leading-relaxed text-slate-800 max-w-xl mx-auto">
                {cert.testProcedure ||
                  'TEST PROCEDURE: THE ENTIRE SYSTEM OF THE UNDERGROUND TANK WERE PRESSURIZED UP TO 5PSI AND OBSERVED. NO LEAKAGE WAS DETECTED AND THERE WAS NO DROP IN THE PRESSURE GUAGE.'}
              </p>
              <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-900 pt-1">
                {cert.recommendations ||
                  'THE TANKS HAVE BEEN FOUND SUITABLE FOR UNDERGROUND OF PETROLEUM PRODUCTS AND SHALL REMAIN IN USE'}
              </p>
            </div>
          </div>
        )}

        {/* Signatures & Stamp Section (Both Pages) */}
        <div className="mt-auto pt-6 border-t border-slate-200">
          <div className="flex justify-between items-end relative">
            {/* Left Signatory: Company Authorized */}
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
                  <svg className="w-36 h-8 text-blue-900 opacity-80" viewBox="0 0 160 40">
                    <path
                      d="M 10 30 Q 30 10 50 25 T 90 15 T 130 25 T 150 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
              <div className="border-t border-slate-800 pt-1">
                <p className="font-bold text-[10px] uppercase text-slate-900">
                  {cert.signatories.authorizedSignatoryTitle || 'AUTHORIZED SIGNATURE'}
                </p>
                <p className="text-[9px] text-slate-500 font-medium">{cert.issuer.name}</p>
              </div>
            </div>

            {/* Center Official Stamp & QR Code */}
            <div className="flex items-center gap-3">
              {cert.signatories.showQrCode && (
                <CertificateQrCode certificate={cert} size={64} onVerifyClick={onVerifyClick} />
              )}
              {cert.signatories.showOfficialStamp && (
                <OfficialStamp size={96} />
              )}
            </div>

            {/* Right Signatory: NMDPRA Representative */}
            <div className="w-60 text-center">
              <div className="h-10 flex items-end justify-center pb-1">
                <span className="font-serif italic font-bold text-xs text-slate-800">
                  {cert.signatories.nmdpraRepresentativeName || 'MR ADEWUNMI OLUWASEUN'}
                </span>
              </div>
              <div className="border-t border-slate-800 pt-1">
                <p className="font-bold text-[10px] uppercase text-slate-900">
                  {cert.signatories.nmdpraRepresentativeTitle || 'NMDPRA AUTHORIZED SIGNATURE'}
                </p>
                <p className="text-[9px] text-slate-500 font-medium">Petroleum Regulatory Authority</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Graphic Geometric Bars (Teal / Dark Slate / Cyan angled bands) */}
      <div className="absolute bottom-0 left-0 right-0 h-9 overflow-hidden flex items-end pointer-events-none">
        <svg
          className="w-full h-9"
          viewBox="0 0 800 36"
          preserveAspectRatio="none"
          fill="none"
        >
          <polygon points="0,26 800,26 800,36 0,36" fill="#0f172a" />
          <polygon points="0,12 360,12 410,22 0,22" fill="#0284c7" />
          <polygon points="340,12 800,12 800,22 410,22" fill="#0369a1" />
          <polygon points="260,0 320,0 380,18 320,18" fill="#38bdf8" />
          <polygon points="410,2 780,2 800,14 430,14" fill="#0ea5e9" />
        </svg>
      </div>
    </div>
  );
};
