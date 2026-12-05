import type { Nap, ResolvedBanner, ResolvedPage } from "./types.ts";
import { GOOGLE_BUSINESS_PROFILE_URL } from "../store.ts";

/**
 * The only store-specific fleet file. Other stores replace this module
 * and leave the rest of app/lib/fleet and app/components/fleet as-is.
 */
export const FLEET_STORE_CODE = "JWC01";
export const FLEET_STORE_NAME = "Amesbury Cannabis Dispensary";
export const FLEET_AREA = "North York";
export const FLEET_DOMAIN = "janewilsoncannabisdispensary.com";
export const FLEET_DOMAINS = ["janewilsoncannabisdispensary.com", "www.janewilsoncannabisdispensary.com"] as const;
export const FLEET_ORIGIN = "https://janewilsoncannabisdispensary.com";

/** Public blob origin. Objects live at /{storeCode}/manifest.json and /{storeCode}/articles/. */
export const FLEET_BLOB_ORIGIN = "https://dhaah0upvlpukv56.public.blob.vercel-storage.com";

export const FLEET_COLORS = {
  banner: "#1e082d",
  bannerText: "#ffffff",
} as const;

/**
 * Digits or formatted numbers. An article containing any of these is dropped.
 * The private delivery line is read at runtime and is never written here.
 * Client bundles do not receive that value.
 */
function blockedPhones(): readonly string[] {
  const digits = (process.env.SOD_STORE_JWC01_PHONE || "").replace(/\D/g, "");
  return digits ? [digits, "telnyx"] : ["telnyx"];
}

export const FLEET_BLOCKED_PHONES: readonly string[] = blockedPhones();

export const FLEET_ARTICLES_PATH = "/articles";

/** Page and spot names for the six TV2 category cards. Spot is the card name. */
export const TV2_PAGE = "TV2";
export const TV2_CARDS = [
  "PREROLLS_ADDONS",
  "VAPES",
  "EDIBLES",
  "CONCENTRATES",
  "CIGARETTES",
  "MAGIC",
] as const;

export const TV_PAGE = "TV";
export const TV_FULLSCREEN_SPOTS = [
  "Fullscreen promo 1",
  "Fullscreen promo 2",
  "Fullscreen promo 3",
] as const;

/** Fort York Cannabis takeover defaults: 5s on screen, once a minute, 5s first preview, 650ms slide. */
export const TV_PROMO_SHOW_SECONDS = 5;
export const TV_PROMO_EVERY_MINUTES = 1;
export const TV_PROMO_INITIAL_DELAY_MS = 5_000;
export const TV_PROMO_SLIDE_MS = 650;

export function defaultManifestUrl(storeCode = FLEET_STORE_CODE): string {
  return `${FLEET_BLOB_ORIGIN}/${storeCode}/manifest.json`;
}

export function articlesIndexUrl(storeCode = FLEET_STORE_CODE): string {
  return `${FLEET_BLOB_ORIGIN}/${storeCode}/articles/index.json`;
}

export function articleBodyUrl(slug: string, storeCode = FLEET_STORE_CODE): string {
  return `${FLEET_BLOB_ORIGIN}/${storeCode}/articles/${encodeURIComponent(slug)}.json`;
}

export const CODED_NAP: Nap = {
  name: "Amesbury Cannabis Dispensary",
  street: "1575 Lawrence Ave West",
  city: "North York",
  province: "ON",
  postalCode: "M6L 1C3",
  cityLine: "North York, ON M6L 1C3",
  area: "North York",
  intersection: "Lawrence Avenue West, Amesbury",
  areaLine: "Lawrence Avenue West, Amesbury, North York",
  phoneDisplay: "437-465-7700",
  phoneTel: "+14374657700",
  hours: "10:00 AM – 12:00 AM (midnight) daily",
  mapsSearchUrl: GOOGLE_BUSINESS_PROFILE_URL,
  mapsEmbedUrl: GOOGLE_BUSINESS_PROFILE_URL,
  lat: "43.7057987",
  lng: "-79.4885361",
  schemaName: "Amesbury Cannabis Dispensary",
  website: "https://janewilsoncannabisdispensary.com",
};

export const CODED_BANNERS: ResolvedBanner[] = [
  {
    id: "weed",
    page: "Home",
    spot: "Top banner",
    href: "/premium-weed",
    categoryName: "Top Weed Tier",
    hidden: false,
    render: "image",
    image: "/images/jane-wilson-home-top-weed-tier.webp?v=20261026",
    codedImage: "/images/jane-wilson-home-top-weed-tier.webp?v=20261026",
    imageWidth: 1600,
    imageHeight: 900,
    alt: "Top weed tier: Exotic, Premium and AAA+ weed at Amesbury Cannabis Dispensary, Jane Street, North York",
    title: "Shop Exotic, Premium and AAA+ weed on Jane Street",
    textBar: "Top weed tier: Exotic, Premium and AAA+",
    caption: "Exotic, Premium and AAA+ flower, in 3g, 6g and 14g.",
  },
  {
    id: "vapes",
    page: "Home",
    spot: "Promo banner 2",
    href: "/nicotine-vapes-jane-street",
    categoryName: "Vapes",
    hidden: false,
    render: "image",
    image: "/images/jane-wilson-home-vapes.webp",
    codedImage: "/images/jane-wilson-home-vapes.webp",
    imageWidth: 1600,
    imageHeight: 900,
    alt: "Nicotine vapes and THC vapes at Amesbury Cannabis Dispensary, Jane Street, North York",
    title: "Shop vapes on Jane Street",
    textBar: "Vapes: nicotine and THC",
    caption: "Nicotine vape disposables and THC vapes at the counter.",
  },
  {
    id: "cigarettes",
    page: "Home",
    spot: "Promo banner 3",
    href: "/native-cigarettes-jane-street",
    categoryName: "Cigarettes",
    hidden: false,
    render: "image",
    image: "/images/jane-wilson-home-cigarettes-2-packs.webp",
    codedImage: "/images/jane-wilson-home-cigarettes-2-packs.webp",
    imageWidth: 1600,
    imageHeight: 900,
    alt: "Cigarettes mix and match, 2 packs for $5 or $25 a carton, at Amesbury Cannabis Dispensary, North York",
    title: "Cigarettes on Jane Street",
    textBar: "Cigarettes: 2 packs $5 or $25 a carton",
    caption: "Mix and match: 2 packs for $5 or $25 a carton.",
  },
  {
    id: "premium-cigarettes",
    page: "Home",
    spot: "Promo banner 4",
    href: "/native-cigarettes-jane-street",
    categoryName: "Premium Cigarettes",
    hidden: false,
    render: "image",
    image: "/images/jane-wilson-home-bb-marlboro-belmont.webp",
    codedImage: "/images/jane-wilson-home-bb-marlboro-belmont.webp",
    imageWidth: 1448,
    imageHeight: 1086,
    alt: "BB Full, BB Light, Belmont and Marlboro cigarettes at Amesbury Cannabis Dispensary, North York",
    title: "BB, Marlboro and Belmont cigarettes on Jane Street",
    textBar: "BB Full, BB Light and Belmont. Marlboro & Belmont $10",
    caption: "BB Full, BB Light and Belmont, plus Marlboro and Belmont at $10.",
  },
];

export const CODED_PAGES: Record<string, ResolvedPage> = {
  Home: {
    description: "Amesbury Cannabis Dispensary at 1575 Lawrence Ave West serves the Jane–Wilson and Downsview corridor. Open 10:00 AM to midnight daily. Flower tiers and nicotine vapes for adults 19+.",
    metaTitle: "Amesbury Cannabis Dispensary Weed Delivery | Jane St North York",
    metaDescription: "Amesbury Cannabis Dispensary at 1575 Lawrence Ave West serves the Jane–Wilson and Downsview corridor. Open 10:00 AM to midnight daily. Flower tiers and nicotine vapes for adults 19+.",
  },
  Contact: {
    description: "Visit Amesbury Cannabis Dispensary at 1575 Lawrence Ave West, North York, ON M6L 1C3. Open 10:00 AM to midnight daily.",
    metaTitle: "Visit Amesbury Cannabis Dispensary | 1575 Lawrence Ave West, North York",
    metaDescription: "Visit Amesbury Cannabis Dispensary at 1575 Lawrence Ave West, North York, ON M6L 1C3. Open 10:00 AM to midnight daily.",
  },
};
