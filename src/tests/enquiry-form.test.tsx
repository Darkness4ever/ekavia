import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnquiryModal } from '../features/enquiry/EnquiryModal'

describe('EnquiryModal', () => {
  it('shows validation errors', async () => {
    render(<EnquiryModal open onOpenChange={() => {}} />)
    await userEvent.click(screen.getByRole('button', { name: /submit enquiry/i }))
    expect(await screen.findByText(/please share your name/i)).toBeInTheDocument()
    expect(await screen.findByText(/add a phone number/i)).toBeInTheDocument()
  })

  it('submits and shows success state', async () => {
    render(<EnquiryModal open onOpenChange={() => {}} />)
    await userEvent.type(screen.getByPlaceholderText(/your name/i), 'Aarav')
    await userEvent.type(screen.getByPlaceholderText(/phone number/i), '9999999999')
    await userEvent.type(screen.getByLabelText(/date needed/i), '2025-12-25')
    await userEvent.type(screen.getByLabelText(/servings/i), '10')
    await userEvent.type(screen.getByLabelText(/flavour palette/i), 'Vanilla')
    await userEvent.click(screen.getByRole('button', { name: /submit enquiry/i }))
    await waitFor(() => expect(screen.getByText(/we’ll get back soon/i)).toBeInTheDocument())
  })
})

