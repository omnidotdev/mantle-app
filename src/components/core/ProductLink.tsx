import {
  BLINK_APP_URL,
  HALO_APP_URL,
  KEYSTONE_APP_URL,
  SIGNET_APP_URL,
} from "@/lib/config/env.config";
import cn from "@/lib/utils";

import type { ReactNode } from "react";

/** Omni products Mantle names in its copy, by the app each opens */
const PRODUCTS = {
  signet: { name: "Signet", url: SIGNET_APP_URL },
  keystone: { name: "Keystone", url: KEYSTONE_APP_URL },
  blink: { name: "Blink", url: BLINK_APP_URL },
  halo: { name: "Halo", url: HALO_APP_URL },
} as const;

export type LinkedProduct = keyof typeof PRODUCTS;

/**
 * A mention of another Omni product in copy, linked to that product (opens
 * in a new tab). Herald has its own `HeraldLink`, which opens the workspace's
 * page there
 */
const ProductLink = ({
  product,
  children,
  className,
}: {
  product: LinkedProduct;
  children?: ReactNode;
  className?: string;
}) => (
  <a
    href={PRODUCTS[product].url}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "font-medium text-foreground underline underline-offset-2",
      className,
    )}
  >
    {children ?? PRODUCTS[product].name}
  </a>
);

export default ProductLink;
