import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import { WorkspaceModulesList, modulesToShow } from "./WorkspaceModulesCard";

import type { WorkspaceModuleFieldsFragment } from "@/generated/graphql";

const partners = (
  overrides: Partial<WorkspaceModuleFieldsFragment> = {},
): WorkspaceModuleFieldsFragment => ({
  id: "partners",
  label: "Partners",
  mode: "optional",
  enabled: false,
  available: true,
  unavailableReason: null,
  ...overrides,
});

const people: WorkspaceModuleFieldsFragment = {
  id: "people",
  label: "People",
  mode: "core",
  enabled: true,
  available: true,
  unavailableReason: null,
};

const render = (
  module: WorkspaceModuleFieldsFragment,
  canManage = true,
  pendingId: string | null = null,
) =>
  renderToStaticMarkup(
    <WorkspaceModulesList
      modules={[module]}
      canManage={canManage}
      pendingId={pendingId}
      onToggle={() => {}}
    />,
  );

describe("modulesToShow", () => {
  test("lists only optional modules this build switches on", () => {
    const on = { partners: { enabled: true } };
    expect(modulesToShow([people, partners()], on)).toEqual([partners()]);
    expect(
      modulesToShow([people, partners()], { partners: { enabled: false } }),
    ).toEqual([]);
    expect(modulesToShow([people, partners()], {})).toEqual([]);
  });
});

describe("WorkspaceModulesList", () => {
  test("owners and admins get a switch on a row marked Admin only", () => {
    const html = render(partners());
    expect(html).toContain("Partners");
    expect(html).toContain("Beta");
    expect(html).toContain("Admin only");
    expect(html).toContain(
      "Run a partner program: codes, commissions, and payouts",
    );
    expect(html).toContain('type="checkbox"');
    expect(html).not.toContain('disabled=""');
  });

  test("names the tier behind every limit", () => {
    expect(render(partners())).toContain(
      "Free: 1 program, up to 5 partners. Pro: unlimited partners. Team: more than one program.",
    );
  });

  test("says turning it off keeps the data once it is on", () => {
    expect(render(partners({ enabled: true }))).toContain(
      "Turning Partners off hides it and keeps its data.",
    );
  });

  test("members see the state read-only", () => {
    const html = render(partners({ enabled: true }), false);
    expect(html).not.toContain('type="checkbox"');
    expect(html).not.toContain("Admin only");
    expect(html).toContain("On");
    expect(html).toContain("owner or admin");
  });

  test("a plan without the module disables the switch and links to pricing", () => {
    const html = render(
      partners({ available: false, unavailableReason: "plan" }),
    );
    expect(html).toContain('disabled=""');
    expect(html).toContain("Available on a paid plan");
    expect(html).toContain('href="/pricing"');
  });

  test("disables the switch while a change is saving", () => {
    expect(render(partners(), true, "partners")).toContain('disabled=""');
  });
});
