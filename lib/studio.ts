// Original interactive studies, separate from the portfolio and the prompt archive.
export const studies = [
  {
    id: "courtyard",
    name: "The Courtyard",
    category: "Business",
    mode: "full",
    title: "Stay a little longer.",
    intro:
      "A hotel website built around the guest’s first look at the property.",
    images: [
      "industries/hospitality",
      "industries/realestate",
      "industries/finance",
    ],
    labels: ["The house", "The grounds", "Gatherings"],
    notes: [
      "Morning light and a quiet space to work.",
      "Walk from the courtyard to the garden.",
      "A private room for your next gathering.",
    ],
  },
  {
    id: "fieldnotes",
    name: "Fieldnotes",
    category: "Portfolio",
    mode: "gallery",
    title: "People at work.",
    intro: "A photographer’s portfolio of everyday life at work in Tanzania.",
    images: ["industries/ngo", "industries/retail", "industries/logistics"],
    labels: ["In the field", "At the counter", "On the move"],
    notes: [
      "Two colleagues compare notes on a farm visit.",
      "A moment before the first order of the day.",
      "One last check before the next delivery.",
    ],
  },
  {
    id: "tally",
    name: "Tally",
    category: "SaaS",
    mode: "split",
    title: "The day in numbers.",
    intro:
      "A product tour that follows a sale from checkout to the daily report.",
    images: [
      "projects/proj-messaging",
      "industries/retail",
      "industries/logistics",
    ],
    labels: ["Overview", "Sales", "Stock"],
    notes: [
      "See what changed across your locations.",
      "Record each sale at the counter.",
      "Check what’s ready for dispatch.",
    ],
  },
  {
    id: "edition",
    name: "Edition",
    category: "E-commerce",
    mode: "product",
    title: "Objects for events.",
    intro:
      "An interactive storefront for a collection of digital event stationery.",
    images: [
      "projects/proj-joyvite",
      "projects/proj-seating",
      "projects/proj-websites",
    ],
    labels: ["Invitations", "Table plans", "Event pages"],
    notes: [
      "A personal invitation for every guest.",
      "Give each table its place in the room.",
      "Keep all the details in one place.",
    ],
  },
  {
    id: "light",
    name: "Light Studies",
    category: "Creative",
    mode: "full",
    title: "Light in motion.",
    intro: "An experimental visual journal about light, space and texture.",
    images: ["hero/hero-motion", "hero/hero-studio", "projects/proj-websites"],
    labels: ["Silk", "Projection", "Layers"],
    notes: [
      "One strand bends into a field of light.",
      "A narrow beam traces the room.",
      "A set of screens suspended in space.",
    ],
  },
  {
    id: "gather",
    name: "Gather",
    category: "Landing Pages",
    mode: "split",
    title: "Give every guest a seat.",
    intro: "A focused landing page for an event planning app.",
    images: [
      "projects/proj-seating",
      "projects/proj-joyvite",
      "industries/hospitality",
    ],
    labels: ["Seating", "Invitations", "Venues"],
    notes: [
      "Plan the room one table at a time.",
      "Send a digital invitation and follow replies.",
      "Keep your venue team up to date.",
    ],
  },
  {
    id: "axis",
    name: "Axis",
    category: "3D & Interactive",
    mode: "orbit",
    title: "A change of perspective.",
    intro: "A rotating, touch-friendly 3D exhibition of digital interfaces.",
    images: [
      "projects/proj-websites",
      "projects/proj-seating",
      "projects/proj-joyvite",
    ],
    labels: ["Layers", "Grid", "Pairs"],
    notes: [
      "Move the pointer or tap a title to turn the gallery.",
      "Look at the layout from another angle.",
      "Two screens tell one story.",
    ],
  },
];
export type Study = (typeof studies)[number];
export const studyImage = (s: Study) => "/images/studies/" + s.id + ".webp";
export const studyPath = (s: Study, heading = "", serif = false) => {
  const query = new URLSearchParams();
  if (heading.trim()) query.set("heading", heading.trim());
  if (serif) query.set("serif", "1");
  return "/concepts/" + s.id + (query.size ? "?" + query.toString() : "");
};
export function designPrompt(s: Study, heading = "", serif = false) {
  return [
    "Build a responsive " +
      s.category +
      " website concept called " +
      s.name +
      ". " +
      s.intro,
    "Set the opening headline to “" +
      (heading.trim() || s.title) +
      "” in " +
      (serif || s.mode === "full" || s.mode === "product"
        ? "an editorial serif"
        : "Manrope") +
      ".",
    (
      {
        full: "Use a full-bleed photograph with a dark overlay and ivory type.",
        gallery:
          "Compose an oversized heading and a three-image editorial contact sheet.",
        split: "Pair left-aligned type with a large image on the right.",
        product:
          "Pair a product photograph with a quiet collection index and serif type.",
        orbit:
          "Use a perspective carousel with three rotating photographic panels.",
      } as Record<string, string>
    )[s.mode],
    "Use these three scenes in order. " +
      s.labels.map((v, i) => v + " — " + s.notes[i]).join(" "),
    "Make the scene titles and previous and next controls interactive, with keyboard access and a reduced motion setting. Stack text and imagery on phones. Use Forest Ink #172923, Warm Ivory #F5F4EF, Digital Lime #B9E769 and Soft Slate #69766F.",
  ].join("\n\n");
}
export const lab = [
  ["text", "Text Animations", "Write and animate your own headline."],
  ["image", "Image Motion", "Try a slow camera move on an image."],
  ["particles", "Particle Effects", "Move through a field of points."],
  ["cursor", "Custom Cursors", "Guide a trailing ring with your pointer."],
  ["depth", "3D Effects", "Give a flat symbol a rotating 3D effect."],
  [
    "background",
    "Background Effects",
    "Change the spacing of a moving pattern.",
  ],
  ["utilities", "Creative Utilities", "Compare the contrast of brand colors."],
  ["visual", "Visual Effects", "Reveal an image through a moving lens."],
];
export const labUrl = (id: string) => "/tools?tool=" + id;
export const studioLinks = [
  ["/websites", "Websites", "Tovuti"],
  ["/tools", "Tools", "Zana"],
  ["/inspiration", "Inspiration", "Mawazo"],
  ["/work", "Our Work", "Miradi yetu"],
  ["/services", "Services", "Huduma"],
];

export const specialties = [
  [
    "Web Design & Development",
    "Tovuti za biashara",
    "Help a customer compare your services, place an order or request a quote from a phone.",
    "Mteja aone huduma, aagize bidhaa au aombe bei kwa simu yake.",
    0,
    "hero/savara.webp",
  ],
  [
    "Software & Business Systems",
    "Mifumo ya biashara",
    "Connect point of sale, stock records and reporting so your team can follow a sale from start to finish.",
    "Unganisha mauzo, hesabu ya bidhaa na ripoti ili timu yako ifuatilie kila hatua.",
    1,
    "projects/proj-messaging.jpg",
  ],
  [
    "UI/UX Design",
    "Ubunifu wa programu",
    "We test how people move through an app, from finding an invitation to confirming attendance.",
    "Tunajaribu hatua za mtumiaji kuanzia kufungua mwaliko hadi kuthibitisha kuhudhuria.",
    0,
    "projects/proj-joyvite.jpg",
  ],
  [
    "Graphic Design & Creative",
    "Ubunifu na chapa",
    "Build a recognizable identity across packaging, proposals, social posts and digital campaigns.",
    "Tunatengeneza utambulisho wa chapa kwa vifungashio, machapisho na kampeni za mtandaoni.",
    2,
    "projects/proj-graphic.jpg",
  ],
  [
    "IT & Digital Solutions",
    "Vifaa na huduma za TEHAMA",
    "Choose the right hardware, set up your workstations and help staff use them confidently.",
    "Tunasaidia kuchagua vifaa, kuviunganisha na kufundisha timu yako kuvitumia.",
    4,
    "industries/healthcare.jpg",
  ],
  [
    "Automation & Integrations",
    "Otomatiki na muunganisho",
    "Send an online enquiry straight to the right colleague and schedule a follow-up without retyping the details.",
    "Peleka ombi kwa mhusika na weka kikumbusho bila kuandika taarifa zilezile tena.",
    5,
    "industries/logistics.jpg",
  ],
] as const;
export const steps = [
  [
    "Discover",
    "We sit with the team and follow a real task, from a customer’s first question to the final handover.",
    "Utafiti",
    "Tunasikiliza timu yako na kufuatilia kazi kuanzia swali la mteja hadi mwisho.",
  ],
  [
    "Strategize",
    "Together we choose what to build first, agree on a budget and decide how to measure progress.",
    "Mkakati",
    "Tunapanga vipaumbele, bajeti na namna ya kupima maendeleo.",
  ],
  [
    "Design",
    "We sketch the journey and test a working prototype with the people who will use it.",
    "Ubunifu",
    "Tunachora mpangilio na kujaribu mfano pamoja na watumiaji.",
  ],
  [
    "Develop",
    "We build the agreed features and connect them to the tools your team uses.",
    "Ujenzi",
    "Tunajenga mfumo na kuuunganisha na zana ambazo timu yako hutumia.",
  ],
  [
    "Deliver",
    "We test everyday tasks on real devices, train the team and support the launch.",
    "Uzinduzi",
    "Tunajaribu shughuli za kila siku, tunafundisha timu na kusaidia kuzindua mfumo.",
  ],
  [
    "Improve",
    "After launch, we use feedback to find and fix the steps that still slow people down.",
    "Maboresho",
    "Baada ya uzinduzi tunatumia maoni ya watumiaji kuboresha mfumo.",
  ],
];
