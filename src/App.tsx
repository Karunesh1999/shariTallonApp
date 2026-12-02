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
import { AgeSelectionPage } from './pages/kids/AgeSelectionPage'
import { InteractiveVideosPage } from './pages/kids/InteractiveVideosPage'
import { KidsSongsPage } from './pages/kids/KidsSongsPage'
import { SingAlongPage } from './pages/kids/SingAlongPage'
import { MusicalActivitiesPage } from './pages/kids/MusicalActivitiesPage'
import { TapRhythmGamePage } from './pages/kids/TapRhythmGamePage'
import { AnimalSoundQuizPage } from './pages/kids/AnimalSoundQuizPage'
import { DanceMovementPage } from './pages/kids/DanceMovementPage'
import { MusicStoriesPage } from './pages/kids/MusicStoriesPage'
import { ParentZonePage } from './pages/kids/ParentZonePage'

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
  '/kids/age',
  '/kids/videos',
  '/kids/songs',
  '/kids/sing-along',
  '/kids/activities',
  '/kids/rhythm',
  '/kids/animals',
  '/kids/dance',
  '/kids/stories',
  '/kids/parents',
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
  const [selectedSongId, setSelectedSongId] = useState<string | undefined>(undefined)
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
      if (options?.albumId) setSelectedAlbumId(options.albumId)
      if (options?.songId) setSelectedSongId(options.songId)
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
      {currentRoute === '/kids/age' && (
        <AgeSelectionPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/videos' && (
        <InteractiveVideosPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/songs' && (
        <KidsSongsPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/sing-along' && (
        <SingAlongPage onNavigate={handleNavigate} songId={selectedSongId} />
      )}
      {currentRoute === '/kids/activities' && (
        <MusicalActivitiesPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/rhythm' && (
        <TapRhythmGamePage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/animals' && (
        <AnimalSoundQuizPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/dance' && (
        <DanceMovementPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/stories' && (
        <MusicStoriesPage onNavigate={handleNavigate} />
      )}
      {currentRoute === '/kids/parents' && (
        <ParentZonePage onNavigate={handleNavigate} />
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
