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
    iso: "2027-01-22T23:59:59Z",
    display: "22nd January 2027",
  },
  venue: {
    name: "Tyn Dŵr Hall",
    addressLine1: "Tyn Dŵr Road",
    addressLine2: "Llangollen",
    postcode: "LL20 8AR",
    fullAddress: "Tyn Dŵr Hall, Tyn Dŵr Road, Llangollen, LL20 8AR",
    what3words: "slippers.rollers.cassettes",
    nearestStation: "Chirk or Ruabon",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Tyn+D%C5%B5r+Hall+Llangollen+LL20+8AR",
    phone: "01978 884 664",
    email: "weddings@tyndwrhall.co.uk",
    website: "https://www.tyndwrhall.co.uk",
  },
  // icon picks the drawing on the Timeline page (see DayTimeline). The page's
  // evening section starts at the "evening" entry.
  timeline: [
    { time: "12:00", title: "Guest Arrival", description: "Doors open, Dickens Bar opens, check-in begins.", icon: "arrive" },
    { time: "13:00", title: "Ceremony", description: "Inside, with two readings.", icon: "rings" },
    { time: "13:30", title: "Drinks Reception", description: "Celebrate the newlyweds with a drink in hand.", icon: "drinks" },
    { time: "15:00", title: "Wedding Breakfast", description: "Take your seats at a table named after one of our favourite board games.", icon: "dinner" },
    { time: "17:15", title: "Speeches", description: "Father of the Bride, the Groom, and the Best Man.", icon: "speeches" },
    { time: "18:00", title: "Cake Cutting", description: "Something sweet before the evening begins.", icon: "cake" },
    { time: "19:00", title: "Evening Guests Arrive", description: "Come and join the celebration.", icon: "evening" },
    { time: "20:00", title: "First Dance", description: "Then the dance floor is yours.", icon: "dance" },
    { time: "21:00", title: "Evening Food", description: "A little something to keep you going.", icon: "food" },
    { time: "00:00", title: "Carriages", description: "The end of a beautiful day.", icon: "carriages" },
  ],
  mealOptions: [
    { value: "meat", label: "Meat" },
    { value: "vegetarian", label: "Vegetarian / vegan" },
    { value: "child", label: "Child's meal" },
  ] as const,
  menu: {
    meat: {
      label: "Meat menu",
      courses: [
        { course: "Starter", name: "Torched Pork Belly", description: "Gremolata, smoked baked beans." },
        {
          course: "Main",
          name: "Daube, Slow-braised Welsh Beef",
          description: "Rosemary and garlic potatoes, charred tender stem broccoli, cherry vine tomatoes, peppercorn sauce.",
        },
        {
          course: "Dessert",
          name: "Tyn Dŵr Sticky Toffee Pudding",
          description: "Butterscotch sauce, vanilla ice cream (v).",
        },
      ],
    },
    vegetarian: {
      label: "Vegetarian / vegan menu",
      courses: [
        {
          course: "Starter",
          name: "Cauliflower",
          description: "Tempura florets, chilli jam, mint yogurt, spring onion, red chillies (vg).",
        },
        {
          course: "Main",
          name: "Butternut, Goat's Cheese and Spinach Pie",
          description:
            "Rosemary and garlic roasted potatoes, glazed roasted carrot, buttered seasonal greens, red wine gravy (v) (vg) (also available as a vegan dish).",
        },
        {
          course: "Dessert",
          name: "Tyn Dŵr Sticky Toffee Pudding",
          description: "Butterscotch and pear sauce, vanilla ice cream (vg).",
        },
      ],
    },
    child: {
      label: "Children's menu",
      courses: [
        { course: "Starter", name: "Welsh honey-roasted chipolata sausages", description: "" },
        { course: "Main", name: "Breaded chicken goujons", description: "With chips and ketchup." },
        { course: "Dessert", name: "Strawberry jelly and ice cream", description: "" },
      ],
    },
    notFinal:
      "Due to unforeseen circumstances, the menu is yet to be finalised. This will likely be the final menu, but there may be slight changes before the day.",
    note: "Please choose one menu per guest, as courses aren't mixed and matched.",
    veganHint: "Need your meal fully vegan? Tell us in the allergies & dietary box below.",
  },
  allergyNotice:
    "Tyn Dŵr Hall is a nut-free venue so please do not bring any food containing nuts into the venue. Please still let us know about any allergies or dietary requirements in your RSVP — severe allergy information may be shared with the venue and caterers for food safety.",
  travel: {
    overnightNote: "If you leave a car overnight, please collect it by 10am the next morning.",
    parkingNote: "There's plenty of free parking right at the venue — no need to pre-book.",
    parkingDetails: [
      "Space for 120 cars in the main car park.",
      "Reserved spaces in the courtyard, right by the entrance, for the couple and main party.",
      "Priority / disabled parking, plus EV charging for two cars.",
    ],
    // Approximate driving times to the venue from places guests are likely to
    // travel from or via. mode drives the little icon on the Travel page.
    journeyTimes: [
      { place: "Chirk railway station", time: "15 min", mode: "rail" },
      { place: "Ruabon railway station", time: "20 min", mode: "rail" },
      { place: "Wrexham", time: "25 min", mode: "road" },
      { place: "Chester", time: "45 min", mode: "road" },
      { place: "Liverpool", time: "1 hr 15", mode: "road" },
      { place: "Manchester", time: "1 hr 30", mode: "road" },
      { place: "Birmingham", time: "1 hr 45", mode: "road" },
    ] as const,
    taxiNote:
      "Taxis get busy around Llangollen on wedding days, especially for the carriages home at midnight — we'd recommend pre-booking your return journey as soon as you know your plans.",
    taxiContacts: [
      { name: "Take Me Wrexham", phone: "01978 842 000" },
      { name: "Yellow Car Taxis", phone: "01978 286 286" },
      { name: "Premier Cars Llangollen", phone: "01978 861 999" },
      { name: "Wrexham & Prestige Taxis", phone: "01978 357 777" },
      { name: "Speedy Cars Ltd", phone: "01978 262 829" },
      // NOTE (Beth & Callum): Apollo's number was supplied as "019780 262626",
      // which is one digit too long for a UK number — read here as
      // 01978 262 626. Worth confirming before the invites go out.
      { name: "Apollo Taxis Wrexham", phone: "01978 262 626" },
      { name: "Marcel's Taxi", phone: "07546 775 261" },
    ],
  },
  // Nearby hotel list lives in src/lib/hotels-data.ts (feeds the
  // Where to Stay section on the Accommodation page).
  // media.w / media.h are the file's real pixel dimensions, used to give
  // each card the correct aspect-ratio frame so nothing is cropped. Videos
  // play on hover; images are still.
  thingsToDo: [
    {
      name: "Llangollen Railway",
      description: "A heritage steam railway running along the Dee Valley — a lovely way to spend a morning.",
      media: { type: "video", src: "/videos/llangollen-railway.mp4", w: 1920, h: 724 },
    },
    {
      name: "Horseshoe Falls & the Llangollen Canal",
      description: "Take a horse-drawn boat trip or walk the canal towpath to the falls.",
      media: { type: "video", src: "/videos/horseshoe-falls.mp4", w: 576, h: 1024 },
    },
    {
      name: "Pontcysyllte Aqueduct",
      description: "A UNESCO World Heritage Site — Thomas Telford's extraordinary canal aqueduct, walkable or by boat.",
      media: { type: "video", src: "/videos/pontcysyllte-aqueduct.mp4", w: 3840, h: 2160 },
    },
    {
      name: "Castell Dinas Brân",
      description: "A ruined hilltop castle above the town with sweeping views over the valley — worth the climb.",
      media: { type: "video", src: "/videos/castell-dinas-bran.mp4", w: 3840, h: 2160 },
    },
    {
      name: "Plas Newydd",
      description: "The quirky former home of the 'Ladies of Llangollen', with gardens open to visitors.",
      media: { type: "image", src: "/images/things-to-do/plas-newydd.jpg", w: 800, h: 600 },
    },
    {
      name: "Valle Crucis Abbey",
      description: "A beautifully ruined 13th-century Cistercian abbey just outside town.",
      media: { type: "image", src: "/images/things-to-do/valle-crucis-abbey.jpg", w: 1620, h: 1080 },
    },
    {
      name: "Horseshoe Pass & World's End",
      description: "A dramatic mountain road and limestone gorge a short drive up the valley — glorious on a clear day.",
      media: { type: "video", src: "/videos/horseshoe-pass.mp4", w: 3840, h: 2160 },
    },
    {
      name: "Chirk Castle",
      description: "A National Trust marcher-lord castle with formal gardens, a little further afield towards Chirk.",
      media: { type: "image", src: "/images/things-to-do/chirk-castle.jpg", w: 2500, h: 1666 },
    },
  ],
} as const;

export type MealOptionValue = (typeof weddingConfig.mealOptions)[number]["value"];
