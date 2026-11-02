import React from 'react';
import { CertificateRecord, TankItem, ClientProfile } from '../../types/certificate';
import { CommonClientSection } from './CommonClientSection';
import { Plus, Trash2, RefreshCw, Gauge, FileText } from 'lucide-react';
import { generateCertNumber } from '../../utils/defaults';

interface Props {
  cert: CertificateRecord;
  onChange: (updated: CertificateRecord) => void;
  savedCompanies: any[];
  onSaveCurrentAsCompany: () => void;
  onAddNewCompany?: (company: ClientProfile) => void;
  onOpenLicenseUpload?: () => void;
}

export const PressureTestForm: React.FC<Props> = ({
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
      certificateNumber: generateCertNumber('pressure_test'),
    });
  };

  const handleAddTank = () => {
    const nextIdx = cert.tanks.length + 1;
    const newTank: TankItem = {
      id: `tank-${Date.now()}`,
      tankNo: `${nextIdx}.`,
      product: 'PMS',
      capacity: 16500,
      dateTested: cert.issueDate,
      tankYear: 'NEW',
      testPressurePsi: 5,
      startTime: '8:00AM',
      endTime: '10:00AM',
      remark: 'GOOD',
      tankType: 'UNDERGROUND',
    };
    onChange({
      ...cert,
      tanks: [...cert.tanks, newTank],
    });
  };

  const handleUpdateTank = (index: number, updates: Partial<TankItem>) => {
    const updatedTanks = [...cert.tanks];
    updatedTanks[index] = { ...updatedTanks[index], ...updates };
    onChange({ ...cert, tanks: updatedTanks });
  };

  const handleDeleteTank = (index: number) => {
    const updatedTanks = cert.tanks.filter((_, idx) => idx !== index);
    onChange({ ...cert, tanks: updatedTanks });
  };

  return (
    <div className="space-y-5">
      {/* Top Meta Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-cyan-700" />
            <h3 className="font-bold text-sm text-slate-900">Pressure Test Parameters</h3>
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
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

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Expiry Date</label>
            <input
              type="date"
              value={cert.expiryDate || ''}
              onChange={(e) => onChange({ ...cert, expiryDate: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium"
            />
          </div>

          <div className="space-y-1 sm:col-span-3">
            <label className="font-semibold text-slate-700">Witness Regulatory Authority</label>
            <input
              type="text"
              value={cert.witnessAuthority || ''}
              onChange={(e) => onChange({ ...cert, witnessAuthority: e.target.value })}
              placeholder="e.g. THE NIGERIA MIDSTREAM & DOWNSTREAM PETROLEUM REGULATORY AUTHORITY, OYO STATE"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Client & Signatories Section */}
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

      {/* Tanks Details Table */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Tested Underground Tanks Table</h3>
            <p className="text-[11px] text-slate-500">
              Configure products, capacities, test pressure, and initial/final times
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddTank}
            className="flex items-center gap-1.5 bg-[#006e89] hover:bg-[#005a70] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Tank</span>
          </button>
        </div>

        <div className="space-y-3">
          {cert.tanks.map((tank, idx) => (
            <div
              key={tank.id || idx}
              className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between font-bold text-slate-700 border-b border-slate-200 pb-1">
                <span>Tank #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteTank(idx)}
                  className="text-red-500 hover:text-red-700 p-1 transition-colors"
                  title="Remove this tank"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Tank No.</label>
                  <input
                    type="text"
                    value={tank.tankNo}
                    onChange={(e) => handleUpdateTank(idx, { tankNo: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Product</label>
                  <select
                    value={tank.product}
                    onChange={(e) => handleUpdateTank(idx, { product: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-semibold"
                  >
                    <option value="PMS">PMS (Petrol)</option>
                    <option value="AGO">AGO (Diesel)</option>
                    <option value="DPK">DPK (Kerosene)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Capacity (Litres)</label>
                  <input
                    type="number"
                    value={tank.capacity}
                    onChange={(e) => handleUpdateTank(idx, { capacity: Number(e.target.value) || 0 })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Tank Year</label>
                  <input
                    type="text"
                    value={tank.tankYear}
                    onChange={(e) => handleUpdateTank(idx, { tankYear: e.target.value })}
                    placeholder="NEW / 2024"
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded uppercase font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Pressure (PSI)</label>
                  <input
                    type="number"
                    value={tank.testPressurePsi ?? 5}
                    onChange={(e) => handleUpdateTank(idx, { testPressurePsi: Number(e.target.value) || 0 })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Remark</label>
                  <input
                    type="text"
                    value={tank.remark}
                    onChange={(e) => handleUpdateTank(idx, { remark: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-bold text-emerald-800"
                  />
                </div>

                <div className="space-y-1 col-span-2 sm:col-span-3">
                  <label className="text-[11px] font-semibold text-slate-600">Test Time (Initial & Final)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tank.startTime || '8:00AM'}
                      onChange={(e) => handleUpdateTank(idx, { startTime: e.target.value })}
                      placeholder="Start e.g. 8:00AM"
                      className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono text-xs"
                    />
                    <span className="text-slate-400 font-bold">-</span>
                    <input
                      type="text"
                      value={tank.endTime || '10:00AM'}
                      onChange={(e) => handleUpdateTank(idx, { endTime: e.target.value })}
                      placeholder="End e.g. 10:00AM"
                      className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1 col-span-2 sm:col-span-3">
                  <label className="text-[11px] font-semibold text-slate-600">Date Tested</label>
                  <input
                    type="date"
                    value={tank.dateTested}
                    onChange={(e) => handleUpdateTank(idx, { dateTested: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Underground Tank Report Details (Page 2) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-700" />
            <h3 className="font-bold text-sm text-slate-900">
              Page 2: Underground Tank Report Details
            </h3>
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={cert.includeUndergroundReport !== false}
              onChange={(e) => onChange({ ...cert, includeUndergroundReport: e.target.checked })}
              className="rounded text-[#006e89] focus:ring-[#006e89]"
            />
            <span>Include Report Page 2</span>
          </label>
        </div>

        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Test Procedure Statement</label>
            <textarea
              rows={2}
              value={cert.testProcedure || ''}
              onChange={(e) => onChange({ ...cert, testProcedure: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#006e89] text-xs font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Recommendations & Suitability Statement</label>
            <textarea
              rows={2}
              value={cert.recommendations || ''}
              onChange={(e) => onChange({ ...cert, recommendations: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-[#006e89] text-xs font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
