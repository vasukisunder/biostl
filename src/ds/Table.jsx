import { useMemo, useState } from 'react'
import { Table as C, cx } from './classes'

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export function SortIcon({ direction }) {
  if (direction === 'asc') {
    return (
      <svg width="10" height="10" viewBox="0 0 10 10" className={C.sortIcon} aria-hidden="true">
        <path d="M5 2 L9 8 L1 8 Z" fill="currentColor" />
      </svg>
    )
  }
  if (direction === 'desc') {
    return (
      <svg width="10" height="10" viewBox="0 0 10 10" className={C.sortIcon} aria-hidden="true">
        <path d="M5 8 L1 2 L9 2 Z" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg width="8" height="12" viewBox="0 0 8 12" className={cx(C.sortIcon, C.sortIconInactive)} aria-hidden="true">
      <path d="M4 0 L8 4 L0 4 Z" fill="currentColor" />
      <path d="M4 12 L0 8 L8 8 Z" fill="currentColor" />
    </svg>
  )
}

export function DataTable({
  columns,
  data,
  getRowKey,
  headerVariant = 'default',
  defaultSortBy,
  defaultSortDirection = 'asc',
  onRowClick,
}) {
  const [sortBy, setSortBy] = useState(defaultSortBy)
  const [direction, setDirection] = useState(defaultSortDirection)

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sortBy)
    if (!col?.sortValue) return data
    const factor = direction === 'asc' ? 1 : -1
    return [...data].sort((a, b) => {
      const av = col.sortValue(a)
      const bv = col.sortValue(b)
      if (av < bv) return -1 * factor
      if (av > bv) return 1 * factor
      return 0
    })
  }, [columns, data, sortBy, direction])

  const toggle = (key) => {
    if (key === sortBy) {
      setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      // A newly-selected column starts descending, matching the reference.
      setSortBy(key)
      setDirection('desc')
    }
  }

  return (
    <div className={C.tableRoot}>
      <table className={cx(C.table, headerVariant === 'dark' && C.headerDark)}>
        <thead className={C.thead}>
          <tr>
            {columns.map((col) => {
              const align = col.align ?? (col.numeric ? 'right' : 'left')
              const active = col.sortable && sortBy === col.key
              const ariaSort = active ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={col.sortable ? ariaSort : undefined}
                  className={cx(C.th, C[`align${capitalize(align)}`], col.numeric && C.numeric)}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className={C.sortButton}
                      aria-label={`Sort by ${col.label}`}
                      onClick={() => toggle(col.key)}
                    >
                      <span>{col.label}</span>
                      <SortIcon direction={active ? direction : 'none'} />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => {
            const clickable = Boolean(onRowClick)
            return (
              <tr
                key={getRowKey(row)}
                className={cx(clickable && C.rowClickable)}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onClick={clickable ? (e) => onRowClick(row, e) : undefined}
                onKeyDown={
                  clickable
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onRowClick(row, e)
                        }
                      }
                    : undefined
                }
              >
                {columns.map((col) => {
                  const align = col.align ?? (col.numeric ? 'right' : 'left')
                  return (
                    <td
                      key={col.key}
                      className={cx(C.td, C[`align${capitalize(align)}`], col.numeric && C.numeric)}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
