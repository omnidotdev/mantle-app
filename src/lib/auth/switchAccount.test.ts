import { afterAll, describe, expect, mock, test } from "bun:test";

// Module mocks are process-wide in bun, so put the real client back once this
// file is done
const actualAuthClient = { ...(await import("@/lib/auth/authClient")) };

const signInCalls: unknown[] = [];

mock.module("@/lib/auth/authClient", () => ({
  default: {
    signIn: {
      social: async (input: unknown) => {
        signInCalls.push(input);
      },
    },
  },
}));

const { default: switchAccount } = await import("@/lib/auth/switchAccount");

afterAll(() => {
  mock.module("@/lib/auth/authClient", () => actualAuthClient);
});

describe("switchAccount", () => {
  test("opens the Omni account picker and returns to the same page", async () => {
    const originalWindow = globalThis.window;
    globalThis.window = {
      location: { pathname: "/workspaces", search: "?tab=1" },
    } as unknown as Window & typeof globalThis;

    try {
      await switchAccount();
    } finally {
      globalThis.window = originalWindow;
    }

    expect(signInCalls).toEqual([
      {
        provider: "omni",
        callbackURL: "/workspaces?tab=1",
        additionalParams: { prompt: "select_account" },
      },
    ]);
  });
});
