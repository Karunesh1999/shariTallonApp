import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface AnimalSoundQuizPageProps {
  onNavigate: NavigateFn
}

const QUIZ_ROUNDS = [
  {
    promptSound: 'Woof! Woof!',
    answerId: 'puppy',
  },
  {
    promptSound: 'Tweet! Tweet!',
    answerId: 'bird',
  },
  {
    promptSound: 'Hop! Hop!',
    answerId: 'bunny',
  },
  {
    promptSound: 'Buzz! Buzz!',
    answerId: 'bee',
  },
  {
    promptSound: 'Chirp! Chirp!',
    answerId: 'bird',
  },
]

const ANIMAL_OPTIONS = [
  { id: 'puppy', name: 'Puppy', icon: 'pets', bg: 'bg-kids-pink', text: 'text-on-kids-pink' },
  { id: 'bird', name: 'Little Bird', icon: 'flutter_dash', bg: 'bg-kids-mint', text: 'text-on-kids-mint' },
  { id: 'bunny', name: 'Bunny', icon: 'cruelty_free', bg: 'bg-kids-lavender', text: 'text-on-kids-lavender' },
  { id: 'bee', name: 'Honey Bee', icon: 'emoji_nature', bg: 'bg-kids-yellow', text: 'text-on-kids-yellow' },
]

export const AnimalSoundQuizPage: React.FC<AnimalSoundQuizPageProps> = ({
  onNavigate,
}) => {
  const [roundIdx, setRoundIdx] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [playingHint, setPlayingHint] = useState(false)

  const round = QUIZ_ROUNDS[roundIdx]
  const isCorrect = selectedId === round.answerId

  const handleSelect = (id: string) => {
    setSelectedId(id)
    window.setTimeout(() => {
      setSelectedId(null)
      setRoundIdx((prev) => (prev + 1) % QUIZ_ROUNDS.length)
    }, 900)
  }

  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-yellow via-surface to-kids-mint flex flex-col justify-between px-page-margin py-section">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/kids/activities')}
          aria-label="Back"
          className="w-11 h-11 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-yellow">
          Animal Sound Quiz
        </h1>
        <span className="px-gutter-md py-gutter-xs rounded-full bg-surface-container font-label text-label-md tabular-nums shadow-sm">
          {roundIdx + 1} / {QUIZ_ROUNDS.length}
        </span>
      </header>

      <section className="flex flex-col items-center gap-section my-auto">
        {/* Sound Prompt Card */}
        <div className="w-full rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
          <button
            type="button"
            onClick={() => {
              setPlayingHint(true)
              window.setTimeout(() => setPlayingHint(false), 1000)
            }}
            aria-label="Play animal sound"
            className={`w-20 h-20 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center cursor-pointer transition-transform ${
              playingHint ? 'scale-110' : 'active:scale-95'
            }`}
          >
            <MaterialIcon name="volume_up" className="text-[40px]" filled />
          </button>
          <h2 className="font-title text-title-lg text-on-surface">
            Which friend makes this sound?
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            {playingHint ? `Playing: "${round.promptSound}"` : 'Tap the speaker to hear it again'}
          </p>
        </div>

        {/* 2x2 Large Answer Cards */}
        <div className="grid grid-cols-2 gap-gutter-md w-full">
          {ANIMAL_OPTIONS.map((opt) => {
            const chosen = selectedId === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                className={`rounded-xl ${opt.bg} p-gutter-lg shadow-sm flex flex-col items-center gap-gutter-sm min-h-[120px] justify-center cursor-pointer active:scale-95 transition-transform ${
                  chosen && isCorrect
                    ? 'ring-4 ring-success'
                    : chosen && !isCorrect
                      ? 'ring-4 ring-error'
                      : ''
                }`}
              >
                <MaterialIcon name={opt.icon} className={`text-[36px] ${opt.text}`} />
                <span className={`font-title text-title-sm ${opt.text}`}>
                  {opt.name}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <footer className="text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          {selectedId
            ? isCorrect
              ? 'Yay! That is right!'
              : 'Oops, listen again!'
            : 'Tap an animal card to answer'}
        </p>
      </footer>
    </main>
  )
}
