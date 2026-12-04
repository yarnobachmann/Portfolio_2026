import { getPayload } from '../payload'

export type CMSExperience = {
  id: string | number
  role: string
  company: string
  period: string
  description?: string
  type?: 'work' | 'education' | 'freelance'
  order?: number
}

export const FALLBACK_EXPERIENCE: CMSExperience[] = [
  {
    id: 'exp-webba',
    role: 'Security & Infrastructure Intern',
    company: 'Webba',
    period: 'Feb 2026 - Jul 2026',
    type: 'work',
    description: 'Designed and implemented an ISO 27001 compliant development environment inside Proxmox, enabling the team to build and test client websites securely in isolated workspaces.',
    order: 0,
  },
  {
    id: 'exp-nhl',
    role: 'BSc Informatica (Propedeuse achieved)',
    company: 'NHL Stenden, Emmen',
    period: '2023 - Present',
    type: 'education',
    description: 'IT Bachelor focused on software engineering, security, web architecture and collaborative development.',
    order: 1,
  },
  {
    id: 'exp-studio',
    role: 'Developer & Photographer (Founder)',
    company: 'Yarno Bachmann (formerly MerPho), Emmen',
    period: '2018 - Present',
    type: 'freelance',
    description: 'Running an independent studio combining full-stack web development, UI design and landscape, portrait, macro and wildlife photography.',
    order: 2,
  },
  {
    id: 'exp-ziggo',
    role: 'Technical Customer Support',
    company: 'Ziggo, Emmen',
    period: '2023 - 2024',
    type: 'work',
    description: 'Technical department specialist resolving connectivity, networking and hardware issues for customers.',
    order: 3,
  },
  {
    id: 'exp-docent',
    role: 'IT Teaching Intern (SQL & PHP)',
    company: 'Drenthe College, Emmen',
    period: '2020 - 2022',
    type: 'work',
    description: 'Taught and mentored IT students in SQL and PHP, and led internship preparation sessions.',
    order: 4,
  },
  {
    id: 'exp-dhevak',
    role: 'AR & Laravel Developer Intern',
    company: 'Dhévak, Emmen',
    period: '2017 - 2019',
    type: 'work',
    description: 'Built a mobile AR application in Unity, C#, Android and ARCore within SCRUM, plus Laravel (PHP) web apps with SQL, Blade, APIs, routing and MVC.',
    order: 5,
  },
  {
    id: 'exp-mbo',
    role: 'MBO Niveau 4 Application Developer (Diploma)',
    company: 'Drenthe College, Emmen',
    period: '2016 - 2019',
    type: 'education',
    description: 'Graduated in Application Development after foundational Network Administration training (2015 - 2016).',
    order: 6,
  },
]

export async function getExperience(): Promise<CMSExperience[]> {
  try {
    const payload = await getPayload()
    const res = await payload.find({
      collection: 'experience',
      sort: 'order',
      limit: 20,
    })
    if (res.docs && res.docs.length > 0) {
      return res.docs as unknown as CMSExperience[]
    }
    return FALLBACK_EXPERIENCE
  } catch {
    return FALLBACK_EXPERIENCE
  }
}
