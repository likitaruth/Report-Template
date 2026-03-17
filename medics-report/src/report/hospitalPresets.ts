export type HospitalPreset = {
  id: string
  label: string
  hospitalName: string
  hospitalAddressLine1: string
  hospitalAddressLine2: string
  logoUrl: string
  source?: string
}

function assetUrl(relativePathFromThisFile: string) {
  return new URL(relativePathFromThisFile, import.meta.url).toString()
}

export const HOSPITAL_PRESETS: HospitalPreset[] = [
  {
    id: 'fmc-abuja',
    label: 'Federal Medical Centre, Abuja',
    hospitalName: 'FEDERAL MEDICAL CENTRE, ABUJA',
    hospitalAddressLine1:
      'Plot 96 Research & Institute District, Besides EFCC Headquarters, Abuja, Nigeria',
    hospitalAddressLine2: 'Email: info@fmcabuja.gov.ng | Tel: +234 702 570 0037',
    logoUrl: assetUrl('../assets/logos/federal medical center.jpeg'),
    source: 'https://fmcabuja.gov.ng/contact-us/',
  },
  {
    id: 'national-hospital-abuja',
    label: 'National Hospital Abuja',
    hospitalName: 'NATIONAL HOSPITAL ABUJA',
    hospitalAddressLine1:
      'Plot 132 Central Business District (Phase II), PMB 425, Garki, Abuja, F.C.T. Nigeria',
    hospitalAddressLine2:
      'Email: contact@nationalhospital.gov.ng | Tel: +234 809 752 0012',
    logoUrl: assetUrl('../assets/logos/national-hospital.jpeg'),
    source: 'https://nationalhospital.gov.ng/contact/',
  },
  {
    id: 'queens-specialist',
    label: "Queens Specialist Hospital (Lagos)",
    hospitalName: 'QUEENS SPECIALIST HOSPITAL',
    hospitalAddressLine1: '3 CMD Road, Magodo / Ikosi Ketu, Lagos, Nigeria',
    hospitalAddressLine2: 'Tel: +234 1 342 6571',
    logoUrl: assetUrl('../assets/logos/queens-specialist.jpeg'),
  },
  {
    id: 'mayfield-specialist',
    label: 'Mayfield Specialist Hospital',
    hospitalName: 'MAYFIELD SPECIALIST HOSPITAL',
    hospitalAddressLine1: 'Address: (edit this)',
    hospitalAddressLine2: 'Email / Tel: (edit this)',
    logoUrl: assetUrl('../assets/logos/mayfield-specialist.png'),
  },
]

