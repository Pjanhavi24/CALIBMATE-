export type Instrument = {
  id: string;
  name: string;
  serialNumber: string;
  location: string;
  calibrationRange: string;
  lastCalibrated: string;
  nextDueDate: string;
  status: 'active' | 'due' | 'expired';
};

export const instruments: Instrument[] = [
  {
    id: '1',
    name: 'Digital Multimeter',
    serialNumber: 'DM-2023-001',
    location: 'Lab A',
    calibrationRange: '0-1000V',
    lastCalibrated: '2024-06-15',
    nextDueDate: '2025-06-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Oscilloscope',
    serialNumber: 'OS-2022-045',
    location: 'Lab B',
    calibrationRange: '100MHz',
    lastCalibrated: '2024-01-20',
    nextDueDate: '2025-01-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Torque Wrench',
    serialNumber: 'TW-2024-102',
    location: 'Workshop',
    calibrationRange: '20-100 Nm',
    lastCalibrated: '2024-07-30',
    nextDueDate: '2024-10-30',
    status: 'due',
  },
  {
    id: '4',
    name: 'Pressure Gauge',
    serialNumber: 'PG-2021-088',
    location: 'Lab A',
    calibrationRange: '0-300 PSI',
    lastCalibrated: '2023-05-10',
    nextDueDate: '2024-05-10',
    status: 'expired',
  },
  {
    id: '5',
    name: 'Vernier Caliper',
    serialNumber: 'VC-2023-301',
    location: 'QC Station 1',
    calibrationRange: '0-150mm',
    lastCalibrated: '2023-11-01',
    nextDueDate: '2024-11-01',
    status: 'active',
  },
  {
    id: '6',
    name: 'Spectrum Analyzer',
    serialNumber: 'SA-2023-019',
    location: 'RF Lab',
    calibrationRange: '9kHz-3GHz',
    lastCalibrated: '2024-08-15',
    nextDueDate: '2024-09-15',
    status: 'due',
  },
  {
    id: '7',
    name: 'Temperature Probe',
    serialNumber: 'TP-2020-552',
    location: 'Enviro Chamber',
    calibrationRange: '-50 to 200°C',
    lastCalibrated: '2023-03-01',
    nextDueDate: '2024-03-01',
    status: 'expired',
  },
    {
    id: '8',
    name: 'Force Gauge',
    serialNumber: 'FG-2024-003',
    location: 'Mechanical Lab',
    calibrationRange: '0-500N',
    lastCalibrated: '2024-07-01',
    nextDueDate: '2025-07-01',
    status: 'active',
  },
];
