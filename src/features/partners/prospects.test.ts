import { describe, expect, it } from "bun:test";

import { PROSPECT_TAG, withProspectTag } from "./prospects";

describe("withProspectTag", () => {
  it("offers the prospect tag first while Partners is on", () => {
    expect(withProspectTag(["client", "vip"], true)).toEqual([
      PROSPECT_TAG,
      "client",
      "vip",
    ]);
  });

  it("keeps the workspace's own order once the tag is in use", () => {
    expect(withProspectTag(["client", PROSPECT_TAG], true)).toEqual([
      "client",
      PROSPECT_TAG,
    ]);
  });

  it("never offers it with Partners off", () => {
    expect(withProspectTag(["client"], false)).toEqual(["client"]);
  });

  it("leaves a workspace with no tags on the starter tags", () => {
    expect(withProspectTag([], true)).toEqual([]);
  });
});
