import React from 'react';
import { CertificateRecord } from '../../../types/certificate';
import { LatrightLogo } from '../LatrightLogo';
import { GoldRosetteSeal } from '../OfficialStamp';
import { CertificateQrCode } from '../CertificateQrCode';
import { OfficialStamp } from '../OfficialStamp';
import { UserCheck, ShieldCheck, Award, Users } from 'lucide-react';

interface Props {
  cert: CertificateRecord;
  pageNumber?: number; // 1 for Award Certificate, 2 for MISTDO Roster & Content
  showWatermark?: boolean;
  onVerifyClick?: () => void;
}

export const TraineeAttendantTemplate: React.FC<Props> = ({
  cert,
  pageNumber = 1,
  showWatermark = false,
  onVerifyClick,
}) => {
  const isPage1 = pageNumber === 1;

  // Format issue date breakdown
  const dateObj = new Date(cert.issueDate || '2026-10-19');
  const day = dateObj.getDate() || 19;
  const monthName = dateObj.toLocaleString('en-US', { month: 'long' }) || 'October';
  const yearShort = String(dateObj.getFullYear() || 2026).slice(-2);

  const attendants = cert.attendants || [
    { id: '1', name: 'IDRIS GANIYU', role: 'FILLER/ATT.' },
    { id: '2', name: 'POPOOLA HASSAN', role: 'FILLER/ATT.' },
    { id: '3', name: 'AYINLA JUMOKE', role: 'FILLER/ATT.' },
    { id: '4', name: 'LAMIDE KIKELOMO', role: 'FILLER/ATT.' },
  ];

  return (
    <div
      className={`relative bg-white text-slate-900 ${
        isPage1
          ? 'w-[297mm] min-h-[210mm] p-10' // Landscape for Certificate
          : 'w-[210mm] min-h-[297mm] p-12' // Portrait for Roster / Report
      } mx-auto shadow-xl print:shadow-none print:m-0 print:p-8 flex flex-col justify-between box-border select-text overflow-hidden`}
    >
      {/* Subtle certificate border */}
      <div className="absolute inset-4 border-2 border-amber-600/30 rounded-lg pointer-events-none" />
      <div className="absolute inset-5 border border-amber-600/20 rounded-md pointer-events-none" />

      {showWatermark && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 rotate-[-25deg] text-8xl font-black text-slate-900 select-none">
          MISTDO CERTIFIED
        </div>
      )}

      {isPage1 ? (
        /* PAGE 1: ELEGANT LANDSCAPE AWARD CERTIFICATE */
        <div className="relative z-10 flex-1 flex flex-col justify-between py-2 px-6">
          {/* Top Bar with Issuer & Decorative Corner Badges */}
          <div className="flex justify-between items-start">
            <LatrightLogo size="md" showSubtitle={true} />

            <div className="text-right">
              <span className="font-mono text-xs text-slate-500 block">
                NO: <strong className="text-slate-800">{cert.certificateNumber}</strong>
              </span>
              <span className="text-[10px] text-slate-400">
                Permit: {cert.issuer.permitNumber}
              </span>
            </div>
          </div>

          {/* Certificate Main Body */}
          <div className="text-center my-auto space-y-3 max-w-4xl mx-auto">
            <p className="font-serif italic text-lg text-slate-700">
              This is to certify that the staff of
            </p>

            <h2 className="text-2xl sm:text-3xl font-black text-blue-900 tracking-wide uppercase font-serif drop-shadow-xs">
              {cert.client.companyName}
            </h2>

            <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest">
              {cert.client.facilityLocation}, {cert.client.lga}, {cert.client.state}
            </p>

            <p className="font-serif italic text-base text-slate-700 pt-1">
              have undergone training in the area of
            </p>

            <div className="py-1">
              <h3 className="text-xl sm:text-2xl font-bold text-red-700 uppercase tracking-wide font-serif">
                {cert.trainingTitle || 'Training on Health, Safety, Environment and Marketing of Petroleum Products'}
              </h3>
              <p className="font-serif italic text-sm text-slate-600 mt-1">
                and are hereby
              </p>
            </div>

            {/* Script Calligraphy "Certified Competent" */}
            <div className="py-1">
              <span
                className="text-4xl sm:text-5xl text-red-600 tracking-wide inline-block font-normal transform -rotate-1"
                style={{ fontFamily: "'Great Vibes', 'Playfair Display', cursive" }}
              >
                {cert.competencyVerdict || 'Certified Competent'}
              </span>
            </div>

            {/* 5-Star Row */}
            <div className="flex justify-center items-center gap-2 pt-1">
              <span className="text-blue-600 text-lg">★</span>
              <span className="text-cyan-500 text-lg">★</span>
              <span className="text-red-500 text-lg">★</span>
              <span className="text-amber-500 text-lg">★</span>
              <span className="text-purple-600 text-lg">★</span>
            </div>
          </div>

          {/* Bottom Row: QR Code, Issue Date Line, Rosette Seal */}
          <div className="flex justify-between items-end pt-4 border-t border-slate-100">
            {/* Left: QR Code & Verification info */}
            <div className="flex items-center gap-3">
              {cert.signatories.showQrCode && (
                <CertificateQrCode certificate={cert} size={68} onVerifyClick={onVerifyClick} />
              )}
              <div className="text-[9.5px] text-slate-500 space-y-0.5">
                <p className="font-bold text-slate-700">Official Petroleum Attendant Certification</p>
                <p>Latright Investment Nigeria Limited</p>
                <p className="text-slate-400">RC : 403416</p>
              </div>
            </div>

            {/* Center: Dotted Formal Date Entry matching sample */}
            <div className="text-center font-serif text-sm text-slate-800 pb-2">
              <span>Issued this </span>
              <strong className="underline decoration-dotted font-bold text-base px-2">
                {day}th
              </strong>
              <span> day of </span>
              <strong className="underline decoration-dotted font-bold text-base px-2">
                {monthName}
              </strong>
              <span> 20</span>
              <strong className="underline decoration-dotted font-bold text-base px-1">
                {yearShort}
              </strong>
            </div>

            {/* Right: Golden Rosette Seal */}
            <div className="relative pr-4">
              <GoldRosetteSeal size={105} />
            </div>
          </div>
        </div>
      ) : (
        /* PAGE 2: MISTDO TRAINED STAFF LIST & TRAINING CONTENT ROSTER */
        <div className="relative z-10 flex-1 flex flex-col justify-between py-2">
          {/* Header */}
          <div className="text-center border-b border-slate-200 pb-3">
            <LatrightLogo size="md" className="justify-center" />
            <div className="text-[10px] text-slate-600 mt-2 space-y-0.5">
              <p>{cert.issuer.address}</p>
              <p className="font-semibold">{cert.issuer.phones}</p>
            </div>
          </div>

          {/* MISTDO Regulation Directive Heading */}
          <div className="text-center my-4 space-y-2">
            <h3 className="text-xs font-black text-red-700 uppercase tracking-wider max-w-xl mx-auto leading-relaxed">
              BELOW ARE THE LISTS OF THE TRAINED STAFF OF THE OVERLEAF COMPANY, WITH THE IMPLEMENTATION OF MINIMUM INDUSTRY SAFETY TRAINING FOR DOWNSTREAM OPERATORS (MISTDO) FOR OIL AND GAS FACILITIES.
            </h3>
            <p className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wide">
              THE UNDER LISTED NAMES HAVE UNDERGONE INTENSIVE TRAINING TO MAN ABOVE FACILITY
            </p>
          </div>

          {/* Hierarchy of Staff */}
          <div className="my-3 space-y-4 max-w-md mx-auto w-full">
            {/* Manager */}
            <div className="text-center bg-amber-50/60 p-2.5 rounded-lg border border-amber-200 shadow-xs">
              <span className="text-[10px] font-black text-amber-800 uppercase tracking-widest block flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 inline" />
                MANAGER
              </span>
              <span className="text-sm font-black text-slate-900 uppercase tracking-wide mt-0.5 block">
                {cert.managerName || 'BADMUS IBRAHIM'}
              </span>
            </div>

            {/* Supervisor */}
            <div className="text-center bg-sky-50/60 p-2.5 rounded-lg border border-sky-200 shadow-xs">
              <span className="text-[10px] font-black text-sky-800 uppercase tracking-widest block flex items-center justify-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-sky-600 inline" />
                SUPERVISOR
              </span>
              <span className="text-sm font-black text-slate-900 uppercase tracking-wide mt-0.5 block">
                {cert.supervisorName || 'AREMU POPOOLA'}
              </span>
            </div>

            {/* Attendants Grid */}
            <div className="pt-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider text-center block mb-2 flex items-center justify-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-600 inline" />
                STATION ATTENDANTS / FILLERS
              </span>
              <div className="grid grid-cols-2 gap-3">
                {attendants.map((att, idx) => (
                  <div
                    key={att.id || idx}
                    className="p-2 border border-slate-200 rounded-md bg-slate-50 text-center"
                  >
                    <span className="text-[9px] font-bold text-slate-500 block">
                      {att.role || 'FILLER/ATT.'}
                    </span>
                    <span className="text-xs font-bold text-slate-800 uppercase block mt-0.5">
                      {att.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Training Curriculum Content */}
          <div className="my-4 bg-slate-50 p-4 rounded-lg border border-slate-200 text-center">
            <span className="text-[10.5px] font-bold text-red-700 uppercase tracking-wider block mb-2 underline decoration-1">
              THE TRAINING CONTENT INCLUDING:
            </span>
            <div className="text-[10px] font-bold text-slate-700 leading-relaxed uppercase flex flex-wrap justify-center items-center gap-2">
              {(
                cert.trainingModules || [
                  'MARKETING OF PETROLEUM PRODUCTS AND FORECOURT OPERATION',
                  'STOCK TAKING',
                  'CUSTOMER RELATION',
                  'HEALTH AND SAFETY',
                  'MINOR PUMP MAINTAINANCE',
                ]
              ).map((mod, i, arr) => (
                <React.Fragment key={i}>
                  <span className="bg-white px-2 py-1 rounded border border-slate-200 shadow-2xs">
                    {mod}
                  </span>
                  {i < arr.length - 1 && <span className="text-slate-300">|</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Signature Block */}
          <div className="pt-4 border-t border-slate-200 flex justify-between items-end">
            <div className="flex items-center gap-3">
              {cert.signatories.showQrCode && (
                <CertificateQrCode certificate={cert} size={64} onVerifyClick={onVerifyClick} />
              )}
              {cert.signatories.showOfficialStamp && (
                <OfficialStamp size={90} />
              )}
            </div>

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
                      d="M 15 28 Q 40 8 65 24 T 110 12 T 145 22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
              <div className="border-t border-slate-900 pt-1">
                <p className="font-bold text-[10.5px] uppercase text-slate-900">
                  {cert.signatories.authorizedSignatoryTitle || 'AUTHORISED SIGNATURE'}
                </p>
                <p className="text-[9px] text-slate-500 font-medium">{cert.issuer.name}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
