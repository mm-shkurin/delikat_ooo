import { useEffect } from 'react'
import { createPortal } from 'react-dom'

/**
 * Side drawer for mobile nav — portaled to body so hero overflow:hidden cannot clip it.
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   children: import('react').ReactNode,
 *   glass?: boolean,
 * }} props
 */
export function MobileNavDrawer({ open, onClose, children, glass = false }) {
  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <>
      <button
        type="button"
        className={`menu-scrim${open ? ' open' : ''}`}
        aria-label="Закрыть меню"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <nav
        className={`menu-drawer${glass ? ' glass' : ''}${open ? ' open' : ''}`}
        id="menu-pop"
        aria-hidden={!open}
        aria-label="Мобильное меню"
      >
        <div className="menu-drawer-head">
          <span className="menu-drawer-title">Меню</span>
          <button type="button" className="menu-drawer-close" aria-label="Закрыть" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </nav>
    </>,
    document.body,
  )
}
