import { type MenuCategory, type MenuItem } from '../types'

export const menuCategories: MenuCategory[] = [
  { id: 'cakes', title: 'Cakes', description: 'Layered indulgence and celebration picks.' },
  { id: 'viennoiserie', title: 'Viennoiserie', description: 'Buttery, flaky, fresh from the oven.' },
  { id: 'petit', title: 'Petit Bites', description: 'Small joys to share over coffee.' },
  { id: 'savoury', title: 'Savoury', description: 'Warm, comforting savouries for any time.' },
]

export const menuItems: MenuItem[] = [
  {
    id: 'lavender-honey',
    name: 'Lavender Honey Cake',
    description: 'Soft vanilla sponge layered with lilac cream, brushed with wild honey.',
    price: 950,
    image:
      'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=800&q=80',
    categoryId: 'cakes',
    tags: ['bestseller', 'eggless'],
    allergens: ['dairy', 'gluten'],
    pairing: 'Chamomile tea or a light pour-over.',
  },
  {
    id: 'tiramisu-cloud',
    name: 'Tiramisu Cloud',
    description: 'Airy mascarpone, espresso-soaked layers, dusted cocoa veil.',
    price: 1050,
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    categoryId: 'cakes',
    tags: ['bestseller'],
    allergens: ['dairy', 'gluten', 'eggs'],
    pairing: 'Pair with a double espresso.',
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    description: 'Slow-laminated dough with roasted almond frangipane.',
    price: 240,
    image:
      'https://images.unsplash.com/photo-1541599188778-cdc73298e8f8?auto=format&fit=crop&w=800&q=80',
    categoryId: 'viennoiserie',
    tags: ['bestseller', 'new'],
    allergens: ['nuts', 'dairy', 'gluten'],
    pairing: 'Flat white or cold brew.',
  },
  {
    id: 'kouign-amann',
    name: 'Kouign Amann',
    description: 'Caramelised sugar crust, buttery layers, a Brittany classic.',
    price: 260,
    image:
      'https://images.unsplash.com/photo-1524351199678-8139e8e8f45f?auto=format&fit=crop&w=800&q=80',
    categoryId: 'viennoiserie',
    tags: ['new'],
    allergens: ['dairy', 'gluten'],
    pairing: 'Goes beautifully with a cappuccino.',
  },
  {
    id: 'pistachio-eclair',
    name: 'Pistachio Éclair',
    description: 'Choux shell filled with roasted pistachio cremeux.',
    price: 220,
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    categoryId: 'petit',
    tags: ['eggless'],
    allergens: ['nuts', 'dairy', 'gluten'],
    pairing: 'Light oolong or pour-over.',
  },
  {
    id: 'berry-tartlet',
    name: 'Berry Panna Cotta Tart',
    description: 'Vanilla bean panna cotta nestled in a crisp tart shell.',
    price: 260,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    categoryId: 'petit',
    tags: ['new', 'eggless'],
    allergens: ['dairy', 'gluten'],
    pairing: 'Sparkling water with citrus.',
  },
  {
    id: 'focaccia',
    name: 'Rosemary Sea Salt Focaccia',
    description: 'Slow ferment, olive oil rich crumb, herby crust.',
    price: 180,
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
    categoryId: 'savoury',
    tags: ['bestseller', 'eggless'],
    allergens: ['gluten'],
    pairing: 'Pair with a chilled white or americano.',
  },
  {
    id: 'quiche',
    name: 'Mushroom & Leek Quiche',
    description: 'Buttery crust with earthy mushrooms, slow-cooked leeks.',
    price: 320,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    categoryId: 'savoury',
    tags: ['bestseller'],
    allergens: ['eggs', 'dairy', 'gluten'],
    pairing: 'A light-bodied red or flat white.',
  },
]

