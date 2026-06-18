export interface VehicleRecord {
  plateNumber: string;
  ownerName: string;
  vehicleModel: string;
  insuranceStatus: 'Valid' | 'Expired';
  pucStatus: 'Valid' | 'Expired';
}

export const vehicleDatabase: VehicleRecord[] = [
  {
    plateNumber: 'MP09AB1234',
    ownerName: 'Rajesh Sharma',
    vehicleModel: 'Honda Activa 125',
    insuranceStatus: 'Expired',
    pucStatus: 'Expired',
  },
  {
    plateNumber: 'RJ14CD5678',
    ownerName: 'Amit Verma',
    vehicleModel: 'Hyundai Creta',
    insuranceStatus: 'Valid',
    pucStatus: 'Valid',
  },
  {
    plateNumber: 'MP14XY9087',
    ownerName: 'Priya Singh',
    vehicleModel: 'TVS Jupiter',
    insuranceStatus: 'Valid',
    pucStatus: 'Expired',
  },
];
