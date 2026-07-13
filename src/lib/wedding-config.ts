export const weddingConfig = {
  couple: {
    partnerOne: "Bethan Thomson",
    partnerOneShort: "Beth",
    partnerTwo: "Callum Henderson",
    partnerTwoShort: "Callum",
  },
  date: {
    iso: "2027-05-24T12:00:00+01:00",
    display: "24th May 2027",
    short: "24.05.2027",
  },
  rsvpDeadline: {
    iso: "2027-01-31T23:59:59Z",
    display: "31st January 2027",
  },
  venue: {
    name: "Tyn Dŵr Hall",
    addressLine1: "Tyn Dŵr Road",
    addressLine2: "Llangollen",
    postcode: "LL20 8AR",
    fullAddress: "Tyn Dŵr Hall, Tyn Dŵr Road, Llangollen, LL20 8AR",
    what3words: "crab.lizards.shifters",
    nearestStation: "Ruabon",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tyn+D%C5%B5r+Hall+Llangollen+LL20+8AR",
    phone: "01978 884 664",
    email: "weddings@tyndwrhall.co.uk",
    website: "https://www.tyndwrhall.co.uk",
  },
  timeline: [
    { time: "12:00", title: "Guest Arrival", description: "Doors open, Dickens Bar opens, check-in begins." },
    { time: "13:00", title: "Ceremony", description: "Inside, with two readings." },
    { time: "13:30", title: "Drinks Reception", description: "Celebrate the newlyweds with a drink in hand." },
    { time: "15:00", title: "Guests Seated", description: "Please make your way to your seats." },
    { time: "15:10", title: "Bride & Groom Seated", description: "" },
    { time: "15:15", title: "Wedding Breakfast", description: "" },
    { time: "17:15", title: "Speeches", description: "Father of the Bride, the Groom, and the Best Man." },
    { time: "18:00", title: "Cake Cutting", description: "" },
    { time: "19:00", title: "Evening Guests Arrive", description: "" },
    { time: "20:00", title: "First Dance", description: "" },
    { time: "21:00", title: "Evening Food", description: "" },
    { time: "00:00", title: "Carriages", description: "The end of a beautiful day." },
  ],
  mealOptions: [
    { value: "meat", label: "Meat" },
    { value: "vegetarian", label: "Vegetarian" },
    { value: "vegan", label: "Vegan" },
    { value: "child", label: "Child's meal" },
  ] as const,
  allergyNotice:
    "Tyn Dŵr Hall is a nut-free venue. Please still let us know about any allergies or dietary requirements below — severe allergy information may be shared with the venue and caterers for food safety.",
  travel: {
    parkingNote:
      "See the parking information on the Tyn Dŵr Hall website for full details.",
    taxiNote:
      "Taxis get busy around Llangollen on wedding days, especially for the carriages home at midnight — we'd recommend pre-booking your return journey as soon as you know your plans.",
    taxiContacts: [
      { name: "Castle Taxis Llangollen", phone: "07904 276 580" },
      { name: "Premier Cars / Premier Taxis Llangollen", phone: "01978 861 999" },
      { name: "Owen Taxis (Corwen)", phone: "01490 412 792" },
      // TODO (Beth & Callum): source suggested double-checking this one before publishing.
      { name: "Berwyn Cars Llangollen", phone: "01978 861 107" },
      { name: "WXM Prestige Taxis (Wrexham)", phone: "01978 357 777" },
      { name: "Yellow Cars Wrexham", phone: "01978 286 286" },
      { name: "Take Me Wrexham", phone: "01978 842 000" },
      { name: "Zed Cars (Cefn Mawr)", phone: "01978 810 222" },
      { name: "Speedie Cars (Wrexham)", phone: "01978 262 829" },
    ],
  },
  // Nearby hotel list lives in src/lib/hotels-data.ts (feeds the
  // interactive Where to Stay map on the Accommodation page).
  thingsToDo: [
    {
      name: "Llangollen Railway",
      description: "A heritage steam railway running along the Dee Valley — a lovely way to spend a morning.",
    },
    {
      name: "Horseshoe Falls & the Llangollen Canal",
      description: "Take a horse-drawn boat trip or walk the canal towpath to the falls.",
    },
    {
      name: "Pontcysyllte Aqueduct",
      description: "A UNESCO World Heritage Site — Thomas Telford's extraordinary canal aqueduct, walkable or by boat.",
    },
    {
      name: "Castell Dinas Brân",
      description: "A ruined hilltop castle above the town with sweeping views over the valley — worth the climb.",
    },
    {
      name: "Plas Newydd",
      description: "The quirky former home of the 'Ladies of Llangollen', with gardens open to visitors.",
    },
  ],
} as const;

export type MealOptionValue = (typeof weddingConfig.mealOptions)[number]["value"];
