export type CertificateType =
  | 'pressure_test'
  | 'trainee_attendant'
  | 'leak_test'
  | 'calibration';

export interface TankItem {
  id: string;
  tankNo: string;
  product: string;
  capacity: number;
  dateTested: string;
  tankYear: string;
  testPressurePsi?: number;
  startTime?: string;
  endTime?: string;
  remark: string;
  tankType?: string;
  // For leak test
  time?: string;
  bottlePressureStart?: number;
  bottlePressureEnd?: number;
  tankPressureStart?: number;
  tankPressureEnd?: number;
  ratio12kHz?: number;
  ratio25kHz?: number;
}

export interface CalibrationChartRow {
  litres: number;
  lineMeasureCm: number;
}

export interface CalibrationChartData {
  tankNo: string;
  product: string;
  capacity: number;
  rows: CalibrationChartRow[];
}

export interface TraineeAttendant {
  id: string;
  name: string;
  role: 'MANAGER' | 'SUPERVISOR' | 'FILLER/ATT.' | string;
}

export interface IssuerProfile {
  name: string;
  rcNumber: string;
  address: string;
  phones: string;
  email: string;
  servicesTagline: string;
  permitNumber: string;
  logoVariant?: 'original' | 'geometric';
  defaultAuthorizedSignatureImage?: string;
}

export interface ClientProfile {
  id: string;
  companyName: string;
  companyAddress: string;
  facilityLocation: string;
  lga: string;
  state: string;
  licenseNumber: string;
}

export interface Signatories {
  authorizedSignatoryName: string;
  authorizedSignatoryTitle: string;
  nmdpraRepresentativeName: string;
  nmdpraRepresentativeTitle: string;
  inspectorName: string;
  showOfficialStamp: boolean;
  showQrCode: boolean;
  authorizedSignatureImage?: string;
}

export interface CertificateRecord {
  id: string;
  certificateNumber: string;
  type: CertificateType;
  issueDate: string;
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;

  issuer: IssuerProfile;
  client: ClientProfile;
  signatories: Signatories;

  // Pressure test
  witnessAuthority?: string;
  recommendations?: string;
  testProcedure?: string;
  includeUndergroundReport?: boolean;

  // Trainee Attendant
  trainingTitle?: string;
  competencyVerdict?: string;
  managerName?: string;
  supervisorName?: string;
  attendants?: TraineeAttendant[];
  trainingModules?: string[];
  includeRosterPage?: boolean;

  // Leak Test
  testType?: string;
  tankAge?: string;
  remarksOverall?: string;
  includePlotPages?: boolean;

  // Calibration
  apiStandard?: string;
  productUsed?: string;
  temperature?: string;
  deadStock?: string;
  calibrationCharts?: CalibrationChartData[];
  includeChartPages?: boolean;

  // Common tanks list
  tanks: TankItem[];
}
