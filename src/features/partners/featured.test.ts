import { describe, expect, it } from "bun:test";

import { feedPrice, pickChoices, pickLabel, sortPicks } from "./featured";

import type { PickableProduct, ProductPick } from "./featured";

const product = (
  id: string,
  fields: Partial<PickableProduct> = {},
): PickableProduct => ({
  id,
  name: id,
  sku: null,
  category1: null,
  category2: null,
  collections: [],
  ...fields,
});

const pick = (fields: Partial<ProductPick>): ProductPick => ({
  rowId: "pick",
  kind: "collection",
  value: null,
  productId: null,
  createdAt: null,
  product: null,
  ...fields,
});

describe("pickChoices", () => {
  const products = [
    product("aries", {
      name: "Aries Keychain",
      sku: "3DP-KEY-ZOD-ARI",
      category1: "Keychains",
      collections: ["Zodiac"],
    }),
    product("orion", {
      name: "Orion",
      category1: "Wall art",
      category2: "Desk decor",
      collections: [" zodiac ", "Wall"],
    }),
    product("cup", { name: "Pen cup", category1: "desk decor" }),
  ];

  it("offers each collection once, ignoring case and spaces", () => {
    expect(pickChoices("collection", products, [])).toEqual([
      { value: "Wall", label: "Wall" },
      { value: "Zodiac", label: "Zodiac" },
    ]);
  });

  it("offers both category levels and drops what is already picked", () => {
    expect(
      pickChoices("category", products, [
        pick({ kind: "category", value: "DESK DECOR" }),
      ]),
    ).toEqual([
      { value: "Keychains", label: "Keychains" },
      { value: "Wall art", label: "Wall art" },
    ]);
  });

  it("offers products by name with their SKU, less those picked", () => {
    expect(
      pickChoices("product", products, [
        pick({ kind: "product", productId: "orion" }),
      ]),
    ).toEqual([
      { value: "aries", label: "Aries Keychain (3DP-KEY-ZOD-ARI)" },
      { value: "cup", label: "Pen cup" },
    ]);
  });
});

describe("pickLabel", () => {
  it("names a collection or category by its value, a product by its name", () => {
    expect(pickLabel(pick({ kind: "collection", value: "Zodiac" }))).toBe(
      "Zodiac",
    );
    expect(
      pickLabel(
        pick({ kind: "product", product: { name: "Lamp", sku: "LAMP" } }),
      ),
    ).toBe("Lamp");
    expect(pickLabel(pick({ kind: "product" }))).toBe("A deleted product");
  });
});

describe("sortPicks", () => {
  it("keeps the order they were added", () => {
    const picks = [
      pick({ rowId: "b", createdAt: "2026-12-19T10:00:00Z" }),
      pick({ rowId: "a", createdAt: "2026-12-18T10:00:00Z" }),
    ];

    expect(sortPicks(picks).map((p) => p.rowId)).toEqual(["a", "b"]);
  });
});

describe("feedPrice", () => {
  it("shows a starting price when options differ", () => {
    expect(
      feedPrice({ price: "12.00", fromPrice: true, currency: "USD" }),
    ).toBe("From $12.00");
    expect(feedPrice({ price: "20", fromPrice: false, currency: "USD" })).toBe(
      "$20.00",
    );
    expect(feedPrice({ price: null, fromPrice: false, currency: "USD" })).toBe(
      null,
    );
  });
});
