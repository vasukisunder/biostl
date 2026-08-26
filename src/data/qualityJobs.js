// Quality Jobs dashboard content.
//
// Swap ROWS_BY_REGION for real data; the page reads nothing else. Every row needs:
//   id, title, postings, hourly (number), growth (whole %), quality, credentials[], careerStage, entry{main,sub}
// An empty `credentials` array renders as an em dash.

export const QUALITY_RATINGS = {
  'good-job': {
    label: 'Good job',
    color: 'emerald',
    note: 'Pays at or above the regional living wage, typically with benefits and a clear path to advancement.',
  },
  'near-living-wage': {
    label: 'Near living wage',
    color: 'amber',
    note: 'Close to the regional living wage. Often a strong entry point, with pay that climbs as you gain hours and credentials.',
  },
}

// Only "Entry" is evidenced by the current design comps; the remaining stages are
// placeholders so the filter has somewhere to go. Edit freely.
export const CAREER_STAGES = [
  { value: 'all', label: 'All' },
  { value: 'entry', label: 'Entry' },
  { value: 'mid', label: 'Mid' },
  { value: 'advanced', label: 'Advanced' },
]

export const DEFAULT_CAREER_STAGE = 'entry'

export const NO_CREDENTIAL = '—'

const GREATER_ST_LOUIS = [
  {
    id: 'production-operator',
    title: 'Production Operator',
    postings: 285,
    hourly: 21.88,
    growth: 4,
    quality: 'near-living-wage',
    credentials: ['BCSI'],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'quality-inspector',
    title: 'Quality Inspector',
    postings: 232,
    hourly: 25.52,
    growth: 6,
    quality: 'good-job',
    credentials: [],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'manufacturing-assembler',
    title: 'Manufacturing Assembler',
    postings: 216,
    hourly: 21.41,
    growth: 3,
    quality: 'near-living-wage',
    credentials: [],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'sales-representative',
    title: 'Sales Representative',
    postings: 210,
    hourly: 31.49,
    growth: 7,
    quality: 'good-job',
    credentials: [],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'device-dental-lab-technician',
    title: 'Device & Dental Lab Technician',
    postings: 198,
    hourly: 23.92,
    growth: 9,
    quality: 'good-job',
    credentials: [],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'chemical-equipment-operator',
    title: 'Chemical Equipment Operator',
    postings: 140,
    hourly: 25.33,
    growth: 5,
    quality: 'good-job',
    credentials: ['OSHA', 'HAZWOPER'],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'research-technician',
    title: 'Research Technician',
    postings: 132,
    hourly: 22.83,
    growth: 8,
    quality: 'good-job',
    credentials: ['Associate'],
    careerStage: 'entry',
    entry: { main: '1–2 yrs', sub: 'certificate or associate' },
  },
  {
    id: 'administrative-assistant',
    title: 'Administrative Assistant',
    postings: 124,
    hourly: 23.57,
    growth: 2,
    quality: 'good-job',
    credentials: [],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'on-the-job training' },
  },
  {
    id: 'manufacturing-technician',
    title: 'Manufacturing Technician',
    postings: 94,
    hourly: 20.16,
    growth: 11,
    quality: 'near-living-wage',
    credentials: ['BCSI'],
    careerStage: 'entry',
    entry: { main: 'Entry now', sub: 'micro-credentials help' },
  },
]

export const ROWS_BY_REGION = {
  'greater-st-louis': GREATER_ST_LOUIS,
}

export const PAGE_TITLE = 'Quality jobs with real demand, ranked by annual postings'

export const pageSubtitle = (regionLabel) => `High-demand roles across ${regionLabel}.`

