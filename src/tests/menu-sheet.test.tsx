import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MenuItemSheet } from '../features/menu/MenuItemSheet'
import { type MenuItem } from '../types'

const item: MenuItem = {
  id: 'item-1',
  name: 'Test Item',
  description: 'Tasty bake',
  price: 200,
  image: 'test',
  categoryId: 'cakes',
  tags: ['bestseller'],
}

describe('Menu item sheet', () => {
  it('opens and closes with details', async () => {
    const onOpenChange = vi.fn()
    render(<MenuItemSheet item={item} open onOpenChange={onOpenChange} />)
    expect(screen.getByText(/Test Item/)).toBeInTheDocument()
    await userEvent.click(screen.getByLabelText(/close/i))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})

