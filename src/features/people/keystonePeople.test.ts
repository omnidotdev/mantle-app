import { describe, expect, test } from "bun:test";

import { activityDate, activityTitle } from "@/features/people/keystonePeople";

describe("activityTitle", () => {
  test("names the form and the site", () => {
    expect(
      activityTitle({
        kind: "keystone_form",
        formName: "contact",
        sourceName: "Ada's Bakery",
      }),
    ).toBe("Contact form on Ada's Bakery");
  });

  test("reads short form names as acronyms and spaces out the rest", () => {
    expect(activityTitle({ kind: "keystone_form", formName: "rsvp" })).toBe(
      "RSVP form",
    );
    expect(
      activityTitle({ kind: "keystone_form", formName: "quote-request" }),
    ).toBe("Quote request form");
  });

  test("names a newsletter sign-up", () => {
    expect(activityTitle({ kind: "keystone_newsletter" })).toBe(
      "Newsletter sign-up",
    );
  });
});

describe("activityDate", () => {
  test("shows the day, and nothing for an unreadable time", () => {
    expect(activityDate("2026-12-16T12:00:00.000Z")).toBe("Dec 16, 2026");
    expect(activityDate("not a date")).toBe("");
  });
});
