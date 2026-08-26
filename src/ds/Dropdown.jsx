import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Dropdown as C, cx } from './classes'

const MENU = 'DropdownMenu-module_menu_pPMCg'
const ITEM = 'DropdownItem-module_item_nm45-'
const ITEM_CONTENT = 'DropdownItem-module_content_G5xmr'

export function Dropdown({
  size = 'lg',
  label,
  // Renders "Label: Value" inside the trigger instead of stacking a label above
  // it — the compact filter-pill treatment.
  inlineLabel,
  placeholder = 'Select...',
  displayValue,
  helperText,
  error,
  disabled,
  options,
  onSelect,
  className,
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const rootRef = useRef(null)
  const message = error || helperText

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [open])

  const choose = (opt) => {
    onSelect?.(opt)
    setOpen(false)
  }

  return (
    <div
      ref={rootRef}
      className={cx(
        C.dropdownRoot,
        size === 'sm' ? C.sizeSm : C.sizeLg,
        open && C.open,
        error && C.dropdownError,
        disabled && C.dropdownDisabled,
        className,
      )}
    >
      {label && (
        <div className={C.dropdownLabelRow}>
          <span id={id} className={C.dropdownLabel}>
            {label}
          </span>
        </div>
      )}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={label ? id : undefined}
        disabled={disabled}
        className={C.trigger}
        onClick={() => setOpen((o) => !o)}
      >
        {/* Trailing space is trimmed visually (flex gap does the spacing) but stays
            in the text content, so the accessible name reads "Region: Value". */}
        {inlineLabel && <span className="filterChipLabel">{`${inlineLabel}: `}</span>}
        {displayValue ? (
          <span className={cx(C.displayValue, inlineLabel && 'filterChipValue')}>{displayValue}</span>
        ) : (
          <span className={C.placeholder}>{placeholder}</span>
        )}
        <ChevronDown size={16} className={C.chevron} aria-hidden="true" />
      </button>
      {open && !disabled && (
        <div className={C.dropdownMenu}>
          <div className={MENU} role="listbox">
            {options?.length ? (
              options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={opt.label === displayValue}
                  className={ITEM}
                  onClick={() => choose(opt)}
                >
                  <span className={ITEM_CONTENT}>{opt.label}</span>
                </button>
              ))
            ) : (
              <div className={C.noResults}>No results</div>
            )}
          </div>
        </div>
      )}
      {message && <p className={C.dropdownHelperText}>{message}</p>}
    </div>
  )
}
