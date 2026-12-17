import { describe, expect, it } from "bun:test";

import { Route } from "./@{$workspaceSlug}";

type Redirect = {
  href?: string;
  to?: string;
  params?: { workspaceSlug?: string };
  statusCode?: number;
};

/** Where the layout's `beforeLoad` sent a member of `slugs` asking for `href` */
const redirectFor = async (
  href: string,
  slugs: string[] = [],
): Promise<Redirect | undefined> => {
  const beforeLoad = Route.options.beforeLoad as unknown as (ctx: {
    context: { session: { organizations: { id: string; slug: string }[] } };
    location: { href: string; publicHref: string };
    params: { workspaceSlug: string };
  }) => Promise<unknown>;

  try {
    await beforeLoad({
      context: {
        session: {
          organizations: slugs.map((slug) => ({ id: `org_${slug}`, slug })),
        },
      },
      location: { href, publicHref: href },
      params: { workspaceSlug: (href.split(/[/?#]/)[1] ?? "").slice(1) },
    });
    return undefined;
  } catch (error) {
    return (error as { options: Redirect }).options;
  }
};

describe("workspace handle addresses", () => {
  it("move capitals in the handle and page to the lowercase form for good", async () => {
    expect(await redirectFor("/@Acme/Quotes?status=Open#Top")).toEqual(
      expect.objectContaining({
        href: "/@acme/quotes?status=Open#Top",
        statusCode: 301,
      }),
    );
    expect(await redirectFor("/@ACME")).toEqual(
      expect.objectContaining({ href: "/@acme", statusCode: 301 }),
    );
  });

  it("keep the case of a record ID", async () => {
    expect(await redirectFor("/@Acme/quotes/Q_AbC123")).toEqual(
      expect.objectContaining({
        href: "/@acme/quotes/Q_AbC123",
        statusCode: 301,
      }),
    );
  });

  it("leave a lowercase address alone", async () => {
    const sent = await redirectFor("/@acme/quotes", []);
    expect(sent?.statusCode).not.toBe(301);
    expect(sent?.to).toBe("/");
  });

  it("open a workspace whose handle still carries capitals", async () => {
    expect(await redirectFor("/@old-handle", ["Old-Handle"])).toBeUndefined();
  });
});
