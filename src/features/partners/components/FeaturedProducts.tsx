import {
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Input } from "@omnidotdev/thornberry/input";
import { OptionsSelect } from "@omnidotdev/thornberry/select";
import { useQueryClient } from "@tanstack/react-query";
import {
  CopyIcon,
  EyeOffIcon,
  KeyRoundIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import EmptyValue from "@/components/core/EmptyValue";
import SectionCard from "@/components/core/SectionCard";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { productsFromQuery } from "@/features/inventory/types/product";
import { formatDate } from "@/features/invoices/types/invoice";
import { AdminOnly } from "@/features/partners/components/Labels";
import Notice from "@/features/partners/components/Notice";
import {
  PICK_KINDS,
  PICK_KIND_LABELS,
  feedPrice,
  isPickKind,
  pickChoices,
  pickLabel,
  sortPicks,
} from "@/features/partners/featured";
import {
  useAllProductsQuery,
  useCreatePartnerProductPickMutation,
  useCreatePartnerSiteKeyMutation,
  useDeletePartnerProductPickMutation,
  usePartnerFeedPreviewQuery,
  usePartnerProductPicksQuery,
  usePartnerSiteKeysQuery,
  useRevokeApiKeyMutation,
} from "@/generated/graphql";
import { partnerErrorMessage } from "@/lib/graphql/errors";

import type { FormEvent } from "react";
import type { PickKind, ProductPick } from "@/features/partners/featured";

/** Cards shown in the preview before "and N more" */
const PREVIEW_LIMIT = 12;

interface FeaturedProductsProps {
  organizationId: string;
  partnerId: string;
  partnerName: string;
  /** Owner or admin: creates and revokes the site key */
  canManage: boolean;
  /** A removed partner's site shows nothing, and gets no new key */
  removed: boolean;
}

interface SiteKey {
  rowId: string;
  prefix: string;
  createdAt: string | null;
  lastUsedAt: string | null;
}

const copy = async (text: string, what: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} copied`);
  } catch {
    toast.error(`Could not copy the ${what.toLowerCase()}`);
  }
};

const day = (iso: string | null) => (iso ? formatDate(iso.slice(0, 10)) : null);

/**
 * The products a partner's own site features, live from the catalog: the
 * rules that pick them, a preview of what the site shows, and the site key
 * the site reads them with
 */
const FeaturedProducts = ({
  organizationId,
  partnerId,
  partnerName,
  canManage,
  removed,
}: FeaturedProductsProps) => {
  const queryClient = useQueryClient();

  const { data: picksData } = usePartnerProductPicksQuery({ partnerId });
  const { data: feedData, isLoading: feedLoading } = usePartnerFeedPreviewQuery(
    { partnerId },
  );
  const { data: keysData } = usePartnerSiteKeysQuery({ partnerId });
  const { data: productsData } = useAllProductsQuery({ organizationId });

  const createPick = useCreatePartnerProductPickMutation();
  const deletePick = useDeletePartnerProductPickMutation();
  const createKey = useCreatePartnerSiteKeyMutation();
  const revokeKey = useRevokeApiKeyMutation();

  const picks = useMemo(
    () =>
      sortPicks(
        (picksData?.partnerProductPicks?.nodes ?? []).flatMap((node) =>
          node ? [node] : [],
        ),
      ),
    [picksData],
  );
  const products = useMemo(
    () => productsFromQuery(productsData),
    [productsData],
  );
  const siteKeys: SiteKey[] = (keysData?.apiKeys?.nodes ?? []).flatMap(
    (node) => (node && !node.revokedAt ? [node] : []),
  );
  const feed = feedData?.partnerFeed ?? null;
  const items = feed?.items ?? [];

  const [kind, setKind] = useState<PickKind>("collection");
  const [value, setValue] = useState("");
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<ProductPick | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);
  const [keyBusy, setKeyBusy] = useState(false);
  const [secret, setSecret] = useState<string | null>(null);
  const [revoking, setRevoking] = useState<SiteKey | null>(null);

  const choices = useMemo(
    () => pickChoices(kind, products, picks),
    [kind, products, picks],
  );

  const refreshPicks = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: usePartnerProductPicksQuery.getKey({ partnerId }),
      }),
      queryClient.invalidateQueries({
        queryKey: usePartnerFeedPreviewQuery.getKey({ partnerId }),
      }),
    ]);

  const refreshKeys = () =>
    queryClient.invalidateQueries({
      queryKey: usePartnerSiteKeysQuery.getKey({ partnerId }),
    });

  const handleAdd = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const chosen = value.trim();
    if (!chosen || adding) return;
    setAdding(true);
    try {
      await createPick.mutateAsync({
        input: {
          partnerProductPick:
            kind === "product"
              ? { organizationId, partnerId, kind, productId: chosen }
              : { organizationId, partnerId, kind, value: chosen },
        },
      });
      setValue("");
    } catch (err) {
      toast.error(partnerErrorMessage(err, "Could not add it. Try again."));
    } finally {
      setAdding(false);
      await refreshPicks();
    }
  };

  const handleRemove = async () => {
    if (!removing) return;
    setRemoveBusy(true);
    try {
      await deletePick.mutateAsync({ input: { rowId: removing.rowId } });
    } catch (err) {
      toast.error(partnerErrorMessage(err, "Could not remove it. Try again."));
    } finally {
      setRemoveBusy(false);
      setRemoving(null);
      await refreshPicks();
    }
  };

  const handleCreateKey = async () => {
    if (keyBusy) return;
    setKeyBusy(true);
    try {
      const result = await createKey.mutateAsync({ input: { partnerId } });
      setSecret(result.createPartnerSiteKey.secret);
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not create the site key. Try again."),
      );
    } finally {
      setKeyBusy(false);
      await refreshKeys();
    }
  };

  const handleRevoke = async () => {
    if (!revoking) return;
    setKeyBusy(true);
    try {
      await revokeKey.mutateAsync({ rowId: revoking.rowId });
      toast.success("Site key revoked");
    } catch (err) {
      toast.error(
        partnerErrorMessage(err, "Could not revoke the site key. Try again."),
      );
    } finally {
      setKeyBusy(false);
      setRevoking(null);
      await refreshKeys();
    }
  };

  return (
    <SectionCard title="Featured products">
      <div className="space-y-5">
        <p className="text-sm text-muted-foreground">
          The products {partnerName}'s own site shows, live from your catalog:
          name, photo, price and the Etsy listing with their code. Pick a whole
          collection or category, or single products. New products that match
          join on their own.
        </p>

        {feed && !feed.live && (
          <Notice
            icon={EyeOffIcon}
            title={`Their site shows nothing: ${feed.offReason ?? "the feed is off"}`}
          >
            The picks stay. Their site shows them again once this is resolved.
          </Notice>
        )}

        <div className="space-y-2">
          <h3 className="text-sm font-medium">Picks</h3>
          {picks.length === 0 ? (
            <EmptyValue>Nothing picked yet. Add a rule below.</EmptyValue>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {picks.map((pick) => (
                <li
                  key={pick.rowId}
                  className="flex items-center gap-1 rounded-full border border-border py-1 pr-1 pl-3 text-sm"
                >
                  <span className="text-muted-foreground">
                    {isPickKind(pick.kind) ? PICK_KIND_LABELS[pick.kind] : ""}:
                  </span>
                  <span className="font-medium">{pickLabel(pick)}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove ${pickLabel(pick)}`}
                    onClick={() => setRemoving(pick)}
                  >
                    <XIcon />
                  </Button>
                </li>
              ))}
            </ul>
          )}

          <form
            method="post"
            onSubmit={handleAdd}
            className="flex flex-wrap items-start gap-2"
          >
            <OptionsSelect
              aria-label="Pick by"
              value={kind}
              onValueChange={(next) => {
                if (isPickKind(next)) {
                  setKind(next);
                  setValue("");
                }
              }}
              options={PICK_KINDS.map((k) => ({
                value: k,
                label: PICK_KIND_LABELS[k],
              }))}
              className="w-36"
            />
            <div className="min-w-48 flex-1">
              {kind === "product" ? (
                <OptionsSelect
                  aria-label="Product"
                  value={value}
                  onValueChange={setValue}
                  options={choices}
                  placeholder="Choose a product"
                />
              ) : (
                <>
                  <Input
                    aria-label={PICK_KIND_LABELS[kind]}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder={
                      kind === "collection" ? "e.g. Zodiac" : "e.g. Desk decor"
                    }
                    list={`featured-${kind}-choices`}
                    autoComplete="off"
                    maxLength={80}
                  />
                  <datalist id={`featured-${kind}-choices`}>
                    {choices.map((choice) => (
                      <option key={choice.value} value={choice.value} />
                    ))}
                  </datalist>
                </>
              )}
            </div>
            <Button
              type="submit"
              variant="outline"
              disabled={adding || !value.trim()}
            >
              <PlusIcon />
              {adding ? "Adding" : "Add"}
            </Button>
          </form>
          <p className="text-xs text-muted-foreground">
            Collections are set on each product in Inventory. A product shows
            while it is active and its Etsy listing is live.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-medium">
            {feedLoading
              ? "Their site shows"
              : items.length === 1
                ? "Their site shows 1 product"
                : `Their site shows ${items.length} products`}
          </h3>
          {!feedLoading && items.length === 0 ? (
            <EmptyValue>
              {picks.length === 0
                ? "Nothing yet."
                : "No active product with a live Etsy listing matches these picks."}
            </EmptyValue>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {items.slice(0, PREVIEW_LIMIT).map((item) => (
                <li
                  key={item.etsyUrl}
                  className="overflow-hidden rounded-xl border border-border"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt=""
                      loading="lazy"
                      className="aspect-square w-full bg-muted object-cover"
                    />
                  ) : (
                    <div className="aspect-square w-full bg-muted" />
                  )}
                  <div className="space-y-0.5 p-2">
                    <p className="line-clamp-2 text-xs font-medium">
                      {item.name}
                    </p>
                    {feedPrice(item) && (
                      <p className="text-xs text-muted-foreground">
                        {feedPrice(item)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {items.length > PREVIEW_LIMIT && (
            <p className="text-xs text-muted-foreground">
              And {items.length - PREVIEW_LIMIT} more
            </p>
          )}
        </div>

        <div className="space-y-2 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-medium">Site key</h3>
            {canManage && <AdminOnly />}
          </div>
          <p className="text-sm text-muted-foreground">
            Their site reads these products with this key. It reads nothing else
            in your workspace, and the feed empties when the partnership ends,
            their code is switched off, or the key is revoked.
          </p>
          {siteKeys.length === 0 ? (
            <EmptyValue>No site key yet.</EmptyValue>
          ) : (
            <ul className="divide-y divide-border">
              {siteKeys.map((key) => (
                <li
                  key={key.rowId}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-sm">{key.prefix}...</p>
                    <p className="text-xs text-muted-foreground">
                      Created {day(key.createdAt) ?? "recently"}
                      {key.lastUsedAt
                        ? ` · Last read ${day(key.lastUsedAt)}`
                        : " · Not read yet"}
                    </p>
                  </div>
                  {canManage && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setRevoking(key)}
                    >
                      Revoke
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
          {canManage ? (
            !removed && (
              <Button
                type="button"
                variant="outline"
                onClick={handleCreateKey}
                disabled={keyBusy}
              >
                <KeyRoundIcon />
                {keyBusy ? "Creating" : "Create site key"}
              </Button>
            )
          ) : (
            <p className="text-xs text-muted-foreground">
              An owner or admin creates the site key.
            </p>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!removing}
        onOpenChange={(open) => {
          if (!open) setRemoving(null);
        }}
        title={`Stop featuring "${removing ? pickLabel(removing) : ""}"?`}
        description="Their site stops showing the products this rule picks on its next visit. You can add it again later."
        confirmLabel="Remove"
        closeOnConfirm={false}
        loading={removeBusy}
        loadingLabel="Removing"
        onConfirm={handleRemove}
      />

      <ConfirmDialog
        open={!!revoking}
        onOpenChange={(open) => {
          if (!open) setRevoking(null);
        }}
        title={`Revoke site key ${revoking?.prefix ?? ""}...?`}
        description={`${partnerName}'s site stops showing your products until you send them a new key. This cannot be undone.`}
        confirmLabel="Revoke"
        closeOnConfirm={false}
        loading={keyBusy}
        loadingLabel="Revoking"
        onConfirm={handleRevoke}
      />

      <DialogRoot
        open={!!secret}
        onOpenChange={(details) => {
          if (!details.open) setSecret(null);
        }}
        lazyMount
        unmountOnExit
      >
        <DialogPortal>
          <DialogBackdrop />
          <DialogPositioner>
            <DialogContent className="max-w-md">
              <div className="flex flex-col gap-1.5">
                <DialogTitle>Site key for {partnerName}</DialogTitle>
                <DialogDescription>
                  Copy it now: it is shown only once. Send it to them privately
                  to add to their site.
                </DialogDescription>
              </div>
              <p className="rounded-lg border border-border bg-muted p-3 font-mono text-xs break-all">
                {secret}
              </p>
              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <Button variant="outline" onClick={() => setSecret(null)}>
                  Done
                </Button>
                <Button onClick={() => secret && copy(secret, "Site key")}>
                  <CopyIcon />
                  Copy key
                </Button>
              </div>
            </DialogContent>
          </DialogPositioner>
        </DialogPortal>
      </DialogRoot>
    </SectionCard>
  );
};

export default FeaturedProducts;
