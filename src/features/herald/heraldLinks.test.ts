import { describe, expect, it } from "bun:test";

import { heraldOutreachUrl, startHeraldEmailError } from "./heraldLinks";

describe("heraldOutreachUrl", () => {
  it("opens a new outreach email on the audience", () => {
    expect(
      heraldOutreachUrl("basalt", "aud-1", "https://herald.omni.dev/"),
    ).toBe(
      "https://herald.omni.dev/@basalt/broadcasts?new=1&audience=aud-1&kind=outreach",
    );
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
