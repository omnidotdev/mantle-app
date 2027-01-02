import { describe, expect, it } from "bun:test";

import {
  applicationCounts,
  applicationNodes,
  channelLink,
  countNew,
  earlierApplications,
  inviteExpired,
  inviteLink,
  toApplicationFilter,
  visibleApplications,
} from "./applications";

const app = (
  rowId: string,
  status: string,
  createdAt: string | null,
): { rowId: string; status: string; createdAt: string | null } => ({
  rowId,
  status,
  createdAt,
});

const sample = [
  app("declined-old", "declined", "2026-12-01T10:00:00.000Z"),
  app("new-old", "new", "2026-12-02T10:00:00.000Z"),
  app("approved-new", "approved", "2026-12-16T10:00:00.000Z"),
  app("new-recent", "new", "2026-12-15T10:00:00.000Z"),
];

describe("visibleApplications", () => {
  it("lists new applications first, then newest first", () => {
    expect(visibleApplications(sample, "all").map((a) => a.rowId)).toEqual([
      "new-recent",
      "new-old",
      "approved-new",
      "declined-old",
    ]);
  });

  it("shows only the chosen status", () => {
    expect(visibleApplications(sample, "new").map((a) => a.rowId)).toEqual([
      "new-recent",
      "new-old",
    ]);
    expect(visibleApplications(sample, "declined").map((a) => a.rowId)).toEqual(
      ["declined-old"],
    );
  });

  it("leaves the list it was given untouched", () => {
    const before = sample.map((a) => a.rowId);
    visibleApplications(sample, "all");
    expect(sample.map((a) => a.rowId)).toEqual(before);
  });
});

describe("applicationCounts", () => {
  it("counts each status and the total", () => {
    expect(applicationCounts(sample)).toEqual({
      new: 2,
      invited: 0,
      approved: 1,
      declined: 1,
      all: 4,
    });
    expect(countNew(sample)).toBe(2);
    expect(countNew([])).toBe(0);
  });
});

describe("applicationNodes", () => {
  it("drops the gaps a connection may hold", () => {
    expect(applicationNodes(undefined)).toEqual([]);
    expect(
      applicationNodes({
        partnerApplications: {
          pageInfo: { hasNextPage: false, endCursor: null },
          nodes: [null],
        },
      }),
    ).toEqual([]);
  });
});

describe("channelLink", () => {
  it("links web addresses, adding https when left off", () => {
    expect(channelLink("https://www.instagram.com/audreyhale/")).toEqual({
      href: "https://www.instagram.com/audreyhale/",
      label: "instagram.com/audreyhale",
    });
    expect(channelLink("youtube.com/@audrey")).toEqual({
      href: "https://youtube.com/@audrey",
      label: "youtube.com/@audrey",
    });
    expect(channelLink("  tiktok.com  ")?.href).toBe("https://tiktok.com/");
  });

  it("never links anything that is not a web address", () => {
    expect(channelLink("javascript:alert(1)")).toBeNull();
    expect(channelLink("data:text/html,hi")).toBeNull();
    expect(channelLink("mailto:a@b.co")).toBeNull();
    expect(channelLink("@audreyhale")).toBeNull();
    expect(channelLink("my channel")).toBeNull();
    expect(channelLink("")).toBeNull();
  });
});

describe("toApplicationFilter", () => {
  it("reads a known filter and falls back to New", () => {
    expect(toApplicationFilter("declined")).toBe("declined");
    expect(toApplicationFilter("all")).toBe("all");
    expect(toApplicationFilter("spam")).toBe("new");
    expect(toApplicationFilter(undefined)).toBe("new");
  });
});

describe("invites", () => {
  it("links to the partner site, and only when there is one", () => {
    expect(inviteLink("https://partners.example.com", "abc")).toBe(
      "https://partners.example.com/join/abc",
    );
    expect(inviteLink(null, "abc")).toBeNull();
  });

  it("expires on its date, and only while open", () => {
    const expiresAt = "2026-12-20T00:00:00.000Z";
    const at = Date.parse(expiresAt);
    expect(inviteExpired({ status: "invited", expiresAt }, at - 1)).toBe(false);
    expect(inviteExpired({ status: "invited", expiresAt }, at)).toBe(true);
    expect(inviteExpired({ status: "new", expiresAt }, at)).toBe(false);
  });
});

describe("earlierApplications", () => {
  const sent = (
    rowId: string,
    createdAt: string,
    patch: { email?: string; channels?: string[]; status?: string } = {},
  ) => ({
    rowId,
    createdAt,
    status: "declined",
    email: `${rowId}@example.com`,
    channels: [] as string[],
    ...patch,
  });
  const now = sent("now", "2026-12-20T10:00:00.000Z", {
    status: "new",
    email: "ann@example.com",
    channels: ["https://www.video.example/@Ann/", "instagram.com"],
  });
  const ids = (...others: ReturnType<typeof sent>[]) =>
    earlierApplications([now, ...others], now).map((a) => a.rowId);

  it("finds the same email or channel, newest first", () => {
    expect(
      ids(
        sent("email", "2026-11-01T10:00:00.000Z", { email: "Ann@example.com" }),
        sent("channel", "2026-12-01T10:00:00.000Z", {
          channels: ["video.example/@ann"],
        }),
      ),
    ).toEqual(["channel", "email"]);
  });

  it("leaves out strangers, later ones and invites", () => {
    expect(
      ids(
        sent("site-only", "2026-11-01T10:00:00.000Z", {
          channels: ["instagram.com", "@ann"],
        }),
        sent("later", "2026-12-25T10:00:00.000Z", { email: now.email }),
        sent("invite", "2026-11-01T10:00:00.000Z", {
          email: now.email,
          status: "invited",
        }),
      ),
    ).toEqual([]);
  });
});
