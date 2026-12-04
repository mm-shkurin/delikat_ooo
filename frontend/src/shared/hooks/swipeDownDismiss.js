/** @param {{ dy: number, velocityY: number, threshold?: number, velocityThreshold?: number }} args */
export function shouldDismissSwipe({
  dy,
  velocityY,
  threshold = 120,
  velocityThreshold = 0.55,
}) {
  if (dy >= threshold) return true
  return dy > 40 && velocityY >= velocityThreshold
}

/** Keep the panel from dragging upward past rest. */
export function clampDismissOffset(dy) {
  return Math.max(0, dy)
}

/**
 * Decide whether a pointer move should own dismiss vs nested scroll.
 * @param {{ dy: number, dx: number, sheetScrolled: boolean, locked: 'dismiss' | 'scroll' | null }} args
 * @returns {'dismiss' | 'scroll' | null}
 */
export function lockSwipeAxis({ dy, dx, sheetScrolled, locked }) {
  if (locked) return locked
  if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return null
  if (Math.abs(dx) > Math.abs(dy)) return 'scroll'
  if (dy < 0) return 'scroll'
  if (sheetScrolled) return 'scroll'
  return 'dismiss'
}
