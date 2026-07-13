// Nearby hotel list shown on the Accommodation page. Add, remove, or edit
// entries here at any time.
//
// TODO (Beth & Callum): add each hotel's website under `url` once you have
// them — left blank for now since guessing a URL risks sending guests to
// the wrong site.
export type Hotel = {
  id: string;
  name: string;
  address: string;
  url: string;
  notes?: string;
};

export const hotels: Hotel[] = [
  {
    id: "riversdale-house",
    name: "Riversdale House",
    address: "Riversdale, Abbey Road, Llangollen, LL20 8SN, Wales",
    url: "",
    notes: "B&B",
  },
  {
    id: "the-cowshed",
    name: "The Cowshed",
    address: "Sunbank Accommodation, The Barn, Sunbank, Llangollen, Denbighshire, LL20 8EG",
    url: "",
    notes: "B&B",
  },
  {
    id: "the-views-bandb",
    name: "The Views Bed and Breakfast",
    address: "3 Arfryn Villas, Hill Street, Llangollen, LL20 8HA",
    url: "",
    notes: "B&B",
  },
  {
    id: "riverbanc",
    name: "Riverbanc",
    address: "Riverbanc, Bridge Street, Llangollen, Denbighshire, LL20 8PF",
    url: "",
    notes: "Boutique B&B / rooms",
  },
  {
    id: "cambrian-house",
    name: "Cambrian House",
    address: "38 Berwyn Street, Llangollen, LL20 8NB, United Kingdom",
    url: "",
    notes: "B&B / guest house",
  },
  {
    id: "bridge-end-hotel",
    name: "Bridge End Hotel",
    address: "Bridge End Hotel, Mill Street, Llangollen, LL20 8RY",
    url: "",
    notes: "Pub hotel",
  },
  {
    id: "hillcrest-guest-house",
    name: "Hillcrest Guest House",
    address: "Hillcrest Guest House, Hill Street, Llangollen, Denbighshire, LL20 8EU",
    url: "",
    notes: "Guest house",
  },
  {
    id: "2-bodwen-villas",
    name: "2 Bodwen Villas",
    address: "2 Bodwen Villas, 2 Hill Street, Llangollen, LL20 8HE, United Kingdom",
    url: "",
    notes: "Guest house",
  },
  {
    id: "chainbridge-hotel",
    name: "The Chainbridge Hotel",
    address: "Chainbridge Hotel, Berwyn, Llangollen, LL20 8BS",
    url: "",
    notes: "Riverside hotel",
  },
  {
    id: "gales-of-llangollen",
    name: "Gales of Llangollen",
    address: "18 Bridge Street, Llangollen, LL20 8PF",
    url: "",
    notes: "Hotel / wine bar rooms",
  },
  {
    id: "wild-pheasant",
    name: "Wild Pheasant Hotel & Spa",
    address: "The Wild Pheasant Hotel & Spa, Berwyn Road, Llangollen, LL20 8AD",
    url: "",
    notes: "Hotel & spa",
  },
];
