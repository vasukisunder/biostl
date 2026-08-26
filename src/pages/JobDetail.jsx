import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, DollarSign, GraduationCap, Map, ShieldCheck } from 'lucide-react'
import { Label } from '../ds/Label'
import { Figure } from '../ds/Figure'
import { Job, cx } from '../ds/classes'
import { DEFAULT_REGION, REGION_LABELS } from '../data/site'
import { NO_CREDENTIAL, QUALITY_RATINGS, ROWS_BY_REGION } from '../data/qualityJobs'
import { GROUPS_BY_REGION } from '../data/employers'
import {
  ALIAS_TEXT,
  CAREER_MAP_COLUMNS,
  CAREER_MAP_LEVELS,
  CAREER_MAP_TEXT,
  JOBS,
  JOB_FALLBACK,
  JOB_NAV,
} from '../data/jobs'

// The hero collapses past COLLAPSE_AT but only expands again above EXPAND_AT.
// Two thresholds rather than one so the header cannot flicker when a scroll
// position sits exactly on the boundary.
const COLLAPSE_AT = 110
const EXPAND_AT = 20

/** Fallback annual band when a role has no authored one. Rounded, so it reads as
    an estimate rather than a precise figure. */
function annualBand(hourly) {
  const year = hourly * 40 * 52
  const round = (n) => `$${Math.round(n / 1000)}k`
  return `${round(year * 0.83)}–${round(year * 1.17)}/yr`
}

// The label and icon stay legible; everything below them is a figure, so both the
// value and its sub-line redact together. Carries into the collapsed hero, where
// these same elements render as inline chips.
function Stat({ icon: Icon, label, value, sub }) {
  return (
    <div className={Job.stat}>
      <span className={Job.statLbl}>{label}</span>
      <Icon size={13} className={Job.statIcon} aria-hidden="true" />
      <Figure className={Job.statVal}>{value}</Figure>
      {sub && <Figure className={cx(Job.statVal, Job.statSub)}>{sub}</Figure>}
    </div>
  )
}

// Miniature of the career map: a coloured family header over tinted level bands,
// with roles as dots scattered through it. Bars read as lines of text and made the
// cells look like paragraphs; dots read as nodes, which is what the map actually is.
// Kept deliberately sparse — one or two dots per cell rather than a literal count of
// roles — so it reads as an abstract of the map, not a chart to be counted.
//
// From this role a single trajectory climbs level by level while moving outward into
// neighbouring families — the point of the map is not where you are but where it can
// take you. The trail uses the same blue at low opacity rather than a second colour,
// so it reads as a faded continuation of the role's own node and the solid dot stays
// the one thing the eye lands on.
const MAP_W = 220
const MAP_H = 116
const HEAD_H = 14
const GAP = 4
const ROWS = CAREER_MAP_LEVELS.length
const COLS = CAREER_MAP_COLUMNS.length
const COL_W = (MAP_W - GAP * (COLS - 1)) / COLS
const ROW_H = (MAP_H - HEAD_H - GAP * ROWS) / ROWS
const PAD = 7

// Approximates the map's purple-to-teal ramp across the family columns.
const FAMILY_COLOURS = ['#5b4bb7', '#4258be', '#2f73ad', '#2c6fc4', '#2e8f92']

// Senior rows sit darkest, entry lightest, as on the map.
const ROW_TINT = [0.24, 0.15, 0.08]

/** Deterministic pseudo-random in [0,1). Stable across renders, unlike Math.random. */
function rand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

/** Node positions for one cell. Computed up front so edges can join real dots. */
function cellNodes(r, c) {
  const cellX = c * (COL_W + GAP)
  const cellY = HEAD_H + GAP + r * (ROW_H + GAP)
  const seed = r * COLS + c + 1
  const count = 1 + Math.floor(rand(seed) * 2) // 1–2 roles per cell
  const innerW = COL_W - PAD * 2
  const innerH = ROW_H - PAD * 2
  return Array.from({ length: count }, (_, i) => {
    const s = seed * 7 + i * 13
    return {
      x: cellX + PAD + rand(s) * innerW,
      // Jittered rows rather than free scatter, so dots spread evenly instead of
      // clumping. The jitter stays small: at this radius a larger one collides them.
      y: cellY + PAD + (i + 0.5) * (innerH / count) + (rand(s + 1) - 0.5) * 1.8,
    }
  })
}

function CareerMapThumb({ family, level }) {
  const col = CAREER_MAP_COLUMNS.indexOf(family)
  const row = CAREER_MAP_LEVELS.indexOf(level)
  const located = col >= 0 && row >= 0

  const grid = CAREER_MAP_LEVELS.map((_, r) => CAREER_MAP_COLUMNS.map((_, c) => cellNodes(r, c)))

  // Build the pathway: up a level, up again, and out into the next family. Each hop
  // lands on whichever node in the target cell is nearest, so the lines stay short
  // and the branch reads cleanly rather than crossing the grid.
  const nearest = (r, c, from) =>
    grid[r][c].reduce((best, n) =>
      !best || Math.hypot(n.x - from.x, n.y - from.y) < Math.hypot(best.x - from.x, best.y - from.y)
        ? n
        : best,
    null)

  let origin = null
  const edges = []
  const onPath = new Set()
  const key = (n) => `${n.x.toFixed(2)},${n.y.toFixed(2)}`

  if (located) {
    const cell = grid[row][col]
    origin = cell[Math.floor(cell.length / 2)]
    // Climb one level per step, moving outward. Head whichever way has room, so the
    // trajectory never runs off the edge of the map.
    const dir = col + (ROWS - 1) < COLS ? 1 : -1
    let from = origin
    for (let step = 1; step < ROWS; step += 1) {
      const r = row - step
      const c = col + dir * step
      if (r < 0 || c < 0 || c >= COLS) break
      const next = nearest(r, c, from)
      edges.push([from, next])
      onPath.add(key(next))
      from = next
    }
  }

  return (
    <svg
      className="mapThumb"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      role="img"
      aria-label={
        located
          ? `Career map: this role sits in ${family} at ${level} level, on a trajectory climbing into neighbouring families`
          : 'Career map preview'
      }
    >
      {CAREER_MAP_COLUMNS.map((name, c) => (
        <rect
          key={name}
          x={c * (COL_W + GAP)}
          y={0}
          width={COL_W}
          height={HEAD_H}
          rx={2}
          fill={FAMILY_COLOURS[c]}
        />
      ))}

      {CAREER_MAP_LEVELS.map((lvl, r) =>
        CAREER_MAP_COLUMNS.map((name, c) => (
          <rect
            key={`${lvl}-${name}`}
            x={c * (COL_W + GAP)}
            y={HEAD_H + GAP + r * (ROW_H + GAP)}
            width={COL_W}
            height={ROW_H}
            rx={2}
            fill={FAMILY_COLOURS[c]}
            opacity={ROW_TINT[r]}
          />
        )),
      )}

      {/* Edges sit under the dots so the joins stay clean. */}
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke="var(--julius-brand-text-default)"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.38}
        />
      ))}

      {grid.map((rowCells, r) =>
        rowCells.map((nodes, c) =>
          nodes.map((n, i) => {
            const isOrigin = n === origin
            const isOnPath = onPath.has(key(n))
            return (
              <g key={`${r}-${c}-${i}`}>
                {isOrigin && (
                  <circle cx={n.x} cy={n.y} r={7.6} fill="var(--julius-brand-text-default)" opacity={0.2} />
                )}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={isOrigin ? 4.2 : isOnPath ? 3 : 2.6}
                  fill={isOrigin || isOnPath ? 'var(--julius-brand-text-default)' : '#0f172a'}
                  opacity={isOrigin ? 1 : isOnPath ? 0.42 : 0.28}
                />
              </g>
            )
          }),
        ),
      )}
    </svg>
  )
}

export function JobDetail() {
  const { roleId } = useParams()
  const navigate = useNavigate()
  const region = DEFAULT_REGION

  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState(JOB_NAV[0].id)
  const [heroH, setHeroH] = useState(300)
  const heroRef = useRef(null)

  const row = (ROWS_BY_REGION[region] ?? []).find((r) => r.id === roleId)
  const content = JOBS[roleId] ?? JOB_FALLBACK
  const employerGroup = (GROUPS_BY_REGION[region] ?? []).find((g) => g.id === roleId)

  // The sticky offsets and the scrollspy margin both key off the hero's live
  // height, which changes when it collapses — so measure it rather than assume.
  useLayoutEffect(() => {
    const el = heroRef.current
    if (!el) return
    const measure = () => setHeroH(el.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [row])

  useEffect(() => {
    if (!row) return
    const onScroll = () => {
      const y = window.scrollY
      setCollapsed((prev) => (prev ? y > EXPAND_AT : y > COLLAPSE_AT))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [row])

  // Scrollspy: the topmost section intersecting the band below the hero wins.
  useEffect(() => {
    if (!row) return
    const observer = new IntersectionObserver(
      (entries) => {
        let best = null
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          if (!best || entry.boundingClientRect.top < best.boundingClientRect.top) best = entry
        }
        if (best) setActive(best.target.id)
      },
      { rootMargin: `-${heroH + 40}px 0px -55% 0px`, threshold: 0 },
    )
    for (const section of JOB_NAV) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [row, heroH])

  const employers = useMemo(() => {
    if (!employerGroup) return []
    const max = Math.max(...employerGroup.employers.map((e) => e.postings))
    return employerGroup.employers.map((e) => ({ ...e, pct: (e.postings / max) * 100 }))
  }, [employerGroup])

  if (!row) return <Navigate to="/dashboard/quality-jobs" replace />

  const rating = QUALITY_RATINGS[row.quality]
  const credential = row.credentials.length ? row.credentials.join(', ') : NO_CREDENTIAL
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className={`${Job.page} pageBody`} style={{ '--hero-h': `${heroH}px` }}>
      <button type="button" className={Job.back} onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <section className={cx(Job.hero, collapsed && Job.heroCollapsed)} ref={heroRef}>
        <div className={Job.heroTop}>
          <div className={Job.heroText}>
            <span className={Job.eyebrow}>{content.eyebrow}</span>
            <h1 className={Job.title}>{row.title}</h1>
            <div className={Job.stats}>
              <Stat
                icon={DollarSign}
                label="Salary"
                value={`$${row.hourly.toFixed(2)}/hr`}
                sub={content.salaryBand ?? annualBand(row.hourly)}
              />
              <Stat
                icon={ShieldCheck}
                label="Credential"
                value={credential}
                sub={content.credentialSub}
              />
              <Stat icon={Clock} label="Time to entry" value={row.entry.main} sub={row.entry.sub} />
              <Stat
                icon={GraduationCap}
                label="Education"
                value={content.education.main}
                sub={content.education.sub}
              />
            </div>
          </div>
          <div className={Job.heroImg}>
            {content.photo ? (
              <img className={Job.heroPhoto} src={content.photo} alt={content.photoAlt} />
            ) : (
              <div className="heroPlaceholder">
                <span>{content.photoPlaceholder}</span>
              </div>
            )}
          </div>
        </div>
        <nav className={Job.heroNav}>
          {JOB_NAV.map((section) => (
            <button
              key={section.id}
              type="button"
              aria-current={active === section.id ? 'true' : undefined}
              className={cx(Job.navBtn, active === section.id && Job.navBtnOn)}
              onClick={() => goTo(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </section>

      <div className={Job.layout}>
        <main className={Job.main}>
          <section className={Job.card} id="overview">
            <h2 className={Job.cardTitle}>What the work is</h2>
            {content.overview.map((para, i) => (
              <p className={Job.body} key={i}>
                {para}
              </p>
            ))}
          </section>


          <section className={Job.card} id="skills">
            <h2 className={Job.cardTitle}>Skills you would use</h2>
            {content.skillsNote && <p className={Job.body}>{content.skillsNote}</p>}
            <div className="chipRow">
              {content.skills.map((skill) => (
                <span className="jobChip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {content.leadsTo.length > 0 && (
            <section className={Job.card}>
              <h2 className={Job.cardTitle}>Where it can lead</h2>
              {content.leadsTo.map((line) => (
                <p className={Job.body} key={line.label}>
                  <strong>{line.label}:</strong> {line.value}
                </p>
              ))}
            </section>
          )}

          <section className={Job.card} id="entry">
            <h2 className={Job.cardTitle}>How to get in</h2>
            {content.entry.lead && <p className={Job.body}>{content.entry.lead}</p>}
            {content.entry.steps.map((step) => (
              <p className={Job.body} key={step.title}>
                <strong>{step.title}.</strong> {step.detail}
              </p>
            ))}
          </section>

          <section className={Job.card} id="certs">
            <h2 className={Job.cardTitle}>Certifications</h2>
            {content.certs.lead && <p className={Job.body}>{content.certs.lead}</p>}
            {content.certs.items.map((item) => (
              <p className={Job.body} key={item.name}>
                <strong>{item.name}.</strong> {item.detail}
              </p>
            ))}
            {content.certs.unionNote && <p className={Job.muted}>{content.certs.unionNote}</p>}
          </section>

          <section className={Job.card} id="quality">
            <h2 className={Job.cardTitle}>Job quality</h2>
            <div className="qualityRow">
              <Label color={rating.color} variant="soft" size="md">
                {rating.label}
              </Label>
              <span className={Job.muted}>
                Median <Figure>{`$${row.hourly.toFixed(2)}/hr`}</Figure> in {REGION_LABELS[region]}
              </span>
            </div>
            <p className={Job.body}>{rating.note}</p>
          </section>

          <section className={Job.card} id="employers">
            <h2 className={Job.cardTitle}>Employers hiring for this role</h2>
            {employers.length ? (
              <div className="jobEmployers">
                {employers.map((e) => (
                  <div className="jobEmployerRow" key={e.name}>
                    <span>{e.name}</span>
                    <Figure as="div" className="jobEmployerBar">
                      <div className="jobEmployerFill" style={{ width: `${e.pct}%` }} />
                    </Figure>
                    <Figure className="jobEmployerCount">{e.postings}</Figure>
                  </div>
                ))}
              </div>
            ) : (
              <p className={Job.muted}>No employer data for this role yet.</p>
            )}
          </section>
        </main>

        <aside className={Job.rail}>
          <div className={Job.railCard}>
            <div className={Job.railHead}>
              <Map size={14} /> Where this fits
            </div>
            <h3 className={Job.railTitle}>See where this role sits</h3>
            <CareerMapThumb family={content.eyebrow} level={row.careerStage} />
            <p className={Job.railText}>{CAREER_MAP_TEXT}</p>
            <button type="button" className={Job.railBtn} onClick={() => navigate('/career-map')}>
              Open in map <ArrowRight size={14} />
            </button>
          </div>

          {content.aliases.length > 0 && (
            <div className={Job.railCard}>
              <div className={Job.railHead}>Other names for this role</div>
              <p className={Job.railText}>{ALIAS_TEXT}</p>
              <div className="chipRow">
                {content.aliases.map((alias) => (
                  <span className="jobChip" key={alias}>
                    {alias}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
