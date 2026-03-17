export type Gender = 'M' | 'F' | 'Other'

export type ReportData = {
  logoDataUrl: string
  hospitalName: string
  hospitalAddressLine1: string
  hospitalAddressLine2: string
  patientId: string
  date: string
  patientName: string
  gender: Gender
  diagnosis: string
  diagnosisExtra: string
  recommendation: string
  restDuration: string
  doctorName: string
  signatureDataUrl: string
  watermarkEnabled: boolean
}

