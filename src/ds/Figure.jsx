import { REDACT_FIGURES } from '../data/site'
import { cx } from './classes'

/**
 * A quantitative value — posting count, wage, growth rate, employer volume.
 * Blurred when REDACT_FIGURES is on, so every redacted number goes through one
 * place rather than each page deciding for itself.
 */
export function Figure({ as: Tag = 'span', className, children }) {
  return <Tag className={cx(className, REDACT_FIGURES && 'redacted')}>{children}</Tag>
}
