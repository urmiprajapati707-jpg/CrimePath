
export enum CrimeStatus {
  PENDING = 'Pending',
  RESOLVED = 'Resolved',
  INVESTIGATION = 'Under Investigation'
}

export enum CrimeType {
  THEFT = 'Theft',
  CYBERCRIME = 'Cybercrime',
  ASSAULT = 'Assault',
  FRAUD = 'Fraud',
  MURDER = 'Murder',
  BURGLARY = 'Burglary',
  NARCOTICS = 'Narcotics'
}

export interface CrimeRecord {
  id: string;
  type: CrimeType;
  location: string;
  city: string;
  date: string;
  status: CrimeStatus;
  officer: string;
  arrests: number;
  description: string;
}

export interface DashboardStats {
  totalReported: number;
  totalResolved: number;
  totalPending: number;
  totalArrests: number;
}

export interface ChartData {
  name: string;
  value: number;
}
