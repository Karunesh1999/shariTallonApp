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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Student Performances" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {STUDENT_GALLERY.map((item) => (
          <KidsContentCard
            key={item.id}
            eyebrow={item.category}
            title={item.title}
            image={item.image}
          >
            {item.videoUrl && (
              <div className="mt-3 w-full aspect-video rounded-[14px] overflow-hidden bg-black">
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
