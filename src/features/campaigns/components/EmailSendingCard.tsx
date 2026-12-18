import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import HeraldLink from "@/features/herald/components/HeraldLink";
import {
  useConnectHeraldMutation,
  useEmailSendingQuery,
  useLinkHeraldContactsMutation,
} from "@/generated/graphql";

interface EmailSendingCardProps {
  organizationId: string;
  /** Owners and admins may connect a sending account (the API enforces it) */
  canManage: boolean;
}

/**
 * Settings card for email campaigns: whether the workspace can send through
 * Herald and from which verified domains, whether Herald audiences can use the
 * workspace's contacts, plus a form to connect or replace the Herald API key.
 * The key travels in a POST body only, never a URL
 */
const EmailSendingCard = ({
  organizationId,
  canManage,
}: EmailSendingCardProps) => {
  const queryClient = useQueryClient();
  const variables = { organizationId };
  const { data, isLoading } = useEmailSendingQuery(variables, {
    enabled: !!organizationId,
  });
  const connectMutation = useConnectHeraldMutation();
  const [apiKey, setApiKey] = useState("");

  const connected = data?.emailSending.connected ?? false;
  const domains = data?.emailSending.domains ?? [];
  const contactsLinked = data?.emailSending.contactsLinked ?? false;

  const connect = async () => {
    const key = apiKey.trim();
    if (!key || connectMutation.isPending) return;

    try {
      const result = await connectMutation.mutateAsync({
        input: { organizationId, apiKey: key },
      });
      queryClient.setQueryData(useEmailSendingQuery.getKey(variables), {
        emailSending: result.connectHerald,
      });
      setApiKey("");
      toast.success(
        result.connectHerald.contactsLinked
          ? "Email sending connected"
          : "Email sending connected, but contacts could not be linked to Herald yet",
      );
    } catch {
      toast.error("Could not connect. Check the API key and try again.");
    }
  };

  return (
    <SectionCard
      title="Email"
      action={
        isLoading ? null : (
          <StatusBadge
            status={connected ? "active" : "inactive"}
            label={connected ? "Connected" : "Not connected"}
          />
        )
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Email to your contacts is written and sent in{" "}
          <HeraldLink page="broadcasts" />, from domains{" "}
          <HeraldLink page="domains">verified in Herald</HeraldLink>, with
          replies tracked by the{" "}
          <HeraldLink page="settings">
            reply mailbox connected in Herald
          </HeraldLink>
          . Connecting here lets Herald email your contacts and saved views, and
          shows what each contact received on their page.
        </p>

        {connected && (
          <div className="space-y-1.5">
            <p className="text-sm font-medium">Verified sending domains</p>
            {domains.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5">
                {domains.map((domain) => (
                  <li
                    key={domain}
                    className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium"
                  >
                    {domain}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No verified domains yet.{" "}
                <HeraldLink page="domains">
                  Verify a domain in Herald
                </HeraldLink>{" "}
                before sending.
              </p>
            )}
          </div>
        )}

        {connected && (
          <HeraldContacts
            organizationId={organizationId}
            canManage={canManage}
            linked={contactsLinked}
            onLinked={(status) =>
              queryClient.setQueryData(useEmailSendingQuery.getKey(variables), {
                emailSending: status,
              })
            }
          />
        )}

        {canManage ? (
          <form
            method="post"
            className="space-y-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              void connect();
            }}
          >
            <Label htmlFor="herald-api-key">
              {connected ? "Replace Herald API key" : "Herald API key"}
            </Label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="herald-api-key"
                name="apiKey"
                type="password"
                autoComplete="off"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste an API key"
                className="sm:flex-1"
              />
              <Button
                type="submit"
                disabled={!apiKey.trim() || connectMutation.isPending}
              >
                {connectMutation.isPending ? "Connecting..." : "Connect"}
              </Button>
            </div>
          </form>
        ) : (
          <p className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
            Only workspace owners and admins can connect email sending.
          </p>
        )}
      </div>
    </SectionCard>
  );
};

export default EmailSendingCard;

/**
 * Whether Herald audiences can use the workspace's contacts (read live from
 * Mantle when Herald sends, never copied), with a retry for owners and admins
 * when linking did not go through
 */
const HeraldContacts = ({
  organizationId,
  canManage,
  linked,
  onLinked,
}: {
  organizationId: string;
  canManage: boolean;
  linked: boolean;
  onLinked: (status: {
    connected: boolean;
    domains: string[];
    contactsLinked: boolean;
  }) => void;
}) => {
  const linkMutation = useLinkHeraldContactsMutation();

  const link = async () => {
    if (linkMutation.isPending) return;
    try {
      const result = await linkMutation.mutateAsync({ organizationId });
      onLinked(result.linkHeraldContacts);
      toast.success("Contacts linked to Herald");
    } catch {
      toast.error("Could not link contacts to Herald. Try again shortly.");
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium">
          Mantle contacts available in <HeraldLink page="audiences" />
        </p>
        <StatusBadge
          status={linked ? "active" : "inactive"}
          label={linked ? "On" : "Off"}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {linked ? (
          <>
            <HeraldLink page="audiences">Herald audiences</HeraldLink> can use
            your contacts and saved views. They are read from Mantle when Herald
            sends, so nothing is copied.
          </>
        ) : (
          "Herald audiences cannot use your contacts yet."
        )}
      </p>
      {!linked && canManage && (
        <Button
          type="button"
          variant="outline"
          onClick={() => void link()}
          disabled={linkMutation.isPending}
        >
          {linkMutation.isPending ? "Linking..." : "Link contacts"}
        </Button>
      )}
    </div>
  );
};
