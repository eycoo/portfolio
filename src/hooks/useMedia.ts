import { useSyncExternalStore } from 'react'

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const FINE_POINTER = '(hover: hover) and (pointer: fine)'

export function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', notify)
      return () => media.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** True when the visitor allows motion and uses a mouse or trackpad. */
export function useRichPointer() {
  return useMedia(`${MOTION_OK} and ${FINE_POINTER}`)
}
