// `type` must match one of the filter keys below. Leave `image` empty for a plain green cover.
export const projectFilters = [
  {
    key: 'all',
    label: 'All projects',
  },
  {
    key: 'gov',
    label: 'Government and research',
  },
  {
    key: 'mgmt',
    label: 'Farm management',
  },
  {
    key: 'water',
    label: 'Water and infrastructure',
  },
]

export const projects = [
  {
    type: 'gov',
    image: 'nanenane',
    title: 'Smart agriculture demo plot, Nane Nane 2026',
    client: 'Ministry of Agriculture · Dodoma',
    summary:
      'Developed and demonstrated smart agriculture systems, including NeG smart irrigation controllers, at the national exhibition.',
  },
  {
    type: 'gov',
    image: 'hombolo',
    title: 'Smart irrigation for agricultural research',
    client: 'TARI · Hombolo, Dodoma',
    summary:
      'A customised soil-moisture irrigation controller, installed and commissioned in August 2026 with a live dashboard.',
  },
  {
    type: 'gov',
    image: 'ig-fishpond',
    title: 'Smart fish ponds at SUA',
    client: 'Sokoine University of Agriculture',
    summary:
      'Digital fish ponds with automated aeration by the NeG Timer, seen by a Parliamentary Committee in 2025.',
  },
  {
    type: 'mgmt',
    image: 'cgh-rows',
    title: 'Management of four greenhouses',
    client: 'Private client · 2026',
    summary: 'Cucumber, coloured pepper, melon and cherry tomato production run by NeG.',
  },
  {
    type: 'mgmt',
    image: '',
    title: 'Apple orchard management',
    client: 'Private clients',
    summary:
      'More than 1,000 apple trees planned, planted and managed by NeG, from layout to irrigation.',
  },
  {
    type: 'water',
    image: 'client-drill',
    title: 'Farm survey and borehole drilling',
    client: 'Private client · June 2026',
    summary: 'Groundwater and soil survey, full report, then supervised drilling on site.',
  },
  {
    type: 'water',
    image: 'tank-tower',
    title: 'Water tank tower construction',
    client: 'Client farm · November 2026',
    summary: 'An elevated tank tower giving steady pressure for irrigation.',
  },
]
