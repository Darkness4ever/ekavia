import { motion } from "framer-motion";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { SkeletonImage } from "../../components/ui/SkeletonImage";
import { formatPrice } from "../../utils";
import { type MenuItem } from "../../types";
import { type MenuFilters } from "./Filters";

interface MenuGridProps {
  items: MenuItem[];
  filters: MenuFilters;
  categoryId: string;
  onSelect: (item: MenuItem) => void;
}

export function MenuGrid({
  items,
  filters,
  categoryId,
  onSelect,
}: MenuGridProps) {
  const filtered = items.filter((item) => {
    if (item.categoryId !== categoryId) return false;
    if (filters.eggless && !item.tags?.includes("eggless")) return false;
    if (filters.bestseller && !item.tags?.includes("bestseller")) return false;
    if (filters.new && !item.tags?.includes("new")) return false;
    return true;
  });

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((item, index) => (
        <motion.button
          key={item.id}
          onClick={() => onSelect(item)}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="text-left"
        >
          <Card className="flex h-full flex-col overflow-hidden card-hover">
            <div className="relative">
              <SkeletonImage
                src={item.image}
                alt={item.name}
                className="h-44"
                loading="lazy"
              />
              <div className="absolute left-3 top-3 flex gap-2">
                {item.tags?.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <span className="text-sm text-charcoal">
                  {formatPrice(item.price)}
                </span>
              </div>
              <p className="text-sm text-muted line-clamp-2">
                {item.description}
              </p>
              <p className="mt-auto text-xs uppercase tracking-[0.2em] text-muted">
                Tap to view details
              </p>
            </div>
          </Card>
        </motion.button>
      ))}
    </div>
  );
}
