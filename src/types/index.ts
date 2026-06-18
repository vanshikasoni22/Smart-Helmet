export interface Vehicle {
  plateNumber: string;
  ownerName: string;
  vehicleType: string;
  insuranceStatus: 'Valid' | 'Expired';
  insuranceExpiry: string;
  pucStatus: 'Valid' | 'Expired';
  pucExpiry: string;
  registeredDate: string;
}

export interface Violation {
  id: string;
  plateNumber: string;
  ownerName: string;
  vehicleType?: string;
  violationType: string;
  location: string;
  timestamp: string;
  status: 'Pending' | 'Paid' | 'Escalated';
  fineAmount: number;
  speed?: number;
  officerId?: string;
  challanNumber?: string;
  notes?: string;
}

export interface OfficerProfile {
  name: string;
  badgeNumber: string;
  department: string;
  rank: string;
  avatarUrl?: string;
  regionCode: string;
  dutyStartedAt: string;
  helmetConnected: boolean;
  batteryLevel: number;
  gpsCoordinates: { lat: number; lng: number };
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'success';
}
