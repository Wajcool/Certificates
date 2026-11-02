import React, { useState, useRef, useEffect } from 'react';
import { ClientProfile, Signatories } from '../../types/certificate';
import {
  Building2,
  MapPin,
  Award,
  UserCheck,
  BookmarkPlus,
  Plus,
  Check,
  Search,
  FileText,
  Sparkles,
  ChevronDown,
  X,
} from 'lucide-react';
import { SignatureUploadPad } from '../common/SignatureUploadPad';

interface Props {
  client: ClientProfile;
  onChangeClient: (client: ClientProfile) => void;
  signatories: Signatories;
  onChangeSignatories: (signatories: Signatories) => void;
  savedCompanies: ClientProfile[];
  onSaveCurrentAsCompany?: () => void;
  onAddNewCompany?: (company: ClientProfile) => void;
  onOpenLicenseUpload?: () => void;
}

export const CommonClientSection: React.FC<Props> = ({
  client,
  onChangeClient,
  signatories,
  onChangeSignatories,
  savedCompanies,
  onSaveCurrentAsCompany,
  onAddNewCompany,
  onOpenLicenseUpload,
}) => {
  // Autocomplete state
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const inputContainerRef = useRef<HTMLDivElement>(null);

  // Inline "Add New Station" state
  const [isAddingNewStation, setIsAddingNewStation] = useState(false);
  const [newStationForm, setNewStationForm] = useState<ClientProfile>({
    id: '',
    companyName: '',
    companyAddress: '',
    facilityLocation: '',
    lga: 'Afijio Local Government Area',
    state: 'Oyo State',
    licenseNumber: 'N/A',
  });

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        inputContainerRef.current &&
        !inputContainerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter saved companies for autocomplete
  const filteredSuggestions = savedCompanies.filter((c) => {
    if (!client.companyName) return true;
    const query = client.companyName.toLowerCase().trim();
    return (
      c.companyName.toLowerCase().includes(query) ||
      c.facilityLocation.toLowerCase().includes(query) ||
      c.companyAddress.toLowerCase().includes(query)
    );
  });

  const handleSelectSuggestion = (company: ClientProfile) => {
    onChangeClient({ ...company });
    setShowSuggestions(false);
  };

  const handleSelectSavedDropdown = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = savedCompanies.find((c) => c.id === e.target.value);
    if (selected) {
      onChangeClient({ ...selected });
    }
  };

  const handleStartAddNewStation = () => {
    setIsAddingNewStation(true);
    setNewStationForm({
      id: `client-${Date.now()}`,
      companyName: '',
      companyAddress: '',
      facilityLocation: '',
      lga: client.lga || 'Afijio Local Government Area',
      state: client.state || 'Oyo State',
      licenseNumber: 'N/A',
    });
  };

  const handleSaveInlineNewStation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStationForm.companyName.trim()) return;

    const createdCompany: ClientProfile = {
      ...newStationForm,
      id: `client-${Date.now()}`,
    };

    if (onAddNewCompany) {
      onAddNewCompany(createdCompany);
    }
    onChangeClient(createdCompany);
    setIsAddingNewStation(false);
  };

  return (
    <div className="space-y-4">
      {/* Client Company Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-red-600" />
            <h3 className="font-bold text-sm text-slate-900">Client / Station Facility Details</h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Quick Upload NMDPRA Approval Document */}
            {onOpenLicenseUpload && (
              <button
                type="button"
                onClick={onOpenLicenseUpload}
                className="text-xs flex items-center gap-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg border border-blue-200 font-bold transition-all shadow-2xs"
                title="Upload NMDPRA Approval Letter (PDF) to autofill station & tanks"
              >
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Upload Approval Letter</span>
              </button>
            )}

            {/* Direct "+ New Station" button */}
            <button
              type="button"
              onClick={handleStartAddNewStation}
              className="text-xs flex items-center gap-1 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-300 font-bold transition-colors shadow-2xs"
              title="Add a new petroleum station profile"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ New Station</span>
            </button>

            {/* Select from Saved Stations */}
            <select
              aria-label="Load Saved Station Profile"
              onChange={handleSelectSavedDropdown}
              value={savedCompanies.some((c) => c.companyName === client.companyName) ? client.id : ''}
              className="text-xs bg-slate-50 border border-slate-300 rounded-md px-2 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-500 font-medium"
            >
              <option value="">Choose Saved Station...</option>
              {savedCompanies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.companyName}
                </option>
              ))}
            </select>

            {/* Save Profile Button */}
            {onSaveCurrentAsCompany && (
              <button
                type="button"
                onClick={onSaveCurrentAsCompany}
                className="text-xs flex items-center gap-1 text-red-700 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-lg border border-red-200 font-bold transition-colors"
                title="Save current station info into station library"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>Save Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Add New Station Form */}
        {isAddingNewStation && (
          <form
            onSubmit={handleSaveInlineNewStation}
            className="p-4 bg-emerald-50/60 border-2 border-emerald-400/50 rounded-xl space-y-3 animate-in fade-in slide-in-from-top-2 text-xs"
          >
            <div className="flex items-center justify-between pb-1 border-b border-emerald-200/60">
              <span className="font-black text-emerald-900 text-xs flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-700" />
                Register New Station Facility
              </span>
              <button
                type="button"
                onClick={() => setIsAddingNewStation(false)}
                className="text-emerald-700 hover:text-emerald-950 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Station / Company Name *</label>
              <input
                type="text"
                required
                value={newStationForm.companyName}
                onChange={(e) =>
                  setNewStationForm({ ...newStationForm, companyName: e.target.value })
                }
                placeholder="e.g. TOTALENERGIES MEGA STATION OYO"
                className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Company Address</label>
                <input
                  type="text"
                  value={newStationForm.companyAddress}
                  onChange={(e) =>
                    setNewStationForm({ ...newStationForm, companyAddress: e.target.value })
                  }
                  placeholder="e.g. Along Old Oyo Road"
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Facility Location</label>
                <input
                  type="text"
                  value={newStationForm.facilityLocation}
                  onChange={(e) =>
                    setNewStationForm({ ...newStationForm, facilityLocation: e.target.value })
                  }
                  placeholder="e.g. Jobele Area, Oyo"
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">LGA</label>
                <input
                  type="text"
                  value={newStationForm.lga}
                  onChange={(e) =>
                    setNewStationForm({ ...newStationForm, lga: e.target.value })
                  }
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">State</label>
                <input
                  type="text"
                  value={newStationForm.state}
                  onChange={(e) =>
                    setNewStationForm({ ...newStationForm, state: e.target.value })
                  }
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="font-semibold text-slate-700">NMDPRA License Number</label>
                <input
                  type="text"
                  value={newStationForm.licenseNumber}
                  onChange={(e) =>
                    setNewStationForm({ ...newStationForm, licenseNumber: e.target.value })
                  }
                  placeholder="e.g. NMDPRA/ROM/OY/TLT/26/..."
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAddingNewStation(false)}
                className="px-3 py-1 bg-white border border-slate-300 text-slate-700 font-semibold rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md shadow-xs flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save & Apply Station</span>
              </button>
            </div>
          </form>
        )}

        {/* Client Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Company Name with Live Auto-Complete / Search Suggestion */}
          <div ref={inputContainerRef} className="space-y-1 md:col-span-2 relative">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-700 flex items-center gap-1.5">
                <span>Company / Station Name *</span>
                <span className="text-[10px] font-normal text-slate-400">
                  (Type to search saved station library)
                </span>
              </label>

              {savedCompanies.some((c) => c.companyName.toLowerCase() === client.companyName.toLowerCase()) && (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>Station in Library</span>
                </span>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                value={client.companyName}
                onChange={(e) => {
                  onChangeClient({ ...client, companyName: e.target.value });
                  setShowSuggestions(true);
                }}
                onFocus={() => {
                  setIsInputFocused(true);
                  setShowSuggestions(true);
                }}
                placeholder="Type company name, e.g. MADAK, ANIS DE SALAM, BOVAS, NNPC..."
                className="w-full pl-8 pr-8 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 font-bold text-slate-900 bg-white"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />

              {client.companyName && (
                <button
                  type="button"
                  onClick={() => onChangeClient({ ...client, companyName: '' })}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Auto-Complete Dropdown */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-30 max-h-56 overflow-y-auto divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1.5 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Suggested Stations from Library ({filteredSuggestions.length})</span>
                  <span>Click to autofill all details</span>
                </div>

                {filteredSuggestions.map((item) => (
                  <div
                    key={item.id}
                    onMouseDown={() => handleSelectSuggestion(item)}
                    className="p-3 hover:bg-red-50/60 cursor-pointer transition-colors group flex items-start justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-900 group-hover:text-red-700 text-xs flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-red-600 shrink-0" />
                        <span>{item.companyName}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 pl-5">
                        {item.facilityLocation}, {item.lga}, {item.state}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-red-600 shrink-0 mt-0.5">
                      {item.licenseNumber || 'License'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Company Registered Address</label>
            <input
              type="text"
              value={client.companyAddress}
              onChange={(e) => onChangeClient({ ...client, companyAddress: e.target.value })}
              placeholder="e.g. Along Old Oyo Road, Jobele"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Facility Location</label>
            <input
              type="text"
              value={client.facilityLocation}
              onChange={(e) => onChangeClient({ ...client, facilityLocation: e.target.value })}
              placeholder="e.g. Along Old Oyo Road, Jobele"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Local Government Area (LGA)</label>
            <input
              type="text"
              value={client.lga}
              onChange={(e) => onChangeClient({ ...client, lga: e.target.value })}
              placeholder="e.g. Afijio Local Government Area"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">State</label>
            <input
              type="text"
              value={client.state}
              onChange={(e) => onChangeClient({ ...client, state: e.target.value })}
              placeholder="e.g. Oyo State"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <label className="font-semibold text-slate-700">Current License Number (or N/A)</label>
            <input
              type="text"
              value={client.licenseNumber}
              onChange={(e) => onChangeClient({ ...client, licenseNumber: e.target.value })}
              placeholder="e.g. N/A or NMDPRA/ROM/OY/TLT/26/185409"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Signatories & Official Seals Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-700" />
            <h3 className="font-bold text-sm text-slate-900">Signatories & Regulatory Authority</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Company Authorized Signatory</label>
            <input
              type="text"
              value={signatories.authorizedSignatoryName}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, authorizedSignatoryName: e.target.value })
              }
              placeholder="e.g. Engr. A. Wasiu"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Company Signatory Title</label>
            <input
              type="text"
              value={signatories.authorizedSignatoryTitle}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, authorizedSignatoryTitle: e.target.value })
              }
              placeholder="e.g. AUTHORIZED SIGNATURE or COMPANY AUTHORIZED"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">NMDPRA Representative Name</label>
            <input
              type="text"
              value={signatories.nmdpraRepresentativeName}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, nmdpraRepresentativeName: e.target.value })
              }
              placeholder="e.g. MR ADEWUNMI OLUWASEUN or Olaniyi Olowookere"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">NMDPRA Signatory Title</label>
            <input
              type="text"
              value={signatories.nmdpraRepresentativeTitle}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, nmdpraRepresentativeTitle: e.target.value })
              }
              placeholder="e.g. NMDPRA AUTHORIZED SIGNATURE or State Coordinator"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Upload & Save Company Authorized Signature */}
        <div className="pt-2 border-t border-slate-100">
          <SignatureUploadPad
            value={signatories.authorizedSignatureImage}
            onChange={(sigUrl) =>
              onChangeSignatories({
                ...signatories,
                authorizedSignatureImage: sigUrl,
              })
            }
            label="Upload / Draw Company Authorized Signature"
            helperText="Upload transparent PNG/JPG or draw with pen; prints onto official signature line"
          />
        </div>

        {/* Seals Toggles */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-100 text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={signatories.showOfficialStamp}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, showOfficialStamp: e.target.checked })
              }
              className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
            />
            <span>Include Official Latright Round Stamp / Seal</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
            <input
              type="checkbox"
              checked={signatories.showQrCode}
              onChange={(e) =>
                onChangeSignatories({ ...signatories, showQrCode: e.target.checked })
              }
              className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
            />
            <span>Include Instant Verification QR Code</span>
          </label>
        </div>
      </div>
    </div>
  );
};
