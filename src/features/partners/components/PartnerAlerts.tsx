import { useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  MailWarningIcon,
  TicketPlusIcon,
  TicketXIcon,
  UploadIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { Button, buttonVariants } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import HeraldLink from "@/features/herald/components/HeraldLink";
import {
  CHANNEL_COPY,
  TURN_OFF_REASON_LABELS,
  alertChannel,
  alertChannels,
  importReminder,
  lateUseSummary,
  senderProblem,
} from "@/features/partners/alerts";
import Notice from "@/features/partners/components/Notice";
import {
  dispatchResultMessage,
  markLiveCopy,
} from "@/features/partners/dispatch";
import { partnerEmail } from "@/features/partners/onboarding";
import { partnerDisplayName } from "@/features/partners/partner";
import {
  useConfirmEtsyCouponMutation,
  useEmailSendingQuery,
  usePartnerCodeAlertsQuery,
  usePartnerImportStatusQuery,
  usePartnerQuery,
  useUpdateReferralCodeMutation,
  useWorkspaceProfileQuery,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ReactNode } from "react";
import type { SenderProblem } from "@/features/partners/alerts";

const SENDER_COPY: Record<SenderProblem, ReactNode> = {
  not_connected: (
    <>
      Connect <HeraldLink /> in Settings. Until then the monthly digest and
      partner payment statements are not sent.
    </>
  ),
  no_email: (
    <>
      Add the workspace email in Settings, on a domain verified in{" "}
      <HeraldLink page="domains" />. Until then the monthly digest and partner
      payment statements are not sent.
    </>
  ),
  unverified_domain: (
    <>
      The workspace email in Settings is not on a domain verified in{" "}
      <HeraldLink page="domains" />, so the monthly digest and partner payment
      statements are not sent. Verify its domain there, or use an address on a
      verified one.
    </>
  ),
};

/**
 * A code the owner confirms by hand: created in Etsy (or Halo), or turned
 * off there
 */
interface CouponToConfirm {
  referralCodeId: string;
  code: string;
  channel?: string | null;
  partnerId: string;
  partnerName: string;
}

/** Where a code is created and turned off, with Halo linked */
const Place = ({ channel }: { channel?: string | null }) =>
  alertChannel(channel) === "halo" ? <ProductLink product="halo" /> : "Etsy";

/**
 * What needs the owner on the Partners overview: Etsy coupon orders not
 * imported yet, codes to create and turn off in Etsy or Halo (neither lets
 * Mantle do it, so the owner confirms each; a referral link's code is never
 * listed, since switching it off in Mantle is all it takes), codes used
 * after they stopped earning, and, for owners and admins, partner emails
 * that cannot go out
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
  const confirmCoupon = useConfirmEtsyCouponMutation();
  const [confirming, setConfirming] = useState<CouponToConfirm | null>(null);
  const [markingLive, setMarkingLive] = useState<CouponToConfirm | null>(null);
  const [busy, setBusy] = useState(false);

  const reminder = importData
    ? importReminder(importData.partnerImportStatus)
    : null;
  const toCreate = alertsData?.partnerCodeAlerts.couponsToCreate ?? [];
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

  const refreshCodes = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["PartnerCodeAlerts"] }),
      queryClient.invalidateQueries({ queryKey: ["Partner"] }),
      queryClient.invalidateQueries({ queryKey: ["Partners"] }),
    ]);

  // Whether the partner's dispatch waits on this code, and who it goes to
  const { data: markingData, isLoading: markingLoading } = usePartnerQuery(
    { rowId: markingLive?.partnerId ?? "" },
    { enabled: !!markingLive },
  );
  const markingPartner = markingData?.partner ?? null;
  const markingEmail = markingPartner ? partnerEmail(markingPartner) : null;
  const heldFor =
    markingPartner?.dispatchHeldOn && markingEmail
      ? { name: partnerDisplayName(markingPartner), email: markingEmail }
      : null;
  const markLive = markingLive
    ? markLiveCopy(markingLive.code, heldFor, alertChannel(markingLive.channel))
    : null;
  const confirmingCopy = CHANNEL_COPY[alertChannel(confirming?.channel)];
  const createChannels = alertChannels(toCreate);
  const turnOffChannels = alertChannels(coupons);
  const lateChannels = alertChannels(lateUses);
  const allCodes = alertChannels([...toCreate, ...coupons, ...lateUses]);

  const handleMarkedLive = async (send: boolean) => {
    if (!markingLive) return;
    setBusy(true);
    try {
      const result = await confirmCoupon.mutateAsync({
        input: { referralCodeId: markingLive.referralCodeId, dispatch: send },
      });
      const sent = result.confirmEtsyCoupon?.dispatch;
      toast.success(
        sent && heldFor
          ? `${markingLive.code} marked live. ${dispatchResultMessage(sent, heldFor.email)}`
          : `${markingLive.code} marked live in ${CHANNEL_COPY[alertChannel(markingLive.channel)].place}`,
      );
      setMarkingLive(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not mark the code live. Try again."),
      );
    } finally {
      await refreshCodes();
      setBusy(false);
    }
  };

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
      toast.success(`${confirming.code} marked off in ${confirmingCopy.place}`);
      setConfirming(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not mark the coupon off. Try again."),
      );
    } finally {
      await refreshCodes();
      setBusy(false);
    }
  };

  if (
    !reminder &&
    !sender &&
    !toCreate.length &&
    !coupons.length &&
    !lateUses.length
  )
    return null;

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

      {(toCreate.length > 0 || coupons.length > 0 || lateUses.length > 0) && (
        <SectionCard
          title={allCodes === "etsy" ? "Etsy coupons" : "Discount codes"}
        >
          <div className="space-y-5">
            {toCreate.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm">
                  {createChannels === "mixed" ? (
                    <>
                      These codes are new. Create each one where it is used, a
                      coupon in Etsy or a discount code in{" "}
                      <ProductLink product="halo" /> (neither lets Mantle do
                      it), then mark it live here.
                    </>
                  ) : createChannels === "halo" ? (
                    <>
                      These codes are new. Create each discount code in{" "}
                      <ProductLink product="halo" />, then mark it live here.
                    </>
                  ) : (
                    "These codes are new. Create each coupon in Etsy (Etsy does not let Mantle do it), then mark it live here."
                  )}{" "}
                  Each partner's page has the steps.
                </p>
                <ul className="divide-y divide-border">
                  {toCreate.map((coupon) => (
                    <li
                      key={coupon.referralCodeId}
                      className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
                    >
                      <TicketPlusIcon className="size-4 shrink-0 text-info" />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-sm">
                          Create code{" "}
                          <span className="font-mono font-semibold">
                            {coupon.code}
                          </span>{" "}
                          in <Place channel={coupon.channel} />
                        </p>
                        <p className="text-xs text-muted-foreground">
                          For{" "}
                          {partnerLink(coupon.partnerId, coupon.partnerName)}
                        </p>
                      </div>
                      {canManage ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setMarkingLive(coupon)}
                        >
                          Mark live
                        </Button>
                      ) : (
                        <p className="text-xs text-muted-foreground">
                          An owner or admin marks it live
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {coupons.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm">
                  {turnOffChannels === "mixed" ? (
                    <>
                      These codes stopped earning. Turn each one off where it is
                      used, the coupon in Etsy or the discount code in{" "}
                      <ProductLink product="halo" /> (neither lets Mantle do
                      it), then mark it here.
                    </>
                  ) : turnOffChannels === "halo" ? (
                    <>
                      These codes stopped earning. Turn each discount code off
                      in <ProductLink product="halo" />, then mark it here.
                    </>
                  ) : (
                    "These codes stopped earning. Turn each coupon off in Etsy (Etsy does not let Mantle do it), then mark it here."
                  )}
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
                        Turned off in{" "}
                        {CHANNEL_COPY[alertChannel(coupon.channel)].place}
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
                  are not credited;{" "}
                  {lateChannels === "mixed" ? (
                    <>
                      turn each off in Etsy or <ProductLink product="halo" /> so
                      buyers stop using it.
                    </>
                  ) : lateChannels === "halo" ? (
                    <>
                      turn the discount code off in{" "}
                      <ProductLink product="halo" /> so buyers stop using it.
                    </>
                  ) : (
                    "turn the coupon off in Etsy so buyers stop using it."
                  )}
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
        title={`Is the ${confirming?.code ?? ""} ${confirmingCopy.noun} off in ${confirmingCopy.place}?`}
        description={`Mantle stops listing it once you confirm. If orders use ${confirming?.code ?? "the code"} again, it shows here again.`}
        confirmLabel={`Turned off in ${confirmingCopy.place}`}
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Saving"
        onConfirm={handleTurnedOff}
      />

      <ConfirmDialog
        open={!!markingLive}
        onOpenChange={(open) => {
          if (!open) setMarkingLive(null);
        }}
        title={markLive?.title ?? ""}
        description={markLive?.description ?? ""}
        confirmLabel={markLive?.confirmLabel ?? "Mark live"}
        variant="default"
        closeOnConfirm={false}
        loading={busy}
        loadingLabel="Saving"
        confirmDisabled={markingLoading}
        onConfirm={() => handleMarkedLive(!!heldFor)}
        secondaryAction={
          markLive?.markOnlyLabel
            ? {
                label: markLive.markOnlyLabel,
                onClick: () => handleMarkedLive(false),
              }
            : undefined
        }
        className={heldFor ? "max-w-lg" : undefined}
      />
    </div>
  );
};

export default PartnerAlerts;
