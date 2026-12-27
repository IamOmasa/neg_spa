// The KIK Farm stories that ship with the site, so the Stories page is never empty.
// Once they are in Contentful (npm run stories:import) set showBuiltInStories to
// false in src/config/site.js and edit them there instead.
//
// body blocks: 'text' = paragraph · { pull } = highlighted quote · { gallery } = photos
export const builtInStories = [
  {
    slug: 'reading-the-land-before-buying-it',
    title: 'Where it all began: reading the land before buying it',
    category: 'Beginnings',
    publishedDate: '2025-02-10',
    period: 'February 2025',
    cover: 'beacon',
    excerpt:
      'Before a single seed, we tested the soil and searched for water. The data changed how much land we bought.',
    body: [
      'Every farm story starts with a decision about land. Ours started with a question: is there water under this Dodoma bushland, and is the soil worth farming?',
      'In February 2025 our team walked the plot with groundwater surveyors, who confirmed water at the points they marked. We tested the soil for nutrients and pH and mapped the results. The plot had two soil types: sandy clay loam and sandy loam.',
      {
        pull: 'The data told us to buy less land, and better land.',
      },
      'Sandy clay loam holds water and nutrients far better for most crops. So instead of buying all ten acres, we chose the seven acres made up mostly of sandy clay loam and left out the sandier corner. Boundary beacons went in, the paperwork was completed, and KIK Farm had a home.',
      {
        gallery: [
          {
            image: 'survey-map',
            caption: 'Survey map with water points and soil results',
          },
          {
            image: 'beacon',
            caption: 'A boundary beacon marks the new farm',
          },
        ],
      },
      'It is the same approach we now offer clients through our farm survey service: understand the land first, then invest.',
    ],
  },
  {
    slug: 'drilling-the-kik-farm-borehole',
    title: 'Striking water: drilling the KIK Farm borehole',
    category: 'Water',
    publishedDate: '2025-02-25',
    period: 'February 2025',
    cover: 'rig',
    excerpt:
      'In Dodoma, water is everything. A second, deeper survey and two weeks later, the rig arrived.',
    body: [
      'Rain in Dodoma is short and unpredictable, so a reliable borehole was the one thing KIK Farm could not do without.',
      'Before drilling, we commissioned a more detailed survey with equipment that measures both depth and expected water quantity. We compared two drilling designs: an open hole if the rock proved stable, or full UPVC casing if it did not. That way we would only pay for what the ground actually needed.',
      {
        gallery: [
          {
            image: 'rig',
            caption: 'The drilling rig on site',
          },
          {
            image: 'rig2',
            caption: 'Flushing the well after drilling',
          },
        ],
      },
      'When drilling finished, the team flushed the well, removed the drill bit and pipes, and installed PVC pipes through the loose top layer. Then we capped the borehole to protect it.',
      {
        pull: 'Today the borehole and solar pump can deliver up to 5,000 litres an hour, about 40,000 litres a day, enough to irrigate two acres.',
      },
    ],
  },
  {
    slug: 'laying-the-foundations',
    title: 'Laying the foundations: roots out, tower up, water stored',
    category: 'Construction',
    publishedDate: '2025-08-01',
    period: 'May – August 2025',
    cover: 'levelled',
    excerpt:
      'Clearing, levelling, a tank tower, a worker house, solar power and a 25,000-litre reservoir, built step by step.',
    body: [
      'With water secured and the farm funded, May 2025 was about turning bush into a working farm. Tree roots were removed by hand and the land was levelled.',
      'At the same time, the team built a water tank tower and a simple house for farm staff, block by block.',
      {
        gallery: [
          {
            image: 'blocks',
            caption: 'Walls going up for the farm house',
          },
          {
            image: 'levelled',
            caption: 'Cleared and levelled land, ready for ridges',
          },
          {
            image: 'reservoir',
            caption: 'Lining the 25,000-litre reservoir',
          },
        ],
      },
      'Getting grid electricity was slow and expensive, so we chose solar pumping for the first phase. There are no power bills, and every sunny day turns into stored water. To add storage, we dug and lined a 5 m × 5 m reservoir holding 25,000 litres.',
      {
        pull: 'Solar first, generator as backup on long cloudy spells: a practical, climate-smart setup any farmer can copy.',
      },
    ],
  },
  {
    slug: 'our-first-transplant',
    title: 'From nursery tray to field: our first transplant',
    category: 'First crop',
    publishedDate: '2025-10-01',
    period: 'August – October 2025',
    cover: 'young-rows',
    excerpt:
      "Thousands of seedlings, ridges, organic manure and drip lines. KIK Farm's first crop goes in the ground.",
    body: [
      'Our first crop was habanero pepper. Seedlings were raised in a nursery close to the farm, because shorter travel means less stress on young plants and lower costs.',
      'In the field, the team built ridges, applied organic manure and laid drip lines so every plant gets water at the root.',
      {
        gallery: [
          {
            image: 'seedlings',
            caption: 'Healthy seedlings ready to transplant',
          },
          {
            image: 'drip',
            caption: 'Drip lines laid along the ridges',
          },
          {
            image: 'young-rows',
            caption: 'Young plants establishing on drip',
          },
        ],
      },
      'We applied a starter fertiliser at transplanting, then gave the plants about two weeks to build roots before switching to a nitrogen-rich feed. When termites appeared, we spotted them early and controlled them. Most seedlings grew on strongly, and only a few needed time to recover.',
      'Each of these steps is now part of the crop production protocols we share with farmers through our extension service.',
    ],
  },
  {
    slug: 'harvest-season-with-our-village',
    title: 'Harvest season, and a village that harvests with us',
    category: 'Harvest',
    publishedDate: '2026-02-01',
    period: 'December 2025 – February 2026',
    cover: 'harvest-field',
    excerpt: 'Bucket after bucket of habanero, and paid work for neighbours on every harvest day.',
    body: [
      'In December 2025 KIK Farm had its first habanero harvest. Each week the plants gave more, rising from a few buckets to more than 60 buckets (over 480 kg) in a single harvest day in January 2026.',
      {
        gallery: [
          {
            image: 'habanero-pile',
            caption: 'A heap of ripe habanero',
          },
          {
            image: 'harvest-bucket',
            caption: 'Freshly picked, straight from the row',
          },
          {
            image: 'harvest-bags',
            caption: 'Packed for the buyer',
          },
        ],
      },
      "Harvest days changed the farm's relationship with its neighbours. Each harvest brings paid work to people from the surrounding community, many of whom live on very little. The earnings may be small, but they matter, and the news that a harvest is coming is always welcome.",
      {
        gallery: [
          {
            image: 'harvest-field',
            caption: 'Harvest day across the pepper field',
          },
          {
            image: 'pickers',
            caption: 'Community harvesters at work',
          },
        ],
      },
      {
        pull: 'KIK Farm has become a source of income for the surrounding community. That is impact we can see.',
      },
      'Not every day was easy. Once our regular buyer had a motorcycle accident mid-collection, and late in January the market was flooded with peppers. We went to the market ourselves, found new buyers and arranged transport.',
    ],
  },
  {
    slug: 'seed-experts-visit-kik-farm',
    title: 'The seed experts come to see',
    category: 'Partnerships',
    publishedDate: '2025-12-02',
    period: 'December 2025',
    cover: 'ripening',
    excerpt:
      'International seed and greenhouse specialists visited KIK Farm to see how their varieties perform in Dodoma.',
    body: [
      "On 2 December 2025 KIK Farm welcomed specialists from Rijk Zwaan and Holland Greentech. They were guided by the seed company's regional promoter for the Central Zone.",
      'They had come to Dodoma to visit farmers growing their varieties, including the peppers in our field. They left with very positive compliments on how the crop was managed.',
      {
        gallery: [
          {
            image: 'ripening',
            caption: 'Peppers ripening on drip in the KIK Farm field',
          },
        ],
      },
      {
        pull: 'A visit like this is about more than compliments. It builds the network and visibility a young agribusiness needs.',
      },
      "The same seed promoter now supports our agronomy, and KIK Farm's location has proven ideal for on-farm training.",
    ],
  },
  {
    slug: 'our-first-greenhouse',
    title: 'Our first greenhouse: a rainbow of peppers under cover',
    category: 'Greenhouse',
    publishedDate: '2026-05-31',
    period: 'January – May 2026',
    cover: 'gh-done',
    excerpt:
      'Built in early 2026, the KIK Farm greenhouse now grows red and yellow sweet peppers for buyers in Dodoma and Dar es Salaam.',
    body: [
      "The greenhouse was KIK Farm's next big step. It protects high-value crops from Dodoma's heat, wind and pests, and gives us our own nursery for seedlings. Construction began in January 2026 with a specialist contractor, with the frame designed and braced for Dodoma's strong winds.",
      {
        gallery: [
          {
            image: 'gh-build',
            caption: 'Fixing the cover on the frame',
          },
          {
            image: 'gh-done',
            caption: 'The finished greenhouse beside the pepper field',
          },
        ],
      },
      {
        pull: 'On 20 February 2026 the greenhouse was complete and the first crops were in the ground.',
      },
      {
        gallery: [
          {
            image: 'gh-planting',
            caption: 'Transplanting coloured peppers inside',
          },
        ],
      },
      'Inside we grow coloured sweet peppers on drip irrigation and fertigation, guided by an experienced greenhouse agronomist.',
      {
        gallery: [
          {
            image: 'gh-pepper',
            caption: 'Sweet pepper sizing up on the plant',
          },
          {
            image: 'red-pepper',
            caption: 'Red peppers, May 2026',
          },
          {
            image: 'yellow-pepper',
            caption: 'Yellow peppers, May 2026',
          },
        ],
      },
      'In May 2026 the first sweet peppers were harvested, packed by the kilo and sold in Dodoma and Dar es Salaam. The same greenhouse now produces cucumbers, and its success led directly to NeG managing four greenhouses for a client.',
    ],
  },
  {
    slug: 'drying-our-peppers',
    title: 'When prices fall, add value: drying our peppers',
    category: 'Value addition',
    publishedDate: '2026-03-31',
    period: 'March 2026',
    cover: 'drying',
    excerpt: 'With the market flooded and the rains making selling harder, we tried something new.',
    body: [
      'By March 2026 pepper prices had dropped sharply and buyers were hard to find. Instead of letting ripe fruit go to waste, we harvested it all and started drying it.',
      {
        gallery: [
          {
            image: 'drying',
            caption: 'Peppers drying under cover',
          },
          {
            image: 'drying2',
            caption: 'Spreading the harvest to dry',
          },
        ],
      },
      'Sun-drying in the rainy season is a risk, so we used the shelter of the greenhouse. The goal is to learn whether dried flakes or powder can store our harvest and earn more than a glutted fresh market. We have started talking with entrepreneurs already in processing, to learn the costs and the market before we scale.',
      {
        pull: 'Every setback at KIK Farm becomes an experiment, and every experiment becomes advice we can give farmers.',
      },
    ],
  },
  {
    slug: 'rotation-trials-and-honest-lessons',
    title: 'Rotation, trials and honest lessons',
    category: 'Learning',
    publishedDate: '2026-09-01',
    period: 'April – September 2026',
    cover: 'sweetcorn',
    excerpt:
      'A new habanero block, green maize to rest the soil, and a sweet corn trial that beat the main crop.',
    body: [
      'Once the first habanero cycle ended, we rotated the field into green maize. Maize is quick, low-cost and in high demand from roasted-maize vendors, and it lets the soil recover before the next pepper season.',
      'A new habanero block was laid out with drip irrigation, installed with the help of our team member Fanuel during his visit to the farm.',
      {
        gallery: [
          {
            image: 'new-habanero',
            caption: 'The new habanero block on drip',
          },
          {
            image: 'maize-drip',
            caption: 'Green maize establishing on drip',
          },
        ],
      },
      'We also planted a small trial of sweet corn. It produced bigger, healthier plants and more ears per plant than the main variety on the larger area. That is a clear signal for what to plant next.',
      {
        gallery: [
          {
            image: 'sweetcorn',
            caption: 'The sweet corn trial',
          },
        ],
      },
      {
        pull: 'Lesson learned: test varieties on our own farm before scaling up.',
      },
      "Not every crop succeeded, and we say so openly. These results led us to set up experimental plots at KIK Farm to compare varieties from different seed companies under real Dodoma conditions, as is common in leading farming countries. Clients benefit because we test first, so they don't have to.",
    ],
  },
  {
    slug: 'cucumbers-under-cover',
    title: 'Cucumbers under cover: 1,000 on the first harvest',
    category: 'Greenhouse',
    publishedDate: '2026-11-30',
    period: 'October – November 2026',
    cover: 'kik-cucumber',
    excerpt:
      'A new greenhouse crop at KIK Farm, and the photos that won NeG a four-greenhouse management contract.',
    body: [
      'After the sweet peppers, the KIK Farm greenhouse was replanted with cucumber in early October 2026, and okra went into the open field beside it.',
      {
        gallery: [
          {
            image: 'kik-cucumber',
            caption: 'The cucumber canopy filling the greenhouse',
          },
          {
            image: 'kik-cucumber-fruit',
            caption: 'Cucumbers sizing up on the vine',
          },
        ],
      },
      'Trained up strings and fed through drip lines, the plants closed the rows within weeks. On 11 November the first picking gave 1,000 cucumbers.',
      {
        pull: 'Good crops are the best advertisement. Photos of this greenhouse led a client to hand NeG the management of her four greenhouses.',
      },
      'That project is now under way, with cucumbers, red and yellow peppers, melons and cherry tomatoes. You can see it on our Projects page.',
    ],
  },
  {
    slug: 'planting-tomorrows-orchard',
    title: "Planting tomorrow's orchard",
    category: "What's next",
    publishedDate: '2026-12-20',
    period: 'December 2026',
    cover: 'orchard-hole',
    excerpt:
      "The whole farm is now cleared, and fruit trees are coming, carefully placed so they won't shade the vegetables.",
    body: [
      'In December 2026 the last uncleared acres of KIK Farm were opened up, and good rains arrived just in time for planting season.',
      "The new layout adds fruit trees, including mango and avocado, placed far enough from the horticulture fields that they won't shade them. Crops that need frequent water are grouped together so a single irrigation system serves them well. The rest are watered by hand until they are established.",
      {
        gallery: [
          {
            image: 'orchard-hole',
            caption: 'The first sample planting hole, 20 December 2026',
          },
        ],
      },
      'On 20 December the team dug the first sample planting hole to set the standard for the rest. Once the tractor ploughs the farm, rain-fed crops will also grow between the young trees, so no land sits idle this season.',
      {
        pull: 'The orchard will turn KIK Farm into a showcase of diversified, climate-resilient farming that visiting farmers can learn from.',
      },
    ],
  },
]
