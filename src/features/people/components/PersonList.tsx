import { Link } from "@tanstack/react-router";

import { personName } from "@/features/people/types";
import Avatar from "./Avatar";

import type { ReactNode } from "react";
import type { Person } from "@/features/people/types";

export interface PersonListItem {
  person: Person;
  /** Second line: a title, a company, an email */
  detail?: ReactNode;
  /** Right side: a badge, an amount */
  trailing?: ReactNode;
}

/** Contacts as rows with an avatar, each opening that contact's page */
const PersonList = ({
  items,
  workspaceSlug,
}: {
  items: PersonListItem[];
  workspaceSlug: string;
}) => (
  <ul className="divide-y divide-border">
    {items.map(({ person, detail, trailing }) => (
      <li key={person.id}>
        <Link
          to="/@{$workspaceSlug}/people/contacts/$contactId"
          params={{ workspaceSlug, contactId: person.id }}
          className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/50 sm:px-5"
        >
          <Avatar name={personName(person)} src={person.avatarUrl} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{personName(person)}</p>
            {detail && (
              <p className="truncate text-xs text-muted-foreground">{detail}</p>
            )}
          </div>
          {trailing && <div className="shrink-0">{trailing}</div>}
        </Link>
      </li>
    ))}
  </ul>
);

export default PersonList;
