import { useSyncExternalStore } from 'react'

// Hash routes (#/games) need no server setup and work on any static host.
export const pages = [
  { path: '/', label: 'Home' },
  { path: '/movies', label: 'Movies', title: 'My Favorite Movies', blurb: 'Live-action films I keep coming back to.' },
  { path: '/animated', label: 'Animated', title: 'My Favorite Animated Movies', blurb: 'Hand-drawn, stop-motion and CG favorites.' },
  { path: '/series', label: 'Series', title: 'My Favorite Series', blurb: 'Shows worth every episode.' },
  { path: '/games', label: 'Games', title: 'My Favorite Games', blurb: 'Worlds I have sunk too many hours into.' },
  { path: '/books', label: 'Books', title: 'My Favorite Books', blurb: 'Stories that stayed with me.' },
]

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function currentPath() {
  const path = window.location.hash.replace(/^#/, '') || '/'
  // unknown routes fall back to Home
  return pages.some((p) => p.path === path) ? path : '/'
}

export function useRoute() {
  return useSyncExternalStore(subscribe, currentPath)
}

export const href = (path) => '#' + path
