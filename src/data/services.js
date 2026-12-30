// Shown on Home, Services, the footer and the contact form. `slug` is the page's address,
// /services/<slug>; the text of that page is in servicePages.js.
export const services = [
  {
    icon: 'survey',
    image: 'client-drill',
    slug: 'farm-survey',
    title: 'Farm survey and site assessment',
    summary: 'Know your land before you invest.',
    points: [
      'Groundwater survey',
      'Soil survey and testing',
      'Mapping and farm layout',
      'Report with clear recommendations',
    ],
  },
  {
    icon: 'drop',
    image: 'rig',
    slug: 'water-systems',
    title: 'Water systems',
    summary: 'Reliable water is the start of everything.',
    points: [
      'Supervised borehole drilling',
      'Solar pumping with backup',
      'Tank towers and reservoirs',
    ],
  },
  {
    icon: 'drip',
    image: 'new-habanero',
    slug: 'irrigation',
    title: 'Irrigation design and installation',
    summary: 'Systems sized to your crop, soil and water.',
    points: [
      'Drip and sprinkler design',
      'Installation and commissioning',
      'Smart soil-moisture controllers',
    ],
  },
  {
    icon: 'house',
    image: 'cgh-rows',
    slug: 'greenhouse-management',
    title: 'Greenhouse and farm management',
    summary: 'We run production for owners, from nursery to market.',
    points: [
      'Nursery and transplanting',
      'Fertigation, pest and disease control',
      'Harvest planning and market linkage',
    ],
  },
  {
    icon: 'people',
    image: 'gh-planting',
    slug: 'agronomy',
    title: 'Extension and agronomy',
    summary: 'On-farm advice from agronomists who grow commercially.',
    points: ['Crop protocols proven at KIK Farm', 'Variety trials', 'Training at KIK Farm'],
  },
  {
    icon: 'build',
    image: 'tank-tower',
    slug: 'farm-infrastructure',
    title: 'Farm infrastructure',
    summary: 'Planned with a clear bill of materials.',
    points: [
      'Greenhouses with trusted partners',
      'Tank towers and storage',
      'Solar power for pumping',
    ],
  },
  {
    icon: 'fish',
    image: 'ig-fishpond',
    slug: 'smart-aquaculture',
    title: 'Smart aquaculture',
    summary: 'Digital fish ponds with sensor monitoring and automated aeration.',
    points: ['Water-quality monitoring', 'Automated aeration, NeG Timer'],
  },
]

export const products = [
  {
    icon: 'chip',
    title: 'NeG Irrigation Controller',
    summary: 'Monitors soil moisture and automates irrigation schedules.',
  },
  {
    icon: 'wave',
    title: 'NeG Soil Moisture Sensor',
    summary: 'In-field sensors sending real-time data to phone or web.',
  },
  {
    icon: 'gauge',
    title: 'NeG Soil Moisture Meter',
    summary: 'Portable, high-accuracy meter for irrigation and fertiliser decisions.',
  },
  {
    icon: 'clock',
    title: 'NeG Timer',
    summary: 'Automates irrigation timing and fish-pond aeration.',
  },
]

export const steps = [
  {
    title: 'Assess',
    text: 'Site visit, groundwater and soil survey, and your goals.',
  },
  {
    title: 'Design',
    text: 'Farm layout, irrigation design and a clear bill of materials.',
  },
  {
    title: 'Build',
    text: 'Boreholes, tanks, irrigation and greenhouses installed.',
  },
  {
    title: 'Grow and manage',
    text: 'Agronomy, farm management and harvest planning with you.',
  },
]
