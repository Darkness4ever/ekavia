import { Link } from 'react-router-dom'
import { Menu, Phone, MapPin, MessageSquare } from 'lucide-react'
import { siteInfo } from '../../data/site'

interface MobileActionBarProps {
  onEnquire: () => void
}

export function MobileActionBar({ onEnquire }: MobileActionBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/50 bg-surface/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-4 gap-1 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-xs font-medium text-muted">
        <Link
          to="/menu"
          className="flex flex-col items-center gap-1 rounded-xl px-2 py-1 hover:bg-primary/10"
          aria-label="Explore Menu"
        >
          <Menu className="h-5 w-5" />
          <span>Menu</span>
        </Link>
        <a
          href={`tel:${siteInfo.phone}`}
          className="flex flex-col items-center gap-1 rounded-xl px-2 py-1 hover:bg-primary/10"
          aria-label="Call"
        >
          <Phone className="h-5 w-5" />
          <span>Call</span>
        </a>
        <a
          href={siteInfo.mapLink}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center gap-1 rounded-xl px-2 py-1 hover:bg-primary/10"
          aria-label="Maps"
        >
          <MapPin className="h-5 w-5" />
          <span>Maps</span>
        </a>
        <button
          onClick={onEnquire}
          className="flex flex-col items-center gap-1 rounded-xl px-2 py-1 hover:bg-primary/10"
          aria-label="Enquire"
        >
          <MessageSquare className="h-5 w-5" />
          <span>Enquire</span>
        </button>
      </div>
    </div>
  )
}

