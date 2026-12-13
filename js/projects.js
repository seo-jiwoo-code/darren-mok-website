// Project data. Edit here; the grid, the full-screen slides and the project viewer are built from this list.
//
// details: shown as a small table in the project view. Leave a field as null and it is hidden.
//   clients  - who it was for (and any designer/artist collaborator)
//   year     - e.g. "2024" or "2023, 2024"
//   location - e.g. "Singapore"
//   role     - "Fabrication" or "Design & fabrication"
//   materials- processes / materials
//   type     - type of client, e.g. "Hospitality", "Museum"
// body: the write-up, one string per paragraph.
window.PROJECTS = [
  {
    id: "restaurant-relief-mural",
    title: "Hometown, in Relief",
    category: "sculptures",
    details: {
      clients: "Michelin-starred restaurant",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Fibreglass, sculpted relief",
      type: "Hospitality / F&B",
    },
    body: [
      "A wall mural for a Michelin-starred restaurant, inspired by the chef's hometown.",
      "The brief was an artistic rendering of its mountains: something that reads like a map, drawn in relief. We sculpted the terrain in fibreglass and kept the palette to pale ridges against black for the high contrast the client wanted.",
    ],
    images: ["restaurant-relief-mural-2.jpg", "restaurant-relief-mural-1.jpg"],
  },
  {
    id: "acm-pagoda-joinery",
    title: "Pagoda Joinery",
    category: "sculptures",
    details: {
      clients: "Asian Civilisations Museum",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Timber, traditional joinery",
      type: "Museum",
    },
    body: [
      "A hands-on replica of traditional pagoda construction for the Asian Civilisations Museum, made so visitors can handle it and see how the structure fits together.",
      "Like the originals, it is built without a single nail or screw. Every joint is cut so the pieces lock into one another.",
    ],
    images: ["acm-pagoda-joinery.jpg"],
  },
  {
    id: "goodwood-park-heritage",
    title: "Heritage Showcases",
    category: "set-builds",
    details: {
      clients: "Goodwood Park Hotel",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Digital sculpting, 3D printing, hand painting",
      type: "Hospitality / Heritage",
    },
    body: [
      "Showcases for Goodwood Park Hotel's heritage space, each telling a chapter of the hotel's story in miniature.",
      "The centrepiece is a tiered wedding cake, a nod to the hotel's long-standing name for wedding cakes. It was sculpted digitally, 3D printed and painted by hand.",
      "Pieces like this used to be mocked up in cardboard. Working digitally let the client approve the design on screen and made every revision quicker, which gave a much smoother creative process.",
    ],
    images: ["goodwood-park-diorama-2.jpg", "goodwood-park-diorama-1.jpg"],
  },
  {
    id: "hotel-jen-mural",
    title: "Lobby Mural",
    category: "sculptures",
    details: {
      clients: "Hotel Jen Orchardgateway, Toby Ato",
      year: null,
      location: "Singapore",
      role: "Fabrication",
      materials: null,
      type: "Hospitality",
    },
    body: [
      "A lobby mural for Hotel Jen Orchardgateway, designed by artist Toby Ato.",
      "We turned the artwork into a dimensional piece. It is built from painted panels, and the characters, leaves and fruit are cut out separately and mounted off the surface so the mural reads in relief.",
    ],
    images: ["hotel-jen-mural.jpg"],
  },
  {
    id: "dbs-recycled-city-map",
    title: "The City, Recycled",
    category: "sculptures",
    details: {
      clients: "DBS",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Recycled materials, layered relief",
      type: "Corporate",
    },
    body: [
      "An artwork for a DBS office, made entirely from recycled materials.",
      "It is a layered relief map of Singapore's city centre and waterfront: buildings raised in red, roads cut in fine black line, the water set back in blue.",
    ],
    images: ["dbs-recycled-city-map.jpg"],
  },
  {
    id: "lomilton-counter",
    title: "Reception Counter",
    category: "furniture",
    details: {
      clients: "Lomilton",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Timber slats, PU spray finish (gloss on matt)",
      type: null,
    },
    body: [
      "A reception counter for Lomilton, made and finished in 2–3 weeks.",
      "The front is built from vertical slats sprayed in PU. The logo is set into the slats in gloss against a matt body, so it disappears from most angles and appears only when the light catches it.",
    ],
    images: ["slatted-reception-counter.jpg"],
  },
  {
    id: "durian-display-stand",
    title: "Old Trees Durian Stand",
    category: "furniture",
    details: {
      clients: "99 Old Trees",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Plywood, artificial turf, lighting, castors",
      type: "Retail / F&B",
    },
    body: [
      "A display stand for 99 Old Trees' durian stall.",
      "The brand is built around old durian trees, so we built one. Plywood trunks and branches carry tiers of grass-topped platforms, each fitted with angled timber trays for the fruit. Lights hang from the branches, and the whole stand rolls on castors so it can be wheeled out each day.",
    ],
    images: ["durian-display-stand.jpg"],
  },
  {
    id: "anya-active-booth",
    title: "Activation Booth",
    category: "set-builds",
    details: {
      clients: "Anya Active",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Timber with laminate finish, steel",
      type: "Brand / Retail",
    },
    body: [
      "A booth for an Anya Active brand activation, with a logo wall, counter, round fitting room and standing mirror.",
      "We built it in standard timber with a laminate finish over the top. That made it quick to make and sturdy enough to move, while still finished to the brand's standard.",
    ],
    images: ["anya-active-booth.jpg"],
  },
  {
    id: "school-carved-signboard",
    title: "明德正心",
    category: "everything-else",
    details: {
      clients: "Dunman High School",
      year: null,
      location: "Singapore",
      role: null,
      materials: "Solid teak, hand carving",
      type: "Education",
    },
    body: [
      "A signboard for Dunman High School bearing the characters 明德正心.",
      "It is custom-carved from solid teak, chosen because it lasts longer and is far less prone to rot than other timbers.",
    ],
    images: ["school-carved-signboard.jpg"],
  },
];

window.CATEGORIES = {
  furniture: "Furniture",
  sculptures: "Sculptures",
  "set-builds": "Set builds",
  "everything-else": "Everything else",
};

window.DETAIL_LABELS = {
  clients: "Clients",
  year: "Year",
  location: "Location",
  role: "Role",
  materials: "Processes / Materials",
  type: "Type of client",
};

// Full-screen slides at the top of the page, in order.
// The page decides per screen size whether a photo can fill the screen without losing too much;
// if not, it shows the whole photo over a soft blurred copy of itself.
window.STACK = [
  { id: "restaurant-relief-mural", image: "restaurant-relief-mural-2.jpg", intro: true },
  { id: "acm-pagoda-joinery", image: "acm-pagoda-joinery.jpg" },
  { id: "goodwood-park-heritage", image: "goodwood-park-diorama-2.jpg" },
  { id: "dbs-recycled-city-map", image: "dbs-recycled-city-map.jpg" },
  { id: "hotel-jen-mural", image: "hotel-jen-mural.jpg" },
  { id: "durian-display-stand", image: "durian-display-stand.jpg" },
];
