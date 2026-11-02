import React, { useState, useEffect, useRef } from 'react';
import {
  CertificateRecord,
  CertificateType,
  ClientProfile,
  IssuerProfile,
  Signatories,
  TankItem,
} from './types/certificate';
import {
  INITIAL_CERTIFICATES,
  INITIAL_SAVED_COMPANIES,
  DEFAULT_ISSUER,
  DEFAULT_CLIENT,
  DEFAULT_SIGNATORIES,
  SAMPLE_PRESSURE_CERT,
  SAMPLE_TRAINEE_CERT,
  SAMPLE_LEAK_CERT,
  SAMPLE_CALIBRATION_CERT,
  generateCertNumber,
  generateRealisticCalibrationRows,
} from './utils/defaults';
import { LatrightLogo } from './components/certificate/LatrightLogo';
import { CertificatePreviewContainer } from './components/certificate/CertificatePreviewContainer';
import { BatchCertificatesRenderer } from './components/certificate/BatchCertificatesRenderer';
import { PressureTestForm } from './components/forms/PressureTestForm';
import { TraineeAttendantForm } from './components/forms/TraineeAttendantForm';
import { LeakTestForm } from './components/forms/LeakTestForm';
import { CalibrationForm } from './components/forms/CalibrationForm';
import { HistoryManagerModal } from './components/modals/HistoryManagerModal';
import { CompanyManagerModal } from './components/modals/CompanyManagerModal';
import { IssuerSettingsModal } from './components/modals/IssuerSettingsModal';
import { VerificationModal } from './components/modals/VerificationModal';
import { LicenseUploadModal } from './components/modals/LicenseUploadModal';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { exportCertificateToPdf, getDownloadFilename } from './utils/pdfGenerator';
import { useLogo } from './context/LogoContext';
import {
  Printer,
  Download,
  Save,
  History,
  Building2,
  Settings,
  Eye,
  Edit3,
  RotateCcw,
  PlusCircle,
  FileBadge2,
  Activity,
  Compass,
  GraduationCap,
  Gauge,
  CheckCircle,
  Loader2,
  ShieldAlert,
  QrCode,
  Sparkles,
  TrendingUp,
  UploadCloud,
  X,
} from 'lucide-react';

export default function App() {
  const { logoVariant, toggleLogoVariant } = useLogo();

  // Persistence state
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() => {
    try {
      const stored = localStorage.getItem('petro_certs_history');
      return stored ? JSON.parse(stored) : INITIAL_CERTIFICATES;
    } catch {
      return INITIAL_CERTIFICATES;
    }
  });

  const [savedCompanies, setSavedCompanies] = useState<ClientProfile[]>(() => {
    try {
      const stored = localStorage.getItem('petro_saved_companies');
      return stored ? JSON.parse(stored) : INITIAL_SAVED_COMPANIES;
    } catch {
      return INITIAL_SAVED_COMPANIES;
    }
  });

  const [issuer, setIssuer] = useState<IssuerProfile>(() => {
    try {
      const stored = localStorage.getItem('petro_issuer_profile');
      return stored ? JSON.parse(stored) : DEFAULT_ISSUER;
    } catch {
      return DEFAULT_ISSUER;
    }
  });

  const [currentCert, setCurrentCert] = useState<CertificateRecord>(() => {
    try {
      const draft = localStorage.getItem('petro_current_cert_draft');
      return draft ? JSON.parse(draft) : SAMPLE_PRESSURE_CERT;
    } catch {
      return SAMPLE_PRESSURE_CERT;
    }
  });

  // UI state
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [showWatermark, setShowWatermark] = useState<boolean>(false);
  const [isPdfGenerating, setIsPdfGenerating] = useState<boolean>(false);
  const [pdfProgress, setPdfProgress] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isIssuerOpen, setIsIssuerOpen] = useState(false);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isLicenseUploadOpen, setIsLicenseUploadOpen] = useState(false);
  const [verificationTarget, setVerificationTarget] = useState<CertificateRecord | null>(null);
  const [batchPrintCerts, setBatchPrintCerts] = useState<CertificateRecord[] | null>(null);

  const previewSheetRef = useRef<HTMLDivElement>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('petro_certs_history', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('petro_saved_companies', JSON.stringify(savedCompanies));
  }, [savedCompanies]);

  useEffect(() => {
    localStorage.setItem('petro_issuer_profile', JSON.stringify(issuer));
  }, [issuer]);

  useEffect(() => {
    localStorage.setItem('petro_current_cert_draft', JSON.stringify(currentCert));
  }, [currentCert]);

  // Check URL query parameters for physical document QR code scans (?verify=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlParams = new URLSearchParams(window.location.search);
    const certNum = urlParams.get('verify');
    if (certNum) {
      const match = certificates.find((c) => c.certificateNumber === certNum);
      if (match) {
        setVerificationTarget(match);
      } else {
        const typeParam = (urlParams.get('type') as CertificateType) || 'pressure_test';
        const compParam = urlParams.get('company') || 'Verified Petroleum Client';
        const dateParam = urlParams.get('date') || new Date().toISOString().split('T')[0];
        const repParam = urlParams.get('nmdpra') || 'MR ADEWUNMI OLUWASEUN';

        setVerificationTarget({
          ...SAMPLE_PRESSURE_CERT,
          certificateNumber: certNum,
          type: typeParam,
          issueDate: dateParam,
          client: {
            ...DEFAULT_CLIENT,
            companyName: compParam,
          },
          signatories: {
            ...DEFAULT_SIGNATORIES,
            nmdpraRepresentativeName: repParam,
          },
        });
      }
      setIsVerifyOpen(true);
      showToast(`Scanned QR Verification for ${certNum}`);
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Change Certificate Type
  const handleSelectType = (type: CertificateType) => {
    if (currentCert.type === type) return;

    let template: CertificateRecord;
    switch (type) {
      case 'pressure_test':
        template = {
          ...SAMPLE_PRESSURE_CERT,
          id: `cert-${Date.now()}`,
          certificateNumber: generateCertNumber('pressure_test'),
          client: { ...currentCert.client },
          issuer: { ...issuer },
        };
        break;
      case 'trainee_attendant':
        template = {
          ...SAMPLE_TRAINEE_CERT,
          id: `cert-${Date.now()}`,
          certificateNumber: generateCertNumber('trainee_attendant'),
          client: { ...currentCert.client },
          issuer: { ...issuer },
        };
        break;
      case 'leak_test':
        template = {
          ...SAMPLE_LEAK_CERT,
          id: `cert-${Date.now()}`,
          certificateNumber: generateCertNumber('leak_test'),
          client: { ...currentCert.client },
          issuer: { ...issuer },
          tanks: currentCert.tanks.length > 0 ? [...currentCert.tanks] : SAMPLE_LEAK_CERT.tanks,
        };
        break;
      case 'calibration':
        template = {
          ...SAMPLE_CALIBRATION_CERT,
          id: `cert-${Date.now()}`,
          certificateNumber: generateCertNumber('calibration'),
          client: { ...currentCert.client },
          issuer: { ...issuer },
          tanks: currentCert.tanks.length > 0 ? [...currentCert.tanks] : SAMPLE_CALIBRATION_CERT.tanks,
        };
        break;
    }

    setCurrentCert(template);
    showToast(`Switched to ${type.replace('_', ' ').toUpperCase()}`);
  };

  // Save current certificate to history
  const handleSaveToHistory = () => {
    const updatedCert = {
      ...currentCert,
      updatedAt: new Date().toISOString(),
    };

    setCertificates((prev) => {
      const existsIndex = prev.findIndex((c) => c.id === updatedCert.id);
      if (existsIndex >= 0) {
        const copy = [...prev];
        copy[existsIndex] = updatedCert;
        return copy;
      }
      return [updatedCert, ...prev];
    });

    showToast(`Certificate ${updatedCert.certificateNumber} saved to registry!`);
  };

  // Reset to original Madak sample for instant demonstration
  const handleLoadSample = (sampleType: CertificateType = currentCert.type) => {
    let sample: CertificateRecord;
    switch (sampleType) {
      case 'pressure_test':
        sample = { ...SAMPLE_PRESSURE_CERT, issuer: { ...issuer } };
        break;
      case 'trainee_attendant':
        sample = { ...SAMPLE_TRAINEE_CERT, issuer: { ...issuer } };
        break;
      case 'leak_test':
        sample = { ...SAMPLE_LEAK_CERT, issuer: { ...issuer } };
        break;
      case 'calibration':
        sample = { ...SAMPLE_CALIBRATION_CERT, issuer: { ...issuer } };
        break;
    }
    setCurrentCert(sample);
    showToast(`Loaded sample template for ${sample.type.replace('_', ' ')}`);
  };

  // Save current client as new company profile
  const handleSaveCurrentCompany = () => {
    const newProfile: ClientProfile = {
      ...currentCert.client,
      id: `client-${Date.now()}`,
    };
    setSavedCompanies((prev) => {
      const filtered = prev.filter((p) => p.companyName !== newProfile.companyName);
      return [newProfile, ...filtered];
    });
    showToast(`Station profile "${newProfile.companyName}" saved to library!`);
  };

  // Delete saved company
  const handleDeleteCompany = (id: string) => {
    setSavedCompanies((prev) => prev.filter((c) => c.id !== id));
    showToast('Company profile removed.');
  };

  // Save company from modal
  const handleSaveCompanyFromModal = (company: ClientProfile) => {
    setSavedCompanies((prev) => {
      const idx = prev.findIndex((c) => c.id === company.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = company;
        return copy;
      }
      return [company, ...prev];
    });
    showToast(`Saved ${company.companyName}`);
  };

  // Add new company directly (from inline form or approval document)
  const handleAddNewCompany = (company: ClientProfile) => {
    const newStation: ClientProfile = {
      ...company,
      id: company.id || `client-${Date.now()}`,
    };
    setSavedCompanies((prev) => {
      const idx = prev.findIndex(
        (c) => c.companyName.trim().toLowerCase() === newStation.companyName.trim().toLowerCase()
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...newStation };
        return copy;
      }
      return [newStation, ...prev];
    });
    showToast(`Station "${newStation.companyName}" added to Station Library!`);
  };

  // Apply parsed data from NMDPRA Approval Document
  const handleApplyParsedLicenseData = (data: {
    client: ClientProfile;
    dateTested: string;
    nmdpraRepName: string;
    nmdpraRepTitle: string;
    witnessAuthority: string;
    tanks: TankItem[];
    saveToStationLibrary: boolean;
  }) => {
    setCurrentCert((prev) => {
      const updated: CertificateRecord = {
        ...prev,
        client: {
          ...prev.client,
          ...data.client,
        },
        issueDate: data.dateTested || prev.issueDate,
        witnessAuthority: data.witnessAuthority || prev.witnessAuthority,
        signatories: {
          ...prev.signatories,
          nmdpraRepresentativeName: data.nmdpraRepName || prev.signatories.nmdpraRepresentativeName,
          nmdpraRepresentativeTitle: data.nmdpraRepTitle || prev.signatories.nmdpraRepresentativeTitle,
        },
      };

      if (data.tanks && data.tanks.length > 0 && prev.type !== 'trainee_attendant') {
        updated.tanks = data.tanks;
        if (prev.type === 'calibration') {
          updated.calibrationCharts = data.tanks.map((t, idx) => ({
            id: `chart-${t.id || idx}`,
            tankNo: t.tankNo,
            product: t.product,
            capacity: t.capacity,
            liquidHeightMm: 2400,
            chartDate: data.dateTested || prev.issueDate,
            rows: generateRealisticCalibrationRows(t.capacity),
          }));
        }
      }

      return updated;
    });

    if (data.saveToStationLibrary) {
      handleAddNewCompany(data.client);
    }

    showToast(`Autofilled details from License for "${data.client.companyName}"!`);
  };

  // Delete certificate from history
  const handleDeleteCert = (id: string) => {
    setCertificates((prev) => prev.filter((c) => c.id !== id));
    showToast('Certificate deleted from history.');
  };

  // Duplicate certificate
  const handleDuplicateCert = (cert: CertificateRecord) => {
    const dup: CertificateRecord = {
      ...cert,
      id: `cert-${Date.now()}`,
      certificateNumber: generateCertNumber(cert.type),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setCertificates((prev) => [dup, ...prev]);
    setCurrentCert(dup);
    showToast(`Duplicated as ${dup.certificateNumber}`);
  };

  // Export JSON Backup
  const handleExportBackup = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(
        JSON.stringify(
          {
            version: '1.0',
            certificates,
            savedCompanies,
            issuer,
          },
          null,
          2
        )
      );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `Latright_Certificates_Backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Backup JSON exported successfully.');
  };

  // Import JSON Backup
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed.certificates) setCertificates(parsed.certificates);
          if (parsed.savedCompanies) setSavedCompanies(parsed.savedCompanies);
          if (parsed.issuer) setIssuer(parsed.issuer);
          showToast('Data restored from JSON backup.');
        } catch (err) {
          showToast('Failed to parse backup JSON.');
        }
      };
    }
  };

  // High-Resolution PDF Download
  const handleDownloadPdf = async () => {
    if (!previewSheetRef.current) return;
    try {
      setIsPdfGenerating(true);
      setPdfProgress('Initializing PDF generation...');
      await exportCertificateToPdf(previewSheetRef.current, currentCert, (msg) => {
        setPdfProgress(msg);
      });
      showToast(`Downloaded ${getDownloadFilename(currentCert)}`);
    } catch (err: any) {
      console.error('PDF export error:', err);
      showToast('Error generating PDF. Please check certificate data.');
    } finally {
      setIsPdfGenerating(false);
      setPdfProgress('');
    }
  };

  // Native Print
  const handlePrint = () => {
    window.print();
  };

  // Batch Print Trigger
  const handleTriggerBatchPrint = (certs: CertificateRecord[]) => {
    setBatchPrintCerts(certs);
    showToast(`Preparing batch print for ${certs.length} certificates...`);
    setTimeout(() => {
      window.print();
      setTimeout(() => setBatchPrintCerts(null), 1500);
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Corporate Navigation Bar */}
      <header className="print:hidden bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Logo & Company Brand */}
          <div className="flex items-center gap-3">
            <LatrightLogo size="sm" showSubtitle={true} />
            <div className="hidden lg:block border-l border-slate-200 pl-3">
              <h1 className="text-sm font-bold text-slate-800 leading-tight">
                Petroleum Inspection Certificate Generator
              </h1>
              <p className="text-[10px] text-slate-500 font-mono">
                Official Certification Portal • NMDPRA Downstream Compliance
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2">
            {/* History Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsHistoryOpen(true)}
              className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors relative"
              title="Certificate Registry & History"
            >
              <History className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Registry</span>
              <span className="bg-red-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {certificates.length}
              </span>
            </button>

            {/* Analytics Dashboard Trigger */}
            <button
              type="button"
              onClick={() => setIsAnalyticsOpen(true)}
              className="text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-2xs"
              title="View Certificate Issuance Analytics & Trends"
            >
              <TrendingUp className="w-4 h-4 text-sky-600" />
              <span className="hidden sm:inline font-bold">Analytics</span>
            </button>

            {/* Autofill from Approval License */}
            <button
              type="button"
              onClick={() => setIsLicenseUploadOpen(true)}
              className="text-xs font-semibold text-purple-900 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors shadow-2xs"
              title="Upload NMDPRA Approval Document to extract details & autofill form"
            >
              <UploadCloud className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline font-bold">Autofill License</span>
            </button>

            {/* Saved Stations Modal */}
            <button
              type="button"
              onClick={() => setIsCompanyOpen(true)}
              className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Manage Saved Client Stations"
            >
              <Building2 className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Stations</span>
            </button>

            {/* Issuer Settings */}
            <button
              type="button"
              onClick={() => setIsIssuerOpen(true)}
              className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 sm:px-3 sm:py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Issuer Settings & Details"
            >
              <Settings className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Issuer</span>
            </button>

            {/* Logo Variant Switcher */}
            <button
              type="button"
              onClick={() => {
                toggleLogoVariant();
                showToast(
                  logoVariant === 'original'
                    ? 'Switched to Geometric Vector Logo'
                    : 'Switched to Original Ribbon Logo'
                );
              }}
              className="text-xs font-bold text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-2xs"
              title="Click to toggle between Original Ribbon Logo and Geometric Vector Logo"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden md:inline text-slate-600 font-semibold">Logo:</span>
              <span className="font-extrabold text-red-700 capitalize">
                {logoVariant === 'original' ? 'Original' : 'Geometric'}
              </span>
            </button>

            {/* Test QR Verification */}
            <button
              type="button"
              onClick={() => {
                setVerificationTarget(currentCert);
                setIsVerifyOpen(true);
              }}
              className="text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Test QR Verification for this certificate"
            >
              <QrCode className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">Verify QR</span>
            </button>

            {/* Print Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
              title="Print Certificate"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden md:inline">Print</span>
            </button>

            {/* Save Draft / Registry Button */}
            <button
              type="button"
              onClick={handleSaveToHistory}
              className="text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Save className="w-4 h-4" />
              <span className="hidden md:inline">Save</span>
            </button>

            {/* Primary Generate / Download PDF Button */}
            <button
              type="button"
              disabled={isPdfGenerating}
              onClick={handleDownloadPdf}
              className="text-xs font-bold bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-4 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
            >
              {isPdfGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Generate PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Certificate Type Selector Strip */}
      <nav className="print:hidden bg-slate-900 text-white px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <span className="text-[11px] font-mono text-slate-400 mr-2 uppercase tracking-wider hidden sm:inline">
              Certificate:
            </span>

            {/* 1. Pressure Test */}
            <button
              type="button"
              onClick={() => handleSelectType('pressure_test')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                currentCert.type === 'pressure_test'
                  ? 'bg-red-600 text-white shadow-md ring-2 ring-red-400/50'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>1. Pressure Test</span>
            </button>

            {/* 2. Trainee Attendant */}
            <button
              type="button"
              onClick={() => handleSelectType('trainee_attendant')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                currentCert.type === 'trainee_attendant'
                  ? 'bg-red-600 text-white shadow-md ring-2 ring-red-400/50'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>2. Trainee Attendant</span>
            </button>

            {/* 3. Leak Test */}
            <button
              type="button"
              onClick={() => handleSelectType('leak_test')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                currentCert.type === 'leak_test'
                  ? 'bg-red-600 text-white shadow-md ring-2 ring-red-400/50'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>3. Leak Test</span>
            </button>

            {/* 4. Calibration */}
            <button
              type="button"
              onClick={() => handleSelectType('calibration')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                currentCert.type === 'calibration'
                  ? 'bg-red-600 text-white shadow-md ring-2 ring-red-400/50'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>4. Calibration Chart</span>
            </button>
          </div>

          {/* Quick Helper Tools & Watermark toggle */}
          <div className="flex items-center gap-3 text-xs w-full md:w-auto justify-between md:justify-end">
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-300 font-medium">
              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
                className="rounded text-red-600 focus:ring-red-500 w-3.5 h-3.5"
              />
              <span className="text-[11px]">Watermark</span>
            </label>

            <button
              type="button"
              onClick={() => handleLoadSample(currentCert.type)}
              className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              title="Load original sample data for this certificate type"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reload Sample</span>
            </button>
          </div>
        </div>
      </nav>

      {/* PDF Generation Progress Bar */}
      {isPdfGenerating && (
        <div className="print:hidden bg-red-600 text-white px-4 py-1.5 text-xs font-mono text-center flex items-center justify-center gap-2 animate-pulse">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>{pdfProgress || 'Rendering PDF sheets...'}</span>
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden print:hidden bg-white border-b border-slate-200 px-4 py-2 flex gap-2">
        <button
          type="button"
          onClick={() => setMobileTab('editor')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
            mobileTab === 'editor'
              ? 'bg-red-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Form Editor</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
            mobileTab === 'preview'
              ? 'bg-red-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Batch Print Portal (Only rendered during batch print) */}
      {batchPrintCerts && (
        <div className="hidden print:block">
          <BatchCertificatesRenderer certificates={batchPrintCerts} showWatermark={showWatermark} />
        </div>
      )}

      {/* Main Workspace: Form Editor (Left) & Live Preview (Right) */}
      <main
        className={`flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 print:p-0 print:m-0 print:max-w-none ${
          batchPrintCerts ? 'print:hidden' : 'print:block'
        }`}
      >
        {/* Left Column: Form Editor (45% on desktop) */}
        <section
          className={`lg:col-span-5 space-y-4 print:hidden ${
            mobileTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {currentCert.type === 'pressure_test' && (
            <PressureTestForm
              cert={currentCert}
              onChange={setCurrentCert}
              savedCompanies={savedCompanies}
              onSaveCurrentAsCompany={handleSaveCurrentCompany}
              onAddNewCompany={handleAddNewCompany}
              onOpenLicenseUpload={() => setIsLicenseUploadOpen(true)}
            />
          )}

          {currentCert.type === 'trainee_attendant' && (
            <TraineeAttendantForm
              cert={currentCert}
              onChange={setCurrentCert}
              savedCompanies={savedCompanies}
              onSaveCurrentAsCompany={handleSaveCurrentCompany}
              onAddNewCompany={handleAddNewCompany}
              onOpenLicenseUpload={() => setIsLicenseUploadOpen(true)}
            />
          )}

          {currentCert.type === 'leak_test' && (
            <LeakTestForm
              cert={currentCert}
              onChange={setCurrentCert}
              savedCompanies={savedCompanies}
              onSaveCurrentAsCompany={handleSaveCurrentCompany}
              onAddNewCompany={handleAddNewCompany}
              onOpenLicenseUpload={() => setIsLicenseUploadOpen(true)}
            />
          )}

          {currentCert.type === 'calibration' && (
            <CalibrationForm
              cert={currentCert}
              onChange={setCurrentCert}
              savedCompanies={savedCompanies}
              onSaveCurrentAsCompany={handleSaveCurrentCompany}
              onAddNewCompany={handleAddNewCompany}
              onOpenLicenseUpload={() => setIsLicenseUploadOpen(true)}
            />
          )}
        </section>

        {/* Right Column: High-Fidelity Live Preview Container (55% on desktop) */}
        <section
          className={`lg:col-span-7 h-auto min-h-[600px] print:block print:w-full ${
            mobileTab === 'editor' ? 'hidden lg:block' : 'block'
          }`}
        >
          <CertificatePreviewContainer
            ref={previewSheetRef}
            certificate={currentCert}
            showWatermark={showWatermark}
            onVerifyClick={() => {
              setVerificationTarget(currentCert);
              setIsVerifyOpen(true);
            }}
          />
        </section>
      </main>

      {/* Modals */}
      <HistoryManagerModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        certificates={certificates}
        onSelectCertificate={(c) => {
          setCurrentCert(c);
          showToast(`Loaded ${c.certificateNumber}`);
        }}
        onDuplicateCertificate={handleDuplicateCert}
        onDeleteCertificate={handleDeleteCert}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        onBatchPrint={handleTriggerBatchPrint}
      />

      <CompanyManagerModal
        isOpen={isCompanyOpen}
        onClose={() => setIsCompanyOpen(false)}
        savedCompanies={savedCompanies}
        onSelectCompany={(comp) => {
          setCurrentCert((prev) => ({
            ...prev,
            client: { ...comp },
          }));
          showToast(`Station profile applied to form!`);
        }}
        onSaveCompany={handleSaveCompanyFromModal}
        onDeleteCompany={handleDeleteCompany}
      />

      <IssuerSettingsModal
        isOpen={isIssuerOpen}
        onClose={() => setIsIssuerOpen(false)}
        issuer={issuer}
        signatories={currentCert.signatories}
        onSave={(newIssuer, newSignatories) => {
          setIssuer(newIssuer);
          setCurrentCert((prev) => ({
            ...prev,
            issuer: newIssuer,
            signatories: newSignatories,
          }));
          showToast('Issuer settings updated!');
        }}
      />

      <VerificationModal
        isOpen={isVerifyOpen}
        onClose={() => {
          setIsVerifyOpen(false);
          setVerificationTarget(null);
        }}
        certificate={verificationTarget || currentCert}
      />

      {/* Analytics Dashboard Modal */}
      {isAnalyticsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-slate-100 rounded-2xl p-4 sm:p-6 shadow-2xl border border-slate-300">
            <AnalyticsDashboard
              certificates={certificates}
              onSelectCertificate={(c) => {
                setCurrentCert(c);
                setIsAnalyticsOpen(false);
                showToast(`Loaded ${c.certificateNumber} from Analytics`);
              }}
              onClose={() => setIsAnalyticsOpen(false)}
            />
          </div>
        </div>
      )}

      {/* License Upload & Autofill Modal */}
      <LicenseUploadModal
        isOpen={isLicenseUploadOpen}
        onClose={() => setIsLicenseUploadOpen(false)}
        onApplyParsedData={handleApplyParsedLicenseData}
      />
    </div>
  );
}
