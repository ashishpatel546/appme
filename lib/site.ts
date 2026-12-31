export const SITE_URL = 'https://appme.in'

/** Absolute URL for a site path; the home page keeps its trailing slash, as in the sitemap. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`

const ORG_ID = `${SITE_URL}/#organization`

/** Only facts that are also visible on the site. Add `sameAs` once the social profiles exist. */
export const organizationSchema = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'AppMe Soft',
  legalName: 'AppMe Soft Private Limited',
  alternateName: ['AppMe Soft Pvt Ltd', 'Sologence Technologies'],
  url: `${SITE_URL}/`,
  logo: absoluteUrl('/assets/logo/apme-logo.png'),
  description:
    'Software company in Delhi, India. Builds and runs ChargeVeta (EV charging), Colegios (school management) and Growny (free PDF and photo tools), and takes on cloud, data and AI projects.',
  email: 'info@appme.in',
  telephone: '+917838160389',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dayalpur',
    addressRegion: 'Delhi',
    postalCode: '110090',
    addressCountry: 'IN',
  },
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'AppMe Soft',
  alternateName: 'AppMe Soft Pvt Ltd',
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
}

export const breadcrumbSchema = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
  ],
})

export const serviceSchema = (name: string, description: string) => ({
  '@type': 'Service',
  name,
  description,
  provider: { '@id': ORG_ID },
})
