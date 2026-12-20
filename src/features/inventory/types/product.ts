import type {
  AllProductsQuery,
  InventoryAdjustmentsQuery,
} from "@/generated/graphql";

export interface Product {
  id: string;
  organizationId: string;
  name: string;
  description: string | null;
  sku: string | null;
  unitPrice: string | null;
  currentQuantity: number;
  lowStockThreshold: number | null;
  isActive: boolean;
  category1: string | null;
  category2: string | null;
  /**
   * The workspace's own groupings (e.g. Zodiac), for picking products such
   * as a partner's featured products. Never sent to a sales channel
   */
  collections: string[];
  createdAt: string;
  updatedAt: string;
}

/** Most characters in a collection name */
export const MAX_COLLECTION_LENGTH = 80;

/**
 * Collection names typed as one comma-separated line: trimmed, empty ones
 * dropped, and each name kept once (ignoring case), in the order typed
 */
export const parseCollections = (text: string): string[] => {
  const seen = new Set<string>();

  return text
    .split(",")
    .map((name) => name.trim().slice(0, MAX_COLLECTION_LENGTH).trim())
    .filter((name) => {
      const key = name.toLowerCase();
      if (!name || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
};

export interface InventoryAdjustment {
  id: string;
  productId: string;
  quantityChange: number;
  reason: string;
  referenceId: string | null;
  createdAt: string;
}

/** How much of a product is left relative to its low-stock threshold */
export type StockLevel = "ok" | "low" | "out";

/**
 * Out when nothing is left, low when at or below the product's threshold
 * (products without a threshold are only ever ok or out)
 */
export const getStockLevel = ({
  currentQuantity,
  lowStockThreshold,
}: Pick<Product, "currentQuantity" | "lowStockThreshold">): StockLevel => {
  if (currentQuantity <= 0) return "out";
  if (lowStockThreshold != null && currentQuantity <= lowStockThreshold)
    return "low";

  return "ok";
};

/** Map the `AllProducts` query result to products, dropping null nodes */
export const productsFromQuery = (data: AllProductsQuery | undefined) =>
  (data?.products?.nodes ?? []).flatMap((node): Product[] => {
    if (!node) return [];

    return [
      {
        id: node.rowId,
        organizationId: node.organizationId,
        name: node.name,
        description: node.description ?? null,
        sku: node.sku ?? null,
        unitPrice: node.unitPrice ?? null,
        currentQuantity: node.currentQuantity ?? 0,
        lowStockThreshold: node.lowStockThreshold ?? null,
        isActive: node.isActive ?? true,
        category1: node.category1 ?? null,
        category2: node.category2 ?? null,
        collections: (node.collections ?? []).flatMap((name) =>
          name ? [name] : [],
        ),
        createdAt: node.createdAt ?? "",
        updatedAt: node.updatedAt ?? "",
      },
    ];
  });

/** Map the `InventoryAdjustments` query result, dropping null nodes */
export const adjustmentsFromQuery = (
  data: InventoryAdjustmentsQuery | undefined,
) =>
  (data?.inventoryAdjustments?.nodes ?? []).flatMap(
    (node): InventoryAdjustment[] => {
      if (!node) return [];

      return [
        {
          id: node.rowId,
          productId: node.productId,
          quantityChange: node.quantityChange,
          reason: node.reason,
          referenceId: node.referenceId ?? null,
          createdAt: node.createdAt ?? "",
        },
      ];
    },
  );
