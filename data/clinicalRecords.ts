
import { ClinicalRecord } from '../types/clinicalRecord';

export const clinicalRecords: ClinicalRecord[] = [
  {
    recordId: 'CR-001',
    patientId: 'OT-001',
    recordType: 'Diagnosis',
    title: 'Histopathology Report',
    recordDate: '05 Dec 2026',
    details: 'Invasive ductal carcinoma',
    status: 'Available',
  },
  {
    recordId: 'CR-002',
    patientId: 'OT-001',
    recordType: 'Laboratory',
    title: 'Complete Blood Count',
    recordDate: '08 Dec 2026',
    details: 'Routine blood investigation',
    status: 'Available',
  },
  {
    recordId: 'CR-003',
    patientId: 'OT-001',
    recordType: 'Treatment',
    title: 'Chemotherapy Record',
    recordDate: '10 Dec 2026',
    details: 'Treatment session recorded',
    status: 'Available',
  },
  {
    recordId: 'CR-004',
    patientId: 'OT-002',
    recordType: 'Diagnosis',
    title: 'Biopsy Report',
    recordDate: '06 Dec 2026',
    details: 'Breast tissue examination',
    status: 'Available',
  },
];
