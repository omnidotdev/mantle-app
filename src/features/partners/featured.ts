import { formatCurrency } from "@/features/invoices/types/invoice";

/**
 * A partner's featured products: rules ("picks") for the products their own
 * site shows, read live from the catalog through their site key
 */

export const PICK_KINDS = ["collection", "category", "product"] as const;

export type PickKind = (typeof PICK_KINDS)[number];

export const PICK_KIND_LABELS: Record<PickKind, string> = {
  collection: "Collection",
  category: "Category",
  product: "Product",
};

export const isPickKind = (value: string): value is PickKind =>
  (PICK_KINDS as readonly string[]).includes(value);

/** A pick as the API returns it */
export interface ProductPick {
  rowId: string;
  kind: string;
  value: string | null;
  productId: string | null;
  createdAt: string | null;
  product: { name: string; sku: string | null } | null;
}

/** The catalog fields picks choose from */
export interface PickableProduct {
  id: string;
  name: string;
  sku: string | null;
  category1: string | null;
  category2: string | null;
  collections: string[];
}

export interface PickChoice {
  value: string;
  label: string;
}

/** What a pick features, e.g. Zodiac, or the product's name */
export const pickLabel = (pick: ProductPick): string =>
  pick.kind === "product"
    ? (pick.product?.name ?? "A deleted product")
    : (pick.value ?? "");

const key = (name: string) => name.trim().toLowerCase();

/** Each name once (ignoring case and spaces), first spelling kept, sorted */
const distinctNames = (names: Array<string | null>): string[] => {
  const byKey = new Map<string, string>();
  for (const name of names) {
    const trimmed = name?.trim();
    if (trimmed && !byKey.has(key(trimmed))) byKey.set(key(trimmed), trimmed);
  }

  return [...byKey.values()].sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: "base" }),
  );
};

/**
 * What a new pick of `kind` can name: every collection or category the
 * catalog uses, or every product, less what the partner already has
 */
export const pickChoices = (
  kind: PickKind,
  products: PickableProduct[],
  picks: ProductPick[],
): PickChoice[] => {
  const taken = new Set(
    picks
      .filter((pick) => pick.kind === kind)
      .map((pick) =>
        kind === "product" ? (pick.productId ?? "") : key(pick.value ?? ""),
      ),
  );

  if (kind === "product")
    return [...products]
      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
      )
      .filter((product) => !taken.has(product.id))
      .map((product) => ({
        value: product.id,
        label: product.sku ? `${product.name} (${product.sku})` : product.name,
      }));

  const names = distinctNames(
    kind === "collection"
      ? products.flatMap((product) => product.collections)
      : products.flatMap((product) => [product.category1, product.category2]),
  );

  return names
    .filter((name) => !taken.has(key(name)))
    .map((name) => ({ value: name, label: name }));
};

/** Picks in the order they were added */
export const sortPicks = (picks: ProductPick[]): ProductPick[] =>
  [...picks].sort((a, b) =>
    (a.createdAt ?? "").localeCompare(b.createdAt ?? ""),
  );

/** A feed card's price as the partner's site shows it */
export const feedPrice = (item: {
  price: string | null;
  fromPrice: boolean;
  currency: string;
}): string | null =>
  item.price
    ? `${item.fromPrice ? "From " : ""}${formatCurrency(item.price, item.currency)}`
    : null;
