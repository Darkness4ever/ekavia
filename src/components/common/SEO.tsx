import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title: string
  description?: string
}

export function SEO({ title, description }: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}
      <meta name="theme-color" content="#f6f1eb" />
    </Helmet>
  )
}

