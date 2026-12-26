import VideoPlayer from './VideoPlayer'
import type { VideoItem } from '@/types/videos'

export default function VideoCard({ video, index }: { video: VideoItem; index: number }) {
  return (
    <article className="group">
      <div className="relative aspect-video overflow-hidden bg-neutral-200">
        <VideoPlayer src={video.src} poster={video.poster} hoverScale />
        <span className="absolute left-4 top-4 text-[10px] tracking-[0.2em] text-white mix-blend-difference">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-foreground/45">
            {[video.category, video.year].filter(Boolean).join(' · ')}
          </p>
          <h3 className="font-serif text-2xl tracking-tight transition-opacity duration-300 group-hover:opacity-60 sm:text-3xl">
            {video.title}
          </h3>
        </div>
       
      </div>
    </article>
  )
}