// One place for the details that appear across the site.
export const site = {
  name: 'NeG AgriTechnologies',
  // Title of the home page in Google and link previews.
  tagline: 'Irrigation, Water and Greenhouses for Farms in Tanzania',
  url: 'https://neg-agritech.com',
  description:
    'Farm surveys, boreholes, drip irrigation, greenhouse and farm management in Tanzania, proven on our own KIK Farm in Dodoma. Ask for a quote.',
  phones: [
    { label: '+255 620 157 239', href: 'tel:+255620157239' },
    { label: '+255 758 907 311', href: 'tel:+255758907311' },
  ],
  whatsapp: '255620157239',
  email: 'info@neg-agritech.com',
  office: 'Misufini, Morogoro · P.O. Box 3000',
  farm: 'Dodoma, Tanzania',
  instagram: {
    label: '@neg_agritechologies',
    href: 'https://www.instagram.com/neg_agritechologies/',
  },
  kikFarmApp: 'https://morning-dawn-ee10.negagritech.workers.dev',

  // Web app address of the Google Sheet that collects quote requests, see docs/QUOTES.md.
  // While this is empty, requests are emailed to the team instead.
  quoteEndpoint:
    'https://script.google.com/macros/s/AKfycbyMVR_j0LZiHsBuQveaLUEp-3iCpwcsa_pLxUpOIul2iu5LnyuJfDjZCSsWyd0b_SA/exec',

  // true  = show the stories in src/data/builtInStories.js next to the Contentful ones
  // false = Contentful only. Switch to false after importing them into Contentful.
  showBuiltInStories: false,
}
