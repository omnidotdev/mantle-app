import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import MembershipList from "./MembershipList";

import type { MembershipItem } from "./MembershipList";

const render = (items: MembershipItem[], loading?: boolean) =>
  renderToStaticMarkup(
    <MembershipList
      heading="Members"
      items={items}
      loading={loading}
      emptyLabel="No members yet"
      primaryLabel="Primary contact"
      removeDescription="Only the link is removed"
      picker={null}
      canAdd={false}
      newTitle=""
      onNewTitleChange={() => {}}
      onAdd={() => {}}
      onUpdateTitle={() => {}}
      onTogglePrimary={() => {}}
      onRemove={() => {}}
    />,
  );

describe("MembershipList", () => {
  test("shows a loading state, not the empty label, while rows load", () => {
    const html = render([], true);
    expect(html).toContain("Loading members");
    expect(html).not.toContain("No members yet");
  });

  test("shows the empty label once loaded with no rows", () => {
    const html = render([], false);
    expect(html).toContain("No members yet");
    expect(html).not.toContain("Loading members");
  });

  test("lists the rows once loaded", () => {
    const html = render([
      { rowId: "1", name: "Ada Lovelace", title: null, isPrimary: true },
    ]);
    expect(html).toContain("Ada Lovelace");
    expect(html).not.toContain("No members yet");
  });
});
