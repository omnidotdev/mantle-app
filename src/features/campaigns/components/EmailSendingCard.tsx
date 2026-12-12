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
  useConnectReplyMailboxMutation,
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
  const replyTracking = data?.emailSending.replyTracking ?? false;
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
          Email to your contacts is written and sent in Herald, from domains
          verified in your Herald account, with replies tracked by the reply
          mailbox you connect in Herald. Connecting here lets Herald email your
          contacts and saved views, and shows what each contact received on
          their page.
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

        {/* only for campaigns sent from Mantle; new email tracks replies in Herald */}
        {replyTracking && (
          <ReplyMailbox
            organizationId={organizationId}
            canManage={canManage}
            connected={replyTracking}
            loading={isLoading}
            onConnected={(status) =>
              queryClient.setQueryData(useEmailSendingQuery.getKey(variables), {
                emailSending: { ...data?.emailSending, ...status },
              })
            }
          />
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
    replyTracking: boolean;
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
          Mantle contacts available in Herald
        </p>
        <StatusBadge
          status={linked ? "active" : "inactive"}
          label={linked ? "On" : "Off"}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {linked
          ? "Herald audiences can use your contacts and saved views. They are read from Mantle when Herald sends, so nothing is copied."
          : "Herald audiences cannot use your contacts yet."}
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

/**
 * The mailbox campaign replies land in, connected over IMAP so recipients who
 * write back are marked replied. The password travels in a POST body only
 */
const ReplyMailbox = ({
  organizationId,
  canManage,
  connected,
  loading,
  onConnected,
}: {
  organizationId: string;
  canManage: boolean;
  connected: boolean;
  /** The status is still loading, so it is not shown as off yet */
  loading: boolean;
  onConnected: (status: { replyTracking: boolean }) => void;
}) => {
  const connectMutation = useConnectReplyMailboxMutation();
  const [form, setForm] = useState({
    host: "",
    port: "993",
    username: "",
    password: "",
  });
  const set = (field: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const ready =
    !!form.host.trim() &&
    !!form.username.trim() &&
    !!form.password &&
    Number(form.port) > 0;

  const connect = async () => {
    if (!ready || connectMutation.isPending) return;
    try {
      const result = await connectMutation.mutateAsync({
        input: {
          organizationId,
          host: form.host.trim(),
          port: Number(form.port),
          username: form.username.trim(),
          password: form.password,
        },
      });
      onConnected({ replyTracking: result.connectReplyMailbox.replyTracking });
      setForm((prev) => ({ ...prev, password: "" }));
      toast.success("Reply mailbox connected");
    } catch {
      toast.error(
        "Could not sign in to the mailbox. Check the details and try again.",
      );
    }
  };

  return (
    <div className="space-y-3 border-t border-border pt-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium">Reply tracking</p>
        {!loading && (
          <StatusBadge
            status={connected ? "active" : "inactive"}
            label={connected ? "On" : "Off"}
          />
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        Replies to campaigns sent from Mantle in the last 60 days are still
        picked up from this mailbox every 10 minutes. Nothing in the mailbox is
        changed or marked read. Replies to email sent from Herald are tracked by
        the reply mailbox connected in Herald.
      </p>

      {canManage && (
        <form
          method="post"
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            void connect();
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="reply-host">IMAP server</Label>
            <Input
              id="reply-host"
              name="host"
              value={form.host}
              onChange={(e) => set("host")(e.target.value)}
              placeholder="imap.example.com"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reply-port">Port</Label>
            <Input
              id="reply-port"
              name="port"
              inputMode="numeric"
              value={form.port}
              onChange={(e) => set("port")(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reply-username">Username</Label>
            <Input
              id="reply-username"
              name="username"
              autoComplete="off"
              value={form.username}
              onChange={(e) => set("username")(e.target.value)}
              placeholder="press@example.com"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reply-password">Password</Label>
            <Input
              id="reply-password"
              name="password"
              type="password"
              autoComplete="off"
              value={form.password}
              onChange={(e) => set("password")(e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              variant="outline"
              disabled={!ready || connectMutation.isPending}
            >
              {connectMutation.isPending
                ? "Connecting..."
                : connected
                  ? "Replace mailbox"
                  : "Connect mailbox"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
