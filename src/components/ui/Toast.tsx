import { Toaster, toast } from 'sonner'

export { toast }

export function AppToaster() {
  return (
    <Toaster
      position="bottom-center"
      closeButton
      richColors
      toastOptions={{
        style: {
          background: '#fffdf9',
          color: '#2e2a32',
          borderRadius: '14px',
          border: '1px solid rgba(46,42,50,0.08)',
        },
      }}
    />
  )
}

