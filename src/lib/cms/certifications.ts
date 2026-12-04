import { getPayload } from '../payload'

export type CMSCertification = {
  id: string | number
  title: string
  issuer: string
  date: string
  code?: string
  verifyUrl?: string
  previewUrl?: string
  file?: { url?: string } | number | null
  category?: 'Security' | 'Development' | 'Marketing' | 'Other'
  order?: number
}

export const FALLBACK_CERTIFICATIONS: CMSCertification[] = [
  {
    id: 'cert-1',
    title: 'Security Specialist',
    previewUrl: '/certificates/security-specialist.webp',
    issuer: 'Certified Secure',
    date: 'Jan 2025',
    code: 'CSC-20250123-8359',
    verifyUrl: 'https://www.certifiedsecure.com/profile/CS-07072494812',
    category: 'Security',
    order: 0,
  },
  {
    id: 'cert-2',
    title: 'Essential Specialties',
    previewUrl: '/certificates/essential-specialties.webp',
    issuer: 'Certified Secure',
    date: 'Jan 2025',
    code: 'CSC-20250123-1707',
    verifyUrl: 'https://www.certifiedsecure.com/profile/CS-07072494812',
    category: 'Security',
    order: 1,
  },
  {
    id: 'cert-3',
    title: 'Essential Security',
    previewUrl: '/certificates/essential-security.webp',
    issuer: 'Certified Secure',
    date: 'Jul 2024',
    code: 'CSC-20240708-3659',
    verifyUrl: 'https://www.certifiedsecure.com/profile/CS-07072494812',
    category: 'Security',
    order: 2,
  },
  {
    id: 'cert-4',
    title: 'Safe Internet Plus',
    previewUrl: '/certificates/safe-internet-plus.webp',
    issuer: 'Certified Secure',
    date: 'Jul 2024',
    code: 'CSC-20240707-9939',
    verifyUrl: 'https://www.certifiedsecure.com/profile/CS-07072494812',
    category: 'Security',
    order: 3,
  },
  {
    id: 'cert-5',
    title: 'Safe Internet',
    previewUrl: '/certificates/safe-internet.webp',
    issuer: 'Certified Secure',
    date: 'Jul 2024',
    code: 'CSC-20240707-7424',
    verifyUrl: 'https://www.certifiedsecure.com/profile/CS-07072494812',
    category: 'Security',
    order: 4,
  },
  {
    id: 'cert-6',
    title: 'Unreal Engine 5 C++ Developer',
    previewUrl: '/certificates/unreal-engine-5-cpp.webp',
    issuer: 'Udemy (29.5 hrs)',
    date: 'Dec 2022',
    code: 'UC-bcc2f926',
    verifyUrl: 'https://ude.my/UC-bcc2f926-8af4-4720-9fe8-e255c623a880',
    category: 'Development',
    order: 5,
  },
  {
    id: 'cert-7',
    title: 'Online Digital Marketing',
    previewUrl: '/certificates/online-marketing.webp',
    issuer: 'Google · De Digitale Werkplaats',
    date: 'Jan 2017',
    category: 'Marketing',
    order: 6,
  },
]

export async function getCertifications(): Promise<CMSCertification[]> {
  try {
    const payload = await getPayload()
    const res = await payload.find({
      collection: 'certifications' as never,
      sort: 'order',
      limit: 30,
    })
    if (res.docs && res.docs.length > 0) {
      return res.docs as unknown as CMSCertification[]
    }
    return FALLBACK_CERTIFICATIONS
  } catch {
    return FALLBACK_CERTIFICATIONS
  }
}
