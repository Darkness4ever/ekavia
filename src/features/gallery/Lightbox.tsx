import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { SkeletonImage } from '../../components/ui/SkeletonImage'
import { type GalleryImage } from '../../types'

interface LightboxProps {
  image?: GalleryImage | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onPrev: () => void
  onNext: () => void
  hasPrev: boolean
  hasNext: boolean
}

export function Lightbox({ image, open, onOpenChange, onPrev, onNext, hasPrev, hasNext }: LightboxProps) {
  if (!image) return null

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={image.alt}
      description={image.category ? `Captured in ${image.category}` : 'Gallery preview'}
      variant="modal"
    >
      <div className="space-y-4">
        <div className="relative">
          <SkeletonImage
            src={image.src}
            alt={image.alt}
            className="max-h-[70vh]"
            wrapperClassName="rounded-2xl"
          />
          <div className="absolute inset-y-1/2 left-0 right-0 flex items-center justify-between px-2">
            {hasPrev ? (
              <Button
                aria-label="Previous image"
                variant="secondary"
                size="sm"
                className="rounded-full bg-surface/80 backdrop-blur"
                onClick={onPrev}
              >
                ‹
              </Button>
            ) : (
              <span />
            )}
            {hasNext ? (
              <Button
                aria-label="Next image"
                variant="secondary"
                size="sm"
                className="rounded-full bg-surface/80 backdrop-blur"
                onClick={onNext}
              >
                ›
              </Button>
            ) : (
              <span />
            )}
          </div>
        </div>
        {image.category ? <p className="text-sm text-muted">{image.category}</p> : null}
        <div className="flex flex-wrap gap-2">
          {image.tags?.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Modal>
  )
}

