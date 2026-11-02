import {
  CertificateRecord,
  ClientProfile,
  IssuerProfile,
  Signatories,
  TankItem,
  CalibrationChartRow,
} from '../types/certificate';

export const DEFAULT_ISSUER: IssuerProfile = {
  name: 'LATRIGHT INVESTMENT NIGERIA LIMITED',
  rcNumber: 'RC : 403416',
  address: '20, 21, Anuoluwapo Shopping Complex, NNPC Main Gate, Apata, Ibadan, Oyo State',
  phones: '+2348102669329, +2349060548961',
  email: 'wayleelatright@gmail.com',
  servicesTagline: 'Leak Detection, Pressure Test, Calibration, Training Attendant and Tank Cleaning',
  permitNumber: 'NMDPRA/MDOGISP/26/8595895/R336236',
  logoVariant: 'original',
};

export const DEFAULT_CLIENT: ClientProfile = {
  id: 'client-madak-01',
  companyName: 'MADAK-GLOBAL MULTIVENTURES INTERNATIONAL COMPANY LIMITED',
  companyAddress: 'Along Old Oyo Road, Jobele',
  facilityLocation: 'Along Old Oyo Road, Jobele',
  lga: 'Afijio Local Government Area',
  state: 'Oyo State',
  licenseNumber: 'N/A',
};

export const DEFAULT_SIGNATORIES: Signatories = {
  authorizedSignatoryName: 'Engr. A. Wasiu (Authorized Inspector)',
  authorizedSignatoryTitle: 'AUTHORIZED SIGNATURE',
  nmdpraRepresentativeName: 'MR ADEWUNMI OLUWASEUN',
  nmdpraRepresentativeTitle: 'NMDPRA AUTHORIZED SIGNATURE',
  inspectorName: 'MR. ANDREW OVIE',
  showOfficialStamp: true,
  showQrCode: true,
};

export function generateCertNumber(type: string): string {
  const year = new Date().getFullYear();
  const randNum = Math.floor(1000 + Math.random() * 9000);
  const prefixMap: Record<string, string> = {
    pressure_test: 'PTC',
    trainee_attendant: 'TAC',
    leak_test: 'LTC',
    calibration: 'CAL',
  };
  const code = prefixMap[type] || 'CERT';
  return `LINL/${code}/${year}/${randNum}`;
}

export function generateRealisticCalibrationRows(capacity: number = 16500): CalibrationChartRow[] {
  const rows: CalibrationChartRow[] = [];
  const step = 500;
  const count = Math.ceil(capacity / step);
  // Realistic dip height curve for horizontal petroleum storage tank
  // Max diameter ~ 44 - 45 cm dip stick or scaled
  for (let i = 1; i <= count; i++) {
    const litres = Math.min(i * step, capacity);
    const fraction = litres / capacity;
    // Approximating cylindrical circular segment inversion for dipping table
    // at 500L -> ~6.0cm, at 16500L -> ~44.1cm
    const cm = Number((4.5 + Math.pow(fraction, 0.72) * 39.6).toFixed(1));
    rows.push({
      litres,
      lineMeasureCm: cm,
    });
  }
  return rows;
}

export const SAMPLE_TANKS: TankItem[] = [
  {
    id: 'tank-1',
    tankNo: '1.',
    product: 'PMS',
    capacity: 16500,
    dateTested: '2026-10-23',
    tankYear: 'NEW',
    testPressurePsi: 5,
    startTime: '8:00AM',
    endTime: '10:00AM',
    remark: 'GOOD',
    tankType: 'UNDERGROUND',
    time: '1:15PM',
    bottlePressureStart: 46.5,
    bottlePressureEnd: 45.0,
    tankPressureStart: 0.0,
    tankPressureEnd: 1.5,
    ratio12kHz: 0.97,
    ratio25kHz: 0.97,
  },
  {
    id: 'tank-2',
    tankNo: '2.',
    product: 'PMS',
    capacity: 16500,
    dateTested: '2026-10-23',
    tankYear: 'NEW',
    testPressurePsi: 5,
    startTime: '8:00AM',
    endTime: '10:00AM',
    remark: 'GOOD',
    tankType: 'UNDERGROUND',
    time: '1:20PM',
    bottlePressureStart: 46.5,
    bottlePressureEnd: 45.0,
    tankPressureStart: 0.0,
    tankPressureEnd: 1.5,
    ratio12kHz: 0.97,
    ratio25kHz: 0.97,
  },
  {
    id: 'tank-3',
    tankNo: '3.',
    product: 'AGO',
    capacity: 15000,
    dateTested: '2026-10-23',
    tankYear: 'NEW',
    testPressurePsi: 5,
    startTime: '10:30AM',
    endTime: '12:30PM',
    remark: 'GOOD',
    tankType: 'UNDERGROUND',
    time: '1:25PM',
    bottlePressureStart: 46.5,
    bottlePressureEnd: 45.0,
    tankPressureStart: 0.0,
    tankPressureEnd: 1.5,
    ratio12kHz: 0.97,
    ratio25kHz: 0.97,
  },
];

export const SAMPLE_PRESSURE_CERT: CertificateRecord = {
  id: 'cert-sample-ptc',
  certificateNumber: 'LINL/PTC/2026/0418',
  type: 'pressure_test',
  issueDate: '2026-10-23',
  expiryDate: '2027-10-22',
  createdAt: '2026-10-23T08:00:00.000Z',
  updatedAt: '2026-10-23T08:00:00.000Z',
  issuer: { ...DEFAULT_ISSUER },
  client: { ...DEFAULT_CLIENT },
  signatories: {
    ...DEFAULT_SIGNATORIES,
    nmdpraRepresentativeName: 'MR ADEWUNMI OLUWASEUN',
    nmdpraRepresentativeTitle: 'NMDPRA AUTHORIZED SIGNATURE',
  },
  witnessAuthority: 'THE NIGERIA MIDSTREAM & DOWNSTREAM PETROLEUM REGULATORY AUTHORITY, OYO STATE',
  recommendations:
    'THE TANKS HAVE BEEN FOUND SUITABLE FOR UNDERGROUND OF PETROLEUM PRODUCTS AND SHALL REMAIN IN USE',
  testProcedure:
    'THE ENTIRE SYSTEM OF THE UNDERGROUND TANK WERE PRESSURIZED UP TO 5PSI AND OBSERVED. NO LEAKAGE WAS DETECTED AND THERE WAS NO DROP IN THE PRESSURE GUAGE.',
  includeUndergroundReport: true,
  tanks: [...SAMPLE_TANKS],
};

export const SAMPLE_TRAINEE_CERT: CertificateRecord = {
  id: 'cert-sample-tac',
  certificateNumber: 'LINL/TAC/2026/0192',
  type: 'trainee_attendant',
  issueDate: '2026-10-19',
  expiryDate: '2027-10-18',
  createdAt: '2026-10-19T09:00:00.000Z',
  updatedAt: '2026-10-19T09:00:00.000Z',
  issuer: { ...DEFAULT_ISSUER },
  client: { ...DEFAULT_CLIENT },
  signatories: {
    ...DEFAULT_SIGNATORIES,
    authorizedSignatoryTitle: 'AUTHORISED SIGNATURE',
  },
  trainingTitle: 'Training on Health, Safety, Environment and Marketing of Petroleum Products',
  competencyVerdict: 'Certified Competent',
  managerName: 'BADMUS IBRAHIM',
  supervisorName: 'AREMU POPOOLA',
  attendants: [
    { id: 'att-1', name: 'IDRIS GANIYU', role: 'FILLER/ATT.' },
    { id: 'att-2', name: 'POPOOLA HASSAN', role: 'FILLER/ATT.' },
    { id: 'att-3', name: 'AYINLA JUMOKE', role: 'FILLER/ATT.' },
    { id: 'att-4', name: 'LAMIDE KIKELOMO', role: 'FILLER/ATT.' },
  ],
  trainingModules: [
    'MARKETING OF PETROLEUM PRODUCTS AND FORECOURT OPERATION',
    'STOCK TAKING',
    'CUSTOMER RELATION',
    'HEALTH AND SAFETY',
    'MINOR PUMP MAINTAINANCE',
  ],
  includeRosterPage: true,
  tanks: [],
};

export const SAMPLE_LEAK_CERT: CertificateRecord = {
  id: 'cert-sample-ltc',
  certificateNumber: 'LINL/LTC/2026/0582',
  type: 'leak_test',
  issueDate: '2026-10-20',
  expiryDate: '2027-10-19',
  createdAt: '2026-10-20T10:00:00.000Z',
  updatedAt: '2026-10-20T10:00:00.000Z',
  issuer: { ...DEFAULT_ISSUER },
  client: { ...DEFAULT_CLIENT },
  signatories: {
    ...DEFAULT_SIGNATORIES,
    nmdpraRepresentativeName: 'MR ADEWUNMI OLUWASEUN',
    nmdpraRepresentativeTitle: 'NMDPRA AUTHORIZED SIGNATURE',
  },
  testType: 'ULLAGE',
  tankAge: '1 YEAR',
  remarksOverall: 'GOOD',
  includePlotPages: true,
  tanks: [...SAMPLE_TANKS],
};

export const SAMPLE_CALIBRATION_CERT: CertificateRecord = {
  id: 'cert-sample-cal',
  certificateNumber: 'LINL/CAL/2026/0331',
  type: 'calibration',
  issueDate: '2026-10-23',
  expiryDate: '2027-10-22',
  createdAt: '2026-10-23T11:00:00.000Z',
  updatedAt: '2026-10-23T11:00:00.000Z',
  issuer: { ...DEFAULT_ISSUER },
  client: { ...DEFAULT_CLIENT },
  signatories: {
    ...DEFAULT_SIGNATORIES,
    inspectorName: 'MR. ANDREW OVIE',
    nmdpraRepresentativeName: 'MR. ANDREW OVIE',
    nmdpraRepresentativeTitle: 'NMDPRA AUTHORIZED',
    authorizedSignatoryTitle: 'COMPANY AUTHORIZED',
  },
  apiStandard: 'THE LATEST OF API STANDARD 2555',
  productUsed: 'WATER',
  temperature: '27°C',
  deadStock: '0 CM',
  includeChartPages: true,
  tanks: [...SAMPLE_TANKS],
  calibrationCharts: [
    {
      tankNo: 'PMS 1',
      product: 'PMS',
      capacity: 16500,
      rows: generateRealisticCalibrationRows(16500),
    },
    {
      tankNo: 'PMS 2',
      product: 'PMS',
      capacity: 16500,
      rows: generateRealisticCalibrationRows(16500),
    },
    {
      tankNo: 'AGO',
      product: 'AGO',
      capacity: 15000,
      rows: generateRealisticCalibrationRows(15000),
    },
  ],
};

export const INITIAL_CERTIFICATES: CertificateRecord[] = [
  SAMPLE_PRESSURE_CERT,
  SAMPLE_TRAINEE_CERT,
  SAMPLE_LEAK_CERT,
  SAMPLE_CALIBRATION_CERT,
];

export const INITIAL_SAVED_COMPANIES: ClientProfile[] = [
  DEFAULT_CLIENT,
  {
    id: 'client-nnpc-retail-02',
    companyName: 'NNPC RETAIL MEGA STATION IWO ROAD',
    companyAddress: 'Along Iwo Road Expressway',
    facilityLocation: 'Iwo Road Interchange',
    lga: 'Ibadan North-East',
    state: 'Oyo State',
    licenseNumber: 'NMDPRA/DS/OY/2024/0991',
  },
  {
    id: 'client-bovas-03',
    companyName: 'BOVAS & COMPANY LIMITED',
    companyAddress: 'Plot 4, Ring Road, Challenge',
    facilityLocation: 'Challenge Bypass Station',
    lga: 'Ibadan South-West',
    state: 'Oyo State',
    licenseNumber: 'NMDPRA/DS/OY/2025/1124',
  },
];
