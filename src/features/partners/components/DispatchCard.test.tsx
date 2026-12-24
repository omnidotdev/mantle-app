import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import DispatchCard from "./DispatchCard";

import type { ComponentProps } from "react";

const render = (patch: Partial<ComponentProps<typeof DispatchCard>> = {}) =>
  renderToStaticMarkup(
    <DispatchCard
      state={{ kind: "not_sent" }}
      welcome="Not sent"
      channel="etsy"
      canManage
      blocker={null}
      onDispatch={() => {}}
      {...patch}
    />,
  );

describe("DispatchCard", () => {
  test("offers Dispatch to owners and admins until it is sent", () => {
    const html = render();
    expect(html).toContain("Dispatch</button>");
    expect(html).toContain("Admin only");
    expect(render({ canManage: false })).not.toContain("Dispatch</button>");
  });

  test("says why it cannot be dispatched yet", () => {
    const html = render({
      blocker: "Add an email to their contact to dispatch them.",
    });
    expect(html).toContain("Add an email to their contact");
    expect(html).toMatch(/<button[^>]*disabled/);
  });

  test("shows a held dispatch and what it waits for", () => {
    const html = render({
      state: { kind: "held", code: "AUDREY" },
      welcome: "Held: waiting for code AUDREY in Etsy",
    });
    expect(html).toContain("Held: waiting for code AUDREY in Etsy");
    expect(html).toContain("Create the code in Etsy");
    expect(html).toContain("mark it live on the Partners page");
    expect(html).not.toContain("Dispatch</button>");
  });

  test("links Halo for a Halo program's held code", () => {
    const html = render({
      state: { kind: "held", code: "AUDREY" },
      welcome: "Held: waiting for code AUDREY in Halo",
      channel: "halo",
    });
    expect(html).toMatch(/Create the code in <a [^>]*>Halo<\/a>/);
    expect(html).not.toContain("Etsy");
  });

  test("never asks to create a referral link's code anywhere", () => {
    const html = render({
      state: { kind: "held", code: "AUDREY" },
      welcome: "Held: waiting for code AUDREY",
      channel: null,
    });
    expect(html).not.toContain("Etsy");
    expect(html).not.toContain("Create the code");
  });

  test("shows when the welcome went out", () => {
    const html = render({
      state: { kind: "sent", welcomeOn: "2026-12-10" },
      welcome: "Welcome sent December 10, 2026",
    });
    expect(html).toContain("Welcome sent December 10, 2026");
    expect(html).not.toContain("Dispatch</button>");
  });
});
