// Nearby hotel list shown on the Accommodation page. Add, remove, or edit
// entries here at any time. Coordinates were geocoded once by hand via
// OpenStreetMap's free Nominatim service (no API key/account needed) and
// hardcoded here — good enough precision for a town-scale map; re-geocode
// via https://nominatim.openstreetmap.org/search?q=<address>&format=json
// if you add a new entry (keep requests to ~1/second and set a User-Agent,
// per Nominatim's usage policy).
export type Hotel = {
  id: string;
  name: string;
  address: string;
  url: string;
  notes?: string;
  image?: string;
  lat: number;
  lng: number;
};

export const hotels: Hotel[] = [
  {
    id: "riversdale-house",
    name: "Riversdale House",
    address: "Riversdale, Abbey Road, Llangollen, LL20 8SN, Wales",
    url: "https://www.riversdalehouse.com/",
    notes: "B&B",
    image: "/images/hotels/riversdale-house.jpg",
    lat: 52.9717979,
    lng: -3.1721514,
  },
  {
    id: "wild-pheasant",
    name: "Wild Pheasant Hotel & Spa",
    address: "The Wild Pheasant Hotel & Spa, Berwyn Road, Llangollen, LL20 8AD",
    url: "https://www.everbrightgrouphotels.com/wild-pheasant-hotel",
    notes: "Hotel & spa",
    image: "/images/hotels/wild-pheasant.jpg",
    lat: 52.9822849,
    lng: -3.1869204,
  },
  {
    id: "chainbridge-hotel",
    name: "The Chainbridge Hotel",
    address: "Chainbridge Hotel, Berwyn, Llangollen, LL20 8BS",
    url: "https://www.chainbridgehotel.com/",
    notes: "Riverside hotel",
    image: "/images/hotels/chainbridge-hotel.jpg",
    lat: 52.9800712,
    lng: -3.1955624,
  },
  {
    id: "the-cowshed",
    name: "The Cowshed",
    address: "Sunbank Accommodation, The Barn, Sunbank, Llangollen, Denbighshire, LL20 8EG",
    url: "https://www.sunbankaccommodation.co.uk/",
    notes: "B&B",
    image: "/images/hotels/the-cowshed.jpg",
    lat: 52.9734609,
    lng: -3.1308789,
  },
  {
    id: "the-views-bandb",
    name: "The Views Bed and Breakfast",
    address: "3 Arfryn Villas, Hill Street, Llangollen, LL20 8HA",
    url: "https://the-views-bed-and-breakfast.hotels-wales.com/en/",
    notes: "B&B",
    image: "/images/hotels/the-views-bandb.jpg",
    lat: 52.968010,
    lng: -3.16854,
  },
  {
    id: "riverbanc",
    name: "Riverbanc",
    address: "Riverbanc, Bridge Street, Llangollen, Denbighshire, LL20 8PF",
    url: "https://riverbanc.co.uk/",
    notes: "Boutique B&B / rooms",
    image: "/images/hotels/riverbanc.jpg",
    lat: 52.9702103,
    lng: -3.1694905,
  },
  {
    id: "cambrian-house",
    name: "Cambrian House",
    address: "38 Berwyn Street, Llangollen, LL20 8NB, United Kingdom",
    url: "https://cambrianhouse.co.uk/",
    notes: "B&B / guest house",
    image: "/images/hotels/cambrian-house.jpg",
    lat: 52.9691624,
    lng: -3.1728859,
  },
  {
    id: "bridge-end-hotel",
    name: "Bridge End Hotel",
    address: "Bridge End Hotel, Mill Street, Llangollen, LL20 8RY",
    url: "https://bridgeendhotel.co.uk/",
    notes: "Pub hotel",
    image: "/images/hotels/bridge-end-hotel.jpg",
    lat: 52.9706256,
    lng: -3.1650255,
  },
  {
    id: "hillcrest-guest-house",
    name: "Hillcrest Guest House",
    address: "Hillcrest Guest House, Hill Street, Llangollen, Denbighshire, LL20 8EU",
    url: "https://hillcrest-guesthouse.com/",
    notes: "Guest house",
    image: "/images/hotels/hillcrest-guest-house.jpg",
    lat: 52.9683823,
    lng: -3.1688148,
  },
  {
    id: "gales-of-llangollen",
    name: "Gales of Llangollen",
    address: "18 Bridge Street, Llangollen, LL20 8PF",
    url: "https://gales.wine/hotel/",
    notes: "Hotel / wine bar rooms",
    image: "/images/hotels/gales-of-llangollen.jpg",
    lat: 52.9700184,
    lng: -3.1692350,
  },
];

// Chain hotels in Wrexham — further out, mentioned as a fallback option
// rather than given full cards (no specific address/photo on file).
export const wrexhamOverflow = {
  note:
    "There's also a Premier Inn and a Travelodge in Wrexham if everywhere closer is booked up — they're a bit further out, so it's worth pre-booking a taxi for the return journey.",
};
