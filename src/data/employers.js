// Employers dashboard content.
//
// GROUPS_BY_REGION is the single source of truth. The "By Employer" view is derived
// from it — each employer's total is the sum of its postings across occupations, and
// its occupation chips are the groups it appears in — so there is only one set of
// numbers to keep consistent.
//
// Every row in a group needs: { name, postings, source }.
// `moreEmployers` is the count behind the "Show N more employers" disclosure.

export const SOURCES = [
  { value: 'direct', label: 'Direct employers' },
  { value: 'staffing', label: 'Staffing & recruiting' },
  { value: 'all', label: 'All' },
]

export const DEFAULT_SOURCE = 'direct'

const GREATER_ST_LOUIS = [
  {
    id: 'production-operator',
    occupation: 'Production Operator',
    quality: 'near-living-wage',
    moreEmployers: 47,
    employers: [
      { name: 'MilliporeSigma', postings: 412, source: 'direct' },
      { name: 'Nestlé Purina', postings: 168, source: 'direct' },
      { name: 'Curium Pharma', postings: 121, source: 'direct' },
    ],
  },
  {
    id: 'chemical-equipment-operator',
    occupation: 'Chemical Equipment Operator',
    quality: 'good-job',
    moreEmployers: 22,
    employers: [
      { name: 'Jost Chemical', postings: 186, source: 'direct' },
      { name: 'Par Health', postings: 154, source: 'direct' },
      { name: 'MilliporeSigma', postings: 98, source: 'direct' },
    ],
  },
  {
    id: 'quality-inspector',
    occupation: 'Quality Inspector',
    quality: 'good-job',
    moreEmployers: 38,
    employers: [
      { name: 'Stryker', postings: 203, source: 'direct' },
      { name: 'Edwards Lifesciences', postings: 147, source: 'direct' },
      { name: 'MilliporeSigma', postings: 112, source: 'direct' },
    ],
  },
  {
    id: 'research-technician',
    occupation: 'Research Technician',
    quality: 'good-job',
    moreEmployers: 34,
    employers: [
      { name: 'Bayer Crop Science', postings: 264, source: 'direct' },
      { name: 'Donald Danforth Plant Science Center', postings: 96, source: 'direct' },
      { name: 'Benson Hill', postings: 71, source: 'direct' },
    ],
  },
  {
    // The design comp is cut off after the second employer in this group, so the
    // third row and the "show more" count are unknown rather than invented.
    id: 'specimen-processor',
    occupation: 'Specimen Processor',
    quality: 'near-living-wage',
    moreEmployers: null,
    employers: [
      { name: 'Quest Diagnostics', postings: 178, source: 'direct' },
      { name: 'BJC HealthCare', postings: 142, source: 'direct' },
    ],
  },
]

export const GROUPS_BY_REGION = {
  'greater-st-louis': GREATER_ST_LOUIS,
}

export const PAGE_TITLE = (regionLabel) => `Who's hiring across ${regionLabel}`

export const PAGE_SUBTITLE = 'Employers and occupations with the most active postings.'


/** Rolls the grouped data up per employer for the "By Employer" view. */
export function employerTotals(groups) {
  const byName = new Map()
  for (const group of groups) {
    for (const employer of group.employers) {
      const entry = byName.get(employer.name) ?? {
        name: employer.name,
        source: employer.source,
        postings: 0,
        occupations: [],
      }
      entry.postings += employer.postings
      entry.occupations.push({ id: group.id, title: group.occupation })
      byName.set(employer.name, entry)
    }
  }
  return [...byName.values()].sort((a, b) => b.postings - a.postings)
}

/** Every employer name present in the data, for the Employer filter. */
export function employerNames(groups) {
  return [...new Set(groups.flatMap((g) => g.employers.map((e) => e.name)))].sort()
}
