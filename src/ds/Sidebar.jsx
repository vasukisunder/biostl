import { useState } from 'react'
import { X } from 'lucide-react'
import { Sidebar as C, cx } from './classes'

export function NavItem({ icon: Icon, selected, onClick, children }) {
  return (
    <button
      type="button"
      aria-current={selected ? 'page' : undefined}
      className={cx(C.navItem, selected && C.navItemSelected)}
      onClick={onClick}
    >
      {Icon && <Icon size={16} aria-hidden="true" />}
      <span className={C.navItemLabel}>{children}</span>
    </button>
  )
}

export function NavGroup({ icon: Icon, label, defaultExpanded = false, children }) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  return (
    <div className={C.navGroup} role="group" aria-label={label}>
      <button
        type="button"
        aria-expanded={expanded}
        className={cx(C.navItem, C.navGroupParent, expanded && C.navGroupParentExpanded)}
        onClick={() => setExpanded((e) => !e)}
      >
        {Icon && <Icon size={16} aria-hidden="true" />}
        <span className={C.navItemLabel}>{label}</span>
      </button>
      {expanded && <div className={C.navGroupChildren}>{children}</div>}
    </div>
  )
}

function UserSection({ user, footer }) {
  const initial = user?.name?.charAt(0) ?? ''
  return (
    <div className={C.userSection}>
      {footer}
      <div className={C.userRow}>
        <div className={C.userAvatar}>
          <span>{initial}</span>
        </div>
        <div className={C.userInfo}>
          <span className={C.userName}>{user?.name}</span>
        </div>
      </div>
    </div>
  )
}

export function Sidebar({ mobile = false, open = false, onOpenChange, user, logo, footer, children }) {
  if (mobile) {
    return (
      <>
        {open && <div className={C.overlay} onClick={() => onOpenChange?.(false)} />}
        <aside aria-label="Main navigation" className={cx(C.drawer, open && C.drawerOpen)}>
          <div className={C.drawerHeader}>
            {logo}
            <button
              type="button"
              aria-label="Close navigation"
              className={C.drawerClose}
              onClick={() => onOpenChange?.(false)}
            >
              <X size={20} />
            </button>
          </div>
          <nav className={C.navSection}>{children}</nav>
          <UserSection user={user} footer={footer} />
        </aside>
      </>
    )
  }

  return (
    <aside aria-label="Main navigation" className={C.sidebar}>
      <div className={C.logoSection}>{logo}</div>
      <nav className={C.navSection}>{children}</nav>
      <UserSection user={user} footer={footer} />
    </aside>
  )
}
