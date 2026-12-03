import React from 'react'
import type { NavigateFn } from '../../types'
import { STUDENT_GALLERY } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsContentCard } from '../../components/kids/KidsContentCard'

interface StudentGalleryPageProps {
  onNavigate: NavigateFn
}

export const StudentGalleryPage: React.FC<StudentGalleryPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Student Performances"
        onNavigate={onNavigate}
        bgClass="bg-kids-lavender/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Original photographs and recital moments of Shari’s students playing
          instruments, performing piano recitals, and participating in concerts.
        </p>

        {STUDENT_GALLERY.map((item) => (
          <KidsContentCard
            key={item.id}
            eyebrow={item.category}
            title={item.title}
            description={item.caption}
            image={item.image}
          >
            {item.videoUrl && (
              <div className="mt-3 w-full aspect-video rounded-lg overflow-hidden bg-black">
                <video
                  src={item.videoUrl}
                  poster={item.image}
                  controls
                  playsInline
                  className="w-full h-full object-cover [&:fullscreen]:object-contain bg-black"
                />
              </div>
            )}
          </KidsContentCard>
        ))}
      </main>

      <KidsBottomNavigation currentRoute="/kids/gallery" onNavigate={onNavigate} />
    </div>
  )
}
