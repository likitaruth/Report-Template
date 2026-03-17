import type { ReportData } from './types'

export const STORAGE_KEY = 'medics.report.v1'

export const DEFAULT_REPORT: ReportData = {
  logoDataUrl: '',
  hospitalName: 'ELVACHI SPECIALIST HOSPITAL',
  hospitalAddressLine1:
    '359 Medical Avenue, Rasheed Adenusi Way, Gwarinpa, Nigeria',
  hospitalAddressLine2: 'Email: info@elvachienthospital.com | Tel: +234 806 695 9425',
  patientId: '0187',
  date: '2025-11-10',
  patientName: 'UNALUE CHUKWUNONSO',
  gender: 'M',
  diagnosis:
    'The patient presented with fever, generalized body hotness, abdominal pain, headache, and body pain persisting for the past three days.',
  diagnosisExtra:
    'Laboratory investigations revealed a positive malaria rapid test and positive Widal test. A diagnosis of malaria with possible typhoid co-infection was made.',
  recommendation:
    'The patient was commenced on artemisinin-based combination therapy (Coartem 80/480 mg, twice daily for 7 days) along with appropriate antibiotic therapy.\n\nWe kindly request support at this time.',
  restDuration: '7 days',
  doctorName: 'Dr. Odiba',
  signatureDataUrl: '',
  watermarkEnabled: true,
}

