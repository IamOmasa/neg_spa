// Text of the service pages (/services/…). The short summaries are in services.js.
// `seoTitle` is the headline in Google results (best under 60 characters) and
// `description` the text below it (best under 160). `stories` are story slugs.
export const servicePages = {
  'farm-survey': {
    seoTitle: 'Farm Survey and Borehole Siting in Tanzania',
    description:
      'Groundwater survey, soil testing and farm mapping in Tanzania, with a clear report on where to drill, what to plant and how to lay out your farm.',
    heading: 'Farm survey and site assessment in Tanzania',
    intro:
      'Find out whether your land has water and good soil before you spend money on it. We survey, test and map the site, then tell you plainly what we found.',
    included: [
      {
        title: 'Groundwater survey',
        text: 'We look for the best points to drill and what depth and quantity of water to expect.',
      },
      {
        title: 'Soil survey and testing',
        text: 'Soil type, nutrients and pH, so you know which crops suit the land and what it needs.',
      },
      {
        title: 'Mapping and farm layout',
        text: 'A map of the plot with water points, soil results and a plan for fields, roads and buildings.',
      },
      {
        title: 'Report and recommendations',
        text: 'One report in clear language, with the next steps in the order that makes sense.',
      },
    ],
    proof: {
      title: 'The survey that changed what we bought',
      text: 'We did this for ourselves first. At KIK Farm in Dodoma, the survey showed two soil types on a ten-acre plot. We bought the seven acres with the better soil and left the sandier corner out.',
      photos: [
        { name: 'survey-map', caption: 'Survey map with water points and soil results' },
        { name: 'client-drill', caption: 'Drilling on a client site after our survey' },
      ],
      stories: [{ slug: 'reading-the-land-before-buying-it', label: 'How we chose the land' }],
    },
    questions: [
      {
        q: 'Should I survey before or after buying land?',
        a: 'Before, if you can. The results can change which plot you choose, or how much of it you buy.',
      },
      {
        q: 'Does a groundwater survey guarantee water?',
        a: 'No survey can promise an exact amount of water. It lowers the risk by showing where the chances are best and how deep to expect to drill.',
      },
      {
        q: 'What do you need from me to start?',
        a: 'The location, the approximate size and what you would like to grow or keep. A map or title document helps if you have one.',
      },
    ],
  },
  'water-systems': {
    seoTitle: 'Boreholes and Farm Water Systems in Tanzania',
    description:
      'Supervised borehole drilling, solar pumping, tank towers and reservoirs for farms in Tanzania, planned around how much water your crops need.',
    heading: 'Boreholes and farm water systems in Tanzania',
    intro:
      'A farm is only as reliable as its water. We take you from a surveyed drilling point to stored water at the right pressure for your fields.',
    included: [
      {
        title: 'Supervised borehole drilling',
        text: 'We follow the drilling on site, from the surveyed point to a flushed and protected borehole.',
      },
      {
        title: 'Solar pumping with backup',
        text: 'Pumps that run on sunshine, with a generator as backup for long cloudy spells.',
      },
      {
        title: 'Tank towers',
        text: 'Raised tanks that give steady pressure for drip irrigation, even when the pump is off.',
      },
      {
        title: 'Reservoirs',
        text: 'Lined ponds that turn each sunny day into stored water at a lower cost than more tanks.',
      },
    ],
    proof: {
      title: 'Proven at KIK Farm, repeated for clients',
      text: 'Our own borehole and solar pump in Dodoma can deliver up to 5,000 litres an hour, about 40,000 litres a day. That is enough to irrigate two acres, with a 25,000-litre reservoir for storage.',
      photos: [
        { name: 'rig', caption: 'The drilling rig at KIK Farm' },
        { name: 'tank-tower', caption: 'A water tank tower on a client farm, November 2026' },
        { name: 'reservoir', caption: 'Lining the 25,000-litre reservoir' },
      ],
      stories: [
        { slug: 'drilling-the-kik-farm-borehole', label: 'Drilling the KIK Farm borehole' },
        { slug: 'laying-the-foundations', label: 'Tower, solar and reservoir' },
      ],
    },
    questions: [
      {
        q: 'Do I need a survey before drilling?',
        a: 'Yes, we recommend it. Drilling is one of the biggest costs on a new farm, and a survey shows the best point and the depth to plan for.',
      },
      {
        q: 'Can solar run a farm borehole?',
        a: 'Yes. KIK Farm pumps with solar and stores the water, so there are no power bills for pumping. The size depends on your depth, the yield of the borehole and your crops.',
      },
      {
        q: 'How much water does my farm need?',
        a: 'It depends on the crop, the soil, the season and the way you irrigate. We calculate it with you before choosing a pump or a tank.',
      },
    ],
  },
  irrigation: {
    seoTitle: 'Drip Irrigation Design and Installation in Tanzania',
    description:
      'Drip and sprinkler irrigation designed, installed and tested for farms and greenhouses in Tanzania, with smart soil-moisture controllers by NeG.',
    heading: 'Drip irrigation design and installation in Tanzania',
    intro:
      'We size the system to your crop, soil and water source, install it, and show your team how to run it. Add a NeG controller and it can water by soil moisture.',
    included: [
      {
        title: 'Drip and sprinkler design',
        text: 'Pipe sizes, zones and emitters worked out for your field, with a clear bill of materials.',
      },
      {
        title: 'Installation and commissioning',
        text: 'We lay it, flush it, test it zone by zone and hand it over working.',
      },
      {
        title: 'Smart soil-moisture control',
        text: 'NeG controllers and sensors water when the soil needs it, and send the readings to your phone.',
      },
      {
        title: 'Feeding through the drip',
        text: 'Fertigation set up so that fertiliser reaches the roots with the water.',
      },
    ],
    proof: {
      title: 'Used in research and on our own fields',
      text: 'In August 2026 we installed a customised soil-moisture irrigation controller with a live dashboard for TARI at Hombolo, Dodoma. At KIK Farm, drip irrigation runs our habanero, maize and greenhouse crops.',
      photos: [
        { name: 'hombolo', caption: 'Smart irrigation for TARI at Hombolo, Dodoma' },
        { name: 'new-habanero', caption: 'A new habanero block on drip at KIK Farm' },
        { name: 'drip', caption: 'Drip lines laid along the ridges' },
      ],
      stories: [
        { slug: 'our-first-transplant', label: 'Our first crop on drip' },
        { slug: 'rotation-trials-and-honest-lessons', label: 'Rotation and variety trials' },
      ],
    },
    questions: [
      {
        q: 'Is drip or sprinkler irrigation better?',
        a: 'Drip suits row crops, vegetables, orchards and greenhouses, because water goes to the root. Sprinklers suit closely planted crops and some nurseries. We advise after seeing your crop, soil and water.',
      },
      {
        q: 'What do you need to design a system?',
        a: 'The size and shape of the field, the crop and its spacing, your water source and the height difference across the land. We can measure these on a site visit.',
      },
      {
        q: 'Can you automate a system I already have?',
        a: 'Often, yes. Tell us about your pump, valves and layout, and we will check whether a NeG Timer or Irrigation Controller fits.',
      },
    ],
  },
  'greenhouse-management': {
    seoTitle: 'Greenhouse and Farm Management in Tanzania',
    description:
      'NeG runs greenhouses and farms for owners in Tanzania: nursery, transplanting, fertigation, pest control, harvest planning and links to buyers.',
    heading: 'Greenhouse and farm management in Tanzania',
    intro:
      'You own the farm, we run the production. Our team manages the crop from nursery to market, using what we have learned growing commercially ourselves.',
    included: [
      {
        title: 'Nursery and transplanting',
        text: 'Healthy seedlings, planted at the right time and spacing.',
      },
      {
        title: 'Fertigation',
        text: 'Water and nutrients matched to each stage of the crop.',
      },
      {
        title: 'Pest and disease control',
        text: 'Regular scouting, so problems are found early and treated correctly.',
      },
      {
        title: 'Harvest and market linkage',
        text: 'Harvests planned around buyers, not only around the crop.',
      },
    ],
    proof: {
      title: 'Trusted with four client greenhouses',
      text: 'In October 2026 a client gave NeG the full management of her four greenhouses after seeing our crops at KIK Farm. They grow cucumber, red and yellow sweet pepper, melon and cherry tomato.',
      photos: [
        { name: 'cgh-tall', caption: 'Cucumbers flowering in a client greenhouse' },
        { name: 'cgh-pepper-transplant', caption: 'Transplanting red and yellow peppers' },
        { name: 'kik-cucumber', caption: 'The cucumber canopy at KIK Farm' },
      ],
      stories: [
        { slug: 'cucumbers-under-cover', label: '1,000 cucumbers on the first harvest' },
        { slug: 'our-first-greenhouse', label: 'Our first greenhouse' },
      ],
    },
    questions: [
      {
        q: 'My greenhouse is standing empty. Can you restart it?',
        a: 'Yes. We start with a visit to check the structure, irrigation, water and soil, then agree on repairs, a crop and a production plan with you.',
      },
      {
        q: 'Which crops do you manage?',
        a: 'Our team currently grows cucumber, coloured sweet pepper, melon and cherry tomato under cover, and habanero, maize and okra in the open field.',
      },
      {
        q: 'I live far from my farm. Is that a problem?',
        a: 'No. Management is designed for owners who cannot be on the farm every day. We agree on how and how often you want updates.',
      },
    ],
  },
  agronomy: {
    seoTitle: 'Agronomy and Farm Advisory Services in Tanzania',
    description:
      'On-farm agronomy advice, crop protocols, variety trials and practical training in Tanzania, from agronomists who also grow commercially.',
    heading: 'Agronomy advice and farmer training in Tanzania',
    intro:
      'Advice from people who grow for the market themselves. We visit your farm, look at the crop with you and agree on what to do next.',
    included: [
      {
        title: 'Crop protocols',
        text: 'Step-by-step plans for planting, feeding and protecting the crop, first used at KIK Farm.',
      },
      {
        title: 'On-farm visits',
        text: 'We see the crop in your field and advise on what is there, not on guesswork.',
      },
      {
        title: 'Variety trials',
        text: 'Side-by-side tests that show which variety does best before you plant a large area.',
      },
      {
        title: 'Training at KIK Farm',
        text: 'Practical days in the field and greenhouse for farmers and young people.',
      },
    ],
    proof: {
      title: 'We test first, so you do not have to',
      text: 'A small sweet corn trial at KIK Farm beat the main variety planted on the larger area. In December 2025, specialists from Rijk Zwaan and Holland Greentech visited our pepper field and praised how the crop was managed.',
      photos: [
        { name: 'gh-planting', caption: 'Transplanting peppers in the KIK Farm greenhouse' },
        { name: 'sweetcorn', caption: 'The sweet corn trial' },
        { name: 'ripening', caption: 'Peppers ripening on drip' },
      ],
      stories: [
        { slug: 'rotation-trials-and-honest-lessons', label: 'Trials and honest lessons' },
        { slug: 'seed-experts-visit-kik-farm', label: 'The seed experts visit' },
      ],
    },
    questions: [
      {
        q: 'Can you help with a crop that is already struggling?',
        a: 'Yes. Send clear photos on WhatsApp with the crop, its age and your location. We will tell you whether we can advise from the photos or should visit.',
      },
      {
        q: 'Do you train groups?',
        a: 'Yes. KIK Farm in Dodoma is used for on-farm training. Tell us the size of the group and what you want to learn.',
      },
      {
        q: 'Which crop should I start with?',
        a: 'It depends on your water, soil, budget and nearest buyers. We compare the options with you before you plant.',
      },
    ],
  },
  'farm-infrastructure': {
    seoTitle: 'Greenhouse Construction and Farm Infrastructure, Tanzania',
    description:
      'Greenhouses, water tank towers, storage and solar power for farms in Tanzania, planned with a clear bill of materials before building starts.',
    heading: 'Greenhouses and farm infrastructure in Tanzania',
    intro:
      'We plan and build what your farm needs to run: greenhouses, tank towers, storage and power. You see a clear bill of materials before work starts.',
    included: [
      {
        title: 'Greenhouses with trusted partners',
        text: 'Built with specialist contractors, with the frame braced for the wind at your site.',
      },
      {
        title: 'Tank towers and storage',
        text: 'Raised tanks and reservoirs sized to your irrigation.',
      },
      {
        title: 'Solar power for pumping',
        text: 'Panels and pumps matched to your borehole and daily water need.',
      },
      {
        title: 'Bill of materials',
        text: 'A list of what is needed and how much, so you can compare prices and plan in stages.',
      },
    ],
    proof: {
      title: 'Built step by step at KIK Farm',
      text: 'We turned Dodoma bushland into a working farm: a tank tower, a staff house, solar pumping and a reservoir, then a greenhouse. It was completed on 20 February 2026 and braced for strong winds.',
      photos: [
        { name: 'gh-build', caption: 'Fixing the cover on the greenhouse frame' },
        { name: 'gh-done', caption: 'The finished KIK Farm greenhouse' },
        { name: 'tank-tower', caption: 'A water tank tower on a client farm' },
      ],
      stories: [
        { slug: 'our-first-greenhouse', label: 'Building the greenhouse' },
        { slug: 'laying-the-foundations', label: 'Laying the foundations' },
      ],
    },
    questions: [
      {
        q: 'How much does a greenhouse cost in Tanzania?',
        a: 'It depends on the size, the frame, the cover, the irrigation and the distance to your site. Send us the size and location, and we will prepare a quote with a bill of materials.',
      },
      {
        q: 'Can I build in stages?',
        a: 'Yes, and it is often wise. Water usually comes first, then irrigation, then the greenhouse. We plan the layout so that later stages fit.',
      },
      {
        q: 'Do you also run the greenhouse after building it?',
        a: 'Yes, if you want. Our management service covers production from nursery to market.',
      },
    ],
  },
  'smart-aquaculture': {
    seoTitle: 'Smart Fish Ponds and Aquaculture in Tanzania',
    description:
      'Digital fish ponds in Tanzania with water-quality monitoring and automatic aeration by the NeG Timer, as used at Sokoine University of Agriculture.',
    heading: 'Smart fish ponds and aquaculture in Tanzania',
    intro:
      'Fish need oxygen and clean water around the clock. Our systems watch the water and run the aerators for you, day and night.',
    included: [
      {
        title: 'Water-quality monitoring',
        text: 'Sensors that show the condition of the water, so you can act before fish are stressed.',
      },
      {
        title: 'Automatic aeration',
        text: 'The NeG Timer switches aerators on and off on schedule, without someone standing by.',
      },
      {
        title: 'Set-up on your ponds',
        text: 'We look at your ponds, water and power supply, then install and test the system.',
      },
    ],
    proof: {
      title: 'Running at Sokoine University of Agriculture',
      text: 'Our digital fish ponds at SUA use the NeG Timer for automatic aeration. A Parliamentary Committee saw them during a visit in February 2025.',
      photos: [
        { name: 'ig-fishpond', caption: 'Smart fish ponds at SUA' },
        { name: 'ig-parliament', caption: 'The Parliamentary Committee visit, February 2025' },
      ],
      stories: [],
    },
    questions: [
      {
        q: 'Can you add automation to ponds I already have?',
        a: 'Often, yes. Tell us the number and size of your ponds, the aerators you use and your power supply.',
      },
      {
        q: 'Why does aeration matter?',
        a: 'Oxygen in a pond usually falls at night and is lowest around dawn. Running aerators at the right hours protects the fish and avoids wasting power.',
      },
    ],
  },
}
