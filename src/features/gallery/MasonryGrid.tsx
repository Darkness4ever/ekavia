import { type GalleryImage } from '../../types'
import { cn } from '../../utils'
import { SkeletonImage } from '../../components/ui/SkeletonImage'

interface MasonryGridProps {
  images: GalleryImage[]
  onSelect: (image: GalleryImage, index: number) => void
}

export function MasonryGrid({ images, onSelect }: MasonryGridProps) {
  return (
    <div className="columns-2 gap-3 sm:columns-3">
      {images.map((image, index) => (
        <button
          key={image.id}
          onClick={() => onSelect(image, index)}
          className="mb-3 block w-full overflow-hidden rounded-2xl bg-charcoal/5 focus-ring"
        >
          <SkeletonImage
            src={image.src}
            alt={image.alt}
            className={cn('w-full object-cover transition hover:scale-[1.02]')}
            loading="lazy"
          />
        </button>
      ))}
    </div>
  )
}

