import assert from "node:assert/strict";
import test from "node:test";
import { getDeliveryCatalog, resetDeliveryCatalogCache } from "../app/lib/delivery.ts";

const SEED_IMPORTED_AT = "2026-11-25T00:00:13.239Z";

function product(id: string) {
  return { publicProductId: id, name: `Strain ${id}`, priceOptions: [{ key: "weight_28g", label: "28g", price: 35 }] };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: "JWC01",
    importedAt: "2026-12-05T00:00:00.000Z",
    products: Array.from({ length: count }, (_, i) => product(`prd_${i}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

test("a 49-product JWC01 catalog renders as the live menu", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
  try {
    const state = await getDeliveryCatalog();
    assert.equal(state.state, "live");
    if (state.state === "live") {
      assert.equal(state.products.length, 49);
      assert.equal(state.importedAt, "2026-12-05T00:00:00.000Z");
    }
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("a failed fetch keeps the last good menu", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    const live = await getDeliveryCatalog();
    assert.equal(live.state, "live");
    globalThis.fetch = (async () => { throw new Error("network"); }) as typeof fetch;
    const kept = await getDeliveryCatalog();
    assert.equal(kept.state, "live");
    if (kept.state === "live" && live.state === "live") {
      assert.equal(kept.products.length, 49);
      assert.equal(kept.importedAt, live.importedAt);
      assert.equal(kept.products[0].publicProductId, "prd_0");
    }
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("a failed fetch with no memory still shows the shipped menu", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  globalThis.fetch = (async () => { throw new Error("network"); }) as typeof fetch;
  try {
    const state = await getDeliveryCatalog();
    assert.equal(state.state, "live");
    if (state.state === "live") {
      assert.equal(state.products.length, 49);
      assert.equal(state.importedAt, SEED_IMPORTED_AT);
    }
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("a wrong store or a broken payload does not replace the last good menu", async () => {
  resetDeliveryCatalogCache();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    await getDeliveryCatalog();
    globalThis.fetch = mockFetch(catalog(49, { storeId: "OTHER", importedAt: "2099-01-01T00:00:00.000Z" })) as typeof fetch;
    const wrongStore = await getDeliveryCatalog();
    assert.equal(wrongStore.state, "live");
    if (wrongStore.state === "live") assert.equal(wrongStore.importedAt, "2026-12-05T00:00:00.000Z");

    globalThis.fetch = mockFetch("{not json") as typeof fetch;
    const broken = await getDeliveryCatalog();
    assert.equal(broken.state, "live");
    if (broken.state === "live") assert.equal(broken.products.length, 49);
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});
