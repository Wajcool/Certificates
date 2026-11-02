import React, { useState } from 'react';
import { ClientProfile } from '../../types/certificate';
import { Building2, Plus, Trash2, Check, X, Edit2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  savedCompanies: ClientProfile[];
  onSelectCompany: (company: ClientProfile) => void;
  onSaveCompany: (company: ClientProfile) => void;
  onDeleteCompany: (id: string) => void;
}

export const CompanyManagerModal: React.FC<Props> = ({
  isOpen,
  onClose,
  savedCompanies,
  onSelectCompany,
  onSaveCompany,
  onDeleteCompany,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<ClientProfile>({
    id: '',
    companyName: '',
    companyAddress: '',
    facilityLocation: '',
    lga: '',
    state: 'Oyo State',
    licenseNumber: 'N/A',
  });

  if (!isOpen) return null;

  const handleStartNew = () => {
    setEditingId('new');
    setFormState({
      id: `client-${Date.now()}`,
      companyName: '',
      companyAddress: '',
      facilityLocation: '',
      lga: '',
      state: 'Oyo State',
      licenseNumber: 'N/A',
    });
  };

  const handleStartEdit = (company: ClientProfile) => {
    setEditingId(company.id);
    setFormState({ ...company });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.companyName.trim()) return;
    onSaveCompany(formState);
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-red-600" />
            <h2 className="text-base font-bold text-slate-900">
              Station & Company Profiles Directory
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {editingId ? (
            /* Editing Form */
            <form onSubmit={handleSave} className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <h3 className="font-bold text-sm text-slate-800">
                {editingId === 'new' ? 'Add New Station / Company' : 'Edit Station Profile'}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Company / Station Name *</label>
                <input
                  type="text"
                  required
                  value={formState.companyName}
                  onChange={(e) => setFormState({ ...formState, companyName: e.target.value })}
                  placeholder="e.g. TOTALENERGIES MEGA STATION"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md font-semibold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Company Address</label>
                  <input
                    type="text"
                    value={formState.companyAddress}
                    onChange={(e) => setFormState({ ...formState, companyAddress: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Facility Location</label>
                  <input
                    type="text"
                    value={formState.facilityLocation}
                    onChange={(e) => setFormState({ ...formState, facilityLocation: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">LGA</label>
                  <input
                    type="text"
                    value={formState.lga}
                    onChange={(e) => setFormState({ ...formState, lga: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">State</label>
                  <input
                    type="text"
                    value={formState.state}
                    onChange={(e) => setFormState({ ...formState, state: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-semibold text-slate-700">Current License Number</label>
                  <input
                    type="text"
                    value={formState.licenseNumber}
                    onChange={(e) => setFormState({ ...formState, licenseNumber: e.target.value })}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-3 py-1.5 rounded-md border border-slate-300 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold transition-colors shadow-xs"
                >
                  Save Station
                </button>
              </div>
            </form>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-xs text-slate-500">
                Manage saved petroleum client stations for 1-click certificate population.
              </p>
              <button
                type="button"
                onClick={handleStartNew}
                className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xs transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Profile</span>
              </button>
            </div>
          )}

          {/* List of Saved Companies */}
          <div className="space-y-3">
            {savedCompanies.map((company) => (
              <div
                key={company.id}
                className="p-3.5 border border-slate-200 rounded-xl bg-white hover:border-red-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
              >
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-900">{company.companyName}</h4>
                  <p className="text-xs text-slate-600">
                    {company.facilityLocation}, {company.lga}, {company.state}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    License: <span className="text-slate-600">{company.licenseNumber || 'N/A'}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCompany(company);
                      onClose();
                    }}
                    className="text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply to Form</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStartEdit(company)}
                    className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Edit profile"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteCompany(company.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete profile"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
