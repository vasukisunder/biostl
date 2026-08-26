import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Band } from '../ds/classes'

export function PageHeader({ title, subtitle, showBack = true, action }) {
  const navigate = useNavigate()
  return (
    <header className={Band.band}>
      <div className={Band.inner}>
        <div className={Band.text}>
          {showBack && (
            <button type="button" className={Band.back} onClick={() => navigate(-1)}>
              <ChevronLeft size={16} />
              Back
            </button>
          )}
          <h1 className={Band.title}>{title}</h1>
          {subtitle && <p className={Band.subtitle}>{subtitle}</p>}
        </div>
        {action && <div className={Band.action}>{action}</div>}
      </div>
    </header>
  )
}
