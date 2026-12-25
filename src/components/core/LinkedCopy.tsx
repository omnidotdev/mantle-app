import { Fragment } from "react";

import ProductLink from "@/components/core/ProductLink";

import type { LinkedProduct } from "@/components/core/ProductLink";

/**
 * A piece of copy built outside JSX: plain text, or an Omni product it names,
 * which renders as a `ProductLink`
 */
export type CopyPart = string | { product: LinkedProduct };

/** A stable key for a line of copy parts, e.g. for a list item */
export const copyKey = (parts: CopyPart[]): string =>
  parts
    .map((part) => (typeof part === "string" ? part : `[${part.product}]`))
    .join("");

/** Copy parts as a person reads them, each product mention linked */
const LinkedCopy = ({ parts }: { parts: CopyPart[] }) => (
  <>
    {parts.map((part) =>
      typeof part === "string" ? (
        <Fragment key={part}>{part}</Fragment>
      ) : (
        <ProductLink key={`product:${part.product}`} product={part.product} />
      ),
    )}
  </>
);

export default LinkedCopy;
