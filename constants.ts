
import { CrimeType, CrimeStatus, CrimeRecord } from './types';

export const CITIES = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'];

export const OFFICERS = [
  'Det. James Miller', 'Sgt. Sarah Williams', 'Insp. Robert Chen', 
  'Det. Maria Garcia', 'Off. Kevin Smith', 'Sgt. Linda Johnson'
];

export const MOCK_DATA: CrimeRecord[] = Array.from({ length: 120 }, (_, i) => {
  const date = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
  const type = Object.values(CrimeType)[Math.floor(Math.random() * Object.values(CrimeType).length)];
  const status = Math.random() > 0.4 ? CrimeStatus.RESOLVED : Math.random() > 0.5 ? CrimeStatus.PENDING : CrimeStatus.INVESTIGATION;
  const city = CITIES[Math.floor(Math.random() * CITIES.length)];
  
  return {
    id: `CR-2024-${(i + 1).toString().padStart(4, '0')}`,
    type,
    location: `${Math.floor(Math.random() * 900) + 100} Main St`,
    city,
    date: date.toISOString().split('T')[0],
    status,
    officer: OFFICERS[Math.floor(Math.random() * OFFICERS.length)],
    arrests: status === CrimeStatus.RESOLVED ? Math.floor(Math.random() * 3) + 1 : 0,
    description: `Investigation into reported ${type.toLowerCase()} in ${city}.`
  };
}).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
