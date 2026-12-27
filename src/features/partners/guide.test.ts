import { describe, expect, it } from "bun:test";

import {
  currentCode,
  guideDraftOf,
  guideFileName,
  guideInput,
  readGuideLogo,
  validateGuideDraft,
} from "./guide";

const PNG = [0x89, 0x50, 0x4e, 0x47];

describe("guide settings", () => {
  it("are all optional", () => {
    expect(validateGuideDraft(guideDraftOf())).toBeNull();
    expect(Object.values(guideInput(guideDraftOf()))).toEqual(
      Array(6).fill(null),
    );
  });

  it("are tidied for the API", () => {
    const draft = guideDraftOf({
      guideSite: " https://Example.com/ ",
      guideAccent: " #7C1F4C ",
      guidePages: "All products | /products\n\n  A search | /products?q=fox ",
    });
    expect(validateGuideDraft(draft)).toBeNull();
    expect(guideInput(draft)).toMatchObject({
      guideSite: "https://example.com",
      guideAccent: "#7c1f4c",
      guidePages: "All products | /products\nA search | /products?q=fox",
      guideNotes: null,
    });
  });

  it("say what to fix", () => {
    const check = (record: Parameters<typeof guideDraftOf>[0]) =>
      validateGuideDraft(guideDraftOf(record));
    expect(check({ guideSite: "example.com" })).toContain("https://");
    expect(check({ guideAccent: "purple" })).toContain("#7c1f4c");
    expect(check({ guidePages: "Fine | /ok\nJust words" })).toContain(
      "Just words",
    );
    expect(check({ guidePosting: "x".repeat(4001) })).toContain("too long");
  });
});

describe("readGuideLogo", () => {
  it("takes a small PNG", async () => {
    expect(await readGuideLogo(new Blob([new Uint8Array(PNG)]))).toEqual({
      logo: "data:image/png;base64,iVBORw==",
    });
  });

  it("refuses other files and large ones", async () => {
    expect(await readGuideLogo(new Blob(["<svg/>"]))).toEqual({
      error: "Choose a PNG image",
    });
    const large = new Uint8Array(120_000);
    large.set(PNG);
    expect(await readGuideLogo(new Blob([large]))).toHaveProperty("error");
  });
});

describe("currentCode", () => {
  const code = (name: string, createdAt: string, rest = {}) => ({
    code: name,
    createdAt,
    active: true,
    etsyCouponPending: false,
    ...rest,
  });

  it("is the newest one live", () => {
    expect(
      currentCode([
        code("OLD", "2026-01-01"),
        code("NEW", "2026-02-01"),
        code("WAITING", "2026-03-01", { etsyCouponPending: true }),
        code("OFF", "2026-04-01", { active: false }),
      ])?.code,
    ).toBe("NEW");
    expect(currentCode([])).toBeNull();
  });

  it("names the guide's file", () => {
    expect(guideFileName("SAMPLE")).toBe("partner-guide-sample.pdf");
    expect(guideFileName(null)).toBe("partner-guide.pdf");
  });
});
