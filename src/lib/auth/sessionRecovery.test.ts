import { describe, expect, test } from "bun:test";

import { isDeadSession } from "@/lib/auth/sessionRecovery";

const user = {
  id: "user-1",
  email: "orin@example.com",
  identityProviderId: "idp-1",
};

const workspace = {
  id: "org-a",
  name: "Team A",
  slug: "team-a",
  type: "team" as const,
  roles: ["owner"],
  teams: [],
};

describe("isDeadSession", () => {
  test("a session the identity provider stopped renewing is dead", () => {
    expect(isDeadSession({ user, organizations: [] })).toBe(true);
  });

  test("a session with a token or workspaces is alive", () => {
    expect(
      isDeadSession({ user, accessToken: "token", organizations: [] }),
    ).toBe(false);
    expect(isDeadSession({ user, organizations: [workspace] })).toBe(false);
  });

  test("signed out and unprovisioned sessions are not dead sessions", () => {
    expect(isDeadSession(null)).toBe(false);
    expect(
      isDeadSession({
        user: { ...user, identityProviderId: null },
        organizations: [],
      }),
    ).toBe(false);
  });
});
