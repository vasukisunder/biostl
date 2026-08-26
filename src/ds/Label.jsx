import { Label as C, cx } from './classes'

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export function Label({ color = 'slate', variant = 'soft', size = 'sm', children }) {
  return (
    <span
      className={cx(
        C.label,
        C[`variant${capitalize(variant)}`],
        C[`color${capitalize(color)}`],
        C[`size${capitalize(size)}`],
      )}
    >
      {children}
    </span>
  )
}
