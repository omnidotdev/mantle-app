import { describe, expect, it } from "bun:test";

import {
  heraldBroadcastsUrl,
  heraldOutreachUrl,
  heraldUrl,
  startHeraldEmailError,
} from "./heraldLinks";

describe("heraldOutreachUrl", () => {
  it("opens a new outreach email on the audience", () => {
    expect(
      heraldOutreachUrl("basalt", "aud-1", "https://herald.omni.dev/"),
    ).toBe(
      "https://herald.omni.dev/@basalt/broadcasts?new=1&audience=aud-1&kind=outreach",
    );
  });
});

describe("heraldBroadcastsUrl", () => {
  it("links to the workspace's broadcasts", () => {
    expect(heraldBroadcastsUrl("basalt", "https://herald.omni.dev/")).toBe(
      "https://herald.omni.dev/@basalt/broadcasts",
    );
  });
});

describe("heraldUrl", () => {
  it("opens a Herald page in the same workspace", () => {
    const base = "https://herald.omni.dev/";
    expect(heraldUrl("basalt", "settings", base)).toBe(
      "https://herald.omni.dev/@basalt/~/settings",
    );
    expect(heraldUrl("basalt", "home", base)).toBe(
      "https://herald.omni.dev/@basalt",
    );
    expect(heraldUrl(null, "domains", base)).toBe("https://herald.omni.dev");
  });
});

describe("startHeraldEmailError", () => {
  it("names the fix for each refusal", () => {
    expect(startHeraldEmailError("HERALD_NOT_CONNECTED")).toContain(
      "Connect Herald",
    );
    expect(startHeraldEmailError("NOT_FOUND")).toContain("no longer exists");
    expect(startHeraldEmailError(undefined)).toContain("Couldn't open Herald");
  });
});
