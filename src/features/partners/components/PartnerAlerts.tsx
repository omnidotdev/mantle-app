import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { MailWarningIcon, TicketXIcon, UploadIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  TURN_OFF_REASON_LABELS,
  importReminder,
  lateUseSummary,
  senderProblem,
} from "@/features/partners/alerts";
import Notice from "@/features/partners/components/Notice";
import {
  useEmailSendingQuery,
  usePartnerCodeAlertsQuery,
  usePartnerImportStatusQuery,
  useUpdateReferralCodeMutation,
  useWorkspaceProfileQuery,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { SenderProblem } from "@/features/partners/alerts";

const SENDER_COPY: Record<SenderProblem, string> = {
  not_connected:
    "Connect Herald in Settings. Until then the monthly digest and partner payment statements are not sent.",
  no_email:
    "Add the workspace email in Settings, on a domain verified in Herald. Until then the monthly digest and partner payment statements are not sent.",
  unverified_domain:
    "The workspace email in Settings is not on a domain verified in Herald, so the monthly digest and partner payment statements are not sent. Verify its domain in Herald, or use an address on a verified one.",
};

interface CouponToTurnOff {
  referralCodeId: string;
  code: string;
  partnerName: string;
}

/**
 * What needs the owner on the Partners overview: Etsy coupon orders not
 * imported yet, Etsy coupons to turn off (Etsy has no coupon API, so the
 * owner confirms each), codes used after they stopped earning, and, for
 * owners and admins, partner emails that cannot go out
 */
const PartnerAlerts = ({
  organizationId,
  workspaceSlug,
  canManage,
}: {
  organizationId: string;
  workspaceSlug: string;
  canManage: boolean;
}) => {
  const queryClient = useQueryClient();
  const variables = { organizationId };

  const { data: importData } = usePartnerImportStatusQuery(variables);
  const { data: alertsData } = usePartnerCodeAlertsQuery(variables);
  const { data: sendingData } = useEmailSendingQuery(variables, {
    enabled: canManage,
  });
  const { data: profileData } = useWorkspaceProfileQuery(variables, {
    enabled: canManage,
    staleTime: 60_000,
  });

  const updateCode = useUpdateReferralCodeMutation();
  const [confirming, setConfirming] = useState<CouponToTurnOff | null>(null);
  const [busy, setBusy] = useState(false);

  const reminder = importData
    ? importReminder(importData.partnerImportStatus)
    : null;
  const coupons = alertsData?.partnerCodeAlerts.couponsToTurnOff ?? [];
  const lateUses = alertsData?.partnerCodeAlerts.codesUsedAfterEnd ?? [];
  const sender =
    canManage && sendingData && profileData
      ? senderProblem({
          email: profileData.organizationSettings?.nodes[0]?.email,
          connected: sendingData.emailSending.connected,
          domains: sendingData.emailSending.domains,
        })
      : null;

  const partnerLink = (partnerId: string, name: string) => (
    <Link
      to="/@{$workspaceSlug}/partners/$partnerId"
      params={{ workspaceSlug, partnerId }}
      className="underline-offset-2 hover:underline"
    >
      {name || "Partner"}
    </Link>
  );

  const handleTurnedOff = async () => {
    if (!confirming) return;
    setBusy(true);
    try {
      await updateCode.mutateAsync({
        input: {
          rowId: confirming.referralCodeId,
          patch: { etsyCouponOffAt: new Date() },
        },
      });
      toast.success(`${confirming.code} marked off in Etsy`);
      setConfirming(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not mark the coupon off. Try again."),
      );
    } finally {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["PartnerCodeAlerts"] }),
        queryClient.invalidateQueries({ queryKey: ["Partner"] }),
        queryClient.invalidateQueries({ queryKey: ["Partners"] }),
      ]);
      setBusy(false);
    }
  };

  if (!reminder && !sender && !coupons.length && !lateUses.length) return null;

  return (
    <div className="mb-6 space-y-3">
      {reminder && (
        <Notice
          icon={UploadIcon}
          tone="info"
          title={reminder.title}
          action={
            <Link
              to="/@{$workspaceSlug}/partners/import"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Import orders
            </Link>
          }
        >
          {reminder.detail}
        </Notice>
      )}

      {sender && (
        <Notice
          icon={MailWarningIcon}
          title="Partner emails are not going out"
          action={
            <Link
              to="/@{$workspaceSlug}/settings"
              params={{ workspaceSlug }}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Settings
            </Link>
          }
        >
          {SENDER_COPY[sender]}
        </Notice>
      )}

      {(coupons.length > 0 || lateUses.length > 0) && (
        <SectionCard title="Etsy coupons">
          <div className="space-y-5">
            {coupons.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm">
                  These codes stopped earning. Turn each coupon off in Etsy
                  (Etsy does not let Mantle do it), then mark it here.
                </p>
                <ul className="divide-y divide-border">
                  {coupons.map((coupon) => (
                    <li
                      key={coupon.referralCodeId}
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
                    >
                      <TicketXIcon className="size-4 shrink-0 text-warning" />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="font-mono text-sm font-semibold">
                          {coupon.code}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {partnerLink(coupon.partnerId, coupon.partnerName)}
                          {" · "}
                          {TURN_OFF_REASON_LABELS[coupon.reason] ??
                            "Stopped earning"}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setConfirming(coupon)}
                      >
                        Turned off in Etsy
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lateUses.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm">
                  Orders still used these codes after they stopped earning. They
                  are not credited; turn the coupon off in Etsy so buyers stop
                  using it.
                </p>
                <ul className="divide-y divide-border">
                  {lateUses.map((use) => (
                    <li
                      key={use.referralCodeId}
                      className="space-y-0.5 py-3 first:pt-0 last:pb-0"
                    >
                      <p className="font-mono text-sm font-semibold">
                        {use.code}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {partnerLink(use.partnerId, use.partnerName)}
                        {" · "}
                        {lateUseSummary(use)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </SectionCard>
      )}

      <ConfirmDialog
        open={!!confirming}
        onOpenChange={(open) => {
          if (!open) setConfirming(null);
        }}
        title={`Is the ${confirming?.code ?? ""} coupon off in Etsy?`}
        description={`Mantle stops listing it once you confirm. If orders use ${confirming?.code ?? "the code"} again, it shows here again.`}
        confirmLabel="Turned off in Etsy"
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Saving"
        onConfirm={handleTurnedOff}
      />
    </div>
  );
};

export default PartnerAlerts;
