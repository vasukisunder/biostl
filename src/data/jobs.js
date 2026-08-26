// Job detail content, keyed by the same role ids used in qualityJobs.js and
// employers.js — so a row in either table links straight through.
//
// Only the prose lives here. Everything quantitative (median wage, growth, quality
// rating, credential, time to entry, employers) is read from the existing data at
// render time, so there is one set of numbers rather than two.

// Order matters twice over: this is both the nav order and the section order on the
// page, and the scrollspy only makes sense if the two agree. Skills and How to get
// in lead; Job quality sits lower as supporting context.
export const JOB_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skills' },
  { id: 'entry', label: 'How to get in' },
  { id: 'certs', label: 'Certifications' },
  { id: 'quality', label: 'Job quality' },
  { id: 'employers', label: 'Employers' },
]

// The career map is a matrix: one column per job family, one row per level. The
// thumbnail in the rail is a miniature of it, and a role's cell is derived from
// data it already carries — `eyebrow` names its family, `careerStage` its level —
// so nothing has to be kept in sync by hand.
export const CAREER_MAP_COLUMNS = [
  'Research & Development',
  'Manufacturing & Production',
  'Quality, Regulatory Affairs & Compliance',
  'Facilities, Engineering & Technical Operations',
  'Business Operations, Supply Chain & Data',
]

// Top row first, matching the map.
export const CAREER_MAP_LEVELS = ['advanced', 'mid', 'entry']

export const CAREER_MAP_TEXT =
  'This is a starting point on the St. Louis Bioscience Career Map. Open the map to see where it can take you.'

export const ALIAS_TEXT =
  'Employers advertise this role under several titles. Try these when you search.'

export const JOBS = {
  'production-operator': {
    eyebrow: 'Manufacturing & Production',
    salaryBand: '$38k–$54k/yr',
    credentialSub: 'micro-credentials',
    education: { main: 'High School', sub: 'diploma or equivalent' },
    photo: '/production-operator.jpg',
    photoAlt: 'Operator in gown, cap and gloves running a pharmaceutical packaging line',
    photoCredit: {
      source: 'Bigstock',
      id: '82463792',
      note: 'Licensed stock — supplied by the client. No on-page credit required.',
    },

    overview: [
      'As a Production Operator you run the equipment that makes and packages bioscience products, working to written procedures in a controlled manufacturing environment. Day to day you will set up and operate filling, packaging and labelling equipment, carry out line clearances and changeovers between batches, monitor the line while it runs, and complete batch records as you go. In sterile areas you will gown up and follow aseptic technique.',
      'You will work alongside quality inspectors, technicians and supervisors, and flag anything that looks wrong before it becomes a problem. Success in this role comes from consistency, care with documentation, and keeping product moving without cutting corners on quality. It is the highest-volume entry point into bioscience manufacturing in the region, and most people start with a high school diploma and learn the rest on the job.',
    ],

    skills: [
      'Sterile & aseptic technique',
      'Operating production equipment',
      'Material handling',
      'Line clearance & changeover',
      'Batch record completion',
      'Safety & PPE',
      'Following an SOP',
    ],

    leadsTo: [
      { label: 'Within this role', value: 'Production Operator → Senior Operator → Lead Operator' },
      { label: 'Moves to', value: 'Manufacturing Technician · Quality Inspector · Production Supervisor' },
      { label: 'Related roles', value: 'Manufacturing Assembler · Warehouse & Materials Handler' },
    ],

    aliases: [
      'Packaging operator',
      'Filler operator',
      'Fill and finish operator',
      'Packaging technician',
      'Production associate',
      'Closing machine operator',
    ],

    // Sections below the fold. The comp details only the Overview area, so these
    // are written from the role's own data rather than invented wholesale.
    entry: {
      lead: 'Most people start here without prior bioscience experience.',
      steps: [
        {
          title: 'Apply directly',
          detail:
            'Employers hire into this role year-round and train on the job. A high school diploma or equivalent is the usual requirement.',
        },
        {
          title: 'Learn on the line',
          detail:
            'Gowning, aseptic technique, changeovers and batch documentation are taught in-house, usually within the first few weeks.',
        },
        {
          title: 'Add a micro-credential',
          detail:
            'A BCSI micro-credential is not required to be hired, but it helps applications stand out and signals readiness for technician roles later.',
        },
      ],
    },

    certs: {
      lead: 'None of these are required to be hired. They help you stand out and move up.',
      items: [
        {
          name: 'BCSI micro-credentials',
          detail:
            'Short, stackable bioscience manufacturing credentials offered regionally. The most directly relevant option for this role.',
        },
        {
          name: 'Aseptic technique training',
          detail: 'Usually delivered by the employer for sterile areas rather than earned beforehand.',
        },
      ],
      // The trades version of this page carried a separate Union section. In
      // bioscience that pathway is not the norm, so it is folded in here.
      unionNote: 'No established union pathway into this role in the Greater St. Louis region.',
    },
  },
}

/** Roles without authored detail content fall back to this shape. */
export const JOB_FALLBACK = {
  eyebrow: 'Bioscience',
  education: { main: '—', sub: 'not yet specified' },
  photo: null,
  photoAlt: '',
  photoPlaceholder: '[ lab / cleanroom photo ]',
  credentialSub: undefined,
  overview: ['Detail content for this role has not been written yet.'],
  skillsNote: '',
  skills: [],
  leadsTo: [],
  aliases: [],
  entry: { lead: '', steps: [] },
  certs: { lead: '', items: [], unionNote: '' },
}
