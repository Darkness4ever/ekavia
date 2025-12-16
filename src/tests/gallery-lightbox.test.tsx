import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MasonryGrid } from '../features/gallery/MasonryGrid'
import { Lightbox } from '../features/gallery/Lightbox'
import { type GalleryImage } from '../types'

const images: GalleryImage[] = [
  { id: '1', src: 'test', alt: 'Studio view', tags: ['studio'], category: 'Studio' },
  { id: '2', src: 'test-2', alt: 'Bakehouse counter', tags: ['counter'], category: 'Bakehouse' },
]

function GalleryHarness() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activeImage = activeIndex !== null ? images[activeIndex] : null

  return (
    <>
      <MasonryGrid images={images} onSelect={(_, idx) => setActiveIndex(idx)} />
      <Lightbox
        image={activeImage}
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
        onNext={() => setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length))}
        onPrev={() =>
          setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length))
        }
        hasNext
        hasPrev
      />
    </>
  )
}

describe('Gallery lightbox', () => {
  it('opens when image is clicked', async () => {
    render(<GalleryHarness />)
    await userEvent.click(screen.getByRole('button', { name: /studio view/i }))
    expect(screen.getByText(/studio view/i)).toBeInTheDocument()
  })
})

