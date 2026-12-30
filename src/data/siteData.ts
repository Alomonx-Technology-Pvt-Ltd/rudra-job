import type {
  FaqItem,
  GalleryItem,
  IndustryItem,
  LegalDoc,
  LegalDocKey,
  MarqueeCardItem,
  NavLinkItem,
  PillarItem,
  ProcessStepItem,
  ServiceItem,
} from '../types/site'

export const COMPANY_INFO = {
  brandFirst: 'Rudra',
  brandSecond: 'Jobss',
  subtitle: 'OPC Private Limited',
  legalUnitLine: 'A unit of Rudra Regular Job Services OPC Pvt. Ltd.',
  coEntity: 'Rudra Jobss & Geogravity Services Pvt. Ltd.',
  registeredUnits:
    'Rudra Jobss (A unit of Rudra Regular Job Services OPC Pvt. Ltd.) & Geogravity Services Pvt. Ltd.',
  contactPerson: 'Ravi Sir',
  phoneDisplay: '9835604441',
  phoneHref: 'tel:+919835604441',
  whatsappNumber: '919835604441',
  email: 'hr.rudrajobss@gmail.com',
  officeHours: '12:00 PM to 4:00 PM',
  officeHoursShort: '12:00 PM – 4:00 PM',
  pinCode: '800023',
  address:
    'Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin Code – 800023',
  addressShort:
    'Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin – 800023',
  footerTagline:
    'RUDRA JOBSS OPC PRIVATE LIMITED — Your Trusted Partner for Manpower, Recruitment & Workforce Management Solutions.',
  copyright: 'Copyright © 2026 Rudra Jobss OPC Pvt. Ltd. All Rights Reserved.',
} as const

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About Us', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

export const HERO_MARQUEE_ITEMS: MarqueeCardItem[] = [
  {
    id: 'corporate',
    image: '/assets/hero-corporate.jpg',
    alt: 'Modern corporate office team collaborating on laptops',
    caption: 'Corporate & IT',
  },
  {
    id: 'industrial',
    image: '/assets/hero-industrial.jpg',
    alt: 'Skilled Indian manufacturing worker in a modern production facility',
    caption: 'Manufacturing',
  },
  {
    id: 'logistics',
    image: '/assets/hero-logistics.jpg',
    alt: 'Warehouse staff coordinating inventory along storage racks',
    caption: 'Logistics',
  },
  {
    id: 'hospitality',
    image: '/assets/hero-hospitality.jpg',
    alt: 'Welcoming hotel reception staff at a hospitality front desk',
    caption: 'Hospitality',
  },
  {
    id: 'warehousing',
    image: '/assets/hero-infrastructure.jpg',
    alt: 'Industrial facility aisle with forklift operator managing cargo',
    caption: 'Warehousing',
  },
  {
    id: 'healthcare',
    image: '/assets/hero-healthcare.jpg',
    alt: 'Healthcare professional reviewing patient charts in a hospital corridor',
    caption: 'Healthcare',
  },
]

export const VALUE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Right Talent, Right Opportunity',
    description: 'Sourcing suitable candidates based on business requirements.',
  },
  {
    index: '02',
    title: 'Flexible Staffing',
    description: 'Permanent, temporary and contractual workforce options.',
  },
  {
    index: '03',
    title: 'Simplified Payroll',
    description: 'Support for salary processing and payroll administration.',
  },
  {
    index: '04',
    title: 'Reliable Support',
    description: 'Workforce coordination and assistance based on agreed service scope.',
  },
]

export const SERVICES: ServiceItem[] = [
  {
    slug: 'manpower-supply',
    number: '01',
    title: 'Manpower Supply',
    description:
      'Providing skilled, semi-skilled and unskilled workforce according to business requirements.',
    panelTitle: 'Workforce Categories',
    panelDescription:
      'Aligned deployment across technical, operational, and general support functions.',
    tags: ['Skilled', 'Semi-Skilled', 'Unskilled'],
    icon: 'users',
    heroImage: '/assets/hero-industrial.jpg',
    heroImageAlt: 'Skilled Indian manufacturing worker in a modern production facility',
    overview:
      'Rudra Jobss OPC Pvt. Ltd. supplies dependable skilled, semi-skilled, and unskilled manpower tailored to your business requirements. Whether you need technical personnel, floor operators, warehouse hands, or general support staff, we help you align the right workforce to keep daily operations moving smoothly.',
    inclusions: [
      {
        title: 'Skilled Workforce',
        detail: 'Trained personnel aligned with specialized operational, technical, and supervisory duties.',
      },
      {
        title: 'Semi-Skilled Workforce',
        detail: 'Hands-on operational staff supporting production lines, dispatch, retail, and site tasks.',
      },
      {
        title: 'Unskilled Workforce',
        detail: 'Dependable general helpers and support manpower for day-to-day business requirements.',
      },
      {
        title: 'Requirement-Based Deployment',
        detail: 'Headcount and workforce profiles matched to your agreed scope, shift needs, and location.',
      },
    ],
    idealFor: [
      'Manufacturing & Industrial',
      'Logistics & Warehousing',
      'Construction & Infrastructure',
      'Retail & E-commerce',
      'Hotels & Hospitality',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Share Workforce Brief',
        detail: 'Outline required skill category, team size, work location, and reporting schedule.',
      },
      {
        step: '02',
        title: 'Candidate Alignment',
        detail: 'We identify suitable personnel matching your specified business requirements.',
      },
      {
        step: '03',
        title: 'Deployment & Coordination',
        detail: 'Coordinated joining and ongoing workforce support based on agreed service scope.',
      },
    ],
  },
  {
    slug: 'recruitment-and-placement',
    number: '02',
    title: 'Recruitment & Placement',
    description:
      'Candidate sourcing, screening, interview coordination and hiring support for suitable roles.',
    panelTitle: 'Hiring Support',
    panelDescription:
      'Structured candidate shortlisting so your team interviews only relevant applicants.',
    tags: ['Sourcing', 'Screening', 'Interviews'],
    icon: 'search',
    heroImage: '/assets/process-screening.jpg',
    heroImageAlt: 'Recruiter interviewing a job candidate across an office desk',
    overview:
      'Finding suitable talent takes focused time and coordination. Our Recruitment & Placement service supports organizations end-to-end — from candidate sourcing and initial screening to interview scheduling and hiring coordination — so your managers can focus on final selection and core operations.',
    inclusions: [
      {
        title: 'Candidate Sourcing',
        detail: 'Targeted sourcing of applicants aligned to your role description and experience criteria.',
      },
      {
        title: 'Profile Screening',
        detail: 'Initial review of candidate profiles to filter applicants who match your requirements.',
      },
      {
        title: 'Interview Coordination',
        detail: 'Scheduling and follow-ups between your hiring team and shortlisted candidates.',
      },
      {
        title: 'Placement Support',
        detail: 'Coordinated offer follow-through and joining communication for selected candidates.',
      },
    ],
    idealFor: [
      'Corporate & IT Companies',
      'Retail & E-commerce',
      'Healthcare & Hospitals',
      'Educational Institutions',
      'Manufacturing & Industrial',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Role Definition',
        detail: 'Understand your open positions, qualifications, role responsibilities, and timeline.',
      },
      {
        step: '02',
        title: 'Shortlist & Screen',
        detail: 'Present screened candidates aligned to the job scope for faster review.',
      },
      {
        step: '03',
        title: 'Interviews & Onboarding',
        detail: 'Coordinate interview slots and assist smoothly until candidate joining.',
      },
    ],
  },
  {
    slug: 'payroll-management',
    number: '03',
    title: 'Payroll Management',
    description: 'Salary processing, payslip preparation and payroll administration.',
    panelTitle: 'Payroll Administration',
    panelDescription:
      'Consistent monthly disbursement support with clear payslips and records.',
    tags: ['Salaries', 'Payslips', 'Admin'],
    icon: 'payroll',
    heroImage: '/assets/hero-corporate.jpg',
    heroImageAlt: 'Corporate team handling office administration on laptops',
    overview:
      'Managing recurring salaries and payroll documentation can pull valuable attention away from business growth. Our Payroll Management service simplifies monthly salary processing, payslip preparation, and routine payroll administration in line with your agreed service scope.',
    inclusions: [
      {
        title: 'Salary Processing',
        detail: 'Organized calculation and processing support for recurring workforce payroll cycles.',
      },
      {
        title: 'Payslip Preparation',
        detail: 'Clear, structured payslip generation for covered employees each pay period.',
      },
      {
        title: 'Payroll Administration',
        detail: 'Day-to-day coordination of attendance inputs, payout schedules, and adjustments.',
      },
      {
        title: 'Structured Records',
        detail: 'Clean documentation maintained to support internal review and payroll clarity.',
      },
    ],
    idealFor: [
      'Corporate & IT Companies',
      'Manufacturing & Industrial',
      'Retail & E-commerce',
      'Healthcare & Hospitals',
      'Educational Institutions',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Payroll Setup',
        detail: 'Align employee roster, salary structure, and monthly cut-off schedule.',
      },
      {
        step: '02',
        title: 'Processing & Review',
        detail: 'Compile attendance inputs and prepare accurate salary sheets and payslips.',
      },
      {
        step: '03',
        title: 'Monthly Support',
        detail: 'Ongoing administration and prompt coordination for payroll queries.',
      },
    ],
  },
  {
    slug: 'staff-management',
    number: '04',
    title: 'Staff Management',
    description:
      'Employee records, attendance coordination, leave administration and workforce support.',
    panelTitle: 'Employee Coordination',
    panelDescription:
      'Organized documentation, attendance tracking, and day-to-day HR assistance.',
    tags: ['Records', 'Attendance', 'Leave Admin'],
    icon: 'calendar',
    heroImage: '/assets/process-requirement.jpg',
    heroImageAlt: 'Professionals reviewing staff records and documents at an office desk',
    overview:
      'Reliable workforce operations depend on well-maintained records and steady coordination. Our Staff Management service handles employee documentation, attendance coordination, leave administration, and practical workforce support so your internal teams stay organized.',
    inclusions: [
      {
        title: 'Employee Records',
        detail: 'Organized maintenance of joining details and routine workforce documentation.',
      },
      {
        title: 'Attendance Coordination',
        detail: 'Regular tracking and consolidation of attendance inputs across teams and shifts.',
      },
      {
        title: 'Leave Administration',
        detail: 'Structured recording and coordination of employee leave requests and balances.',
      },
      {
        title: 'Workforce Support',
        detail: 'Dependable point-of-contact assistance for day-to-day staff coordination.',
      },
    ],
    idealFor: [
      'Corporate & IT Companies',
      'Educational Institutions',
      'Healthcare & Hospitals',
      'Hotels & Hospitality',
      'Retail & E-commerce',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Roster Alignment',
        detail: 'Review staff count, department structure, and tracking requirements.',
      },
      {
        step: '02',
        title: 'Routine Coordination',
        detail: 'Maintain ongoing records, attendance logs, and leave updates cleanly.',
      },
      {
        step: '03',
        title: 'Ongoing Assistance',
        detail: 'Coordinate workforce needs smoothly based on your agreed scope.',
      },
    ],
  },
  {
    slug: 'contract-staffing',
    number: '05',
    title: 'Contract Staffing',
    description:
      'Temporary and contractual workforce solutions for project-based and ongoing requirements.',
    panelTitle: 'Agile Workforce',
    panelDescription:
      'Flexible staffing arrangements that scale cleanly with project timelines.',
    tags: ['Temporary', 'Project-Based', 'Ongoing'],
    icon: 'briefcase',
    heroImage: '/assets/hero-logistics.jpg',
    heroImageAlt: 'Warehouse staff coordinating inventory along orange storage racks',
    overview:
      'Workforce demand often shifts across project milestones, seasonal surges, or ongoing operational contracts. Our Contract Staffing service provides flexible temporary and contractual staffing options so businesses can scale teams responsibly without unnecessary friction.',
    inclusions: [
      {
        title: 'Temporary Staffing',
        detail: 'Short-term workforce support for seasonal demand, events, or immediate gaps.',
      },
      {
        title: 'Project-Based Teams',
        detail: 'Contractual staffing aligned to defined project phases, sites, and deliverables.',
      },
      {
        title: 'Ongoing Contractual Support',
        detail: 'Longer-term contractual personnel integrated into regular business operations.',
      },
      {
        title: 'Flexible Scaling',
        detail: 'Adapt staffing capacity up or down through agreed contractual arrangements.',
      },
    ],
    idealFor: [
      'Construction & Infrastructure',
      'Logistics & Warehousing',
      'Manufacturing & Industrial',
      'Retail & E-commerce',
      'Corporate & IT Companies',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Define Project Scope',
        detail: 'Clarify duration, role mix, shift timings, and contractual requirements.',
      },
      {
        step: '02',
        title: 'Match & Deploy',
        detail: 'Source and coordinate suitable contractual staff for your timeline.',
      },
      {
        step: '03',
        title: 'Support & Renew',
        detail: 'Coordinate attendance, administration, and extensions as needs evolve.',
      },
    ],
  },
  {
    slug: 'facility-management',
    number: '06',
    title: 'Facility Management',
    description:
      'Housekeeping and operational support staff for offices and business facilities.',
    panelTitle: 'Facility Support',
    panelDescription:
      'Dependable on-site support personnel keeping commercial spaces running smoothly.',
    tags: ['Housekeeping', 'Support Staff', 'Operations'],
    icon: 'building',
    heroImage: '/assets/hero-hospitality.jpg',
    heroImageAlt: 'Welcoming front-desk and facility support staff in a modern lobby',
    overview:
      'A clean, well-supported workplace helps every team and visitor feel welcome. Our Facility Management service supplies trained housekeeping and operational support staff for corporate offices, commercial buildings, institutions, and hospitality environments.',
    inclusions: [
      {
        title: 'Housekeeping Staff',
        detail: 'Dedicated personnel maintaining cleanliness and orderly upkeep of workspaces.',
      },
      {
        title: 'Operational Support Staff',
        detail: 'On-site utility and facility helpers assisting daily office and building routines.',
      },
      {
        title: 'Commercial & Office Spaces',
        detail: 'Staffing suited for offices, lobbies, clinics, campuses, and shared business facilities.',
      },
      {
        title: 'Shift-Aligned Coverage',
        detail: 'Staff scheduling coordinated around your operating hours and agreed service scope.',
      },
    ],
    idealFor: [
      'Hotels & Hospitality',
      'Healthcare & Hospitals',
      'Corporate & IT Companies',
      'Educational Institutions',
      'Retail & E-commerce',
    ],
    processNotes: [
      {
        step: '01',
        title: 'Facility Walkthrough Brief',
        detail: 'Understand premises size, service areas, and preferred duty timings.',
      },
      {
        step: '02',
        title: 'Staff Assignment',
        detail: 'Assign suitable housekeeping and operational support personnel.',
      },
      {
        step: '03',
        title: 'Ongoing Coordination',
        detail: 'Maintain steady attendance and operational support within agreed scope.',
      },
    ],
  },
]

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined
  return SERVICES.find((s) => s.slug === slug)
}

export const SERVICE_OPTIONS: string[] = [
  ...SERVICES.map((s) => s.title),
  'General Workforce Enquiry',
]

export const INDUSTRIES: IndustryItem[] = [
  {
    code: '01',
    title: 'Manufacturing & Industrial',
    description: 'Skilled, semi-skilled, and floor operational teams.',
    icon: 'factory',
  },
  {
    code: '02',
    title: 'Corporate & IT Companies',
    description: 'Office staffing, recruitment, and payroll support.',
    icon: 'laptop',
  },
  {
    code: '03',
    title: 'Retail & E-commerce',
    description: 'Store associates, fulfillment, and backend teams.',
    icon: 'retail',
  },
  {
    code: '04',
    title: 'Hotels & Hospitality',
    description: 'Guest-facing, housekeeping, and support personnel.',
    icon: 'hospitality',
  },
  {
    code: '05',
    title: 'Healthcare & Hospitals',
    description: 'Administrative, front-desk, and facility staff.',
    icon: 'healthcare',
  },
  {
    code: '06',
    title: 'Construction & Infrastructure',
    description: 'Project-based manpower and site support crews.',
    icon: 'construction',
  },
  {
    code: '07',
    title: 'Logistics & Warehousing',
    description: 'Dispatch, inventory, and warehouse workforce.',
    icon: 'logistics',
  },
  {
    code: '08',
    title: 'Educational Institutions',
    description: 'Campus operations, housekeeping, and admin staff.',
    icon: 'education',
  },
]

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: 1,
    title: 'Share Requirement',
    description:
      'Submit your role details, workforce type, and hiring timeline so we can align the right staffing option for your business.',
    image: '/assets/process-requirement.jpg',
    alt: 'Business professionals reviewing workforce documents together at an office desk',
  },
  {
    step: 2,
    title: 'Screen & Coordinate',
    description:
      'We source and screen suitable candidates and coordinate interviews based on your specified job scope and preferences.',
    image: '/assets/process-screening.jpg',
    alt: 'Recruiter interviewing a job candidate across an office desk',
  },
  {
    step: 3,
    title: 'Deploy & Support',
    description:
      'Structured onboarding followed by attendance coordination, payroll administration, and ongoing workforce support.',
    image: '/assets/process-deployment.jpg',
    alt: 'Manager welcoming a newly selected candidate with a handshake in an office',
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '102-services',
    image: '/assets/gallery-102-services.jpg',
    alt: 'Placed candidates in 102 services standing together at the Rudra Jobss office',
    tag: 'Placement',
    title: 'Placed Candidates in 102 Services',
    subtitle: 'Rudra Jobss successful candidate placement',
  },
  {
    id: 'satyam-shivam-sundaram',
    image: '/assets/gallery-college-placement.jpg',
    alt: 'Students and recruiters at Mega Placement drive hosted by Satyam Shivam Sundaram Group of Institutions in association with Anudip Foundation',
    tag: 'College Placement',
    title: 'College Placement — Satyam Shivam Sundaram',
    subtitle: 'Mega Placement in association with Anudip Foundation',
    objectPosition: 'center 72%',
  },
  {
    id: 'anudip-mega-job-fair',
    image: '/assets/gallery-mega-job-fair.jpg',
    alt: 'Rudra Jobss team participating at the Mega Job Fair organised by Anudip Foundation in Patna',
    tag: 'Mega Job Fair',
    title: 'Mega Job Fair — Anudip Foundation',
    subtitle: 'Rudra Jobss participation at Mega Job Drive, Patna',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does RUDRA JOBSS OPC PRIVATE LIMITED provide?',
    answer:
      'We provide manpower supply, recruitment, staffing, and workforce management solutions.',
  },
  {
    question: 'Do you provide manpower for businesses?',
    answer:
      'Yes, we provide skilled, semi-skilled, and unskilled manpower as per business requirements.',
  },
  {
    question: 'Can you help companies with bulk hiring?',
    answer: 'Yes, we support bulk recruitment for various industries and business sectors.',
  },
  {
    question: 'Do you provide permanent and temporary staffing?',
    answer: 'Yes, we offer permanent, temporary, and contractual staffing solutions.',
  },
  {
    question: 'How can a company hire through RUDRA JOBSS?',
    answer: 'Companies can contact us with their hiring requirements to get suitable candidates.',
  },
  {
    question: 'Do you help candidates find jobs?',
    answer:
      'Yes, we connect job seekers with suitable employment opportunities based on their skills and experience.',
  },
  {
    question: 'Which industries do you serve?',
    answer:
      'We serve multiple industries, including IT, education, retail, manufacturing, hospitality, and more.',
  },
  {
    question: 'Can you provide manpower for short-term projects?',
    answer:
      'Yes, we offer flexible workforce solutions for short-term and project-based requirements.',
  },
  {
    question: 'How do you select suitable candidates?',
    answer:
      'We screen candidates based on qualifications, skills, experience, and job requirements.',
  },
  {
    question: 'How can I contact RUDRA JOBSS for recruitment or manpower services?',
    answer:
      "You can contact our team through our website's contact form, phone, or email for assistance.",
  },
]

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'Rudra Jobss (A unit of Rudra Regular Job Services OPC Pvt. Ltd.) respects your privacy. This website is an informational website designed to help employers connect with our team.',
    bullets: [
      'Information entered in the Employer Enquiry Form stays in your browser and is not stored on any external database by this webpage.',
      'When you choose to send an enquiry via WhatsApp or Email, the details are transmitted directly through those respective platforms to our official contact details (9835604441 or hr.rudrajobss@gmail.com).',
      'Please do not share sensitive personal identity documents, bank details, or confidential data through the initial enquiry form.',
    ],
    closing:
      'For privacy-related questions, please reach out to us during office hours (12:00 PM to 4:00 PM) at hr.rudrajobss@gmail.com.',
  },
  terms: {
    title: 'Terms & Conditions',
    intro:
      'Welcome to the official website for Rudra Jobss OPC Pvt. Ltd. (a unit of Rudra Regular Job Services OPC Pvt. Ltd.) and Geogravity Services Pvt. Ltd.',
    bullets: [
      'Service scope, staffing models (permanent, temporary, or contractual), timelines, and commercial terms are finalized through formal mutual agreement and applicable employment regulations.',
      'All content displayed on this website is for general business enquiry purposes.',
      'Official communication occurs only via verified channels: phone 9835604441 (Ravi Sir), email hr.rudrajobss@gmail.com, or our office at Tara Market, Hartali More, Back of Mobile World Shop, Near Indira Bhawan, Pin Code – 800023 (12:00 PM to 4:00 PM).',
    ],
    closing: 'Copyright © 2026 Rudra Jobss OPC Pvt. Ltd. All Rights Reserved.',
  },
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
