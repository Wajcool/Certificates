import React from 'react';
import { CertificateRecord, TraineeAttendant, ClientProfile } from '../../types/certificate';
import { CommonClientSection } from './CommonClientSection';
import { Plus, Trash2, RefreshCw, GraduationCap, Users } from 'lucide-react';
import { generateCertNumber } from '../../utils/defaults';

interface Props {
  cert: CertificateRecord;
  onChange: (updated: CertificateRecord) => void;
  savedCompanies: any[];
  onSaveCurrentAsCompany: () => void;
  onAddNewCompany?: (company: ClientProfile) => void;
  onOpenLicenseUpload?: () => void;
}

export const TraineeAttendantForm: React.FC<Props> = ({
  cert,
  onChange,
  savedCompanies,
  onSaveCurrentAsCompany,
  onAddNewCompany,
  onOpenLicenseUpload,
}) => {
  const handleRegenerateCertNo = () => {
    onChange({
      ...cert,
      certificateNumber: generateCertNumber('trainee_attendant'),
    });
  };

  const handleAddAttendant = () => {
    const nextIdx = (cert.attendants || []).length + 1;
    const newAtt: TraineeAttendant = {
      id: `att-${Date.now()}`,
      name: `NEW ATTENDANT ${nextIdx}`,
      role: 'FILLER/ATT.',
    };
    onChange({
      ...cert,
      attendants: [...(cert.attendants || []), newAtt],
    });
  };

  const handleUpdateAttendant = (index: number, updates: Partial<TraineeAttendant>) => {
    const updated = [...(cert.attendants || [])];
    updated[index] = { ...updated[index], ...updates };
    onChange({ ...cert, attendants: updated });
  };

  const handleDeleteAttendant = (index: number) => {
    const updated = (cert.attendants || []).filter((_, idx) => idx !== index);
    onChange({ ...cert, attendants: updated });
  };

  return (
    <div className="space-y-5">
      {/* Top Meta Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-amber-600" />
            <h3 className="font-bold text-sm text-slate-900">Training Certificate Details</h3>
          </div>
          <button
            type="button"
            onClick={handleRegenerateCertNo}
            className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1 font-mono bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Generate No</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Certificate Number *</label>
            <input
              type="text"
              value={cert.certificateNumber}
              onChange={(e) => onChange({ ...cert, certificateNumber: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-mono font-bold text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Issue Date *</label>
            <input
              type="date"
              value={cert.issueDate}
              onChange={(e) => onChange({ ...cert, issueDate: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="font-semibold text-slate-700">Training Course Title</label>
            <input
              type="text"
              value={cert.trainingTitle || ''}
              onChange={(e) => onChange({ ...cert, trainingTitle: e.target.value })}
              placeholder="e.g. Training on Health, Safety, Environment and Marketing of Petroleum Products"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium text-slate-900"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="font-semibold text-slate-700">Competency Calligraphy Statement</label>
            <input
              type="text"
              value={cert.competencyVerdict || ''}
              onChange={(e) => onChange({ ...cert, competencyVerdict: e.target.value })}
              placeholder="Certified Competent"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium text-red-600"
            />
          </div>
        </div>
      </div>

      {/* Client & Signatories */}
      <CommonClientSection
        client={cert.client}
        onChangeClient={(client) => onChange({ ...cert, client })}
        signatories={cert.signatories}
        onChangeSignatories={(signatories) => onChange({ ...cert, signatories })}
        savedCompanies={savedCompanies}
        onSaveCurrentAsCompany={onSaveCurrentAsCompany}
        onAddNewCompany={onAddNewCompany}
        onOpenLicenseUpload={onOpenLicenseUpload}
      />

      {/* MISTDO Staff Hierarchy */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-bold text-sm text-slate-900">
              Page 2: MISTDO Trained Staff Hierarchy
            </h3>
            <p className="text-[11px] text-slate-500">
              Staff deployed to man station facility
            </p>
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={cert.includeRosterPage !== false}
              onChange={(e) => onChange({ ...cert, includeRosterPage: e.target.checked })}
              className="rounded text-amber-600 focus:ring-amber-500"
            />
            <span>Include Roster Page</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Station Manager Name</label>
            <input
              type="text"
              value={cert.managerName || ''}
              onChange={(e) => onChange({ ...cert, managerName: e.target.value })}
              placeholder="e.g. BADMUS IBRAHIM"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-bold uppercase text-slate-900"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Station Supervisor Name</label>
            <input
              type="text"
              value={cert.supervisorName || ''}
              onChange={(e) => onChange({ ...cert, supervisorName: e.target.value })}
              placeholder="e.g. AREMU POPOOLA"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-bold uppercase text-slate-900"
            />
          </div>
        </div>

        {/* Attendants List */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-600" />
              <span>Pump Attendants / Fillers List</span>
            </label>
            <button
              type="button"
              onClick={handleAddAttendant}
              className="flex items-center gap-1 text-xs bg-amber-50 text-amber-800 hover:bg-amber-100 px-2 py-1 rounded border border-amber-200 font-semibold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Attendant</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(cert.attendants || []).map((att, idx) => (
              <div
                key={att.id || idx}
                className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-md text-xs"
              >
                <input
                  type="text"
                  value={att.name}
                  onChange={(e) => handleUpdateAttendant(idx, { name: e.target.value })}
                  placeholder="Attendant full name"
                  className="flex-1 px-2 py-1 bg-white border border-slate-300 rounded font-semibold uppercase"
                />
                <input
                  type="text"
                  value={att.role}
                  onChange={(e) => handleUpdateAttendant(idx, { role: e.target.value })}
                  placeholder="Role"
                  className="w-24 px-2 py-1 bg-white border border-slate-300 rounded text-[10px] uppercase font-bold text-slate-600 text-center"
                />
                <button
                  type="button"
                  onClick={() => handleDeleteAttendant(idx)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
