import Head from 'next/head'
import { absoluteUrl, organizationSchema } from '@/lib/site'

interface SEOProps {
  title: string
  description: string
  /** Site path, starting with a slash. Used for the canonical and share URLs. */
  path: string
  /** Structured data for this page, added next to the Organization entry */
  schema?: object[]
  noindex?: boolean
}

const OG_IMAGE = absoluteUrl('/og-image.png')

export default function SEO({ title, description, path, schema = [], noindex = false }: SEOProps) {
  const url = absoluteUrl(path)
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [organizationSchema, ...schema],
  }).replace(/</g, '\\u003c')

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta
        name="robots"
        content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}
      />

      {/* Open Graph: WhatsApp, LinkedIn, Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="AppMe Soft: software for EV charging, schools, cloud and AI"
      />
      <meta property="og:site_name" content="AppMe Soft" />
      <meta property="og:locale" content="en_IN" />

      {/* X reads the title, description and image from the Open Graph tags */}
      <meta name="twitter:card" content="summary_large_image" />

      {!noindex && <link rel="canonical" href={url} />}
      {!noindex && (
        <script
          key="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      )}
    </Head>
  )
}
