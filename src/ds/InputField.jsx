import { useId } from 'react'
import { InputField as C, cx } from './classes'

export function InputField({
  size = 'lg',
  label,
  placeholder,
  value,
  onChange,
  disabled,
  className,
  icon: Icon,
}) {
  const id = useId()
  return (
    <div
      className={cx(
        C.inputFieldRoot,
        size === 'sm' ? C.sizeSm : C.sizeLg,
        disabled && C.inputFieldDisabled,
        className,
      )}
    >
      {label && (
        <div className={C.inputFieldLabelRow}>
          <label htmlFor={id} className={C.inputFieldLabel}>
            {label}
          </label>
        </div>
      )}
      <div className={C.inputContainer}>
        {Icon && <Icon size={16} className={C.inputIcon} aria-hidden="true" />}
        <input
          className={C.input}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </div>
  )
}
