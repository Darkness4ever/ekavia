import { render, screen } from '@testing-library/react'
import { MenuGrid } from '../features/menu/MenuGrid'
import { type MenuItem } from '../types'

const items: MenuItem[] = [
  {
    id: 'a',
    name: 'Eggless Cake',
    description: 'Test',
    price: 100,
    image: 'test',
    categoryId: 'cakes',
    tags: ['eggless'],
  },
  {
    id: 'b',
    name: 'Regular Cake',
    description: 'Test',
    price: 120,
    image: 'test',
    categoryId: 'cakes',
  },
]

describe('Menu filters', () => {
  it('filters eggless items', () => {
    render(
      <MenuGrid
        items={items}
        filters={{ eggless: true, bestseller: false, new: false }}
        categoryId="cakes"
        onSelect={() => {}}
      />,
    )
    expect(screen.getByText(/Eggless Cake/)).toBeInTheDocument()
    expect(screen.queryByText(/Regular Cake/)).not.toBeInTheDocument()
  })
})

