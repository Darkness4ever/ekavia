import { HelmetProvider } from 'react-helmet-async'
import { AppToaster } from '../components/ui/Toast'

interface ProvidersProps {
  children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
  return (
    <HelmetProvider>
      {children}
      <AppToaster />
    </HelmetProvider>
  )
}

