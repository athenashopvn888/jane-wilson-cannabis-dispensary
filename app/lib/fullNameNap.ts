import { GOOGLE_BUSINESS_PROFILE_URL } from "./store";

/**
 * JWC01 exact full name + NAP. Name = original store name + "Dispensary Weed Delivery".
 * Public Master Lines phone only (never the SOD line). Map link = the Google Business Profile constant.
 */

export const FULL_NAME_NAP = {
  "code": "JWC01",
  "fullName": "Amesbury Cannabis Dispensary",
  "street": "1575 Lawrence Ave West",
  "city": "North York",
  "region": "ON",
  "postal": "M6L 1C3",
  "phoneDisplay": "(437) 465-7700",
  "phoneTel": "tel:+14374657700",
  "hours": "Open daily 10 AM to 12 AM (midnight)",
  "mapsUrl": GOOGLE_BUSINESS_PROFILE_URL,
  "placeId": "",
  "neighbourhood": "Amesbury / Brookhaven, North York",
  "intersection": "Lawrence Ave West",
  "transit": "TTC 52 Lawrence West along Lawrence Avenue West",
  "visitPath": "/visit"
} as const;

export const FULL_NAME_NAP_ADDRESS = `${FULL_NAME_NAP.street}, ${FULL_NAME_NAP.city}, ${FULL_NAME_NAP.region} ${FULL_NAME_NAP.postal}`;
