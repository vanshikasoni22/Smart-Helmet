import type { Vehicle, Violation, OfficerProfile, ActivityLog } from '../types';

export const INITIAL_OFFICER: OfficerProfile = {
  name: 'Inspector Vikram Rathore',
  badgeNumber: 'TX-9087-POL',
  department: 'Traffic Police Division – Zone 5',
  rank: 'Senior Traffic Inspector',
  regionCode: 'NCR-DEL-04',
  dutyStartedAt: '2026-06-18T08:00:00Z',
  helmetConnected: true,
  batteryLevel: 88,
  gpsCoordinates: { lat: 28.6139, lng: 77.2090 },
};

export const VEHICLES: Vehicle[] = [
  { plateNumber: 'DL-3CA-4567',   ownerName: 'Aarav Sharma',     vehicleType: 'Car',           insuranceStatus: 'Valid',   insuranceExpiry: '2027-01-15', pucStatus: 'Valid',   pucExpiry: '2026-11-20', registeredDate: '2020-04-12' },
  { plateNumber: 'DL-1SS-1290',   ownerName: 'Neha Gupta',       vehicleType: 'Two-Wheeler',   insuranceStatus: 'Valid',   insuranceExpiry: '2026-12-05', pucStatus: 'Expired', pucExpiry: '2026-05-10', registeredDate: '2021-08-19' },
  { plateNumber: 'MH-12-PQ-8832', ownerName: 'Rohan Deshmukh',   vehicleType: 'Two-Wheeler',   insuranceStatus: 'Expired', insuranceExpiry: '2026-03-22', pucStatus: 'Valid',   pucExpiry: '2026-09-30', registeredDate: '2018-11-05' },
  { plateNumber: 'HR-26-CC-7009', ownerName: 'Siddharth Singh',  vehicleType: 'Car',           insuranceStatus: 'Valid',   insuranceExpiry: '2027-04-18', pucStatus: 'Valid',   pucExpiry: '2026-10-15', registeredDate: '2022-02-28' },
  { plateNumber: 'KA-03-MM-5561', ownerName: 'Priyanka Nair',    vehicleType: 'Two-Wheeler',   insuranceStatus: 'Valid',   insuranceExpiry: '2026-08-30', pucStatus: 'Valid',   pucExpiry: '2026-12-10', registeredDate: '2023-05-14' },
  { plateNumber: 'DL-4C-NE-0876', ownerName: 'Amit Verma',       vehicleType: 'Heavy Vehicle', insuranceStatus: 'Valid',   insuranceExpiry: '2026-07-20', pucStatus: 'Expired', pucExpiry: '2026-04-15', registeredDate: '2019-10-02' },
  { plateNumber: 'UP-16-AS-4321', ownerName: 'Vikas Yadav',      vehicleType: 'Car',           insuranceStatus: 'Expired', insuranceExpiry: '2026-01-10', pucStatus: 'Expired', pucExpiry: '2026-02-28', registeredDate: '2017-06-25' },
  { plateNumber: 'DL-9C-BB-9988', ownerName: 'Rahul Khanna',     vehicleType: 'Heavy Vehicle', insuranceStatus: 'Valid',   insuranceExpiry: '2027-02-22', pucStatus: 'Valid',   pucExpiry: '2026-08-05', registeredDate: '2015-09-17' },
  { plateNumber: 'MH-02-EE-3245', ownerName: 'Anjali Mehta',     vehicleType: 'Two-Wheeler',   insuranceStatus: 'Valid',   insuranceExpiry: '2026-10-30', pucStatus: 'Valid',   pucExpiry: '2027-01-14', registeredDate: '2024-01-20' },
  { plateNumber: 'DL-3C-DD-1122', ownerName: 'Kabir Malhotra',   vehicleType: 'Car',           insuranceStatus: 'Valid',   insuranceExpiry: '2027-05-01', pucStatus: 'Valid',   pucExpiry: '2026-12-05', registeredDate: '2021-12-15' },
  { plateNumber: 'HR-51-AA-4455', ownerName: 'Simran Kaur',      vehicleType: 'Two-Wheeler',   insuranceStatus: 'Expired', insuranceExpiry: '2026-02-14', pucStatus: 'Valid',   pucExpiry: '2026-08-12', registeredDate: '2022-07-10' },
  { plateNumber: 'GJ-01-XX-9801', ownerName: 'Hardik Patel',     vehicleType: 'Heavy Vehicle', insuranceStatus: 'Valid',   insuranceExpiry: '2026-11-12', pucStatus: 'Valid',   pucExpiry: '2026-10-18', registeredDate: '2020-03-30' },
  { plateNumber: 'DL-1A-ZZ-9999', ownerName: 'Rajesh Kumar',     vehicleType: 'Car',           insuranceStatus: 'Valid',   insuranceExpiry: '2027-06-18', pucStatus: 'Valid',   pucExpiry: '2026-12-18', registeredDate: '2025-06-18' },
  { plateNumber: 'KA-51-H-4321',  ownerName: 'Aditya Hegde',     vehicleType: 'Two-Wheeler',   insuranceStatus: 'Valid',   insuranceExpiry: '2026-09-09', pucStatus: 'Expired', pucExpiry: '2026-05-20', registeredDate: '2019-11-22' },
  { plateNumber: 'MH-14-AA-1024', ownerName: 'Pooja Patil',      vehicleType: 'Car',           insuranceStatus: 'Valid',   insuranceExpiry: '2027-03-14', pucStatus: 'Valid',   pucExpiry: '2026-09-14', registeredDate: '2023-03-14' },
];

// Keep backward compat alias
export const INITIAL_VEHICLES = VEHICLES;

export const INITIAL_VIOLATIONS: Violation[] = [
  { id: 'V-2026-001', plateNumber: 'DL-1SS-1290',   ownerName: 'Neha Gupta',       vehicleType: 'Two-Wheeler',   violationType: 'No Helmet',              location: 'Connaught Place Outer Ring Road',  timestamp: '2026-06-18T12:15:00Z', status: 'Pending',   fineAmount: 1000, speed: 52,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260001' },
  { id: 'V-2026-002', plateNumber: 'MH-12-PQ-8832', ownerName: 'Rohan Deshmukh',   vehicleType: 'Two-Wheeler',   violationType: 'Triple Riding',          location: 'Sector 15 Crossroad, Noida',      timestamp: '2026-06-18T11:40:00Z', status: 'Pending',   fineAmount: 2000, speed: 48,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260002' },
  { id: 'V-2026-003', plateNumber: 'DL-4C-NE-0876', ownerName: 'Amit Verma',       vehicleType: 'Heavy Vehicle', violationType: 'Speed Limit Violation',  location: 'DND Flyway (Southbound)',         timestamp: '2026-06-18T10:30:00Z', status: 'Paid',      fineAmount: 2000, speed: 84,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260003' },
  { id: 'V-2026-004', plateNumber: 'UP-16-AS-4321', ownerName: 'Vikas Yadav',      vehicleType: 'Car',           violationType: 'Red Light Jumping',      location: 'Atta Chowk, Sector 18',          timestamp: '2026-06-18T09:15:00Z', status: 'Escalated', fineAmount: 5000, speed: 0,   officerId: 'TX-9087-POL', challanNumber: 'CHN-20260004' },
  { id: 'V-2026-005', plateNumber: 'KA-51-H-4321',  ownerName: 'Aditya Hegde',     vehicleType: 'Two-Wheeler',   violationType: 'Using Phone While Riding', location: 'Outer Ring Road, Marathahalli',  timestamp: '2026-06-18T08:50:00Z', status: 'Pending',   fineAmount: 1500, speed: 45,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260005' },
  { id: 'V-2026-006', plateNumber: 'HR-51-AA-4455', ownerName: 'Simran Kaur',      vehicleType: 'Two-Wheeler',   violationType: 'No Helmet',              location: 'MG Road Near Metro Station',     timestamp: '2026-06-17T17:45:00Z', status: 'Paid',      fineAmount: 1000, speed: 38,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260006' },
  { id: 'V-2026-007', plateNumber: 'DL-3CA-4567',   ownerName: 'Aarav Sharma',     vehicleType: 'Car',           violationType: 'Speed Limit Violation',  location: 'Barapullah Elevated Corridor',   timestamp: '2026-06-17T15:20:00Z', status: 'Paid',      fineAmount: 2000, speed: 92,  officerId: 'TX-9087-POL', challanNumber: 'CHN-20260007' },
  { id: 'V-2026-008', plateNumber: 'HR-26-CC-7009', ownerName: 'Siddharth Singh',  vehicleType: 'Car',           violationType: 'Using Phone While Riding', location: 'Cyber City Crossing, Gurugram', timestamp: '2026-06-17T11:05:00Z', status: 'Escalated', fineAmount: 1500, speed: 0,   officerId: 'TX-9087-POL', challanNumber: 'CHN-20260008' },
];

export const INITIAL_LOGS: ActivityLog[] = [
  { id: 'log-1', timestamp: '2026-06-18T12:59:10Z', message: 'STEH Helmet TX-9087 connected — all systems nominal.',                         type: 'success' },
  { id: 'log-2', timestamp: '2026-06-18T12:58:30Z', message: 'AI module license_plate_detection:v2.4.9 loaded on edge unit.',                   type: 'info'    },
  { id: 'log-3', timestamp: '2026-06-18T12:55:00Z', message: 'GPS lock acquired. Accuracy ±2m. Location: CP Outer Ring Road.',                  type: 'info'    },
  { id: 'log-4', timestamp: '2026-06-18T12:15:30Z', message: 'VIOLATION: No Helmet — DL-1SS-1290. Confidence 98.7%. Challan CHN-20260001 issued.', type: 'alert' },
  { id: 'log-5', timestamp: '2026-06-18T11:40:45Z', message: 'VIOLATION: Triple Riding — MH-12-PQ-8832. Challan CHN-20260002 issued.',          type: 'alert'   },
  { id: 'log-6', timestamp: '2026-06-18T11:20:00Z', message: 'Officer speed threshold calibrated to 60 km/h for Zone 5.',                        type: 'info'    },
  { id: 'log-7', timestamp: '2026-06-18T10:30:15Z', message: 'Speed violation: DL-4C-NE-0876 recorded at 84 km/h on DND Flyway.',               type: 'warning' },
  { id: 'log-8', timestamp: '2026-06-18T09:15:20Z', message: 'ESCALATED: UP-16-AS-4321 referred to court — repeat offender.',                   type: 'alert'   },
  { id: 'log-9', timestamp: '2026-06-18T08:00:00Z', message: 'Duty shift started — Officer TX-9087-POL logged in at Zone 5 HQ.',                 type: 'success' },
];

// Chart data
export const DAILY_TRENDS = [
  { name: '07:00', Violations: 2,  Scans: 65  },
  { name: '08:00', Violations: 8,  Scans: 210 },
  { name: '09:00', Violations: 14, Scans: 380 },
  { name: '10:00', Violations: 11, Scans: 310 },
  { name: '11:00', Violations: 9,  Scans: 280 },
  { name: '12:00', Violations: 7,  Scans: 195 },
  { name: '13:00', Violations: 5,  Scans: 138 },
];

export const VIOLATION_TYPES_AGG = [
  { name: 'No Helmet',       value: 38 },
  { name: 'Speed Violation', value: 24 },
  { name: 'Red Light Jump',  value: 18 },
  { name: 'Triple Riding',   value: 12 },
  { name: 'Phone Usage',     value: 8  },
];

export const MONTHLY_STATS = [
  { month: 'Jan', Challans: 312, Fines: 248000 },
  { month: 'Feb', Challans: 280, Fines: 215000 },
  { month: 'Mar', Challans: 395, Fines: 318000 },
  { month: 'Apr', Challans: 420, Fines: 352000 },
  { month: 'May', Challans: 378, Fines: 304000 },
  { month: 'Jun', Challans: 290, Fines: 234000 },
];

export const ZONE_STATS = [
  { zone: 'Zone 3 – Rohini',        challans: 524, trend: 8.2  },
  { zone: 'Zone 5 – Connaught Pl.', challans: 481, trend: 4.5  },
  { zone: 'Zone 7 – Noida Link',    challans: 412, trend: -2.1 },
  { zone: 'Zone 2 – Dwarka',        challans: 368, trend: 12.4 },
  { zone: 'Zone 9 – Gurugram',      challans: 304, trend: -5.3 },
];

export const VIOLATION_TYPES = [
  { type: 'No Helmet',               baseFine: 1000 },
  { type: 'Speed Limit Violation',   baseFine: 2000 },
  { type: 'Red Light Jumping',       baseFine: 5000 },
  { type: 'Triple Riding',           baseFine: 2000 },
  { type: 'Using Phone While Riding',baseFine: 1500 },
  { type: 'Driving Without Licence', baseFine: 5000 },
  { type: 'Improper Parking',        baseFine: 500  },
  { type: 'No Seatbelt',             baseFine: 1000 },
  { type: 'Expired Insurance',       baseFine: 2000 },
  { type: 'Expired PUC',             baseFine: 10000},
];
