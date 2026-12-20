import { describe, expect, it } from "bun:test";

import { filterTimeZones, timeZoneLabel, timeZoneOptions } from "./timeZones";

// A winter day, so Chicago is on standard time (UTC-6)
const WINTER = new Date(Date.UTC(2026, 11, 19, 12));

describe("timeZoneOptions", () => {
  it("lists the browser's zone first, marked as yours, once", () => {
    const options = timeZoneOptions({
      browserTimeZone: "America/Chicago",
      at: WINTER,
    });

    expect(options[0]).toEqual({
      value: "America/Chicago",
      label: "America/Chicago",
      description: "GMT-6, your time zone",
    });
    expect(
      options.filter((option) => option.value === "America/Chicago"),
    ).toHaveLength(1);
  });

  it("includes UTC", () => {
    const values = timeZoneOptions({ at: WINTER }).map((o) => o.value);

    expect(values).toContain("UTC");
    expect(values).toContain("Europe/London");
  });

  it("keeps a saved zone this browser does not list", () => {
    const values = timeZoneOptions({
      savedTimeZone: "US/Central",
      at: WINTER,
    }).map((o) => o.value);

    expect(values).toContain("US/Central");
  });
});

describe("filterTimeZones", () => {
  const options = timeZoneOptions({ at: WINTER });

  it("matches a city with spaces or underscores, in any case", () => {
    for (const query of ["new york", "New_York", "NEW YORK"])
      expect(filterTimeZones(options, query).map((o) => o.value)).toContain(
        "America/New_York",
      );
  });

  it("matches an offset", () => {
    expect(filterTimeZones(options, "gmt-6").map((o) => o.value)).toContain(
      "America/Chicago",
    );
  });

  it("lists every zone when nothing is typed", () => {
    expect(filterTimeZones(options, "  ")).toHaveLength(options.length);
  });
});

describe("timeZoneLabel", () => {
  it("reads underscores as spaces", () => {
    expect(timeZoneLabel("America/Argentina/Buenos_Aires")).toBe(
      "America/Argentina/Buenos Aires",
    );
  });
});
