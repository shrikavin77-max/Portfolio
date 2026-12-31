/**
 * Magnetic button handlers for subtle physical attraction to pointer
 * Self-contained using e.currentTarget (no refs needed)
 */
export const handleMagneticMove = (e, strength = 0.2) => {
  if (typeof window === 'undefined') return
  if (
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }
  const rect = e.currentTarget.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const dx = (e.clientX - centerX) * strength
  const dy = (e.clientY - centerY) * strength
  e.currentTarget.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
}

export const handleMagneticLeave = (e) => {
  e.currentTarget.style.transform = 'translate3d(0px, 0px, 0)'
}
