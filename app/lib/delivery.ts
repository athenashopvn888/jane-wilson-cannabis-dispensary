// Server-side only: imported by the /delivery server component.
import { SOD } from "./sod.ts";
import lastGoodSeed from "./deliveryLastGood.json" with { type: "json" };

import type { DeliveryProduct } from "./pricing.ts";
export type { DeliveryProduct };
export type DeliveryState =
  | { state: "live"; products: DeliveryProduct[]; importedAt: string }
  | { state: "unavailable" }; // JWC01 catalog cannot be read right now, including STORE_NOT_FOUND

/**
 * Fleet delivery loader: the SOD catalog for THIS store id only, rendered on the server.
 * Fail-closed on another store's catalog, a malformed payload, or an empty product list.
 * A same-store catalog with valid products is the menu, including when the shared catalog
 * is under the old ~60 count (the live menu is healthy at 49). A failed read keeps the
 * last good menu instead of the unavailable message.
 */
export const MIN_PRODUCTS = 1;

type CachedCatalog = { products: DeliveryProduct[]; importedAt: string };

const memory = globalThis as typeof globalThis & { __jwcDeliveryLastGood?: CachedCatalog };

export function resetDeliveryCatalogCache(): void {
  memory.__jwcDeliveryLastGood = undefined;
}

function validProducts(raw: unknown): DeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  return (raw as DeliveryProduct[]).filter((p) => p && typeof p.publicProductId === "string" && p.publicProductId && typeof p.name === "string" && p.name.trim() && Array.isArray(p.priceOptions) && p.priceOptions.length > 0);
}

function seedCatalog(): CachedCatalog | null {
  const seed = lastGoodSeed as { storeId?: string; importedAt?: string; products?: unknown };
  if (seed.storeId !== SOD.storeId) return null;
  const products = validProducts(seed.products);
  if (products.length < MIN_PRODUCTS) return null;
  return { products, importedAt: String(seed.importedAt || "") };
}

function remember(products: DeliveryProduct[], importedAt: string): DeliveryState {
  memory.__jwcDeliveryLastGood = { products, importedAt };
  return { state: "live", products, importedAt };
}

function lastGood(): DeliveryState {
  const saved = memory.__jwcDeliveryLastGood ?? seedCatalog();
  if (saved && saved.products.length >= MIN_PRODUCTS) {
    return { state: "live", products: saved.products, importedAt: saved.importedAt };
  }
  return { state: "unavailable" };
}

export async function getDeliveryCatalog(): Promise<DeliveryState> {
  try {
    const res = await fetch(`${SOD.apiBase}/api/catalog?store=${encodeURIComponent(SOD.storeId)}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(15000) });
    const text = await res.text();
    let data: Record<string, unknown> = {};
    try { data = JSON.parse(text); } catch { return lastGood(); }
    if (data.code === "STORE_NOT_FOUND" || !res.ok || data.ok === false) return lastGood();
    if (data.storeId !== SOD.storeId) return lastGood();
    const products = validProducts(data.products);
    if (products.length < MIN_PRODUCTS) return lastGood();
    return remember(products, String(data.importedAt || ""));
  } catch {
    return lastGood();
  }
}
