import { render, screen } from '@testing-library/react'
import { Button } from '../components/ui/Button'

describe('Button', () => {
  it('renders primary variant', () => {
    render(<Button>Primary</Button>)
    const btn = screen.getByRole('button', { name: /primary/i })
    expect(btn.className).toContain('bg-gradient-to-r')
  })

  it('renders secondary variant', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const btn = screen.getByRole('button', { name: /secondary/i })
    expect(btn.className).toContain('bg-surface')
  })
})

