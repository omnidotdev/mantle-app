import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { partnerDisplayName } from "@/features/partners/partner";
import {
  usePartnerCodeRequestsQuery,
  useReviewPartnerCodeRequestMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { ReactNode } from "react";
import type { PartnerCodeRequestsQuery } from "@/generated/graphql";

type CodeRequest = NonNullable<
  NonNullable<PartnerCodeRequestsQuery["partnerCodeRequests"]>["nodes"][number]
>;

const nameOf = (request: CodeRequest) =>
  (request.partner && partnerDisplayName(request.partner)) || "Partner";

/**
 * Codes partners asked for on their dashboard, waiting for an owner or admin.
 * Approving adds the code beside the one they have, which keeps earning.
 * Shows nothing when none wait
 */
const CodeRequests = ({
  organizationId,
  partnerId,
  canManage,
  partnerLink,
}: {
  organizationId: string;
  /** Only this partner's request, on their own page */
  partnerId?: string;
  canManage: boolean;
  partnerLink?: (partnerId: string, name: string) => ReactNode;
}) => {
  const queryClient = useQueryClient();
  const { data } = usePartnerCodeRequestsQuery({ organizationId });
  const review = useReviewPartnerCodeRequestMutation();
  const [asking, setAsking] = useState<{
    request: CodeRequest;
    approve: boolean;
  } | null>(null);

  const waiting = (data?.partnerCodeRequests?.nodes ?? []).flatMap((node) =>
    node && (!partnerId || node.partnerId === partnerId) ? [node] : [],
  );

  const handleReview = async () => {
    if (!asking) return;
    const { request, approve } = asking;
    try {
      const result = await review.mutateAsync({
        input: { requestId: request.rowId, approve },
      });
      toast.success(
        !approve
          ? `${request.code} declined`
          : result.reviewPartnerCodeRequest?.pending
            ? `${request.code} added. Create it in your shop, then mark it live`
            : `${request.code} added and live`,
      );
      setAsking(null);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not review the request. Try again."),
      );
    } finally {
      await Promise.all(
        ["PartnerCodeRequests", "PartnerCodeAlerts", "Partner", "Partners"].map(
          (key) => queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      );
    }
  };

  if (!waiting.length && !asking) return null;

  const name = asking ? nameOf(asking.request) : "";
  const code = asking?.request.code ?? "";

  return (
    <SectionCard title="Code Requests">
      <ul className="divide-y divide-border">
        {waiting.map((request) => (
          <li
            key={request.rowId}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
          >
            <p className="min-w-0 flex-1 text-sm">
              {partnerLink
                ? partnerLink(request.partnerId, nameOf(request))
                : nameOf(request)}{" "}
              asked for{" "}
              <span className="font-mono font-semibold">{request.code}</span>
            </p>
            {canManage ? (
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAsking({ request, approve: false })}
                >
                  Decline
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAsking({ request, approve: true })}
                >
                  Approve
                </Button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                An owner or admin reviews it
              </p>
            )}
          </li>
        ))}
      </ul>

      <ConfirmDialog
        open={!!asking}
        onOpenChange={(open) => {
          if (!open) setAsking(null);
        }}
        title={asking?.approve ? `Give ${name} ${code}?` : `Decline ${code}?`}
        description={
          asking?.approve
            ? "Their current code keeps working and earning beside it, so links they already posted still count. Mantle does not email them; their dashboard shows it once it is live."
            : `${name} keeps their current code, and their dashboard says the request was declined. Mantle does not email them.`
        }
        confirmLabel={asking?.approve ? "Approve" : "Decline"}
        variant={asking?.approve ? "default" : "danger"}
        closeOnConfirm={false}
        loading={review.isPending}
        loadingLabel="Saving"
        onConfirm={handleReview}
      />
    </SectionCard>
  );
};

export default CodeRequests;
