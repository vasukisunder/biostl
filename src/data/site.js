// Site-level content. Replace these values to rebrand the app.

export const APP_TITLE = 'Bioscience Careers'

export const LOGO = { src: '/biostl-logo.png', alt: 'BioSTL — At the Center of U.S. Bioscience' }

export const POWERED_BY = { src: '/julius-logo.png', alt: 'Julius' }

// Sidebar heading beneath the logo. `region` is rendered in the mint accent.
export const BRAND_HEADING = { name: 'Bioscience Careers', region: 'Greater St. Louis' }

export const USER = { name: 'Jane Doe', email: 'jane.doe@example.com' }

export const NAV = [
  { label: 'Home', path: '/', icon: 'house' },
  { label: 'Career Matcher', path: '/career-matcher', icon: 'compass' },
  {
    label: 'Quality Job Dashboard',
    icon: 'chart',
    children: [
      { label: 'Quality Jobs', path: '/dashboard/quality-jobs' },
      { label: 'Employers', path: '/dashboard/employers' },
    ],
  },
  { label: 'Career Map', path: '/career-map', icon: 'map' },
  { label: 'Job Library', path: '/jobs', icon: 'library' },
]

export const REGIONS = [{ value: 'greater-st-louis', label: 'Greater St. Louis' }]

export const REGION_LABELS = Object.fromEntries(REGIONS.map((r) => [r.value, r.label]))

export const DEFAULT_REGION = 'greater-st-louis'

// Presentation mode: blurs the quantitative figures (posting counts, wages, growth
// rates, employer volumes) while leaving names, headers, quality ratings and the
// region legible. Set to false to show real numbers again.
//
// This is a visual treatment only — the values remain in the DOM and in the
// accessibility tree, so it is suitable for screenshots and live demos but is not
// a substitute for withholding the data.
export const REDACT_FIGURES = false
