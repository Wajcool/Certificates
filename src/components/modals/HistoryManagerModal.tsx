import React, { useState, useRef } from 'react';
import { CertificateRecord, CertificateType } from '../../types/certificate';
import {
  History,
  Search,
  Filter,
  Copy,
  Trash2,
  Edit3,
  X,
  Download,
  FileText,
  Printer,
  CheckSquare,
  Square,
  Loader2,
  FileCheck2,
} from 'lucide-react';
import { exportBatchPagesToPdf } from '../../utils/pdfGenerator';
import { BatchCertificatesRenderer } from '../certificate/BatchCertificatesRenderer';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  certificates: CertificateRecord[];
  onSelectCertificate: (cert: CertificateRecord) => void;
  onDuplicateCertificate: (cert: CertificateRecord) => void;
  onDeleteCertificate: (id: string) => void;
  onExportBackup: () => void;
  onImportBackup: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBatchPrint?: (certs: CertificateRecord[]) => void;
}

export const HistoryManagerModal: React.FC<Props> = ({
  isOpen,
  onClose,
  certificates,
  onSelectCertificate,
  onDuplicateCertificate,
  onDeleteCertificate,
  onExportBackup,
  onImportBackup,
  onBatchPrint,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBatchGenerating, setIsBatchGenerating] = useState(false);
  const [batchProgress, setBatchProgress] = useState('');

  const batchPrintRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const filteredCerts = certificates.filter((c) => {
    const matchesSearch =
      c.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client.facilityLocation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'all' || c.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const typeLabels: Record<CertificateType, string> = {
    pressure_test: 'Pressure Test',
    trainee_attendant: 'Trainee Attendant',
    leak_test: 'Leak Test',
    calibration: 'Calibration Certificate',
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === filteredCerts.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredCerts.map((c) => c.id)));
    }
  };

  const selectedCerts = certificates.filter((c) => selectedIds.has(c.id));

  // Batch PDF Generation
  const handleGenerateBatchPdf = async () => {
    if (selectedCerts.length === 0 || !batchPrintRef.current) return;
    try {
      setIsBatchGenerating(true);
      setBatchProgress('Starting batch document generation...');

      const dateStr = new Date().toISOString().split('T')[0];
      const filename = `Latright_Bulk_Report_${dateStr}_(${selectedCerts.length}_Certs).pdf`;

      await exportBatchPagesToPdf(batchPrintRef.current, filename, (msg) => {
        setBatchProgress(msg);
      });
    } catch (err) {
      console.error('Batch PDF Generation error:', err);
      alert('Error generating batch PDF. Please verify certificate data.');
    } finally {
      setIsBatchGenerating(false);
      setBatchProgress('');
    }
  };

  // Batch Print via Native Browser Dialog
  const handleBatchPrint = () => {
    if (selectedCerts.length === 0) return;
    if (onBatchPrint) {
      onBatchPrint(selectedCerts);
    } else {
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-red-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Certificate Registry & History</h2>
              <p className="text-xs text-slate-500">
                {certificates.length} generated certificates stored locally • Batch printing and bulk export available
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Batch Operation Toolbar (Visible when 1 or more certificates selected) */}
        {selectedIds.size > 0 && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-white font-bold text-xs px-2.5 py-0.5 rounded-full">
                {selectedIds.size}
              </span>
              <span className="text-xs font-bold text-amber-950">
                Certificates selected for bulk reporting
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Batch Print Button */}
              <button
                type="button"
                onClick={handleBatchPrint}
                className="text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Batch Print ({selectedIds.size})</span>
              </button>

              {/* Generate Combined Batch PDF */}
              <button
                type="button"
                disabled={isBatchGenerating}
                onClick={handleGenerateBatchPdf}
                className="text-xs font-bold bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
              >
                {isBatchGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Rendering Batch...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Generate Batch PDF</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedIds(new Set())}
                className="text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Batch Generation Progress Indicator */}
        {isBatchGenerating && (
          <div className="bg-red-600 text-white px-6 py-1.5 text-xs font-mono text-center flex items-center justify-center gap-2 animate-pulse">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>{batchProgress || 'Assembling multi-certificate batch report...'}</span>
          </div>
        )}

        {/* Filters and Search Bar */}
        <div className="p-4 border-b border-slate-100 bg-white flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-3 w-full sm:w-auto flex-1">
            {/* Select All Checkbox */}
            <button
              type="button"
              onClick={handleSelectAll}
              className="text-xs font-bold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors shrink-0"
              title="Select all filtered certificates"
            >
              {selectedIds.size > 0 && selectedIds.size === filteredCerts.length ? (
                <CheckSquare className="w-4 h-4 text-red-600" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>Select All ({filteredCerts.length})</span>
            </button>

            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by company or cert no..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-1.5 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                aria-label="Filter Certificates by Type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-red-500 font-medium"
              >
                <option value="all">All Certificate Types</option>
                <option value="pressure_test">Pressure Test</option>
                <option value="trainee_attendant">Trainee Attendant</option>
                <option value="leak_test">Leak Test</option>
                <option value="calibration">Calibration</option>
              </select>
            </div>

            {/* Backup / Export Buttons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onExportBackup}
                className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                title="Export all certificates backup JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Backup</span>
              </button>

              <label
                className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                title="Import backup JSON"
              >
                <FileText className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Restore</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={onImportBackup}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Certificate List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {filteredCerts.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No certificates match your search filters.
            </div>
          ) : (
            filteredCerts.map((cert) => {
              const isSelected = selectedIds.has(cert.id);
              return (
                <div
                  key={cert.id}
                  className={`p-4 border rounded-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs group ${
                    isSelected
                      ? 'border-red-500 bg-red-50/20 ring-1 ring-red-400/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Multi-Select Checkbox */}
                    <button
                      type="button"
                      onClick={() => handleToggleSelect(cert.id)}
                      className="mt-1 p-0.5 text-slate-400 hover:text-red-600 transition-colors"
                      title={isSelected ? 'Deselect for batch' : 'Select for batch print'}
                    >
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 text-red-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-300 group-hover:text-slate-400" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                          {cert.certificateNumber}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-red-100 text-red-800">
                          {typeLabels[cert.type] || cert.type}
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">
                          Issued: {cert.issueDate}
                        </span>
                      </div>

                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-red-700 transition-colors">
                        {cert.client.companyName}
                      </h4>
                      <p className="text-xs text-slate-600">
                        {cert.client.facilityLocation}, {cert.client.lga}, {cert.client.state}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Tanks: {cert.tanks.length} tanks | NMDPRA Rep: {cert.signatories.nmdpraRepresentativeName}
                        {cert.signatories.authorizedSignatureImage && ' • Custom Signature Active'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center ml-8 md:ml-0">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCertificate(cert);
                        onClose();
                      }}
                      className="text-xs font-bold bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Open & Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicateCertificate(cert)}
                      className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Duplicate certificate"
                    >
                      <Copy className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteCertificate(cert.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete certificate"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Hidden Batch Document Container for PDF rendering and bulk printing */}
      <div className="hidden">
        {selectedCerts.length > 0 && (
          <div ref={batchPrintRef} className="bg-white">
            <BatchCertificatesRenderer certificates={selectedCerts} />
          </div>
        )}
      </div>
    </div>
  );
};
