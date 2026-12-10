import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const titles = { '/': 'Bicycle repair', '/services': 'Services and prices', '/contact': 'Contact' }

// On route change: set the title, scroll up and move focus to the new content.
function ScrollToTop() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    document.title = `${titles[pathname] ?? 'Home'} | PEDAL MEDICS`
    if (previous.current === pathname) return
    previous.current = pathname
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

export default ScrollToTop
