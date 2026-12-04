import { useCallback, useRef, useState } from 'react'
import { clampDismissOffset, lockSwipeAxis, shouldDismissSwipe } from './swipeDownDismiss'

/**
 * Pointer swipe-down to dismiss a sheet/panel.
 * Yields to nested `.dish-sheet` scroll when that region is scrolled.
 * @param {{ onDismiss: () => void, enabled?: boolean }} args
 */
export function useSwipeDownDismiss({ onDismiss, enabled = true }) {
  const [offsetY, setOffsetY] = useState(0)
  const [dragging, setDragging] = useState(false)
  const track = useRef({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastY: 0,
    lastT: 0,
    velocityY: 0,
    locked: /** @type {'dismiss' | 'scroll' | null} */ (null),
    sheetScrolled: false,
  })

  const reset = useCallback(() => {
    track.current.pointerId = null
    track.current.locked = null
    setOffsetY(0)
    setDragging(false)
  }, [])

  const onPointerDown = useCallback(
    (event) => {
      if (!enabled) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      const sheet = event.target instanceof Element ? event.target.closest('.dish-sheet') : null
      track.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastY: event.clientY,
        lastT: event.timeStamp,
        velocityY: 0,
        locked: null,
        sheetScrolled: Boolean(sheet && sheet.scrollTop > 0),
      }
      event.currentTarget.setPointerCapture?.(event.pointerId)
    },
    [enabled],
  )

  const onPointerMove = useCallback((event) => {
    const t = track.current
    if (t.pointerId !== event.pointerId) return

    const dy = event.clientY - t.startY
    const dx = event.clientX - t.startX
    const dt = Math.max(1, event.timeStamp - t.lastT)
    t.velocityY = (event.clientY - t.lastY) / dt
    t.lastY = event.clientY
    t.lastT = event.timeStamp

    t.locked = lockSwipeAxis({
      dy,
      dx,
      sheetScrolled: t.sheetScrolled,
      locked: t.locked,
    })
    if (t.locked !== 'dismiss') return

    event.preventDefault()
    setDragging(true)
    setOffsetY(clampDismissOffset(dy))
  }, [])

  const onPointerUp = useCallback(
    (event) => {
      const t = track.current
      if (t.pointerId !== event.pointerId) return
      const dy = clampDismissOffset(event.clientY - t.startY)
      const dismiss =
        t.locked === 'dismiss' &&
        shouldDismissSwipe({ dy, velocityY: Math.max(0, t.velocityY) })
      reset()
      if (dismiss) onDismiss()
    },
    [onDismiss, reset],
  )

  const onPointerCancel = useCallback(
    (event) => {
      if (track.current.pointerId !== event.pointerId) return
      reset()
    },
    [reset],
  )

  return {
    offsetY,
    dragging,
    panelProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      style: {
        transform: offsetY ? `translateY(${offsetY}px)` : undefined,
        opacity: offsetY ? Math.max(0.35, 1 - offsetY / 420) : undefined,
        transition: dragging ? 'none' : 'transform 180ms ease, opacity 180ms ease',
        touchAction: dragging ? 'none' : undefined,
      },
      className: dragging ? 'is-swiping' : undefined,
    },
  }
}
