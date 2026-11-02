import React, { useState, forwardRef } from 'react';
import { CertificateRecord } from '../../types/certificate';
import { PressureTestTemplate } from './templates/PressureTestTemplate';
import { TraineeAttendantTemplate } from './templates/TraineeAttendantTemplate';
import { LeakTestTemplate } from './templates/LeakTestTemplate';
import { CalibrationTemplate } from './templates/CalibrationTemplate';
import { ZoomIn, ZoomOut, Maximize2, Layers } from 'lucide-react';

interface Props {
  certificate: CertificateRecord;
  showWatermark?: boolean;
  onVerifyClick?: () => void;
}

export const CertificatePreviewContainer = forwardRef<HTMLDivElement, Props>(
  ({ certificate, showWatermark = false, onVerifyClick }, ref) => {
    const [zoom, setZoom] = useState<number>(0.85);
    const [viewMode, setViewMode] = useState<'all' | 'single'>('all');
    const [activePage, setActivePage] = useState<number>(1);

    // Calculate total pages for this certificate type
    let totalPages = 1;
    if (certificate.type === 'pressure_test') {
      totalPages = certificate.includeUndergroundReport !== false ? 2 : 1;
    } else if (certificate.type === 'trainee_attendant') {
      totalPages = certificate.includeRosterPage !== false ? 2 : 1;
    } else if (certificate.type === 'leak_test') {
      totalPages = certificate.includePlotPages !== false ? 1 + certificate.tanks.length : 1;
    } else if (certificate.type === 'calibration') {
      const chartCount = certificate.calibrationCharts?.length || certificate.tanks.length;
      totalPages = certificate.includeChartPages !== false ? 1 + chartCount : 1;
    }

    const renderPageContent = (pageNum: number) => {
      switch (certificate.type) {
        case 'pressure_test':
          return (
            <PressureTestTemplate
              cert={certificate}
              pageNumber={pageNum}
              showWatermark={showWatermark}
              onVerifyClick={onVerifyClick}
            />
          );
        case 'trainee_attendant':
          return (
            <TraineeAttendantTemplate
              cert={certificate}
              pageNumber={pageNum}
              showWatermark={showWatermark}
              onVerifyClick={onVerifyClick}
            />
          );
        case 'leak_test':
          return (
            <LeakTestTemplate
              cert={certificate}
              pageNumber={pageNum}
              showWatermark={showWatermark}
              onVerifyClick={onVerifyClick}
            />
          );
        case 'calibration':
          return (
            <CalibrationTemplate
              cert={certificate}
              pageNumber={pageNum}
              showWatermark={showWatermark}
              onVerifyClick={onVerifyClick}
            />
          );
        default:
          return null;
      }
    };

    return (
      <div className="flex flex-col h-full bg-slate-900/10 rounded-2xl border border-slate-200 overflow-hidden">
        {/* Preview Control Bar (Hidden on print) */}
        <div className="print:hidden bg-slate-800 text-white px-4 py-2.5 flex items-center justify-between text-xs flex-wrap gap-2 select-none shadow-sm">
          {/* Page Selector Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-slate-400 font-mono text-[11px] mr-1">Pages:</span>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-2.5 py-1 rounded-md font-bold transition-colors ${
                viewMode === 'all'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              All Pages ({totalPages})
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setViewMode('single');
                  setActivePage(p);
                }}
                className={`px-2 py-1 rounded-md font-mono font-bold transition-colors ${
                  viewMode === 'single' && activePage === p
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                P{p}
              </button>
            ))}
          </div>

          {/* Zoom controls */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-mono text-[11px]">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
              className="p-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-200"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(0.85)}
              className="p-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-200"
              title="Fit to screen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
              className="p-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-200"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Canvas Viewport */}
        <div className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center bg-slate-200/70 print:p-0 print:bg-white print:overflow-visible">
          {/* Printable / Render container referenced by ref for PDF capture */}
          <div
            ref={ref}
            className="flex flex-col items-center gap-8 print:gap-0 origin-top transition-transform duration-100 ease-out"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
            }}
          >
            {viewMode === 'all' ? (
              Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <div
                  key={pageNum}
                  className="cert-page-sheet print:break-after-page shadow-2xl print:shadow-none bg-white"
                >
                  {renderPageContent(pageNum)}
                </div>
              ))
            ) : (
              <div className="cert-page-sheet print:break-after-page shadow-2xl print:shadow-none bg-white">
                {renderPageContent(activePage)}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);
