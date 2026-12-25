import { describe, expect, it } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

import { parse } from "@babel/parser";

import { dispatchItems } from "@/features/partners/dispatch";
import { haloCodeSteps } from "@/features/partners/links";
import { onboardingConfirmText } from "@/features/partners/onboarding";

import type { CopyPart } from "@/components/core/LinkedCopy";

/**
 * Every mention of another Omni product in copy a person reads is a link to
 * that product (`ProductLink`, `HeraldLink`), so nobody has to go looking for
 * it. This walks every component's JSX and fails on a bare product name in
 * rendered text or a hint, unless the same element already links one (a
 * second mention in a linked paragraph). Button and link labels are already
 * links, form labels name fields, and strings passed through a call (a toast,
 * a formatter) are not checked
 */
const PRODUCTS =
  /\b(Signet|Herald|Keystone|Blink|Folio|Fractal|Gatekeeper|Halo)\b/;

const SRC = join(import.meta.dir, "..");

const tsxFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory())
      return entry.name === "generated" ? [] : tsxFiles(path);
    return entry.name.endsWith(".tsx") && !entry.name.endsWith(".test.tsx")
      ? [path]
      : [];
  });

type Node = { type: string; [key: string]: unknown };

const isNode = (value: unknown): value is Node =>
  !!value && typeof value === "object" && "type" in value;

/** The element name, e.g. "a", "Button", "HeraldLink", "Foo.Bar" */
const elementName = (node: Node): string => {
  const name = (node.openingElement as Node | undefined)?.name as
    | Node
    | undefined;
  if (!name) return "";
  if (name.type === "JSXIdentifier") return String(name.name);
  if (name.type === "JSXMemberExpression")
    return String((name.property as Node).name);
  return "";
};

/** Inside a link or a button, where the product name is the link itself */
const LINKED = (name: string) =>
  name === "a" || name === "button" || /(Link|Button)$/.test(name);

/** A form label names a field, which is no place for a link */
const LABEL = (name: string) => name === "label" || name === "Label";

/** Whether an element has a link anywhere inside it */
const hasLink = (node: Node): boolean =>
  (node.type === "JSXElement" && LINKED(elementName(node))) ||
  Object.entries(node).some(
    ([key, value]) =>
      key !== "loc" &&
      (Array.isArray(value) ? value : [value]).some(
        (child) => isNode(child) && hasLink(child),
      ),
  );

/** Wrappers a string can pass through on its way into rendered JSX */
const PASS_THROUGH = new Set([
  "ConditionalExpression",
  "LogicalExpression",
  "ParenthesizedExpression",
  "TemplateLiteral",
  "BinaryExpression",
]);

const textOf = (node: Node): string | null => {
  if (node.type === "JSXText" || node.type === "StringLiteral")
    return String(node.value);
  if (node.type === "TemplateLiteral")
    return (node.quasis as Node[])
      .map((q) => String((q.value as { raw: string }).raw))
      .join("…");
  return null;
};

/** Whether a string, walked up from its parent, ends up as rendered text */
const rendered = (node: Node, ancestors: Node[]): boolean => {
  if (node.type === "JSXText") return true;
  for (let i = ancestors.length - 1; i >= 0; i--) {
    const parent = ancestors[i]!;
    if (parent.type === "JSXExpressionContainer") {
      const owner = ancestors[i - 1];
      if (owner?.type === "JSXAttribute")
        return ((owner.name as Node).name as string) === "hint";
      return true;
    }
    if (parent.type === "JSXAttribute")
      return ((parent.name as Node).name as string) === "hint";
    if (!PASS_THROUGH.has(parent.type)) return false;
  }
  return false;
};

const bareMentions = (file: string): string[] => {
  const ast = parse(readFileSync(file, "utf8"), {
    sourceType: "module",
    plugins: ["jsx", "typescript"],
  }) as unknown as Node;
  const found: string[] = [];

  const visit = (node: Node, ancestors: Node[]) => {
    const text = textOf(node);
    if (
      text &&
      PRODUCTS.test(text) &&
      rendered(node, ancestors) &&
      !ancestors.some(
        (a) =>
          a.type === "JSXElement" &&
          (LINKED(elementName(a)) || LABEL(elementName(a))),
      ) &&
      !hasLink(
        ancestors.findLast((a) => a.type === "JSXElement") ?? { type: "" },
      )
    ) {
      const line = (node.loc as { start: { line: number } }).start.line;
      found.push(`${relative(SRC, file)}:${line} ${text.trim().slice(0, 70)}`);
    }
    for (const [key, value] of Object.entries(node)) {
      if (
        key === "loc" ||
        key === "leadingComments" ||
        key === "trailingComments"
      )
        continue;
      for (const child of Array.isArray(value) ? value : [value])
        if (isNode(child)) visit(child, [...ancestors, node]);
    }
  };

  visit(ast, []);
  return found;
};

describe("product mentions in copy", () => {
  it("link every Omni product they name", () => {
    expect(tsxFiles(SRC).flatMap(bareMentions)).toEqual([]);
  });
});

/**
 * Copy built outside JSX (in `.ts` files) and rendered through `LinkedCopy`,
 * which the JSX walk above cannot see. Each line names a product as a
 * `{ product }` part, which renders as a `ProductLink`. A second mention of a
 * product already linked in the same line may stay plain, as in JSX
 */
const COPY_LINES: [source: string, lines: CopyPart[][]][] = [
  [
    "features/partners/dispatch.ts dispatchItems",
    dispatchItems({
      partner: { status: "approved" },
      sender: "partners@shop.co",
    }).map((item) => item.parts),
  ],
  [
    "features/partners/onboarding.ts onboardingConfirmText",
    [onboardingConfirmText("Jane Doe", "jane@example.com")],
  ],
  [
    "features/partners/links.ts haloCodeSteps",
    haloCodeSteps({ code: "MIA", discountPercent: 15 }),
  ],
];

/** Product names a line mentions in plain text without linking them */
const bareInLine = (line: CopyPart[]): string[] => {
  const linked = new Set(
    line.flatMap((part) =>
      typeof part === "string" ? [] : [part.product.toLowerCase()],
    ),
  );

  return line.flatMap((part) =>
    typeof part === "string"
      ? [...part.matchAll(new RegExp(PRODUCTS, "g"))]
          .map((match) => match[0])
          .filter((name) => !linked.has(name.toLowerCase()))
      : [],
  );
};

describe("product mentions in copy built outside JSX", () => {
  it.each(COPY_LINES)("link every Omni product %s names", (_, lines) => {
    expect(lines.flatMap(bareInLine)).toEqual([]);
  });

  it("flags a plain mention with no link in its line", () => {
    expect(bareInLine(["Sign through Signet"])).toEqual(["Signet"]);
    expect(bareInLine([{ product: "signet" }, ", then Signet"])).toEqual([]);
  });

  it("is checked on lines that name a product", () => {
    for (const [, lines] of COPY_LINES)
      expect(
        lines.some((line) => line.some((part) => typeof part !== "string")),
      ).toBe(true);
  });
});
