import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChartColumn, Compass, House, Library, Map, Menu } from 'lucide-react'
import { Sidebar, NavGroup, NavItem } from '../ds/Sidebar'
import { IconButton } from '../ds/IconButton'
import { Shell, Logo } from '../ds/classes'
import { APP_TITLE, BRAND_HEADING, LOGO, NAV, POWERED_BY, USER } from '../data/site'

const ICONS = { house: House, compass: Compass, chart: ChartColumn, map: Map, library: Library }

function BrandLogo() {
  return (
    <div className="brandBlock">
      <img className={Logo.logo} src={LOGO.src} alt={LOGO.alt} />
      {/* "Powered by" is cased by CSS, and the logo's alt completes the phrase, so
          screen readers announce "Powered by Julius" as words. */}
      <span className="brandTagline">
        <span className="brandTaglineText">Powered by</span>
        <img className="brandTaglineLogo" src={POWERED_BY.src} alt={POWERED_BY.alt} />
      </span>
      <span className="brandHeading">
        <span className="brandHeadingName">{BRAND_HEADING.name}</span>
        <span className="brandHeadingRegion">{BRAND_HEADING.region}</span>
      </span>
    </div>
  )
}

export function AppShell({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const go = (path) => {
    navigate(path)
    setDrawerOpen(false)
  }

  const items = NAV.map((entry) => {
    if (entry.children) {
      const containsCurrent = entry.children.some((c) => c.path === pathname)
      return (
        <NavGroup
          key={entry.label}
          icon={ICONS[entry.icon]}
          label={entry.label}
          defaultExpanded={containsCurrent}
        >
          {entry.children.map((child) => (
            <NavItem key={child.path} selected={pathname === child.path} onClick={() => go(child.path)}>
              {child.label}
            </NavItem>
          ))}
        </NavGroup>
      )
    }
    return (
      <NavItem
        key={entry.path}
        icon={ICONS[entry.icon]}
        selected={pathname === entry.path}
        onClick={() => go(entry.path)}
      >
        {entry.label}
      </NavItem>
    )
  })

  return (
    <div className={Shell.shell}>
      <div className={Shell.desktopSidebar}>
        <Sidebar user={USER} logo={<BrandLogo />}>
          {items}
        </Sidebar>
      </div>
      <Sidebar mobile open={drawerOpen} onOpenChange={setDrawerOpen} user={USER} logo={<BrandLogo />}>
        {items}
      </Sidebar>
      <div className={Shell.main}>
        <header className={Shell.topbar}>
          <IconButton icon={Menu} label="Open menu" color="standard" onClick={() => setDrawerOpen(true)} />
          <span className={Shell.topbarTitle}>{APP_TITLE}</span>
        </header>
        <main className={Shell.content}>{children}</main>
      </div>
    </div>
  )
}
