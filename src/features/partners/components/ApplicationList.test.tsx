import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import ApplicationList from "./ApplicationList";

import type { PartnerApplicationFieldsFragment } from "@/generated/graphql";

const application = (
  patch: Partial<PartnerApplicationFieldsFragment> = {},
): PartnerApplicationFieldsFragment => ({
  rowId: "app-1",
  organizationId: "org-1",
  programId: "program-1",
  name: "Audrey Hale",
  email: "audrey@example.com",
  channels: ["instagram.com/audreyhale", "@audrey on threads"],
  audienceSize: "12k on Instagram",
  message: "I print and review desk gear every week.",
  source: "matterforge.io",
  status: "new",
  partnerId: null,
  reviewedAt: null,
  createdAt: "2026-12-15T16:00:00.000Z",
  ...patch,
});

const render = (
  applications: PartnerApplicationFieldsFragment[],
  canManage = true,
) =>
  renderToStaticMarkup(
    <ApplicationList
      applications={applications}
      canManage={canManage}
      partnerLink={(partnerId) => (
        <a href={`/partners/${partnerId}`}>Open partner</a>
      )}
      onApprove={() => {}}
      onDecline={() => {}}
      onDelete={() => {}}
    />,
  );

describe("ApplicationList", () => {
  test("shows what the applicant told you", () => {
    const html = render([application()]);

    expect(html).toContain("Audrey Hale");
    expect(html).toContain("audrey@example.com");
    expect(html).toContain("Audience: 12k on Instagram");
    expect(html).toContain("Via matterforge.io");
    expect(html).toContain("I print and review desk gear every week.");
    expect(html).toContain("New");
  });

  test("opens channels in a new tab without passing on the page", () => {
    const html = render([application()]);

    expect(html).toContain('href="https://instagram.com/audreyhale"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer nofollow"');
    // a handle is shown as text, never linked
    expect(html).toContain("@audrey on threads");
    expect(html).not.toContain('href="https://@audrey');
  });

  test("owners and admins approve or decline a new application", () => {
    const html = render([application()]);

    expect(html).toContain("Approve</button>");
    expect(html).toContain("Decline</button>");
    expect(html).toContain("Delete the application from Audrey Hale");
    // The label sits on the section title, not beside each row's buttons
    expect(html).not.toContain("Admin only");
  });

  test("members only read", () => {
    const html = render([application()], false);

    expect(html).not.toContain("Approve</button>");
    expect(html).not.toContain("Decline</button>");
    expect(html).not.toContain("Delete the application");
  });

  test("an approved application links its partner and cannot be deleted", () => {
    const html = render([
      application({ status: "approved", partnerId: "partner-9" }),
    ]);

    expect(html).toContain('href="/partners/partner-9"');
    expect(html).toContain("Approved");
    expect(html).not.toContain("Approve</button>");
    expect(html).not.toContain("Delete the application");
  });

  test("a declined application can still be deleted as spam", () => {
    const html = render([application({ status: "declined" })]);

    expect(html).not.toContain("Approve</button>");
    expect(html).toContain("Delete the application from Audrey Hale");
  });
});
