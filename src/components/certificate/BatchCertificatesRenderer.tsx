import React, { forwardRef } from 'react';
import { CertificateRecord } from '../../types/certificate';
import { PressureTestTemplate } from './templates/PressureTestTemplate';
import { TraineeAttendantTemplate } from './templates/TraineeAttendantTemplate';
import { LeakTestTemplate } from './templates/LeakTestTemplate';
import { CalibrationTemplate } from './templates/CalibrationTemplate';

interface Props {
  certificates: CertificateRecord[];
  showWatermark?: boolean;
}

export const BatchCertificatesRenderer = forwardRef<HTMLDivElement, Props>(
  ({ certificates, showWatermark = false }, ref) => {
    const renderCertPages = (cert: CertificateRecord) => {
      let totalPages = 1;
      if (cert.type === 'pressure_test') {
        totalPages = cert.includeUndergroundReport !== false ? 2 : 1;
      } else if (cert.type === 'trainee_attendant') {
        totalPages = cert.includeRosterPage !== false ? 2 : 1;
      } else if (cert.type === 'leak_test') {
        totalPages = cert.includePlotPages !== false ? 1 + cert.tanks.length : 1;
      } else if (cert.type === 'calibration') {
        const chartCount = cert.calibrationCharts?.length || cert.tanks.length;
        totalPages = cert.includeChartPages !== false ? 1 + chartCount : 1;
      }

      return Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
        <div
          key={`${cert.id}-page-${pageNum}`}
          className="cert-page-sheet print:break-after-page bg-white shadow-md print:shadow-none mb-8 print:mb-0"
        >
          {cert.type === 'pressure_test' && (
            <PressureTestTemplate cert={cert} pageNumber={pageNum} showWatermark={showWatermark} />
          )}
          {cert.type === 'trainee_attendant' && (
            <TraineeAttendantTemplate cert={cert} pageNumber={pageNum} showWatermark={showWatermark} />
          )}
          {cert.type === 'leak_test' && (
            <LeakTestTemplate cert={cert} pageNumber={pageNum} showWatermark={showWatermark} />
          )}
          {cert.type === 'calibration' && (
            <CalibrationTemplate cert={cert} pageNumber={pageNum} showWatermark={showWatermark} />
          )}
        </div>
      ));
    };

    return (
      <div ref={ref} className="flex flex-col items-center">
        {certificates.map((cert) => (
          <React.Fragment key={cert.id}>{renderCertPages(cert)}</React.Fragment>
        ))}
      </div>
    );
  }
);
