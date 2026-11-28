export type ProjectCategory = 'Residential' | 'Commercial' | 'Interiors' | 'Institutional'

export type Project = {
  slug: string
  name: string
  category: ProjectCategory
  location: string
  year: string
  area: string
  status: string
  scope: string
  summary: string
  brief: string
  approach: string
  result: string
  cover: string
  coverAlt: string
  gallery: { src: string; alt: string }[]
  drawings?: { src: string; alt: string; label: string }[]
}

const image = (id: string, params = 'auto=format&fit=crop&w=1800&q=85') => `https://images.unsplash.com/${id}?${params}`

export const projects: Project[] = [
  {
    slug: 'courtyard-house',
    name: 'Courtyard House',
    category: 'Residential',
    location: 'Jubilee Hills, Hyderabad',
    year: '2024',
    area: '4,200 sq ft',
    status: 'Completed',
    scope: 'Architecture · Interiors · Build coordination',
    summary: 'A quiet home shaped around shade, stone and the rhythm of the day.',
    brief: 'A growing family asked for a house that felt private from the street, open to the sky and generous enough for long weekends together.',
    approach: 'The plan folds around a planted courtyard. Deep reveals, local stone and a restrained material palette let daylight move slowly across the rooms.',
    result: 'A calm, naturally ventilated home with a clear relationship between daily life and the garden at its centre.',
    // TODO: replace with real project photo
    cover: image('photo-1600607687939-ce8a6c25118c'),
    coverAlt: 'Warm modern courtyard living room with timber ceiling and indoor planting',
    gallery: [
      { src: image('photo-1600210492486-724fe5c67fb0'), alt: 'Sunlit living room with low furniture and textured plaster walls' },
      { src: image('photo-1600566753190-17f0baa2a6c3'), alt: 'Minimal kitchen opening toward a planted court' },
      { src: image('photo-1600607687920-4e2a09cf159d'), alt: 'Stone-clad exterior edge with a shaded veranda' },
      { src: image('photo-1600585154340-be6161a56a0c'), alt: 'House facade with layered planes and warm evening light' },
      { src: image('photo-1600566753086-00f18fb6b3ea'), alt: 'Quiet bedroom with linen textures and garden view' },
    ],
    drawings: [
      { src: image('photo-1600566753086-00f18fb6b3ea', 'auto=format&fit=crop&w=1000&q=75'), alt: 'Architectural plan study on a desk', label: 'Ground floor plan' },
      { src: image('photo-1600585154526-990dced4db0d', 'auto=format&fit=crop&w=1000&q=75'), alt: 'Architectural section drawing with material notes', label: 'Courtyard section' },
    ],
  },
  {
    slug: 'the-linen-room',
    name: 'The Linen Room',
    category: 'Interiors',
    location: 'Banjara Hills, Hyderabad',
    year: '2023',
    area: '1,850 sq ft',
    status: 'Completed',
    scope: 'Interior architecture · Styling',
    summary: 'A tactile apartment interior where every surface earns its place.',
    brief: 'The apartment needed to feel collected, not decorated: a home for art, books and quiet hosting without visual noise.',
    approach: 'We edited the palette down to limewash, oak, linen and brushed metal, then used joinery as the architecture of the interior.',
    result: 'A soft, layered interior with practical storage and a sense of ease that grows over time.',
    // TODO: replace with real project photo
    cover: image('photo-1600607688969-a5bfcd646154'),
    coverAlt: 'Linen-toned living space with sculptural furniture and warm daylight',
    gallery: [
      { src: image('photo-1618221195710-dd6b41faaea6'), alt: 'Textured living room with artwork and curved furniture' },
      { src: image('photo-1616486338812-3dadae4b4ace'), alt: 'Calm dining area with timber joinery and soft lighting' },
      { src: image('photo-1618220179428-22790b461013'), alt: 'Minimal bedroom with layered linen bedding' },
      { src: image('photo-1617104678098-de229db51175'), alt: 'Detailed joinery and material sample composition' },
      { src: image('photo-1600210491892-03d54c0aaf87'), alt: 'Living room view looking toward a bright corridor' },
    ],
  },
  {
    slug: 'shoreside-office',
    name: 'Shoreside Office',
    category: 'Commercial',
    location: 'Madhapur, Hyderabad',
    year: '2024',
    area: '12,500 sq ft',
    status: 'In progress',
    scope: 'Workplace strategy · Architecture · Delivery',
    summary: 'A flexible workplace that makes room for focus, exchange and pause.',
    brief: 'A technology team wanted a workplace with fewer fixed assumptions and more room for changing teams and working rhythms.',
    approach: 'The plan is organized as a series of rooms rather than a single open field. Acoustics, daylight and shared thresholds do the quiet work.',
    result: 'A workplace with a readable backbone and enough variation to support both concentration and collaboration.',
    // TODO: replace with real project photo
    cover: image('photo-1497366811353-6870744d04b2'),
    coverAlt: 'Contemporary office interior with long shared table and daylight',
    gallery: [
      { src: image('photo-1497366754035-f200968a6e72'), alt: 'Office commons with plants and warm timber details' },
      { src: image('photo-1497366216548-37526070297c'), alt: 'Bright workplace lounge with upholstered seating' },
      { src: image('photo-1497366811368-6870744d04b2'), alt: 'Meeting room with glass partition and soft daylight' },
      { src: image('photo-1497366412874-3415097a27e7'), alt: 'Workplace circulation with textured ceiling and greenery' },
      { src: image('photo-1524758631624-e2822e304c36'), alt: 'Team work area with pin-up wall and desks' },
    ],
  },
  {
    slug: 'monsoon-library',
    name: 'Monsoon Library',
    category: 'Institutional',
    location: 'Kondapur, Hyderabad',
    year: '2022',
    area: '8,600 sq ft',
    status: 'Completed',
    scope: 'Architecture · Interior architecture',
    summary: 'A civic room for reading, gathering and the slow weather of the city.',
    brief: 'The brief was to create a neighbourhood library that felt welcoming to all ages and worked as well on an ordinary afternoon as on a public event day.',
    approach: 'A shaded verandah creates a generous threshold. Inside, the plan moves from lively shared spaces to smaller rooms for quiet reading.',
    result: 'A durable public interior with a strong civic presence and a soft, daylit centre.',
    // TODO: replace with real project photo
    cover: image('photo-1511818966892-d7d671e672a2'),
    coverAlt: 'Contemporary civic courtyard with shaded walkways and greenery',
    gallery: [
      { src: image('photo-1521587760476-6c12a4b040da'), alt: 'Long library hall with timber shelves and reading tables' },
      { src: image('photo-1524995997946-a1c2e315a42f'), alt: 'Quiet reading corner beside a large window' },
      { src: image('photo-1526243741027-444d633d7365'), alt: 'Library stair with integrated seating and books' },
      { src: image('photo-1543002588-bfa74002ed7e'), alt: 'Library table arranged for shared study' },
      { src: image('photo-1495446815901-a7297e633e8d'), alt: 'Close view of books and filtered daylight' },
    ],
  },
  {
    slug: 'terrace-court',
    name: 'Terrace Court',
    category: 'Residential',
    location: 'Gachibowli, Hyderabad',
    year: '2021',
    area: '3,100 sq ft',
    status: 'Completed',
    scope: 'Architecture · Construction consultancy',
    summary: 'A compact city house that turns its roof into another room.',
    brief: 'The owners wanted a modest footprint with space for family lunches, a home office and an evening terrace above the city.',
    approach: 'The house is organized as a vertical sequence of shaded rooms, with a stair that ends in a planted roof court.',
    result: 'A compact home that feels expansive because the outside is treated as part of the plan.',
    // TODO: replace with real project photo
    cover: image('photo-1600607687920-4e2a09cf159d'),
    coverAlt: 'Modern concrete house opening to a planted terrace',
    gallery: [
      { src: image('photo-1600585154526-990dced4db0d'), alt: 'Terrace court with a sculptural concrete stair' },
      { src: image('photo-1600047509807-ba8f99d2cdde'), alt: 'Compact kitchen and dining room with morning light' },
      { src: image('photo-1600607687920-4e2a09cf159d'), alt: 'Exterior terrace with planting and city sky' },
      { src: image('photo-1600573472591-ee6e680bed53'), alt: 'Bedroom corner opening toward a balcony' },
      { src: image('photo-1600210492486-724fe5c67fb0'), alt: 'Living area with framed garden view' },
    ],
  },
  {
    slug: 'studio-17',
    name: 'Studio 17',
    category: 'Interiors',
    location: 'Film Nagar, Hyderabad',
    year: '2020',
    area: '2,700 sq ft',
    status: 'Completed',
    scope: 'Interior architecture · Furniture design',
    summary: 'A home studio composed as a sequence of useful, beautiful thresholds.',
    brief: 'An independent creative practice needed a studio that could shift between client meetings, making and quiet individual work.',
    approach: 'We designed a central worktable as the room’s anchor and used curtains, shelving and lighting to tune the scale of each zone.',
    result: 'A flexible studio where work, hospitality and craft share the same calm language.',
    // TODO: replace with real project photo
    cover: image('photo-1497366754035-f200968a6e72'),
    coverAlt: 'Creative studio interior with long table, plants and soft light',
    gallery: [
      { src: image('photo-1497366811353-6870744d04b2'), alt: 'Open studio with work table and shelving' },
      { src: image('photo-1524758631624-e2822e304c36'), alt: 'Material library and focused work nook' },
      { src: image('photo-1497366216548-37526070297c'), alt: 'Studio lounge with neutral upholstery' },
      { src: image('photo-1497366412874-3415097a27e7'), alt: 'Filtered light across a studio circulation zone' },
      { src: image('photo-1497366811368-6870744d04b2'), alt: 'Meeting area with a rounded work surface' },
    ],
  },
  {
    slug: 'east-bank-residence',
    name: 'East Bank Residence',
    category: 'Residential',
    location: 'Secunderabad, Hyderabad',
    year: '2019',
    area: '5,400 sq ft',
    status: 'Completed',
    scope: 'Architecture · Interiors',
    summary: 'A house that makes a quiet frame for trees, sky and family life.',
    brief: 'The project asked for a generous family house on a mature, tree-filled plot without losing the intimacy of the existing garden.',
    approach: 'The built form is kept low and porous. A sequence of verandahs and courts makes the garden present in every room.',
    result: 'A house that sits lightly on its site and grows more comfortable with the seasons.',
    // TODO: replace with real project photo
    cover: image('photo-1600573472550-8090b5e0745e'),
    coverAlt: 'Low modern home nestled among mature trees',
    gallery: [
      { src: image('photo-1600607688969-a5bfcd646154'), alt: 'Open-plan family room with garden edge' },
      { src: image('photo-1600566753190-17f0baa2a6c3'), alt: 'Kitchen with view toward a shaded garden court' },
      { src: image('photo-1600585154340-be6161a56a0c'), alt: 'Residential facade seen through existing trees' },
      { src: image('photo-1600047509807-ba8f99d2cdde'), alt: 'Dining room with timber and stone surfaces' },
      { src: image('photo-1600566753086-00f18fb6b3ea'), alt: 'Bedroom with a quiet view to planting' },
    ],
  },
  {
    slug: 'courtyard-retail',
    name: 'Courtyard Retail',
    category: 'Commercial',
    location: 'Kukatpally, Hyderabad',
    year: '2023',
    area: '6,900 sq ft',
    status: 'Completed',
    scope: 'Architecture · Brand environment · Delivery',
    summary: 'A small retail campus that gives browsing a sense of pause.',
    brief: 'The client wanted a destination that felt more like a neighbourhood street than a closed shopping box.',
    approach: 'Retail fronts open onto a shared courtyard. Canopies, planting and a limited material palette create a legible, walkable sequence.',
    result: 'A compact commercial setting with enough texture to feel memorable and enough calm to let the brands speak.',
    // TODO: replace with real project photo
    cover: image('photo-1511818966892-d7d671e672a2'),
    coverAlt: 'Contemporary retail courtyard with shaded walkways',
    gallery: [
      { src: image('photo-1511818966892-d7d671e672a2'), alt: 'Retail courtyard with textured concrete and greenery' },
      { src: image('photo-1524758631624-e2822e304c36'), alt: 'Small retail interior with clean joinery' },
      { src: image('photo-1497366811353-6870744d04b2'), alt: 'Shared counter and seating area in a shop' },
      { src: image('photo-1497366412874-3415097a27e7'), alt: 'Covered walkway between retail fronts' },
      { src: image('photo-1497366216548-37526070297c'), alt: 'Retail lounge with simple natural materials' },
    ],
  },
]

export const featuredProjects = projects.slice(0, 5)
