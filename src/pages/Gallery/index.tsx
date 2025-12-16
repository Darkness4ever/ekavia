import { useMemo, useState } from 'react'
import { SEO } from '../../components/common/SEO'
import { PageContainer } from '../../components/layout/PageContainer'
import { Section } from '../../components/common/Section'
import { MasonryGrid } from '../../features/gallery/MasonryGrid'
import { Lightbox } from '../../features/gallery/Lightbox'
import { galleryImages } from '../../data/gallery'
import { Badge } from '../../components/ui/Badge'
import { type GalleryImage } from '../../types'

const categories = ['All', ...Array.from(new Set(galleryImages.map((g) => g.category).filter(Boolean)))].filter(
  Boolean,
) as string[]

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (filter === 'All' ? galleryImages : galleryImages.filter((img) => img.category === filter)),
    [filter],
  )

  const activeImage = activeIndex !== null ? filtered[activeIndex] : null

  const handleNavigate = (direction: 'next' | 'prev') => {
    if (activeIndex === null || filtered.length === 0) return
    if (direction === 'next') {
      setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length))
    } else {
      setActiveIndex((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length))
    }
  }

  return (
    <div className="grain min-h-screen">
      <SEO title="Gallery | Ekaiva Bakehouse" description="Peek into the airy bakehouse, studio, and lilac rituals." />
      <PageContainer className="pt-24 pb-16">
        <Section kicker="Gallery" title="Soft glimpses" description="Textures, pastries, and studio moments." />
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3 py-1 text-sm transition ${
                filter === cat ? 'bg-primary/30 text-charcoal shadow-card' : 'bg-surface text-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <MasonryGrid images={filtered} onSelect={(_, idx) => setActiveIndex(idx)} />
      </PageContainer>
      <Lightbox
        image={activeImage}
        open={activeIndex !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
        onNext={() => handleNavigate('next')}
        onPrev={() => handleNavigate('prev')}
        hasNext={filtered.length > 1}
        hasPrev={filtered.length > 1}
      />
    </div>
  )
}

