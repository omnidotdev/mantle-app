import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import AgreementText from "./AgreementText";

const render = (text: string) =>
  renderToStaticMarkup(<AgreementText text={text} />);

describe("AgreementText", () => {
  test("renders headings, emphasis, lists, code, and links", () => {
    const html = render(
      [
        "# Partner Agreement",
        "",
        "Between **Northwind** and *you*.",
        "",
        "## What you get",
        "",
        "- **Your code:** `JANE` gives **10% off**.",
        "- See [the shop](https://example.com/shop).",
        "",
        "1. First",
        "2. Second",
      ].join("\n"),
    );

    expect(html).toContain(">Partner Agreement</h3>");
    expect(html).toContain(">What you get</h4>");
    expect(html).toContain(">Northwind</strong>");
    expect(html).toContain(">you</em>");
    expect(html).toContain(">JANE</code>");
    expect(html).toContain("<ul");
    expect(html).toContain("<ol");
    expect(html).toContain('href="https://example.com/shop"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).not.toContain("**");
    expect(html).not.toContain("`");
  });

  test("keeps signature blanks readable", () => {
    const html = render(
      "**Northwind LLC**: ____________________  Date: __________",
    );

    expect(html).toContain(">Northwind LLC</strong>");
    expect(html).toContain(": ____________________  Date: __________");
  });

  test("never renders raw HTML or script links", () => {
    const html = render(
      '<script>alert(1)</script>\n\n<b onclick="x()">hi</b>\n\n[x](javascript:alert(1))',
    );

    expect(html).not.toContain("<script");
    expect(html).not.toContain("<b ");
    expect(html).not.toContain("javascript:");
  });

  test("keeps placeholders as text", () => {
    const html = render("Between **[PARTNER NAME]** and [10]% off");

    expect(html).toContain(">[PARTNER NAME]</strong>");
    expect(html).toContain("[10]% off");
  });
});
