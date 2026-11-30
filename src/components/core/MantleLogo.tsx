import cn from "@/lib/utils";

import type { ComponentProps } from "react";

/**
 * Mantle's mark: the product's catalog logo, synced into `public/brand` with
 * `bun brand:sync` (the same asset as the favicon and app icons). Decorative
 * unless given a `title`, since the product name usually sits beside it.
 * Size it with a height class (e.g. `h-6 w-auto`)
 */
const MantleLogo = ({
  className,
  title,
  ...rest
}: Omit<ComponentProps<"img">, "src" | "alt"> & { title?: string }) => (
  <img
    src="/brand/mark.svg"
    alt={title ?? ""}
    aria-hidden={title ? undefined : true}
    className={cn("h-6 w-auto shrink-0", className)}
    {...rest}
  />
);

export default MantleLogo;
