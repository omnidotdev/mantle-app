import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { Textarea } from "@omnidotdev/thornberry/textarea";
import { useMemo } from "react";

import SectionCard from "@/components/core/SectionCard";
import { PhoneInput } from "@/components/ui/phone-input";
import CustomFieldInputs from "@/features/customFields/components/CustomFieldInputs";
import HeraldLink from "@/features/herald/components/HeraldLink";
import { withProspectTag } from "@/features/partners/prospects";
import { useWorkspaceModulesQuery } from "@/generated/graphql";
import app from "@/lib/config/app.config";
import { useAllPeople } from "@/lib/graphql/listQueries";
import ContactPicker from "./ContactPicker";
import EmailList from "./EmailList";
import TagList from "./TagList";

import type { CustomField } from "@/features/customFields/types";
import type { Person } from "@/features/people/types";

interface ContactFormProps {
  /** The workspace, for picking who referred this contact */
  organizationId?: string;
  person: Partial<Person>;
  onPersonChange: (person: Partial<Person>) => void;
  /** The workspace's custom fields for this record type */
  fields?: CustomField[];
  /** Built-in fields the workspace does not collect */
  hidden?: ReadonlySet<string>;
}

const NO_HIDDEN: ReadonlySet<string> = new Set();

/**
 * Contact fields in a few section cards: who they are and how to reach them,
 * then how you organize them, then custom fields and notes. Save and cancel
 * live in the page header
 */
const ContactForm = ({
  organizationId,
  person,
  onPersonChange,
  fields = [],
  hidden = NO_HIDDEN,
}: ContactFormProps) => {
  // The workspace's tags, most used first, offered under the tag field
  const { data: peopleData } = useAllPeople(
    { organizationId: organizationId ?? "" },
    { enabled: !!organizationId && !hidden.has("tags") },
  );
  // With Partners on, "partner prospect" is offered so prospects are one click
  const { data: modulesData } = useWorkspaceModulesQuery(
    { organizationId: organizationId ?? "" },
    {
      enabled:
        !!organizationId && !hidden.has("tags") && app.modules.partners.enabled,
      staleTime: 60_000,
    },
  );
  const partnersOn = !!modulesData?.workspaceModules.some(
    (m) => m.id === "partners" && m.enabled,
  );

  const tagSuggestions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const node of peopleData?.people?.nodes ?? []) {
      for (const tag of (node?.tags as string[] | null) ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    const used = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
    return withProspectTag(used, partnersOn);
  }, [peopleData, partnersOn]);

  const handleChange = (
    field: keyof Person,
    value: string | string[] | boolean | null,
  ) => {
    onPersonChange({ ...person, [field]: value });
  };

  return (
    <div className="space-y-5">
      <SectionCard title="Details">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="grid grid-cols-1 gap-4 sm:col-span-2 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="contact-first-name">First name *</Label>
              <Input
                id="contact-first-name"
                value={person.firstName ?? ""}
                onChange={(e) => handleChange("firstName", e.target.value)}
                placeholder="First name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-middle-name">Middle name</Label>
              <Input
                id="contact-middle-name"
                value={person.middleName ?? ""}
                onChange={(e) =>
                  handleChange("middleName", e.target.value || null)
                }
                placeholder="Middle name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-last-name">Last name</Label>
              <Input
                id="contact-last-name"
                value={person.lastName ?? ""}
                onChange={(e) => handleChange("lastName", e.target.value)}
                placeholder="Last name"
              />
            </div>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label>Email addresses</Label>
            <EmailList
              emails={person.emails ?? []}
              onChange={(emails) => handleChange("emails", emails)}
            />
          </div>

          {!hidden.has("phone") && (
            <div className="space-y-1.5">
              <Label htmlFor="contact-phone">Phone</Label>
              <PhoneInput
                id="contact-phone"
                value={person.phone ?? null}
                onChange={(phone) => handleChange("phone", phone)}
                placeholder="(555) 555-5555"
              />
            </div>
          )}

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2 sm:self-end">
            <Label htmlFor="contact-internal">Internal team member</Label>
            <SwitchRoot
              ids={{ hiddenInput: "contact-internal" }}
              checked={person.internal ?? false}
              onCheckedChange={(details) =>
                handleChange("internal", details.checked)
              }
            >
              <SwitchControl>
                <SwitchThumb />
              </SwitchControl>
              <SwitchHiddenInput />
            </SwitchRoot>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-border px-3 py-2">
          <div className="space-y-0.5">
            <Label htmlFor="contact-email-consent">Email consent</Label>
            <p className="text-xs text-muted-foreground">
              They agreed to receive marketing email.{" "}
              <HeraldLink page="audiences">Herald audiences</HeraldLink> built
              from Mantle only include people with consent, and an unsubscribe
              turns it off.
            </p>
          </div>
          <SwitchRoot
            ids={{ hiddenInput: "contact-email-consent" }}
            checked={person.emailConsent ?? false}
            onCheckedChange={(details) =>
              handleChange("emailConsent", details.checked)
            }
          >
            <SwitchControl>
              <SwitchThumb />
            </SwitchControl>
            <SwitchHiddenInput />
          </SwitchRoot>
        </div>
      </SectionCard>

      {(!hidden.has("tags") ||
        (!hidden.has("referredBy") && organizationId)) && (
        <SectionCard title="Organize" bodyClassName="space-y-5">
          {!hidden.has("tags") && (
            <div className="space-y-1.5">
              <Label>Tags</Label>
              <TagList
                tags={person.tags ?? []}
                suggestions={tagSuggestions}
                onChange={(tags) =>
                  handleChange("tags", tags.length > 0 ? tags : null)
                }
              />
            </div>
          )}

          {!hidden.has("referredBy") && organizationId && (
            <div className="space-y-1.5">
              <Label htmlFor="contact-referred-by">Referred by</Label>
              <ContactPicker
                id="contact-referred-by"
                organizationId={organizationId}
                excludeId={person.id}
                value={person.referredById ?? ""}
                onValueChange={(id) => handleChange("referredById", id || null)}
                noneLabel="No one"
                placeholder="Who sent them your way?"
              />
              <p className="text-xs text-muted-foreground">
                Referrals show up on the People network, so you can see where
                your clients come from.
              </p>
            </div>
          )}
        </SectionCard>
      )}

      <CustomFieldInputs
        fields={fields}
        values={person.customFields ?? {}}
        onChange={(customFields) => onPersonChange({ ...person, customFields })}
      />

      {!hidden.has("notes") && (
        <SectionCard title="Notes">
          <Label htmlFor="contact-notes" className="sr-only">
            Notes
          </Label>
          <Textarea
            id="contact-notes"
            value={person.notes ?? ""}
            onChange={(e) => handleChange("notes", e.target.value || null)}
            rows={3}
            placeholder="Additional notes about this contact"
          />
        </SectionCard>
      )}
    </div>
  );
};

export default ContactForm;
