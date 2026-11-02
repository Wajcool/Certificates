import React, { useState } from 'react';
import { IssuerProfile, Signatories } from '../../types/certificate';
import { ShieldCheck, X, Check, Image as ImageIcon, Sparkles } from 'lucide-react';
import { LatrightLogo } from '../certificate/LatrightLogo';
import { useLogo, LogoVariant } from '../../context/LogoContext';
import { SignatureUploadPad } from '../common/SignatureUploadPad';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  issuer: IssuerProfile;
  signatories: Signatories;
  onSave: (issuer: IssuerProfile, signatories: Signatories) => void;
}

export const IssuerSettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  issuer,
  signatories,
  onSave,
}) => {
  const { logoVariant, setLogoVariant } = useLogo();
  const [issuerState, setIssuerState] = useState<IssuerProfile>({
    ...issuer,
    logoVariant: issuer.logoVariant || logoVariant,
  });
  const [signatoriesState, setSignatoriesState] = useState<Signatories>({ ...signatories });

  if (!isOpen) return null;

  const handleSelectLogo = (variant: LogoVariant) => {
    setIssuerState((prev) => ({ ...prev, logoVariant: variant }));
    setLogoVariant(variant);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(issuerState, signatoriesState);
    if (issuerState.logoVariant) {
      setLogoVariant(issuerState.logoVariant);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-red-600" />
            <h2 className="text-base font-bold text-slate-900">
              Issuing Organization Settings (Latright)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Logo Selection Section */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 flex items-center gap-1.5 text-xs">
              <ImageIcon className="w-4 h-4 text-red-600" />
              <span>Select Active Company Logo Style:</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Option 1: Original Helical Ribbon Logo */}
              <button
                type="button"
                onClick={() => handleSelectLogo('original')}
                className={`p-3 rounded-xl border-2 text-left transition-all flex flex-col items-center justify-between gap-2 ${
                  (issuerState.logoVariant || logoVariant) === 'original'
                    ? 'border-red-600 bg-red-50/40 ring-2 ring-red-400/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="h-14 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/image_13659d8e.png"
                    alt="Original Logo"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <div className="text-center w-full border-t border-slate-200/60 pt-2">
                  <span className="font-bold text-[11px] text-slate-900 block flex items-center justify-center gap-1">
                    Original Ribbon Logo
                    {(issuerState.logoVariant || logoVariant) === 'original' && (
                      <Check className="w-3.5 h-3.5 text-red-600" />
                    )}
                  </span>
                  <span className="text-[9.5px] text-slate-500 block">Authentic Scan/Photo</span>
                </div>
              </button>

              {/* Option 2: Geometric Vector Origami Logo */}
              <button
                type="button"
                onClick={() => handleSelectLogo('geometric')}
                className={`p-3 rounded-xl border-2 text-left transition-all flex flex-col items-center justify-between gap-2 ${
                  (issuerState.logoVariant || logoVariant) === 'geometric'
                    ? 'border-red-600 bg-red-50/40 ring-2 ring-red-400/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="h-14 flex items-center justify-center">
                  <svg className="w-11 h-12" viewBox="0 0 100 100" fill="none">
                    <polygon points="12,18 36,6 36,36 12,48" fill="#E11D48" />
                    <polygon points="12,52 36,40 36,92 12,80" fill="#BE123C" />
                    <polygon points="40,24 74,10 88,24 54,38" fill="#0284C7" />
                    <polygon points="54,38 88,24 78,54 44,48" fill="#0EA5E9" />
                    <polygon points="44,52 78,56 86,76 52,68" fill="#F59E0B" />
                    <polygon points="52,68 86,76 68,96 38,82" fill="#E11D48" />
                  </svg>
                </div>
                <div className="text-center w-full border-t border-slate-200/60 pt-2">
                  <span className="font-bold text-[11px] text-slate-900 block flex items-center justify-center gap-1">
                    Geometric Vector Logo
                    {(issuerState.logoVariant || logoVariant) === 'geometric' && (
                      <Check className="w-3.5 h-3.5 text-red-600" />
                    )}
                  </span>
                  <span className="text-[9.5px] text-slate-500 block">Sharp Modern Vector</span>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
            <LatrightLogo size="sm" variant={issuerState.logoVariant || logoVariant} />
            <div className="text-right font-mono text-[11px] text-slate-600">
              {issuerState.rcNumber}
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Company Name (Issuer)</label>
            <input
              type="text"
              value={issuerState.name}
              onChange={(e) => setIssuerState({ ...issuerState, name: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-bold text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">RC Number</label>
              <input
                type="text"
                value={issuerState.rcNumber}
                onChange={(e) => setIssuerState({ ...issuerState, rcNumber: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">NMDPRA Major Category Permit No.</label>
              <input
                type="text"
                value={issuerState.permitNumber}
                onChange={(e) => setIssuerState({ ...issuerState, permitNumber: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-mono"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Official Office Address</label>
            <textarea
              rows={2}
              value={issuerState.address}
              onChange={(e) => setIssuerState({ ...issuerState, address: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Phone Numbers</label>
              <input
                type="text"
                value={issuerState.phones}
                onChange={(e) => setIssuerState({ ...issuerState, phones: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-700">Official Email</label>
              <input
                type="email"
                value={issuerState.email}
                onChange={(e) => setIssuerState({ ...issuerState, email: e.target.value })}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Authorized Services Tagline</label>
            <input
              type="text"
              value={issuerState.servicesTagline}
              onChange={(e) => setIssuerState({ ...issuerState, servicesTagline: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
            />
          </div>

          {/* Default Company Authorized Signature */}
          <div className="pt-2">
            <SignatureUploadPad
              value={issuerState.defaultAuthorizedSignatureImage || signatoriesState.authorizedSignatureImage}
              onChange={(sigUrl) => {
                setIssuerState((prev) => ({ ...prev, defaultAuthorizedSignatureImage: sigUrl }));
                setSignatoriesState((prev) => ({ ...prev, authorizedSignatureImage: sigUrl }));
              }}
              label="Default Company Authorized Signature"
              helperText="Upload or draw the authorized signature to be automatically used across all new certificates"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-slate-300 text-slate-600 font-medium hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition-colors shadow-xs"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
