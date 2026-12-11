import { Link } from "@tanstack/react-router";

import SectionCard from "@/components/core/SectionCard";
import { personName } from "@/features/people/types";

import type { Person } from "@/features/people/types";

interface ContactReferralsProps {
  /** The contacts this one referred */
  referred: Person[];
  workspaceSlug: string;
}

/** The people a contact sent your way, each linking to their own record */
const ContactReferrals = ({
  referred,
  workspaceSlug,
}: ContactReferralsProps) => {
  if (referred.length === 0) return null;

  const sorted = [...referred].sort((a, b) =>
    personName(a).localeCompare(personName(b)),
  );

  return (
    <SectionCard
      title={`Referred ${referred.length} ${referred.length === 1 ? "contact" : "contacts"}`}
    >
      <ul className="flex flex-wrap gap-2">
        {sorted.map((person) => (
          <li key={person.id}>
            <Link
              to="/@{$workspaceSlug}/people/contacts/$contactId/edit"
              params={{ workspaceSlug, contactId: person.id }}
              className="inline-flex rounded-full border border-border px-3 py-1 text-sm hover:bg-muted"
            >
              {personName(person)}
            </Link>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
};

export default ContactReferrals;
