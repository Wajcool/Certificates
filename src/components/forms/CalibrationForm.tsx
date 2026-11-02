import React, { useState } from 'react';
import { CertificateRecord, TankItem, CalibrationChartData, ClientProfile } from '../../types/certificate';
import { CommonClientSection } from './CommonClientSection';
import { Plus, Trash2, RefreshCw, Compass, TableProperties, Sparkles } from 'lucide-react';
import { generateCertNumber, generateRealisticCalibrationRows } from '../../utils/defaults';

interface Props {
  cert: CertificateRecord;
  onChange: (updated: CertificateRecord) => void;
  savedCompanies: any[];
  onSaveCurrentAsCompany: () => void;
  onAddNewCompany?: (company: ClientProfile) => void;
  onOpenLicenseUpload?: () => void;
}

export const CalibrationForm: React.FC<Props> = ({
  cert,
  onChange,
  savedCompanies,
  onSaveCurrentAsCompany,
  onAddNewCompany,
  onOpenLicenseUpload,
}) => {
  const [selectedChartTankIdx, setSelectedChartTankIdx] = useState<number>(0);

  const handleRegenerateCertNo = () => {
    onChange({
      ...cert,
      certificateNumber: generateCertNumber('calibration'),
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
      remark: 'SATISFACTORY',
      tankType: 'UNDERGROUND',
    };

    // Also add corresponding calibration chart data
    const newChart: CalibrationChartData = {
      tankNo: `${nextIdx}.`,
      product: 'PMS',
      capacity: 16500,
      rows: generateRealisticCalibrationRows(16500),
    };

    onChange({
      ...cert,
      tanks: [...cert.tanks, newTank],
      calibrationCharts: [...(cert.calibrationCharts || []), newChart],
    });
  };

  const handleUpdateTank = (index: number, updates: Partial<TankItem>) => {
    const updatedTanks = [...cert.tanks];
    updatedTanks[index] = { ...updatedTanks[index], ...updates };

    // Keep corresponding chart in sync with product/capacity/tankNo
    const updatedCharts = [...(cert.calibrationCharts || [])];
    if (updatedCharts[index]) {
      updatedCharts[index] = {
        ...updatedCharts[index],
        tankNo: updates.tankNo !== undefined ? updates.tankNo : updatedCharts[index].tankNo,
        product: updates.product !== undefined ? updates.product : updatedCharts[index].product,
        capacity: updates.capacity !== undefined ? updates.capacity : updatedCharts[index].capacity,
      };
    }

    onChange({ ...cert, tanks: updatedTanks, calibrationCharts: updatedCharts });
  };

  const handleDeleteTank = (index: number) => {
    const updatedTanks = cert.tanks.filter((_, idx) => idx !== index);
    const updatedCharts = (cert.calibrationCharts || []).filter((_, idx) => idx !== index);
    onChange({ ...cert, tanks: updatedTanks, calibrationCharts: updatedCharts });
    if (selectedChartTankIdx >= updatedTanks.length) {
      setSelectedChartTankIdx(Math.max(0, updatedTanks.length - 1));
    }
  };

  // Calibration Chart Row Handlers
  const activeChart = cert.calibrationCharts?.[selectedChartTankIdx];

  const handleAddChartRow = () => {
    if (!activeChart) return;
    const lastRow = activeChart.rows[activeChart.rows.length - 1];
    const newLitres = (lastRow?.litres || 0) + 500;
    const newCm = Number(((lastRow?.lineMeasureCm || 0) + 1.2).toFixed(1));

    const updatedCharts = [...(cert.calibrationCharts || [])];
    updatedCharts[selectedChartTankIdx] = {
      ...activeChart,
      rows: [...activeChart.rows, { litres: newLitres, lineMeasureCm: newCm }],
    };
    onChange({ ...cert, calibrationCharts: updatedCharts });
  };

  const handleUpdateChartRow = (rowIndex: number, litres: number, cm: number) => {
    if (!activeChart) return;
    const updatedRows = [...activeChart.rows];
    updatedRows[rowIndex] = { litres, lineMeasureCm: cm };

    const updatedCharts = [...(cert.calibrationCharts || [])];
    updatedCharts[selectedChartTankIdx] = {
      ...activeChart,
      rows: updatedRows,
    };
    onChange({ ...cert, calibrationCharts: updatedCharts });
  };

  const handleDeleteChartRow = (rowIndex: number) => {
    if (!activeChart) return;
    const updatedRows = activeChart.rows.filter((_, i) => i !== rowIndex);
    const updatedCharts = [...(cert.calibrationCharts || [])];
    updatedCharts[selectedChartTankIdx] = {
      ...activeChart,
      rows: updatedRows,
    };
    onChange({ ...cert, calibrationCharts: updatedCharts });
  };

  const handleAutoGenerateRows = () => {
    if (!activeChart) return;
    const newRows = generateRealisticCalibrationRows(activeChart.capacity || 16500);
    const updatedCharts = [...(cert.calibrationCharts || [])];
    updatedCharts[selectedChartTankIdx] = {
      ...activeChart,
      rows: newRows,
    };
    onChange({ ...cert, calibrationCharts: updatedCharts });
  };

  return (
    <div className="space-y-5">
      {/* Calibration Meta Card */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-red-600" />
            <h3 className="font-bold text-sm text-slate-900">Calibration Specifications</h3>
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
            <label className="font-semibold text-slate-700">Issue / Calibration Date *</label>
            <input
              type="date"
              value={cert.issueDate}
              onChange={(e) => onChange({ ...cert, issueDate: e.target.value })}
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">API Standard Reference</label>
            <input
              type="text"
              value={cert.apiStandard || 'THE LATEST OF API STANDARD 2555'}
              onChange={(e) => onChange({ ...cert, apiStandard: e.target.value })}
              placeholder="e.g. THE LATEST OF API STANDARD 2555"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-semibold"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Product Used</label>
            <input
              type="text"
              value={cert.productUsed || 'WATER'}
              onChange={(e) => onChange({ ...cert, productUsed: e.target.value })}
              placeholder="WATER"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md uppercase font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Temperature</label>
            <input
              type="text"
              value={cert.temperature || '27°C'}
              onChange={(e) => onChange({ ...cert, temperature: e.target.value })}
              placeholder="27°C"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Dead Stock</label>
            <input
              type="text"
              value={cert.deadStock || '0 CM'}
              onChange={(e) => onChange({ ...cert, deadStock: e.target.value })}
              placeholder="0 CM"
              className="w-full px-3 py-1.5 border border-slate-300 rounded-md"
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

      {/* Tanks Table */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Calibrated Tanks List</h3>
            <p className="text-[11px] text-slate-500">
              Each tank gets registered on Page 1 and gets an automatic calibration chart page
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

        <div className="space-y-2">
          {cert.tanks.map((tank, idx) => (
            <div
              key={tank.id || idx}
              className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200 text-xs items-center"
            >
              <div className="space-y-0.5">
                <label className="text-[10px] font-semibold text-slate-500">Tank No</label>
                <input
                  type="text"
                  value={tank.tankNo}
                  onChange={(e) => handleUpdateTank(idx, { tankNo: e.target.value })}
                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-bold"
                />
              </div>

              <div className="space-y-0.5">
                <label className="text-[10px] font-semibold text-slate-500">Product</label>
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

              <div className="space-y-0.5">
                <label className="text-[10px] font-semibold text-slate-500">Capacity (Litres)</label>
                <input
                  type="number"
                  value={tank.capacity}
                  onChange={(e) => handleUpdateTank(idx, { capacity: Number(e.target.value) || 0 })}
                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded font-mono font-bold"
                />
              </div>

              <div className="space-y-0.5">
                <label className="text-[10px] font-semibold text-slate-500">Tank Type</label>
                <input
                  type="text"
                  value={tank.tankType || 'UNDERGROUND'}
                  onChange={(e) => handleUpdateTank(idx, { tankType: e.target.value })}
                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded uppercase font-semibold"
                />
              </div>

              <div className="flex items-end justify-between gap-1 pt-3 sm:pt-0">
                <div className="flex-1">
                  <label className="text-[10px] font-semibold text-slate-500 block">Date</label>
                  <input
                    type="date"
                    value={tank.dateTested}
                    onChange={(e) => handleUpdateTank(idx, { dateTested: e.target.value })}
                    className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-[11px]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteTank(idx)}
                  className="text-red-500 hover:text-red-700 p-1 mb-0.5"
                  title="Remove tank"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Calibration Chart Dipping Table Generator */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-2 gap-2">
          <div className="flex items-center gap-2">
            <TableProperties className="w-4 h-4 text-indigo-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">
                Calibration Chart Generator (Litres vs "CM")
              </h3>
              <p className="text-[11px] text-slate-500">
                Dipping measurement table for physical dip-stick calibration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAutoGenerateRows}
              className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg border border-indigo-200 font-bold flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Auto-Calculate Curve</span>
            </button>
            <button
              type="button"
              onClick={handleAddChartRow}
              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg border border-slate-300 font-bold flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Row</span>
            </button>
          </div>
        </div>

        {/* Tank selector tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(cert.calibrationCharts || []).map((chart, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedChartTankIdx(idx)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                selectedChartTankIdx === idx
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Tank {chart.tankNo || idx + 1} ({chart.product} - {chart.capacity.toLocaleString()}L)
            </button>
          ))}
        </div>

        {/* Rows Table */}
        {activeChart ? (
          <div className="space-y-2">
            <div className="max-h-72 overflow-y-auto border border-slate-200 rounded-lg">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="bg-slate-100 sticky top-0 text-slate-800 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3 w-16 text-center">#</th>
                    <th className="py-2 px-3">Quantity (Litres)</th>
                    <th className="py-2 px-3">Line Measure ("CM")</th>
                    <th className="py-2 px-3 w-16 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {activeChart.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50">
                      <td className="py-1 px-3 text-center text-slate-400 font-sans">{rIdx + 1}</td>
                      <td className="py-1 px-3">
                        <input
                          type="number"
                          value={row.litres}
                          onChange={(e) =>
                            handleUpdateChartRow(rIdx, Number(e.target.value) || 0, row.lineMeasureCm)
                          }
                          className="w-36 px-2 py-0.5 border border-slate-300 rounded font-bold text-slate-900"
                        />
                      </td>
                      <td className="py-1 px-3">
                        <input
                          type="number"
                          step="0.1"
                          value={row.lineMeasureCm}
                          onChange={(e) =>
                            handleUpdateChartRow(rIdx, row.litres, Number(e.target.value) || 0)
                          }
                          className="w-36 px-2 py-0.5 border border-slate-300 rounded font-bold text-indigo-700"
                        />
                      </td>
                      <td className="py-1 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteChartRow(rIdx)}
                          className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-500 font-medium">
              Showing {activeChart.rows.length} calibration points for {activeChart.product} tank.
            </p>
          </div>
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs">
            No tanks configured yet. Add a tank above to generate calibration chart.
          </div>
        )}
      </div>
    </div>
  );
};
