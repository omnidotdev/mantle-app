import { Input } from "@omnidotdev/thornberry/input";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchLabel,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { CopyIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import EmptyValue from "@/components/core/EmptyValue";
import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import StatusBadge from "@/components/core/StatusBadge";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  etsyCouponLink,
  haloStoreLink,
  normalizeCode,
  referralLink,
} from "@/features/partners/links";

import type { FormEvent } from "react";

interface Code {
  rowId: string;
  code: string;
  active: boolean;
  etsyCouponOffAt: string | null;
  /**
   * Made by Mantle for an Etsy or Halo program; its Etsy coupon (or Halo
   * discount code) is not live yet
   */
  etsyCouponPending: boolean;
  /** Where the code lives: etsy, halo, or link (a referral link's code) */
  channel?: string | null;
}

interface PartnerCodesProps {
  codes: Code[];
  etsyShop: string | null | undefined;
  /** The program's Halo storefront, for a Halo program's links */
  haloStoreUrl?: string | null;
  /** The program's site, for a referral link program's links */
  linkSite?: string | null;
  /** Codes already used in the workspace */
  takenCodes: ReadonlySet<string>;
  /** Codes orders used: kept to credit them, so never deleted */
  usedCodeIds: ReadonlySet<string>;
  onAdd: (code: string) => Promise<void>;
  onToggle: (code: Code, active: boolean) => Promise<void>;
  onDelete: (code: Code) => Promise<void>;
}

const copy = async (text: string, what: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  } catch {
    toast.error(`Could not copy the ${what.toLowerCase()}`);
  }
};

/**
 * A partner's codes, each with its Etsy, Halo or referral link, to copy or
 * switch off. A referral link's code lives in Mantle alone, so switching it
 * off is all it takes. A code no order used yet can be deleted; a used one
 * stays to credit its orders
 */
const PartnerCodes = ({
  codes,
  etsyShop,
  haloStoreUrl,
  linkSite,
  takenCodes,
  usedCodeIds,
  onAdd,
  onToggle,
  onDelete,
}: PartnerCodesProps) => {
  const [newCode, setNewCode] = useState("");
  const [adding, setAdding] = useState(false);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Code | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const typed = newCode ? normalizeCode(newCode) : null;
  const problem =
    typed?.error ??
    (typed && takenCodes.has(typed.code)
      ? `The code ${typed.code} is already in use`
      : null);

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!typed || problem || adding) {
      if (problem) toast.error(problem);
      return;
    }
    setAdding(true);
    try {
      await onAdd(typed.code);
      setNewCode("");
    } finally {
      setAdding(false);
    }
  };

  return (
    <SectionCard title="Their code and link">
      <div className="space-y-4">
        {codes.length === 0 ? (
          <EmptyValue>No code yet. Add one below.</EmptyValue>
        ) : (
          <ul className="divide-y divide-border">
            {codes.map((code) => {
              const halo = code.channel === "halo";
              const referral = code.channel === "link";
              const link = referral
                ? referralLink(linkSite, "/", code.code)
                : halo
                  ? haloStoreLink(haloStoreUrl, code.code)
                  : etsyCouponLink(etsyShop, code.code);

              return (
                <li
                  key={code.rowId}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-mono text-sm font-semibold">
                        {code.code}
                      </p>
                      {code.etsyCouponPending && (
                        <StatusBadge
                          status="pending"
                          label={halo ? "Create in Halo" : "Create in Etsy"}
                          tone="warning"
                        />
                      )}
                    </div>
                    {code.etsyCouponPending && (
                      <p className="text-xs text-muted-foreground">
                        {halo ? (
                          <>
                            Create this discount code in{" "}
                            <ProductLink product="halo" />, then mark it live on
                            the Partners page
                          </>
                        ) : (
                          "Create this coupon in Etsy, then mark it live on the Partners page"
                        )}
                      </p>
                    )}
                    {link ? (
                      <p className="truncate text-xs text-muted-foreground">
                        {link}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        {referral
                          ? "Add the link site in the program settings to get a link"
                          : halo
                            ? "Add the storefront in the program settings to get a link"
                            : "Add the Etsy shop in the program settings to get a link"}
                      </p>
                    )}
                    {!code.active && (
                      <p className="text-xs text-muted-foreground">
                        {referral ? (
                          "Off: sign-ups through its link no longer earn"
                        ) : halo ? (
                          code.etsyCouponOffAt ? (
                            "Discount code marked off"
                          ) : (
                            <>
                              Turn its discount code off in{" "}
                              <ProductLink product="halo" />, then mark it on
                              the Partners page
                            </>
                          )
                        ) : code.etsyCouponOffAt ? (
                          "Etsy coupon marked off"
                        ) : (
                          "Turn its Etsy coupon off, then mark it on the Partners page"
                        )}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copy(code.code, "Code")}
                    >
                      <CopyIcon />
                      Code
                    </Button>
                    {link && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => copy(link, "Link")}
                      >
                        <CopyIcon />
                        Link
                      </Button>
                    )}
                    <SwitchRoot
                      ids={{ hiddenInput: `code-active-${code.rowId}` }}
                      checked={code.active}
                      disabled={pendingId === code.rowId}
                      onCheckedChange={async (details) => {
                        setPendingId(code.rowId);
                        try {
                          await onToggle(code, details.checked);
                        } finally {
                          setPendingId(null);
                        }
                      }}
                      className="flex items-center gap-2"
                    >
                      <SwitchControl>
                        <SwitchThumb />
                      </SwitchControl>
                      <SwitchLabel className="text-xs text-muted-foreground">
                        {code.active ? "Earning" : "Off"}
                      </SwitchLabel>
                      <SwitchHiddenInput />
                    </SwitchRoot>
                    {!usedCodeIds.has(code.rowId) && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete code ${code.code}`}
                        onClick={() => setDeleting(code)}
                      >
                        <Trash2Icon />
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <form
          method="post"
          onSubmit={handleAdd}
          className="flex flex-wrap items-start gap-2"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <Input
              aria-label="New code"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value.toUpperCase())}
              placeholder="Add a code"
              autoComplete="off"
              aria-invalid={!!problem || undefined}
              className="font-mono uppercase"
            />
            {problem && <p className="text-xs text-destructive">{problem}</p>}
          </div>
          <Button type="submit" variant="outline" disabled={adding}>
            <PlusIcon />
            {adding ? "Adding" : "Add code"}
          </Button>
        </form>
        <p className="text-xs text-muted-foreground">
          A code cannot be renamed. To change it, add a new one. The old code
          keeps earning until you switch it off, so links already posted still
          count. A code orders used stays with this partner for good, so it can
          be switched off but not deleted or given to someone else.
        </p>
      </div>

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        title={`Delete code "${deleting?.code ?? ""}"?`}
        description="No order used this code yet. Deleting it frees the code for another partner. This cannot be undone."
        confirmLabel="Delete code"
        closeOnConfirm={false}
        loading={deleteBusy}
        loadingLabel="Deleting"
        onConfirm={async () => {
          if (!deleting) return;
          setDeleteBusy(true);
          try {
            await onDelete(deleting);
          } finally {
            setDeleteBusy(false);
            setDeleting(null);
          }
        }}
      />
    </SectionCard>
  );
};

export default PartnerCodes;
