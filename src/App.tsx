import { useState, useEffect, useCallback } from 'react'
import type { AppRoute, NavigateOptions } from './types'
import { AppShell } from './components/layout/AppShell'
import { HomePage } from './pages/HomePage'
import { ConcertsPage } from './pages/ConcertsPage'
import { LearnPage } from './pages/LearnPage'
import { BookPage } from './pages/BookPage'
import { MorePage } from './pages/MorePage'

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/concerts',
  '/learn',
  '/book',
  '/more',
])

function getRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return '/'
  const path = window.location.pathname as AppRoute
  return VALID_ROUTES.has(path) ? path : '/'
}

function getConcertTabFromHash(): 'live' | 'listen' {
  if (typeof window === 'undefined') return 'live'
  return window.location.hash === '#listen' ? 'listen' : 'live'
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(getRouteFromLocation)
  const [concertTab, setConcertTab] = useState<'live' | 'listen'>(getConcertTabFromHash)
  const [bookingType, setBookingType] = useState<string | undefined>(undefined)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromLocation())
      setConcertTab(getConcertTabFromHash())
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = useCallback(
    (route: AppRoute, options?: NavigateOptions) => {
      const hash = options?.hash ?? ''
      const nextUrl = `${route}${hash}`

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl)
      }

      if (route === '/concerts') {
        setConcertTab(hash === '#listen' ? 'listen' : 'live')
      }

      if (route === '/book' && options?.bookingType) {
        setBookingType(options.bookingType)
      }

      setCurrentRoute(route)
      window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [],
  )

  return (
    <AppShell currentRoute={currentRoute} onNavigate={handleNavigate}>
      {currentRoute === '/' && <HomePage onNavigate={handleNavigate} />}
      {currentRoute === '/concerts' && (
        <ConcertsPage
          key={concertTab}
          onNavigate={handleNavigate}
          initialTab={concertTab}
        />
      )}
      {currentRoute === '/learn' && <LearnPage onNavigate={handleNavigate} />}
      {currentRoute === '/book' && (
        <BookPage
          key={bookingType ?? 'default'}
          initialBookingType={bookingType}
        />
      )}
      {currentRoute === '/more' && <MorePage onNavigate={handleNavigate} />}
    </AppShell>
  )
}

export default App
