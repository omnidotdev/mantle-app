import { describe, expect, test } from "bun:test";

import {
  RECOVERY_COOLDOWN_MS,
  claimRecovery,
  isDeadSession,
} from "@/lib/auth/sessionRecovery";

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

/** In-memory stand-in for `window.sessionStorage` */
const memoryStorage = () => {
  const items = new Map<string, string>();

  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
  };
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

describe("claimRecovery", () => {
  test("recovers the first time", () => {
    expect(claimRecovery(memoryStorage(), 1_000)).toBe(true);
  });

  test("waits out the cooldown before recovering again", () => {
    const storage = memoryStorage();

    expect(claimRecovery(storage, 1_000)).toBe(true);
    expect(claimRecovery(storage, 1_000 + RECOVERY_COOLDOWN_MS - 1)).toBe(
      false,
    );
    expect(claimRecovery(storage, 1_000 + RECOVERY_COOLDOWN_MS)).toBe(true);
  });
});
