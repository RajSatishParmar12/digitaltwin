
import { Patient } from '../types/patient';

export const patients: Patient[] = [
  {
    patientId: 'OT-001',
    name: 'Ananya Sharma',
    age: 52,
    sex: 'Female',
    cancer: 'Breast cancer',
    stage: 'Stage II',
    er: 'Positive',
    pr: 'Positive',
    her2: 'Negative',
    status: 'Follow-up',
    updated: '12 Dec 2026',
  },
  {
    patientId: 'OT-002',
    name: 'Meera Patel',
    age: 46,
    sex: 'Female',
    cancer: 'Breast cancer',
    stage: 'Stage I',
    er: 'Positive',
    pr: 'Negative',
    her2: 'Negative',
    status: 'Active treatment',
    updated: '10 Dec 2026',
  },
];
