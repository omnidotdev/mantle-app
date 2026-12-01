import { Input } from "@omnidotdev/thornberry/input";
import { Label } from "@omnidotdev/thornberry/label";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  useConnectHeraldMutation,
  useEmailSendingQuery,
} from "@/generated/graphql";

interface EmailSendingCardProps {
  organizationId: string;
  /** Owners and admins may connect a sending account (the API enforces it) */
  canManage: boolean;
}

/**
 * Settings card for email campaigns: whether the workspace can send through
 * Herald and from which verified domains, plus a form to connect or replace
 * the Herald API key. The key travels in a POST body only, never a URL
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
      toast.success("Email sending connected");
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
          Campaigns send through Herald, from domains verified in your Herald
          account. Opens, bounces, and deliveries are tracked on each recipient.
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
                No verified domains yet. Verify a domain in Herald before
                sending.
              </p>
            )}
          </div>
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
