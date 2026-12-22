import { describe, expect, test } from "bun:test";

import {
  activityDate,
  activityTitle,
  skippedNotice,
} from "@/features/people/keystonePeople";

describe("activityTitle", () => {
  test("names the form and the site", () => {
    expect(
      activityTitle({
        source: "keystone.form",
        formName: "contact",
        siteName: "Ada's Bakery",
      }),
    ).toBe("Contact form on Ada's Bakery");
  });

  test("names the form alone until the site is known", () => {
    expect(
      activityTitle({ source: "keystone.form", formName: "contact" }),
    ).toBe("Contact form");
  });

  test("reads short form names as acronyms and spaces out the rest", () => {
    expect(activityTitle({ source: "keystone.form", formName: "rsvp" })).toBe(
      "RSVP form",
    );
    expect(
      activityTitle({ source: "keystone.form", formName: "quote-request" }),
    ).toBe("Quote request form");
  });

  test("names a newsletter sign-up", () => {
    expect(activityTitle({ source: "keystone.newsletter" })).toBe(
      "Newsletter sign-up",
    );
  });

  test("names a Blink email signup", () => {
    expect(activityTitle({ source: "blink.signup" })).toBe("Email signup");
  });
});

describe("activityDate", () => {
  test("shows the day, and nothing for an unreadable time", () => {
    expect(activityDate("2026-12-16T12:00:00.000Z")).toBe("Dec 16, 2026");
    expect(activityDate("not a date")).toBe("");
  });
});

describe("skippedNotice", () => {
  test("says how many were kept out and which plans have no limit", () => {
    expect(skippedNotice(0)).toBe("");
    expect(skippedNotice(1)).toBe(
      "1 person wasn't added because your plan's contact limit is reached. Pro and Team have no contact limit.",
    );
    expect(skippedNotice(3)).toContain("3 people weren't added");
  });
});
