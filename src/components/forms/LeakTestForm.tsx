import React from 'react';
import { CertificateRecord, TankItem, ClientProfile } from '../../types/certificate';
import { CommonClientSection } from './CommonClientSection';
import { Plus, Trash2, RefreshCw, Activity, Sliders } from 'lucide-react';
import { generateCertNumber } from '../../utils/defaults';

interface Props {
  cert: CertificateRecord;
  onChange: (updated: CertificateRecord) => void;
  savedCompanies: any[];
  onSaveCurrentAsCompany: () => void;
  onAddNewCompany?: (company: ClientProfile) => void;
  onOpenLicenseUpload?: () => void;
}

export const LeakTestForm: React.FC<Props> = ({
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
      certificateNumber: generateCertNumber('leak_test'),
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
      tankYear: '1 YEAR',
      remark: 'GOOD',
      time: '1:15PM',
      bottlePressureStart: 46.5,
      bottlePressureEnd: 45.0,
      tankPressureStart: 0.0,
      tankPressureEnd: 1.5,
      ratio12kHz: 0.97,
      ratio25kHz: 0.97,
    };
    onChange({
      ...cert,
      tanks: [...cert.tanks, newTank],
    });
  };

  const handleUpdateTank = (index: number, updates: Partial<TankItem>) => {
    const updated = [...cert.tanks];
    updated[index] = { ...updated[index], ...updates };
    onChange({ ...cert, tanks: updated });
  };

  const handleDeleteTank = (index: number) => {
    const updated = cert.tanks.filter((_, idx) => idx !== index);
    onChange({ ...cert, tanks: updated });
  };

  return (
    <div className="space-y-5">
      {/* Leak Test Specific Meta */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-red-600" />
            <h3 className="font-bold text-sm text-slate-900">Leak Test Specifications</h3>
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
            <label className="font-semibold text-slate-700">Issue / Test Date *</label>
            <input
              type="date"
              value={cert.issueDate}
              onChange={(e) => onChange({ ...cert, issueDate: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Type of Test</label>
            <select
              value={cert.testType || 'ULLAGE'}
              onChange={(e) => onChange({ ...cert, testType: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-bold text-red-700"
            >
              <option value="ULLAGE">ULLAGE (Ultrasonic Acoustic)</option>
              <option value="PRESSURE">PRESSURE</option>
              <option value="HYDROSTATIC">HYDROSTATIC</option>
              <option value="ACOUSTIC">ACOUSTIC SENSOR</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Tank Age</label>
            <input
              type="text"
              value={cert.tankAge || '1 YEAR'}
              onChange={(e) => onChange({ ...cert, tankAge: e.target.value })}
              placeholder="e.g. 1 YEAR, 2 YEARS, NEW"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium uppercase"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Overall Remark</label>
            <input
              type="text"
              value={cert.remarksOverall || 'GOOD'}
              onChange={(e) => onChange({ ...cert, remarksOverall: e.target.value })}
              placeholder="GOOD / LEAK FREE"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-bold text-emerald-800 uppercase"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Include Ultrasonic Plots</label>
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                <input
                  type="checkbox"
                  checked={cert.includePlotPages !== false}
                  onChange={(e) => onChange({ ...cert, includePlotPages: e.target.checked })}
                  className="rounded text-red-600 focus:ring-red-500 w-4 h-4"
                />
                <span>Alert Tech Plot Pages</span>
              </label>
            </div>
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

      {/* Tanks with Acoustic Ultrasonic Data */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Tested Tanks & Ullage Data</h3>
            <p className="text-[11px] text-slate-500">
              Set product, capacity, test time, and ultrasonic amplitude ratios
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddTank}
            className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xs transition-colors"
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
                <span>Tank #{idx + 1} ({tank.product})</span>
                <button
                  type="button"
                  onClick={() => handleDeleteTank(idx)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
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
                  <label className="text-[11px] font-semibold text-slate-600">Test Time</label>
                  <input
                    type="text"
                    value={tank.time || '1:15PM'}
                    onChange={(e) => handleUpdateTank(idx, { time: e.target.value })}
                    placeholder="1:15PM"
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">12kHz Ratio</label>
                  <input
                    type="number"
                    step="0.01"
                    value={tank.ratio12kHz ?? 0.97}
                    onChange={(e) => handleUpdateTank(idx, { ratio12kHz: Number(e.target.value) })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono text-center"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">25kHz Ratio</label>
                  <input
                    type="number"
                    step="0.01"
                    value={tank.ratio25kHz ?? 0.97}
                    onChange={(e) => handleUpdateTank(idx, { ratio25kHz: Number(e.target.value) })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono text-center"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600">Remark</label>
                  <input
                    type="text"
                    value={tank.remark || 'GOOD'}
                    onChange={(e) => handleUpdateTank(idx, { remark: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-bold text-emerald-800"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
