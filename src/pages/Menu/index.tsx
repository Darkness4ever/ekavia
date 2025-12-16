import { useMemo, useState } from "react";
import { SEO } from "../../components/common/SEO";
import { PageContainer } from "../../components/layout/PageContainer";
import { Section } from "../../components/common/Section";
import { CategoryTabs } from "../../features/menu/CategoryTabs";
import { Filters, type MenuFilters } from "../../features/menu/Filters";
import { MenuGrid } from "../../features/menu/MenuGrid";
import { MenuItemSheet } from "../../features/menu/MenuItemSheet";
import { menuCategories, menuItems } from "../../data/menu";
import { type MenuItem } from "../../types";

export default function MenuPage() {
  const [category, setCategory] = useState(menuCategories[0]?.id ?? "");
  const [filters, setFilters] = useState<MenuFilters>({
    eggless: false,
    bestseller: false,
    new: false,
  });
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const activeItems = useMemo(
    () => menuItems.filter((item) => item.categoryId === category),
    [category]
  );

  return (
    <div className="grain min-h-screen">
      <SEO
        title="Menu | Ekaiva Bakehouse"
        description="Baked fresh daily. Explore the lilac-led menu."
      />
      <PageContainer className="pt-24 pb-16">
        <Section
          kicker="Menu"
          title="Our Menu"
          description="Baked fresh. Served till stocks last. Tap an item to see details and pairings."
          className="pb-6"
        />
        <div className="sticky top-16 z-20 space-y-3 bg-background/90 pb-3 backdrop-blur-md">
          <CategoryTabs
            categories={menuCategories}
            value={category}
            onChange={setCategory}
          />
          <Filters value={filters} onChange={setFilters} />
        </div>
        <MenuGrid
          items={menuItems}
          filters={filters}
          categoryId={category}
          onSelect={(item) => setSelected(item)}
        />
      </PageContainer>
      <MenuItemSheet
        item={selected}
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </div>
  );
}
