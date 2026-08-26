import { IconButton as C, cx } from './classes'

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export function IconButton({ icon: Icon, label, color = 'standard', size = 'md', onClick }) {
  const px = size === 'sm' ? 16 : size === 'lg' ? 24 : 20
  return (
    <button
      aria-label={label}
      className={cx(C.iconButton, C[`color${capitalize(color)}`], C[`size${capitalize(size)}`])}
      onClick={onClick}
    >
      <Icon size={px} aria-hidden="true" />
    </button>
  )
}
