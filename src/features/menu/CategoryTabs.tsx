import { Tabs, TabsList, TabsTrigger } from '../../components/ui/Tabs'
import { type MenuCategory } from '../../types'

interface CategoryTabsProps {
  categories: MenuCategory[]
  value: string
  onChange: (value: string) => void
}

export function CategoryTabs({ categories, value, onChange }: CategoryTabsProps) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList aria-label="Menu categories">
        {categories.map((category) => (
          <TabsTrigger key={category.id} value={category.id}>
            {category.title}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

