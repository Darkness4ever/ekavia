import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageContainer } from '../components/layout/PageContainer'

export default function NotFound() {
  return (
    <PageContainer className="pt-28 pb-16 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for moved or never existed.</p>
      <div className="mt-6 flex justify-center">
        <Button asChild>
          <Link to="/">Back home</Link>
        </Button>
      </div>
    </PageContainer>
  )
}

