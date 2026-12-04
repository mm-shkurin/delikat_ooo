import { describe, expect, it } from 'vitest'
import { clampDismissOffset, lockSwipeAxis, shouldDismissSwipe } from './swipeDownDismiss'

describe('shouldDismissSwipe', () => {
  it('dismisses past distance threshold', () => {
    expect(shouldDismissSwipe({ dy: 120, velocityY: 0 })).toBe(true)
    expect(shouldDismissSwipe({ dy: 119, velocityY: 0 })).toBe(false)
  })

  it('dismisses on fast flick after a short pull', () => {
    expect(shouldDismissSwipe({ dy: 50, velocityY: 0.6 })).toBe(true)
    expect(shouldDismissSwipe({ dy: 30, velocityY: 1 })).toBe(false)
  })
})

describe('clampDismissOffset', () => {
  it('blocks upward pull', () => {
    expect(clampDismissOffset(-40)).toBe(0)
    expect(clampDismissOffset(80)).toBe(80)
  })
})

describe('lockSwipeAxis', () => {
  it('waits for intent, then prefers vertical dismiss', () => {
    expect(lockSwipeAxis({ dy: 2, dx: 1, sheetScrolled: false, locked: null })).toBe(null)
    expect(lockSwipeAxis({ dy: 20, dx: 4, sheetScrolled: false, locked: null })).toBe('dismiss')
  })

  it('yields to horizontal move and scrolled sheet', () => {
    expect(lockSwipeAxis({ dy: 10, dx: 30, sheetScrolled: false, locked: null })).toBe('scroll')
    expect(lockSwipeAxis({ dy: 20, dx: 0, sheetScrolled: true, locked: null })).toBe('scroll')
  })

  it('keeps an existing lock', () => {
    expect(lockSwipeAxis({ dy: 40, dx: 0, sheetScrolled: false, locked: 'scroll' })).toBe('scroll')
  })
})
