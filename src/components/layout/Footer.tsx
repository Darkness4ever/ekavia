import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { siteInfo } from '../../data/site'

interface FooterProps {
  onEnquire: () => void
}

export function Footer({ onEnquire }: FooterProps) {
  return (
    <footer className="mt-16 bg-surface/70 border-t border-white/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between md:px-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src="/brand/logo.png" alt="Ekaiva" className="h-9 w-auto object-contain" loading="lazy" />
          </div>
          <p className="text-sm text-muted max-w-sm">
            Bakehouse & studio rooted in Bhubaneswar. Slow-crafted pastries, soft lilac notes, and
            thoughtful gatherings.
          </p>
          <Button variant="secondary" size="sm" onClick={onEnquire}>
            Pre-order / Enquire
          </Button>
        </div>

        <div className="grid flex-1 gap-6 text-sm text-muted sm:grid-cols-3">
          <div>
            <p className="font-medium text-charcoal">Visit</p>
            <p className="mt-2">{siteInfo.address}</p>
            <a className="mt-2 block underline-offset-4 hover:underline" href={siteInfo.mapLink} target="_blank" rel="noreferrer">
              Google Maps
            </a>
          </div>
          <div>
            <p className="font-medium text-charcoal">Connect</p>
            <a className="mt-2 block hover:underline" href={`tel:${siteInfo.phone}`}>
              Call {siteInfo.phone}
            </a>
            <a className="mt-1 block hover:underline" href={`mailto:${siteInfo.email}`}>
              {siteInfo.email}
            </a>
            <a className="mt-1 block hover:underline" href={siteInfo.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
          <div>
            <p className="font-medium text-charcoal">Sitemap</p>
            <div className="mt-2 flex flex-col gap-1">
              <Link className="hover:underline" to="/">
                Home
              </Link>
              <Link className="hover:underline" to="/menu">
                Menu
              </Link>
              <Link className="hover:underline" to="/visit">
                Visit
              </Link>
              <Link className="hover:underline" to="/gallery">
                Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/60 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} Ekaiva Bakehouse. Crafted in Bhubaneswar.
      </div>
    </footer>
  )
}

