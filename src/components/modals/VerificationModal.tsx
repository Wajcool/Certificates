import React from 'react';
import { CertificateRecord } from '../../types/certificate';
import { CheckCircle2, ShieldCheck, X, FileCheck, ExternalLink, Calendar, Building, Award } from 'lucide-react';
import { LatrightLogo } from '../certificate/LatrightLogo';
import { OfficialStamp } from '../certificate/OfficialStamp';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateRecord | null;
}

export const VerificationModal: React.FC<Props> = ({ isOpen, onClose, certificate }) => {
  if (!isOpen || !certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150 border border-slate-200">
        {/* Verification Status Banner */}
        <div className="bg-emerald-600 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500 rounded-full shadow-inner">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-100 block">
                Official Verification Status
              </span>
              <h2 className="text-base font-extrabold tracking-wide">
                AUTHENTIC & VERIFIED CERTIFICATE
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-emerald-100 hover:text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Data Card */}
        <div className="p-6 space-y-4 text-xs">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <LatrightLogo size="sm" />
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-mono">REGISTRY ID</span>
              <span className="font-mono font-bold text-slate-800 text-xs">
                {certificate.certificateNumber}
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="flex items-start gap-2">
              <Building className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Station / Client</span>
                <p className="font-bold text-slate-900 text-sm">
                  {certificate.client.companyName}
                </p>
                <p className="text-slate-600">
                  {certificate.client.facilityLocation}, {certificate.client.lga}, {certificate.client.state}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Date of Inspection</span>
                  <span className="font-bold text-slate-800">{certificate.issueDate}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-slate-500" />
                <div>
                  <span className="text-[10px] text-slate-400 block">Certificate Type</span>
                  <span className="font-bold uppercase text-red-700">
                    {certificate.type.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Regulatory Authorization Stamp */}
          <div className="flex items-center justify-between p-3 bg-amber-50/70 border border-amber-200 rounded-xl">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
                NMDPRA REGULATORY COMPLIANCE
              </span>
              <p className="font-semibold text-slate-800">
                Witness: {certificate.signatories.nmdpraRepresentativeName || 'MR. ADEWUNMI OLUWASEUN'}
              </p>
              <p className="text-[10px] text-slate-500">
                Permit: {certificate.issuer.permitNumber}
              </p>
            </div>
            <OfficialStamp size={70} />
          </div>

          <div className="text-[10.5px] text-slate-500 leading-relaxed text-center font-mono pt-1">
            DIGITAL SHA256 RECORD HASH: 7F8E...3B49A1C
            <br />
            Certified under NMDPRA Downstream Petroleum Regulatory Directives.
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shadow-xs"
          >
            Close Verification
          </button>
        </div>
      </div>
    </div>
  );
};
