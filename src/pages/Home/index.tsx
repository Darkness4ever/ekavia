import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Star } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { SkeletonImage } from '../../components/ui/SkeletonImage'
import { Section } from '../../components/common/Section'
import { Reveal } from '../../components/common/Reveal'
import { PageContainer } from '../../components/layout/PageContainer'
import { SEO } from '../../components/common/SEO'
import { siteInfo } from '../../data/site'
import { menuItems } from '../../data/menu'
import { formatPrice } from '../../utils'

interface HomePageProps {
  onEnquire: () => void
}

const signaturePicks = menuItems.slice(0, 6)

export default function HomePage({ onEnquire }: HomePageProps) {
  return (
    <>
      <SEO
        title="Ekaiva Bakehouse | Bhubaneswar"
        description="A soft lilac bakehouse and studio crafting pastries, cakes, and slow coffee rituals in Bhubaneswar."
      />
      <div className="grain">
        <PageContainer className="pt-24 pb-16">
          <Reveal>
            <div className="rounded-3xl bg-surface shadow-soft overflow-hidden min-h-[90vh] md:min-h-[70vh] flex flex-col">
              <div className="relative grid flex-1 md:grid-cols-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-surface/60 to-background/80" />
                <div className="relative p-8 md:p-12 space-y-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">Bakehouse & Studio</p>
                  <h1 className="text-3xl md:text-4xl font-semibold leading-tight">
                    Soft lilac mornings. Warm bakes. Calm conversations.
                  </h1>
                  <p className="text-base text-muted max-w-xl">
                    Ekaiva is a Bhubaneswar bakehouse and tasting studio. We craft small-batch pastries,
                    celebration cakes, and intimate coffee rituals.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild>
                      <Link to="/menu">
                        Explore Menu <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="secondary" onClick={onEnquire}>
                      Plan Your Visit
                    </Button>
                  </div>
                </div>
                <div className="relative h-80 md:h-full">
                  <SkeletonImage
                    src="/brand/banner.png"
                    alt="Ekaiva banner"
                    className="h-full"
                    wrapperClassName="bg-primary/10"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/14 backdrop-blur-[1px]" />
                </div>
              </div>
            </div>
          </Reveal>
        </PageContainer>

        <PageContainer>
          <Section kicker="Story" title="Handcrafted in Bhubaneswar" description="Short, warm, and memorable.">
            <div className="grid gap-4 md:grid-cols-3">
              {['Slow morning bakes', 'Studio tasting rituals', 'Seasonal collaborations'].map((item) => (
                <Reveal key={item} delay={0.05}>
                  <Card className="p-5 card-hover h-full">
                    <h3 className="text-lg font-semibold">{item}</h3>
                    <p className="mt-2 text-sm text-muted">
                      Gentle textures, fresh butter, and lilac hues to slow down your day.
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Section>
        </PageContainer>

        <PageContainer>
          <Section kicker="Signature" title="Signature picks" description="Fresh bakes crafted daily.">
            <div className="flex gap-4 overflow-x-auto pb-2">
              {signaturePicks.map((item) => (
                <Card key={item.id} className="min-w-[240px] max-w-xs overflow-hidden">
                  <SkeletonImage src={item.image} alt={item.name} className="h-36" loading="lazy" />
                  <div className="space-y-2 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{item.name}</h3>
                      <Badge variant="outline">{item.tags?.[0] ?? 'Fresh'}</Badge>
                    </div>
                    <p className="text-sm text-muted line-clamp-2">{item.description}</p>
                    <p className="text-sm text-charcoal">{formatPrice(item.price)}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        </PageContainer>

        <PageContainer>
          <Section kicker="Experience" title="The Ekaiva Experience">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: 'Bakehouse', body: 'Counter delights, viennoiserie, and petite joys.' },
                { title: 'Studio', body: 'Calm tasting room for mini gatherings and tastings.' },
                { title: 'Coffee & Conversations', body: 'Thoughtful brews to pair with every bite.' },
              ].map((card, idx) => (
                <Reveal key={card.title} delay={idx * 0.06}>
                  <Card className="p-5 card-hover h-full">
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 text-sm text-muted">{card.body}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Section>
        </PageContainer>

        <PageContainer>
          <Section kicker="Notes" title="Guests are talking">
            <div className="grid gap-4 md:grid-cols-3">
              {siteInfo.testimonials.map((quote, idx) => (
                <Reveal key={quote.name} delay={idx * 0.04}>
                  <Card className="p-5 h-full space-y-3">
                    <div className="flex items-center gap-1 text-primary" aria-label="5 star review">
                      {[...Array(5)].map((_, starIdx) => (
                        <Star key={starIdx} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-base text-charcoal">“{quote.quote}”</p>
                    <p className="mt-3 text-sm font-semibold">{quote.name}</p>
                    <p className="text-xs text-muted">{quote.title}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Section>
        </PageContainer>

        <PageContainer>
          <Section kicker="Visit" title="Visit the studio">
            <Card className="grid gap-4 p-5 md:grid-cols-3">
              <div className="md:col-span-2 space-y-3">
                <h3 className="text-xl font-semibold">{siteInfo.address}</h3>
                <p className="text-sm text-muted">
                  Open, airy, with soft lilac accents. Drop by for a quick bite or a lingering catch up.
                </p>
                <div className="flex flex-wrap gap-2">
                  {siteInfo.hours.map((h) => (
                    <Badge key={h.label} variant="outline">
                      {h.label}: {h.time}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="rounded-2xl bg-primary/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="h-4 w-4" /> Jayadev Vihar, Bhubaneswar
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    Lilac awning, soft light, and warm ovens awaiting you.
                  </p>
                </div>
                <Button asChild full variant="secondary">
                  <a href={siteInfo.mapLink} target="_blank" rel="noreferrer">
                    Get directions
                  </a>
                </Button>
              </div>
            </Card>
          </Section>
        </PageContainer>
      </div>
    </>
  )
}

