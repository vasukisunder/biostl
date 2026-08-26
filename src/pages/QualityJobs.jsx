import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, TrendingUp } from 'lucide-react'
import { PageHeader } from '../layout/PageHeader'
import { DataTable } from '../ds/Table'
import { Dropdown } from '../ds/Dropdown'
import { InputField } from '../ds/InputField'
import { Label } from '../ds/Label'
import { Figure } from '../ds/Figure'
import { QJ, cx } from '../ds/classes'
import { DEFAULT_REGION, REGION_LABELS } from '../data/site'
import {
  CAREER_STAGES,
  DEFAULT_CAREER_STAGE,
  NO_CREDENTIAL,
  PAGE_TITLE,
  pageSubtitle,
  QUALITY_RATINGS,
  ROWS_BY_REGION,
} from '../data/qualityJobs'

export function QualityJobs() {
  const navigate = useNavigate()
  // The Region pill was removed from the toolbar; the page is single-region for now.
  const region = DEFAULT_REGION
  const [query, setQuery] = useState('')
  const [quality, setQuality] = useState('all')
  const [credential, setCredential] = useState('all')
  const [stage, setStage] = useState(DEFAULT_CAREER_STAGE)

  const regionRows = ROWS_BY_REGION[region] ?? []

  // Credential filter options come from the data, so adding a credential to a row
  // is enough to make it filterable.
  const credentialOptions = useMemo(() => {
    const seen = new Set()
    for (const row of regionRows) row.credentials.forEach((c) => seen.add(c))
    return [
      { label: 'All', value: 'all' },
      ...[...seen].sort().map((c) => ({ label: c, value: c })),
      { label: 'No credential required', value: 'none' },
    ]
  }, [regionRows])

  const rows = useMemo(
    () =>
      regionRows
        .filter((r) => r.title.toLowerCase().includes(query.toLowerCase()))
        .filter((r) => quality === 'all' || r.quality === quality)
        .filter((r) => {
          if (credential === 'all') return true
          if (credential === 'none') return r.credentials.length === 0
          return r.credentials.includes(credential)
        })
        .filter((r) => stage === 'all' || r.careerStage === stage),
    [regionRows, query, quality, credential, stage],
  )

  const credentialLabel =
    credential === 'all'
      ? 'All'
      : credential === 'none'
        ? 'No credential required'
        : credential

  const columns = [
    {
      key: 'occupation',
      label: 'Occupation',
      align: 'left',
      sortable: true,
      sortValue: (r) => r.title,
      render: (r) => <span className={QJ.occLink}>{r.title}</span>,
    },
    {
      key: 'postings',
      label: 'Postings',
      align: 'left',
      sortable: true,
      sortValue: (r) => r.postings,
      render: (r) => <Figure as="strong">{r.postings.toLocaleString()}</Figure>,
    },
    {
      key: 'wage',
      label: 'Median Wage',
      align: 'left',
      sortable: true,
      sortValue: (r) => r.hourly,
      render: (r) => <Figure>{`$${r.hourly.toFixed(2)}/hr`}</Figure>,
    },
    {
      key: 'growth',
      label: 'Growth',
      align: 'left',
      sortable: true,
      sortValue: (r) => r.growth,
      render: (r) => (
        <Figure className={QJ.growth}>
          <TrendingUp size={16} /> +{r.growth}%
        </Figure>
      ),
    },
    {
      key: 'quality',
      label: 'Job Quality',
      align: 'left',
      sortable: true,
      sortValue: (r) => r.quality,
      render: (r) => (
        <Label color={QUALITY_RATINGS[r.quality].color} variant="soft" size="md">
          {QUALITY_RATINGS[r.quality].label}
        </Label>
      ),
    },
    {
      key: 'credential',
      label: 'Credential',
      align: 'left',
      sortable: true,
      // Empty string sorts below any credential name, so the default descending
      // click puts roles that require a credential first and the em dashes last.
      sortValue: (r) => r.credentials.join(', '),
      render: (r) => <Figure>{r.credentials.length ? r.credentials.join(', ') : NO_CREDENTIAL}</Figure>,
    },
    {
      key: 'timeToEntry',
      label: 'Time to entry',
      sortable: true,
      sortValue: (r) => (r.entry.main === 'Entry now' ? 0 : 1),
      render: (r) => (
        <Figure as="div" className={QJ.stack}>
          <span className={QJ.stackMain}>{r.entry.main}</span>
          <span className={QJ.stackSub}>{r.entry.sub}</span>
        </Figure>
      ),
    },
  ]

  return (
    <>
      <PageHeader title={PAGE_TITLE} subtitle={pageSubtitle(REGION_LABELS[region])} showBack={false} />
      <div className={`${QJ.page} pageBody`}>
        <div className={cx(QJ.filters, 'filterBar')}>
          <div className={QJ.search}>
            <InputField
              size="sm"
              icon={Search}
              placeholder="Search occupations..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className={QJ.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Job Quality"
              displayValue={quality === 'all' ? 'All' : QUALITY_RATINGS[quality].label}
              options={[
                { label: 'All', value: 'all' },
                { label: 'Good job', value: 'good-job' },
                { label: 'Near living wage', value: 'near-living-wage' },
              ]}
              onSelect={(o) => setQuality(o.value)}
            />
          </div>
          <div className={QJ.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Credential"
              displayValue={credentialLabel}
              options={credentialOptions}
              onSelect={(o) => setCredential(o.value)}
            />
          </div>
          <div className={QJ.filterCol}>
            <Dropdown
              size="sm"
              inlineLabel="Career stage"
              displayValue={CAREER_STAGES.find((s) => s.value === stage)?.label}
              options={CAREER_STAGES}
              onSelect={(o) => setStage(o.value)}
            />
          </div>
        </div>
        <DataTable
          columns={columns}
          data={rows}
          getRowKey={(r) => r.id}
          headerVariant="dark"
          defaultSortBy="postings"
          defaultSortDirection="desc"
          onRowClick={(r) => navigate(`/jobs/${r.id}`)}
        />
      </div>
    </>
  )
}
