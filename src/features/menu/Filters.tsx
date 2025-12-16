import { Badge } from "../../components/ui/Badge";
import { cn } from "../../utils";

export type MenuFilters = {
  eggless: boolean;
  bestseller: boolean;
  new: boolean;
};

interface FiltersProps {
  value: MenuFilters;
  onChange: (value: MenuFilters) => void;
}

const filterItems: Array<keyof MenuFilters> = ["eggless", "bestseller", "new"];

export function Filters({ value, onChange }: FiltersProps) {
  const toggle = (key: keyof MenuFilters) =>
    onChange({ ...value, [key]: !value[key] });

  return (
    <div className="flex flex-wrap gap-2 rounded-2xl bg-surface/70 p-3 shadow-card">
      {filterItems.map((item) => (
        <button
          key={item}
          onClick={() => toggle(item)}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium capitalize transition hover:-translate-y-0.5 focus-ring",
            value[item]
              ? "border-primary/50 bg-primary/20 text-charcoal shadow-card"
              : "border-charcoal/10 bg-white/70 text-muted"
          )}
        >
          <Badge
            variant={value[item] ? "default" : "outline"}
            className="text-[11px]"
          >
            {value[item] ? "On" : "Off"}
          </Badge>
          {item}
        </button>
      ))}
    </div>
  );
}
