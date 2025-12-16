import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { SkeletonImage } from '../../components/ui/SkeletonImage'
import { formatPrice } from '../../utils'
import { type MenuItem } from '../../types'

interface MenuItemSheetProps {
  item?: MenuItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MenuItemSheet({ item, open, onOpenChange }: MenuItemSheetProps) {
  if (!item) return null

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={item.name}
      description={item.description}
      variant="modal"
    >
      <div className="space-y-4">
        <SkeletonImage
          src={item.image}
          alt={item.name}
          className="h-56 md:h-64 rounded-2xl object-cover"
          wrapperClassName="rounded-2xl"
          loading="lazy"
        />
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
          {item.tags?.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
          <span className="text-charcoal">{formatPrice(item.price)}</span>
          <span className="rounded-full bg-charcoal/5 px-3 py-1 text-xs text-muted">
            Available in-store
          </span>
        </div>
        {item.pairing ? (
          <p className="text-sm text-muted">
            Pairing suggestion: <span className="text-charcoal">{item.pairing}</span>
          </p>
        ) : null}
        {item.allergens?.length ? (
          <div>
            <p className="text-sm font-medium text-charcoal">Allergens</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.allergens.map((allergen) => (
                <Badge key={allergen} variant="outline">
                  {allergen}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
        <div className="pt-2">
          <button
            disabled
            className="w-full cursor-not-allowed rounded-xl border border-dashed border-charcoal/20 bg-white/70 px-4 py-3 text-sm text-muted"
          >
            Add to order (coming soon)
          </button>
          <p className="mt-2 text-xs text-muted">Visit in-store today. Online pre-orders arrive shortly.</p>
        </div>
      </div>
    </Modal>
  )
}

