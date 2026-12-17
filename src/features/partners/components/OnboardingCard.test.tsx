import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import OnboardingCard from "./OnboardingCard";

import type { ComponentProps } from "react";

const render = (patch: Partial<ComponentProps<typeof OnboardingCard>> = {}) =>
  renderToStaticMarkup(
    <OnboardingCard
      state={{ kind: "not_sent" }}
      taxFormStatus="missing"
      taxFormReceivedOn={null}
      taxFormUrl={null}
      canManage
      blocker={null}
      onSend={() => {}}
      {...patch}
    />,
  );

describe("OnboardingCard", () => {
  test("offers Send onboarding to owners and admins until it is sent", () => {
    expect(render()).toContain("Send onboarding");
    expect(render()).toContain("Not sent");
    expect(render({ canManage: false })).not.toContain(
      "Send onboarding</button>",
    );
    expect(render({ state: { kind: "sent", on: "2026-12-10" } })).not.toContain(
      "Send onboarding</button>",
    );
  });

  test("says why it cannot be sent yet", () => {
    const html = render({
      blocker: "Add an email to their contact to send onboarding.",
    });
    expect(html).toContain("Add an email to their contact");
    expect(html).toMatch(/<button[^>]*disabled/);
  });

  test("once signed, shows the date and links the W-9 on file", () => {
    const html = render({
      state: { kind: "signed", on: "2026-12-14" },
      taxFormStatus: "received",
      taxFormReceivedOn: "2026-12-14",
      taxFormUrl: "https://signet.test/documents/doc-1",
    });

    expect(html).toContain("Signed on December 14, 2026");
    expect(html).toContain("On file since December 14, 2026");
    expect(html).toContain('href="https://signet.test/documents/doc-1"');
    expect(html).not.toContain("Send onboarding</button>");
  });
});
