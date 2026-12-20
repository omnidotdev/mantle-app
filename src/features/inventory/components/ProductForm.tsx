import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useState } from "react";

import SectionCard from "@/components/core/SectionCard";
import { parseCollections } from "@/features/inventory/types/product";

import type { FormEvent } from "react";
import type { Product } from "@/features/inventory/types/product";

/** Form id, so Save buttons outside the form (page header, phone bar) submit it */
export const PRODUCT_FORM_ID = "product-form";

interface ProductFormProps {
  product: Partial<Product>;
  onProductChange: (product: Partial<Product>) => void;
  onSubmit: () => void;
}

/** Product fields grouped into section cards; the page owns the Save and Cancel actions */
const ProductForm = ({
  product,
  onProductChange,
  onSubmit,
}: ProductFormProps) => {
  // The line as typed; the product holds the parsed names
  const [collectionsText, setCollectionsText] = useState(
    (product.collections ?? []).join(", "),
  );

  const handleChange = (
    field: keyof Product,
    value: string | number | boolean | string[] | null,
  ) => {
    onProductChange({ ...product, [field]: value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!product.name?.trim()) return;
    onSubmit();
  };

  return (
    <form
      id={PRODUCT_FORM_ID}
      method="post"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <SectionCard title="Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="product-name">Name</Label>
            <Input
              id="product-name"
              value={product.name ?? ""}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Product name"
              required
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="product-description">Description</Label>
            <Textarea
              id="product-description"
              value={product.description ?? ""}
              onChange={(e) =>
                handleChange("description", e.target.value || null)
              }
              rows={3}
              placeholder="What this product is"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="product-sku">SKU</Label>
            <Input
              id="product-sku"
              value={product.sku ?? ""}
              onChange={(e) => handleChange("sku", e.target.value || null)}
              placeholder="e.g. SKU-001"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="product-unit-price">Unit price</Label>
            <Input
              id="product-unit-price"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              value={product.unitPrice ?? ""}
              onChange={(e) =>
                handleChange("unitPrice", e.target.value || null)
              }
              placeholder="0.00"
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Collections">
        <div className="space-y-1.5">
          <Label htmlFor="product-collections">Collections</Label>
          <Input
            id="product-collections"
            value={collectionsText}
            onChange={(e) => {
              setCollectionsText(e.target.value);
              handleChange("collections", parseCollections(e.target.value));
            }}
            placeholder="e.g. Zodiac, Gifts"
            autoComplete="off"
          />
          <p className="text-xs text-muted-foreground">
            Your own groupings, separated by commas. Feature a whole collection
            on a partner's site from Partners. Collections stay in Mantle and
            never change your sales channel listings
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Stock">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="product-quantity">Current quantity</Label>
            <Input
              id="product-quantity"
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              value={product.currentQuantity ?? 0}
              onChange={(e) =>
                handleChange(
                  "currentQuantity",
                  Number.parseInt(e.target.value, 10) || 0,
                )
              }
              placeholder="0"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="product-low-stock">Low-stock threshold</Label>
            <Input
              id="product-low-stock"
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              value={product.lowStockThreshold ?? ""}
              onChange={(e) =>
                handleChange(
                  "lowStockThreshold",
                  e.target.value ? Number.parseInt(e.target.value, 10) : null,
                )
              }
              placeholder="e.g. 10"
            />
            <p className="text-xs text-muted-foreground">
              The product is flagged as low stock at or below this quantity
            </p>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Status">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Label htmlFor="product-active">Active</Label>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Turn off for products you no longer stock. Inactive products stay
              in your records
            </p>
          </div>
          <SwitchRoot
            ids={{ hiddenInput: "product-active" }}
            checked={product.isActive ?? true}
            onCheckedChange={(details) =>
              handleChange("isActive", details.checked)
            }
          >
            <SwitchControl>
              <SwitchThumb />
            </SwitchControl>
            <SwitchHiddenInput />
          </SwitchRoot>
        </div>
      </SectionCard>
    </form>
  );
};

export default ProductForm;
