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
  expiresAt: null,
  confirmedAt: null,
  invitedEmail: null,
  wantedCode: null,
  payoutMethod: null,
  partnerId: null,
  reviewedAt: null,
  declineNote: null,
  createdAt: "2026-12-15T16:00:00.000Z",
  ...patch,
});

const render = (
  applications: PartnerApplicationFieldsFragment[],
  canManage = true,
  onInvite: (() => void) | null = () => {},
  history = applications,
) =>
  renderToStaticMarkup(
    <ApplicationList
      applications={applications}
      history={history}
      canManage={canManage}
      partnerLink={(partnerId) => (
        <a href={`/partners/${partnerId}`}>Open partner</a>
      )}
      onCopyLink={() => {}}
      onInvite={onInvite}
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

  test("an open invite offers its link, and waits for their details", () => {
    const html = render([
      application({ status: "invited", expiresAt: "2999-01-01T00:00:00.000Z" }),
    ]);

    expect(html).toContain("Copy link</button>");
    expect(html).toContain("Cancel the invite to Audrey Hale");
    expect(html).not.toContain("Approve</button>");
    expect(html).not.toContain("Renew link");
  });

  test("an expired invite can be renewed", () => {
    const html = render([
      application({ status: "invited", expiresAt: "2026-01-01T00:00:00.000Z" }),
    ]);

    expect(html).toContain("Invite expired");
    expect(html).toContain("Renew link</button>");
    expect(html).not.toContain("Copy link</button>");
  });

  test("an applicant can be invited, only when there is a partner site", () => {
    expect(render([application()])).toContain("Invite</button>");
    expect(render([application()], true, null)).not.toContain(
      "Invite</button>",
    );
  });

  test("confirmed details show their code and a different email", () => {
    const html = render([
      application({
        confirmedAt: "2026-12-16T16:00:00.000Z",
        invitedEmail: "invited@example.com",
        wantedCode: "AUDREY",
        payoutMethod: "Zelle",
      }),
    ]);

    expect(html).toContain("AUDREY");
    expect(html).toContain("can be paid by Zelle");
    expect(html).toContain("You invited invited@example.com");
    expect(html).toContain("Approve</button>");
    expect(html).not.toContain("Invite</button>");
  });

  test("someone who applied before is pointed out, with your note", () => {
    const now = application({ rowId: "app-2", email: "new@example.com" });
    const declined = application({
      status: "declined",
      createdAt: "2026-11-01T16:00:00.000Z",
      reviewedAt: "2026-11-02T16:00:00.000Z",
      declineNote: "No audience yet",
    });
    const html = render([now], true, null, [now, declined]);

    expect(html).toContain("Applied before");
    expect(html).toContain("Declined Nov 2, 2026");
    expect(html).toContain("as Audrey Hale (audrey@example.com)");
    expect(html).toContain("Your note: No audience yet");
    expect(render([now])).not.toContain("Applied before");
  });

  test("a declined application keeps its note", () => {
    const html = render([
      application({ status: "declined", declineNote: "No audience yet" }),
    ]);

    expect(html).toContain("No audience yet");
    expect(html).not.toContain("Applied before");
  });

  test("a declined application can still be deleted as spam", () => {
    const html = render([application({ status: "declined" })]);

    expect(html).not.toContain("Approve</button>");
    expect(html).toContain("Delete the application from Audrey Hale");
  });
});
