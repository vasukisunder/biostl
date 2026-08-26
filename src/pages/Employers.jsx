import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, ChevronDown, Search, Users } from 'lucide-react'
import { PageHeader } from '../layout/PageHeader'
import { Dropdown } from '../ds/Dropdown'
import { InputField } from '../ds/InputField'
import { Label } from '../ds/Label'
import { Figure } from '../ds/Figure'
import { SortIcon } from '../ds/Table'
import { Emp, cx } from '../ds/classes'
import { DEFAULT_REGION, REGION_LABELS } from '../data/site'
import { QUALITY_RATINGS } from '../data/qualityJobs'
import {
  DEFAULT_SOURCE,
  GROUPS_BY_REGION,
  PAGE_SUBTITLE,
  PAGE_TITLE,
  SOURCES,
  employerNames,
  employerTotals,
} from '../data/employers'

const ALL = { label: 'All', value: 'all' }

// The bar is redacted alongside its count. Note that blur softens the bar's edges
// but not its length, so the relative volume stays broadly readable — see the
// redaction section of the README.
function EmployerBar({ postings, max }) {
  return (
    <Figure as="div" className={Emp.bar}>
      <div className={Emp.barFill} style={{ width: `${(postings / max) * 100}%` }} />
    </Figure>
  )
}

// Sort keys for the grouped table. "Employer" sorts on the group's leading
// employer, which is what the column actually shows first.
const SORTS = {
  occupation: (g) => g.occupation,
  quality: (g) => g.quality,
  employer: (g) => Math.max(...g.employers.map((e) => e.postings)),
}

function ByOccupation({ groups, onOccupationClick }) {
  const [expanded, setExpanded] = useState({})
  const [sortBy, setSortBy] = useState(null)
  const [direction, setDirection] = useState('desc')

  const sorted = useMemo(() => {
    if (!sortBy) return groups
    const factor = direction === 'asc' ? 1 : -1
    return [...groups].sort((a, b) => {
      const av = SORTS[sortBy](a)
      const bv = SORTS[sortBy](b)
      if (av < bv) return -1 * factor
      if (av > bv) return 1 * factor
      return 0
    })
  }, [groups, sortBy, direction])

  // A newly-selected column starts descending, matching the Quality Jobs table.
  const toggle = (key) => {
    if (key === sortBy) setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortBy(key)
      setDirection('desc')
    }
  }

  if (!groups.length) {
    return <p className={Emp.empty}>No occupations match your filters.</p>
  }

  const header = (key, label) => (
    <span>
      <button type="button" className="occSort" aria-label={`Sort by ${label}`} onClick={() => toggle(key)}>
        {label}
        <SortIcon direction={sortBy === key ? direction : 'none'} />
      </button>
    </span>
  )

  return (
    <div className={Emp.occTable}>
      <div className={Emp.occHeader} role="row">
        {header('occupation', 'Occupation')}
        {header('quality', 'Job Quality')}
        {header('employer', 'Employer')}
      </div>
      {sorted.map((group) => {
        const max = Math.max(...group.employers.map((e) => e.postings))
        const isExpanded = expanded[group.id]
        return (
          <div className={Emp.occGroup} key={group.id}>
            <div className={Emp.occCell}>
              <button type="button" className={Emp.occLink} onClick={() => onOccupationClick(group)}>
                {group.occupation}
              </button>
            </div>
            <div className={Emp.qualCell}>
              <Label color={QUALITY_RATINGS[group.quality].color} variant="soft" size="md">
                {QUALITY_RATINGS[group.quality].label}
              </Label>
            </div>
            <div className={Emp.empCell}>
              {group.employers.map((employer) => (
                <div className={Emp.empRow} key={employer.name}>
                  <span className={Emp.empRowName}>{employer.name}</span>
                  <EmployerBar postings={employer.postings} max={max} />
                  <Figure className={Emp.barCount}>{employer.postings}</Figure>
                </div>
              ))}
              {group.moreEmployers ? (
                <button
                  type="button"
                  className="showMore"
                  aria-expanded={Boolean(isExpanded)}
                  onClick={() => setExpanded((e) => ({ ...e, [group.id]: !e[group.id] }))}
                >
                  {isExpanded
                    ? 'Show fewer employers'
                    : `Show ${group.moreEmployers} more employers`}
                  <ChevronDown size={14} className={cx('showMoreIcon', isExpanded && 'showMoreIconUp')} />
                </button>
              ) : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ByEmployer({ employers, onOccupationClick }) {
  if (!employers.length) {
    return <p className={Emp.empty}>No employers match your filters.</p>
  }
  return (
    <div className={Emp.grid}>
      {employers.map((employer) => (
        <div className={Emp.card} key={employer.name}>
          <div className={Emp.tagWrap}>
            <Label color={employer.source === 'staffing' ? 'amber' : 'emerald'} variant="soft" size="sm">
              {employer.source === 'staffing' ? 'Staffing' : 'Employer'}
            </Label>
          </div>
          <h3 className={Emp.cardName}>{employer.name}</h3>
          <div className={Emp.postingRow}>
            <Figure className={Emp.postingNum}>{employer.postings.toLocaleString()}</Figure>
            <span className={Emp.postingLabel}>ANNUAL POSTINGS</span>
          </div>
          <hr className={Emp.divider} />
          <span className={Emp.postingFor}>POSTING FOR</span>
          <div className={Emp.chips}>
            {employer.occupations.map((occ) => (
              <button
                type="button"
                className={Emp.chip}
                key={occ.id}
                onClick={() => onOccupationClick(occ)}
              >
                {occ.title}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Employers() {
  const navigate = useNavigate()
  // The Region pill was removed from the toolbar; the page is single-region for now.
  const region = DEFAULT_REGION
  const [view, setView] = useState('occupation')
  const [query, setQuery] = useState('')
  const [quality, setQuality] = useState('all')
  const [employer, setEmployer] = useState('all')
  const [source, setSource] = useState(DEFAULT_SOURCE)

  const regionGroups = GROUPS_BY_REGION[region] ?? []

  const employerOptions = useMemo(
    () => [ALL, ...employerNames(regionGroups).map((n) => ({ label: n, value: n }))],
    [regionGroups],
  )

  // Source and employer narrow the rows inside each group; quality and the search
  // box narrow the groups themselves. A group whose rows all filter out disappears.
  const groups = useMemo(
    () =>
      regionGroups
        .filter((g) => quality === 'all' || g.quality === quality)
        .filter((g) => g.occupation.toLowerCase().includes(query.toLowerCase()))
        .map((g) => ({
          ...g,
          employers: g.employers
            .filter((e) => source === 'all' || e.source === source)
            .filter((e) => employer === 'all' || e.name === employer),
        }))
        .filter((g) => g.employers.length > 0),
    [regionGroups, quality, query, source, employer],
  )

  const employers = useMemo(() => {
    const rolled = employerTotals(
      regionGroups.map((g) => ({
        ...g,
        employers: g.employers.filter((e) => source === 'all' || e.source === source),
      })),
    )
    return rolled
      .filter((e) => employer === 'all' || e.name === employer)
      .filter((e) => e.name.toLowerCase().includes(query.toLowerCase()))
  }, [regionGroups, source, employer, query])

  const byOccupation = view === 'occupation'
  const goToOccupation = (occ) => navigate(`/jobs/${occ.id}`)

  return (
    <>
      <PageHeader
        title={PAGE_TITLE(REGION_LABELS[region])}
        subtitle={PAGE_SUBTITLE}
        showBack={false}
      />
      <div className={`${Emp.page} pageBody`}>
        <div className={cx(Emp.toolbar, 'filterBar')}>
          <div className={Emp.search}>
            <InputField
              size="sm"
              icon={Search}
              placeholder={byOccupation ? 'Search occupations...' : 'Search employers...'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className={Emp.toggle} role="group" aria-label="Group results by">
            <button
              type="button"
              aria-pressed={!byOccupation}
              className={cx(Emp.toggleOff, !byOccupation && Emp.toggleOn)}
              onClick={() => setView('employer')}
            >
              <Building2 size={14} aria-hidden="true" />
              By Employer
            </button>
            <button
              type="button"
              aria-pressed={byOccupation}
              className={cx(Emp.toggleOff, byOccupation && Emp.toggleOn)}
              onClick={() => setView('occupation')}
            >
              <Users size={14} aria-hidden="true" />
              By Occupation
            </button>
          </div>
        </div>

        <div className={cx(Emp.filters, 'filterBar')}>
          <div className={Emp.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Job Quality"
              displayValue={quality === 'all' ? 'All' : QUALITY_RATINGS[quality].label}
              options={[
                ALL,
                { label: 'Good job', value: 'good-job' },
                { label: 'Near living wage', value: 'near-living-wage' },
              ]}
              onSelect={(o) => setQuality(o.value)}
            />
          </div>
          <div className={Emp.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Employer"
              displayValue={employer === 'all' ? 'All' : employer}
              options={employerOptions}
              onSelect={(o) => setEmployer(o.value)}
            />
          </div>
          <div className={Emp.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Source"
              displayValue={SOURCES.find((s) => s.value === source)?.label}
              options={SOURCES}
              onSelect={(o) => setSource(o.value)}
            />
          </div>
        </div>

        {byOccupation ? (
          <ByOccupation groups={groups} onOccupationClick={goToOccupation} />
        ) : (
          <ByEmployer employers={employers} onOccupationClick={goToOccupation} />
        )}
      </div>
    </>
  )
}
