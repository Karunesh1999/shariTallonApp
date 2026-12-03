import { useState, useEffect, useCallback } from 'react'
import type { AppRoute, NavigateOptions } from './types'
import { AppProvider } from './context/AppContext'

import { SplashPage } from './pages/onboarding/SplashPage'
import { ChooseExperiencePage } from './pages/onboarding/ChooseExperiencePage'

import { MusicHomePage } from './pages/music/MusicHomePage'
import { RadioPlayerPage } from './pages/music/RadioPlayerPage'
import { NowPlayingPage } from './pages/music/NowPlayingPage'
import { TrendingTracksPage } from './pages/music/TrendingTracksPage'
import { AlbumsPage } from './pages/music/AlbumsPage'
import { AlbumDetailsPage } from './pages/music/AlbumDetailsPage'
import { PlaylistsPage } from './pages/music/PlaylistsPage'
import { ArtistProfilePage } from './pages/music/ArtistProfilePage'

import { KidsHomePage } from './pages/kids/KidsHomePage'
import { KidsConcertsPage } from './pages/kids/KidsConcertsPage'
import { KidsVideosPage } from './pages/kids/KidsVideosPage'
import { KidsSongsPage } from './pages/kids/KidsSongsPage'
import { PreschoolMusicPage } from './pages/kids/PreschoolMusicPage'
import { CommunityProgramsPage } from './pages/kids/CommunityProgramsPage'
import { MusicalInstrumentsPage } from './pages/kids/MusicalInstrumentsPage'
import { KidsLessonsPage } from './pages/kids/KidsLessonsPage'
import { MusicalTheatrePage } from './pages/kids/MusicalTheatrePage'
import { StudentGalleryPage } from './pages/kids/StudentGalleryPage'
import { ParentsEducatorsPage } from './pages/kids/ParentsEducatorsPage'
import { KidsBookPage } from './pages/kids/KidsBookPage'

import { ConcertsEventsPage } from './pages/services/ConcertsEventsPage'
import { BookShariPage } from './pages/services/BookShariPage'
import { MusicLessonsPage } from './pages/services/MusicLessonsPage'
import { ProfileSettingsPage } from './pages/services/ProfileSettingsPage'

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/choose',
  '/music',
  '/radio',
  '/now-playing',
  '/trending',
  '/albums',
  '/album',
  '/playlists',
  '/artist',
  '/kids',
  '/kids/concerts',
  '/kids/videos',
  '/kids/songs',
  '/kids/preschool',
  '/kids/programs',
  '/kids/instruments',
  '/kids/lessons',
  '/kids/theatre',
  '/kids/gallery',
  '/kids/educators',
  '/kids/book',
  '/concerts',
  '/book',
  '/lessons',
  '/profile',
])

function getRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return '/'
  const path = window.location.pathname as AppRoute
  return VALID_ROUTES.has(path) ? path : '/'
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(getRouteFromLocation)
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | undefined>(undefined)
  const [selectedConcertId, setSelectedConcertId] = useState<string | undefined>(undefined)
  const [selectedVideoId, setSelectedVideoId] = useState<string | undefined>(undefined)
  const [programInterest, setProgramInterest] = useState<string | undefined>(undefined)
  const [bookingType, setBookingType] = useState<string | undefined>(undefined)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromLocation())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNavigate = useCallback(
    (route: AppRoute, options?: NavigateOptions) => {
      if (window.location.pathname !== route) {
        window.history.pushState({}, '', route)
      }
      setSelectedConcertId(options?.concertId)
      setSelectedVideoId(options?.videoId)
      if (options?.albumId) setSelectedAlbumId(options.albumId)
      if (options?.programInterest) setProgramInterest(options.programInterest)
      if (options?.bookingType) setBookingType(options.bookingType)

      setCurrentRoute(route)
      window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [],
  )

  return (
    <AppProvider>
      {currentRoute === '/' && <SplashPage onNavigate={handleNavigate} />}
      {currentRoute === '/choose' && (
        <ChooseExperiencePage onNavigate={handleNavigate} />
      )}

      {currentRoute === '/music' && <MusicHomePage onNavigate={handleNavigate} />}
      {currentRoute === '/radio' && <RadioPlayerPage onNavigate={handleNavigate} />}
      {currentRoute === '/now-playing' && (
        <NowPlayingPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/trending' && (
        <TrendingTracksPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/albums' && <AlbumsPage onNavigate={handleNavigate} />}
      {currentRoute === '/album' && (
        <AlbumDetailsPage onNavigate={handleNavigate} albumId={selectedAlbumId} />
      )}
      {currentRoute === '/playlists' && (
        <PlaylistsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/artist' && (
        <ArtistProfilePage onNavigate={handleNavigate} />
      )}

      {currentRoute === '/kids' && <KidsHomePage onNavigate={handleNavigate} />}
      {currentRoute === '/kids/concerts' && (
        <KidsConcertsPage
          key={selectedConcertId ?? 'list'}
          onNavigate={handleNavigate}
          initialConcertId={selectedConcertId}
        />
      )}
      {currentRoute === '/kids/videos' && (
        <KidsVideosPage
          key={selectedVideoId ?? 'default'}
          onNavigate={handleNavigate}
          initialVideoId={selectedVideoId}
        />
      )}
      {currentRoute === '/kids/songs' && (
        <KidsSongsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/preschool' && (
        <PreschoolMusicPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/programs' && (
        <CommunityProgramsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/instruments' && (
        <MusicalInstrumentsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/lessons' && (
        <KidsLessonsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/theatre' && (
        <MusicalTheatrePage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/gallery' && (
        <StudentGalleryPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/educators' && (
        <ParentsEducatorsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/book' && (
        <KidsBookPage
          key={programInterest ?? 'default'}
          onNavigate={handleNavigate}
          initialInterest={programInterest}
        />
      )}

      {currentRoute === '/concerts' && (
        <ConcertsEventsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/book' && (
        <BookShariPage
          key={bookingType ?? 'default'}
          onNavigate={handleNavigate}
          initialBookingType={bookingType}
        />
      )}
      {currentRoute === '/lessons' && (
        <MusicLessonsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/profile' && (
        <ProfileSettingsPage onNavigate={handleNavigate} />
      )}
    </AppProvider>
  )
}

export default App
