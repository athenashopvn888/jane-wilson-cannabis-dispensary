import { AREA_LINKS, type AreaSlug } from "./shopLinks";
import { STORE } from "./store";

export type LocalArea = {
  slug: AreaSlug;
  path: string;
  title: string;
  h1: string;
  description: string;
  kicker: string;
  lead: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { q: string; a: string }[];
};

const phone = STORE.phone;
const hours = STORE.hoursLabel;
const address = STORE.address;

export const LOCAL_AREAS: LocalArea[] = [
  {
    slug: "downsview",
    path: "/downsview",
    title: "Downsview",
    h1: "Amesbury Cannabis for Downsview",
    description: `${STORE.name} at ${address} serves the Downsview corridor in North York. Adults 19+.`,
    kicker: "Downsview · North York",
    lead: `People who know this part of North York as Downsview use the same counter: ${STORE.street} in Amesbury.`,
    sections: [
      {
        heading: "Where the counter is",
        paragraphs: [
          `${STORE.name} is at ${address}. The shop is on Lawrence Avenue West, a short trip from Downsview.`,
          `The 52 Lawrence West bus runs along Lawrence Avenue West. Check the TTC trip planner before you leave. Hours are ${hours}.`
        ]
      },
      {
        heading: "What to open before you come",
        paragraphs: [
          "The flower menu is split into Exotic, Premium, AAA+, AA, and Budget. Edibles, pre-rolls, THC vapes, concentrates, and accessories are their own pages when those rows are on the menu.",
          `Call ${phone} if one name is the reason for the trip. Adults 19+, and we ID anyone who looks under 25.`
        ]
      }
    ],
    faqs: [
      { q: "Is the shop in the Downsview corridor?", a: `${STORE.name} is at ${address}, on Lawrence Avenue West in Amesbury, a trip from Downsview.` },
      { q: "How do I get there from Downsview?", a: "Head to Lawrence Avenue West. The 52 Lawrence West bus serves the street. Check the TTC trip planner for the stop nearest the shop." },
      { q: "What are the hours?", a: `The counter is open ${hours}.` }
    ]
  },
  {
    slug: "jane-and-wilson",
    path: "/jane-and-wilson",
    title: "Jane and Wilson",
    h1: "Amesbury Cannabis Dispensary near Jane and Wilson",
    description: `${STORE.name} is at ${address}, south of the Jane and Wilson intersection in North York. Adults 19+.`,
    kicker: "Jane Street · Wilson Avenue",
    lead: `The shop is no longer on the Jane and Wilson corner. ${STORE.name} is at ${STORE.street} in Amesbury.`,
    sections: [
      {
        heading: "The corner, and the shop",
        paragraphs: [
          "Jane Street runs north and south. Wilson Avenue crosses it north of the shop. The counter itself is on Lawrence Avenue West.",
          `The 52 Lawrence West bus serves Lawrence Avenue West. If you drive, check the posted signs. There is no dedicated lot. Hours are ${hours}.`
        ]
      },
      {
        heading: "At the counter",
        paragraphs: [
          `Flower is grouped into five tiers, and the other menu sections are pre-rolls, THC vapes, edibles, concentrates, and accessories.`,
          `Call ${phone} before you travel if you need one product confirmed. Adults 19+ with photo ID.`
        ]
      }
    ],
    faqs: [
      { q: "What is the address near Jane and Wilson?", a: `${STORE.name}, ${address}.` },
      { q: "Which bus stops here?", a: "The 52 Lawrence West bus runs along Lawrence Avenue West. Check the TTC trip planner before you leave." },
      { q: "What should I bring?", a: "Government photo ID. You must be 19+, and anyone who looks under 25 is asked for ID." }
    ]
  },
  {
    slug: "oakdale",
    path: "/oakdale",
    title: "Oakdale",
    h1: "Amesbury Cannabis from Oakdale",
    description: `From Oakdale and the Wilson Avenue strip west of Jane, the counter is ${STORE.name} at ${address}. Adults 19+.`,
    kicker: "Oakdale · Wilson Avenue",
    lead: `Oakdale and the Wilson Avenue strip west of Jane Street are north of the shop. The counter is at ${STORE.street}.`,
    sections: [
      {
        heading: "From Oakdale to Lawrence",
        paragraphs: [
          "Wilson Avenue west of Jane is the local retail strip toward Highway 400. The shop is south of that strip, on Lawrence Avenue West in Amesbury.",
          `Use the 52 Lawrence West bus, or drive to ${STORE.street}. Hours are ${hours}.`
        ]
      },
      {
        heading: "Before you leave Oakdale",
        paragraphs: [
          `Check the menu online, then call ${phone} if a strain or a vape is the reason for the trip. Listings change through the day.`,
          "In-store flower prices are for the counter. Delivery, where it is offered, uses its own menu."
        ]
      }
    ],
    faqs: [
      { q: "Is there a separate Oakdale shop?", a: `No. The counter for this area is ${STORE.name} at ${address}.` },
      { q: "Which bus serves the shop?", a: "The 52 Lawrence West bus runs along Lawrence Avenue West. Check the TTC trip planner for the closest stop." },
      { q: "When are you open?", a: `The counter is open ${hours}.` }
    ]
  },
  {
    slug: "black-creek",
    path: "/black-creek",
    title: "Black Creek",
    h1: "Amesbury Cannabis by Black Creek",
    description: `Black Creek runs through this part of North York. ${STORE.name} is at ${address}. Adults 19+.`,
    kicker: "Black Creek · North York",
    lead: `Black Creek crosses North York west of the shop. The cannabis counter is at ${STORE.street} in Amesbury.`,
    sections: [
      {
        heading: "The Lawrence Avenue West door",
        paragraphs: [
          `${STORE.name} is at ${STORE.street}, on Lawrence Avenue West in Brookhaven-Amesbury.`,
          `The 52 Lawrence West bus serves that street. Hours are ${hours}. Adults 19+ with photo ID.`
        ]
      },
      {
        heading: "What the menu is",
        paragraphs: [
          "Five flower tiers, plus pre-rolls, THC vapes, nicotine vapes, edibles, concentrates, and accessories when those rows are listed.",
          `Call ${phone} to confirm a product before you make the trip.`
        ]
      }
    ],
    faqs: [
      { q: "Which shop is this for the Black Creek area?", a: `${STORE.name} at ${address}.` },
      { q: "Do you deliver from here?", a: "Delivery orders, when they are open, leave from this same counter and use delivery prices. The walk-in menu is separate." },
      { q: "What are the hours?", a: `The counter is open ${hours}.` }
    ]
  },
  {
    slug: "brookhaven-amesbury",
    path: "/brookhaven-amesbury",
    title: "Brookhaven-Amesbury",
    h1: "Amesbury Cannabis Dispensary in Brookhaven-Amesbury",
    description: `${STORE.name} is at ${address}, on Lawrence Avenue West in Brookhaven-Amesbury. Adults 19+.`,
    kicker: "Brookhaven-Amesbury · Lawrence Ave West",
    lead: "Brookhaven-Amesbury sits along Lawrence Avenue West. The shop is at 1575 Lawrence Ave West, in this neighbourhood.",
    sections: [
      {
        heading: "On Lawrence Avenue West",
        paragraphs: [
          `The 52 Lawrence West bus runs along Lawrence Avenue West past ${STORE.street}. Check the TTC trip planner for the nearest stop.`,
          `The counter is open ${hours}. There is no dedicated parking lot, so read the signs if you drive.`
        ]
      },
      {
        heading: "At the counter",
        paragraphs: [
          `This is ${STORE.name}. Flower tiers and the other menu sections are on this site.`,
          `Call ${phone} when you need a product confirmed. Adults 19+. Bring photo ID.`
        ]
      }
    ],
    faqs: [
      { q: "Is the shop inside Brookhaven-Amesbury?", a: `Yes. ${STORE.name} is at ${address}.` },
      { q: "Which bus goes there?", a: "The 52 Lawrence West bus runs along Lawrence Avenue West. Check the TTC trip planner before you leave." },
      { q: "What are the hours?", a: `The counter is open ${hours}.` }
    ]
  },
  {
    slug: "yorkdale",
    path: "/yorkdale",
    title: "Yorkdale",
    h1: "From Yorkdale to Amesbury Cannabis Dispensary",
    description: `Yorkdale is east of ${STORE.name}. The shop is at ${address}. Adults 19+.`,
    kicker: "Yorkdale · North York",
    lead: `Yorkdale sits east of the shop. The counter is not at the mall. It is ${STORE.street} in Amesbury.`,
    sections: [
      {
        heading: "From the mall to Lawrence",
        paragraphs: [
          "Leave the Yorkdale and Allen Road area and head west to Lawrence Avenue West. The shop is at 1575 Lawrence Ave West, not at the mall.",
          `The 52 Lawrence West bus serves Lawrence Avenue West. Hours are ${hours}.`
        ]
      },
      {
        heading: "What you can check first",
        paragraphs: [
          "Open the flower tiers and the category pages for pre-rolls, THC vapes, edibles, concentrates, and accessories. The menu changes through the day.",
          `Call ${phone} before you leave Yorkdale if one product is the reason for the trip. Adults 19+ with photo ID.`
        ]
      }
    ],
    faqs: [
      { q: "Is Amesbury at Yorkdale?", a: `No. ${STORE.name} is at ${address}, west of Yorkdale on Lawrence Avenue West.` },
      { q: "How do I reach the shop from the east?", a: "Head west to Lawrence Avenue West. The shop is at 1575 Lawrence Ave West. The 52 Lawrence West bus serves that street." },
      { q: "What are the hours?", a: `The counter is open ${hours}.` }
    ]
  }
];

export function localAreaBySlug(slug: string) {
  return LOCAL_AREAS.find((area) => area.slug === slug);
}
