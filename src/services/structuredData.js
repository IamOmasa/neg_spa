import { site } from '@/config/site'

// Facts about the company in the form Google reads (schema.org).
export const company = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${site.url}/#company`,
  name: site.name,
  description: site.description,
  url: `${site.url}/`,
  logo: `${site.url}/img/neg-logo.png`,
  image: `${site.url}/img/share.jpg`,
  telephone: site.phones[0].label,
  email: site.email,
  foundingDate: '2022',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Misufini',
    postOfficeBoxNumber: '3000',
    addressLocality: 'Morogoro',
    addressCountry: 'TZ',
  },
  areaServed: { '@type': 'Country', name: 'Tanzania' },
  sameAs: [site.instagram.href],
}

/** Home › Services › … as shown in search results. `trail` is a list of [name, path]. */
export const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: site.url + path,
  })),
})
