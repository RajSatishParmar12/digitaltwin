
export type ClinicalRecord = {
  recordId: string;       // Primary Key
  patientId: string;      // Foreign Key
  recordType: string;
  title: string;
  recordDate: string;
  details: string;
  status: string;
};
