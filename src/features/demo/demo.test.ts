import { describe, expect, it } from "bun:test";

import { createDemoRewrite, isDemoHref } from "./config";
import { demoImportStatus, localDateKey } from "./fixtures";
import { resolveDemoOperation } from "./resolve";

const QUOTES =
  "query AllQuotes($organizationId: String!) { quotes { nodes { rowId } } }";
const INVOICES =
  "query AllInvoices($organizationId: String!) { invoices { nodes { rowId } } }";
const PRODUCTS =
  "query AllProducts($organizationId: String!) { products { nodes { rowId } } }";

type Quote = {
  rowId: string;
  quoteNumber: string;
  status: string;
  convertedInvoiceId: string | null;
};
type Invoice = {
  rowId: string;
  invoiceNumber: string;
  status: string;
  total: string;
  invoiceLineItems: { nodes: unknown[] };
  payments: { nodes: { amount: string }[] };
};
type Product = { rowId: string; sku: string; currentQuantity: number };

const quotes = async () =>
  (await resolveDemoOperation<{ quotes: { nodes: Quote[] } }>(QUOTES)).quotes
    .nodes;
const invoices = async () =>
  (await resolveDemoOperation<{ invoices: { nodes: Invoice[] } }>(INVOICES))
    .invoices.nodes;

describe("isDemoHref", () => {
  it("matches the demo and its pages only", () => {
    expect(isDemoHref("/demo")).toBe(true);
    expect(isDemoHref("/demo/quotes?status=all")).toBe(true);
    expect(isDemoHref("/demo?x=1")).toBe(true);
    expect(isDemoHref("/demonstration")).toBe(false);
    expect(isDemoHref("/@basalt")).toBe(false);
    expect(isDemoHref(undefined)).toBe(false);
  });
});

describe("createDemoRewrite", () => {
  it("maps demo URLs onto the sample workspace and back on the server", () => {
    const rewrite = createDemoRewrite();
    const input = rewrite.input?.({
      url: new URL("https://mantle.test/demo/quotes"),
    });
    expect(String(input)).toBe("https://mantle.test/@basalt/quotes");

    const output = rewrite.output?.({
      url: new URL("https://mantle.test/@basalt/invoices"),
    });
    expect(String(output)).toBe("https://mantle.test/demo/invoices");
  });

  it("leaves a real workspace's URLs alone", () => {
    const rewrite = createDemoRewrite();
    rewrite.input?.({ url: new URL("https://mantle.test/@basalt") });

    expect(
      rewrite.output?.({ url: new URL("https://mantle.test/@basalt/quotes") }),
    ).toBeUndefined();
  });
});

describe("resolveDemoOperation", () => {
  it("converts an accepted quote into a draft invoice", async () => {
    const quote = (await quotes()).find((q) => q.quoteNumber === "Q-0024");
    if (!quote) throw new Error("missing sample quote");

    const result = await resolveDemoOperation<{
      convertQuoteToInvoice: { invoiceId: string; invoiceNumber: string };
    }>(
      "mutation ConvertQuoteToInvoice($input: ConvertQuoteToInvoiceInput!) { x }",
      { input: { quoteId: quote.rowId } },
    );

    expect(result.convertQuoteToInvoice.invoiceNumber).toBe("INV-0049");

    const invoice = (await invoices()).find(
      (i) => i.rowId === result.convertQuoteToInvoice.invoiceId,
    );
    expect(invoice?.status).toBe("draft");
    expect(invoice?.total).toBe("8680.00");
    expect(invoice?.invoiceLineItems.nodes).toHaveLength(3);

    const converted = (await quotes()).find((q) => q.rowId === quote.rowId);
    expect(converted?.status).toBe("converted");
    expect(converted?.convertedInvoiceId).toBe(invoice?.rowId ?? "");
  });

  it("records a payment against an invoice", async () => {
    const invoice = (await invoices()).find(
      (i) => i.invoiceNumber === "INV-0042",
    );
    if (!invoice) throw new Error("missing sample invoice");

    await resolveDemoOperation(
      "mutation CreatePayment($input: CreatePaymentInput!) { x }",
      {
        input: {
          payment: {
            invoiceId: invoice.rowId,
            amount: "3450.00",
            paidAt: new Date("2026-11-24T00:00:00.000Z"),
          },
        },
      },
    );

    const updated = (await invoices()).find((i) => i.rowId === invoice.rowId);
    expect(updated?.payments.nodes.map((p) => p.amount)).toEqual(["3450.00"]);
  });

  it("applies a stock adjustment to the product", async () => {
    const products = async () =>
      (await resolveDemoOperation<{ products: { nodes: Product[] } }>(PRODUCTS))
        .products.nodes;
    const tote = (await products()).find((p) => p.sku === "TOTE-NAT");
    if (!tote) throw new Error("missing sample product");

    await resolveDemoOperation(
      "mutation CreateInventoryAdjustment($input: CreateInventoryAdjustmentInput!) { x }",
      {
        input: {
          inventoryAdjustment: {
            productId: tote.rowId,
            quantityChange: 20,
            reason: "Restock",
          },
        },
      },
    );

    const restocked = (await products()).find((p) => p.rowId === tote.rowId);
    expect(restocked?.currentQuantity).toBe(tote.currentQuantity + 20);
  });

  it("marks a campaign reply by hand", async () => {
    type Recipient = { rowId: string; repliedAt: string | null };
    const recipients = async () =>
      (
        await resolveDemoOperation<{
          emailCampaigns: {
            nodes: { emailRecipientsByCampaignId: { nodes: Recipient[] } }[];
          };
        }>("query EmailCampaigns($organizationId: String!) { x }")
      ).emailCampaigns.nodes.flatMap(
        (c) => c.emailRecipientsByCampaignId.nodes,
      );
    const quiet = (await recipients()).find((r) => !r.repliedAt);
    if (!quiet) throw new Error("missing a recipient without a reply");

    const repliedAt = "2026-11-20T00:00:00.000Z";
    await resolveDemoOperation(
      "mutation UpdateEmailRecipient($input: X!) { x }",
      {
        input: { rowId: quiet.rowId, patch: { repliedAt } },
      },
    );

    const after = (await recipients()).find((r) => r.rowId === quiet.rowId);
    expect(after?.repliedAt).toBe(repliedAt);
  });

  it("refuses campaign sends, which moved to Herald", async () => {
    await expect(
      resolveDemoOperation("mutation SendEmailCampaign($input: X!) { x }"),
    ).rejects.toThrow("not available in the demo");
  });

  it("refuses operations the demo does not support", async () => {
    await expect(
      resolveDemoOperation("mutation ApplyInvoiceCredit { x }"),
    ).rejects.toThrow("not available in the demo");
  });
  // The demo has no Settings page, so its sample workspace starts with
  // Partners on
  it("starts with Partners on and keeps the module switch working", async () => {
    type Module = { id: string; enabled: boolean; mode: string };
    const modules = async () =>
      (
        await resolveDemoOperation<{ workspaceModules: Module[] }>(
          "query WorkspaceModules($organizationId: String!) { x }",
          { organizationId: "demo" },
        )
      ).workspaceModules;
    const partners = async () =>
      (await modules()).find((m) => m.id === "partners");
    const setPartners = (enabled: boolean) =>
      resolveDemoOperation<{
        setWorkspaceModule: { module: Module };
      }>(
        "mutation SetWorkspaceModule($input: SetWorkspaceModuleInput!) { x }",
        {
          input: { organizationId: "demo", moduleId: "partners", enabled },
        },
      );

    expect((await modules()).filter((m) => m.mode === "core")).toHaveLength(5);
    expect((await partners())?.enabled).toBe(true);

    expect((await setPartners(false)).setWorkspaceModule.module.enabled).toBe(
      false,
    );
    expect((await partners())?.enabled).toBe(false);

    await setPartners(true);
    expect((await partners())?.enabled).toBe(true);
  });

  it("has a partner program with its partners and their balances", async () => {
    type Statement = {
      partnerName: string;
      owed: string;
      payNow: boolean;
      pendingCount: number;
      reviewCount: number;
      currentRate: string;
    };
    const { partnerPrograms } = await resolveDemoOperation<{
      partnerPrograms: { nodes: { rowId: string; etsyShop: string }[] };
    }>("query PartnerPrograms($organizationId: String!) { x }");
    const program = partnerPrograms.nodes[0];
    if (!program) throw new Error("missing sample program");

    const { partnerStatements } = await resolveDemoOperation<{
      partnerStatements: Statement[];
    }>("query PartnerStatements($organizationId: String!) { x }", {
      programId: program.rowId,
    });
    const byName = new Map(partnerStatements.map((s) => [s.partnerName, s]));

    expect(byName.get("Nora Quill")).toMatchObject({
      owed: "31.05",
      payNow: true,
      currentRate: "0.1500",
    });
    expect(byName.get("Felix Marsh")).toMatchObject({
      owed: "0.00",
      payNow: false,
      pendingCount: 2,
      reviewCount: 1,
    });
  });

  it("keeps a partner's contact and refuses a code already in use", async () => {
    type Partner = {
      rowId: string;
      personId: string;
      referralCodes: { nodes: { code: string }[] };
    };
    const { partners } = await resolveDemoOperation<{
      partners: { nodes: Partner[] };
    }>("query Partners($organizationId: String!) { x }");
    const nora = partners.nodes.find((p) =>
      p.referralCodes.nodes.some((c) => c.code === "NORA"),
    );
    if (!nora) throw new Error("missing sample partner");

    await expect(
      resolveDemoOperation("mutation DeletePerson($input: X!) { x }", {
        input: { rowId: nora.personId },
      }),
    ).rejects.toThrow("partner");

    await expect(
      resolveDemoOperation("mutation CreateReferralCode($input: X!) { x }", {
        input: { referralCode: { partnerId: nora.rowId, code: "NORA" } },
      }),
    ).rejects.toThrow("already has NORA");
  });
  it("previews an Etsy import, then imports it once", async () => {
    type Result = {
      newConversions: number;
      unchangedConversions: number;
      unmatchedCodes: { code: string; orders: number }[];
      review: { externalOrderId: string; reason: string }[];
      perPartner: {
        partnerName: string;
        newBase: string;
        newCommission: string;
      }[];
    };
    const { partnerPrograms } = await resolveDemoOperation<{
      partnerPrograms: { nodes: { rowId: string }[] };
    }>("query PartnerPrograms($organizationId: String!) { x }");
    const programId = partnerPrograms.nodes[0]?.rowId;
    // Recent, so these sales are still inside their hold whenever this runs
    const [year, month, day] = localDateKey().split("-");
    const soldOn = `${month}/${day}/${year?.slice(2)}`;
    const csv = [
      "Sale Date,Order ID,Buyer User ID,Coupon Code,Order Value,Discount Amount,Order Total,Adjusted Order Total,Currency",
      `${soldOn},4000000001,,NORA,50.00,5.00,48.00,,USD`,
      `${soldOn},4000000002,,SUMMER10,30.00,3.00,30.00,,USD`,
      `${soldOn},4000000003,,felix,40.00,4.00,39.00,20.00,USD`,
      "11/12/26,3542318806,,NORA,70.00,7.00,66.00,,USD",
    ].join("\n");
    const run = (dryRun: boolean) =>
      resolveDemoOperation<{ importEtsyPartnerOrders: Result }>(
        "mutation ImportEtsyPartnerOrders($input: X!) { x }",
        { input: { organizationId: "demo", programId, files: [csv], dryRun } },
      );
    const reviewIds = async () =>
      (
        await resolveDemoOperation<{
          conversions: { nodes: { externalOrderId: string }[] };
        }>("query ReviewConversions($organizationId: String!) { x }")
      ).conversions.nodes.map((c) => c.externalOrderId);

    const preview = (await run(true)).importEtsyPartnerOrders;
    expect(preview).toMatchObject({
      newConversions: 2,
      unchangedConversions: 1,
      unmatchedCodes: [{ code: "SUMMER10", orders: 1 }],
      review: [{ externalOrderId: "4000000003", reason: "adjusted" }],
    });
    expect(preview.perPartner).toContainEqual(
      expect.objectContaining({
        partnerName: "Nora Quill",
        newBase: "45.00",
        newCommission: "6.75",
      }),
    );
    expect(await reviewIds()).not.toContain("4000000003");

    await run(false);
    expect(await reviewIds()).toContain("4000000003");
    expect((await run(true)).importEtsyPartnerOrders.newConversions).toBe(0);
  });

  it("refuses a file that is not an Etsy Orders export", async () => {
    await expect(
      resolveDemoOperation(
        "mutation ImportEtsyPartnerOrders($input: X!) { x }",
        {
          input: {
            programId: (
              await resolveDemoOperation<{
                partnerPrograms: { nodes: { rowId: string }[] };
              }>("query PartnerPrograms($organizationId: String!) { x }")
            ).partnerPrograms.nodes[0]?.rowId,
            files: ["Sale Date,Item Name\n12/01/26,Mug"],
            dryRun: true,
          },
        },
      ),
    ).rejects.toThrow("Download Orders, not Order Items");
  });

  it("counts an order held for review with a corrected base", async () => {
    type Conversion = { rowId: string; externalOrderId: string };
    const { conversions } = await resolveDemoOperation<{
      conversions: { nodes: Conversion[] };
    }>("query ReviewConversions($organizationId: String!) { x }");
    const held = conversions.nodes.find(
      (c) => c.externalOrderId === "4000000003",
    );
    if (!held) throw new Error("missing held order");

    const { resolvePartnerConversion } = await resolveDemoOperation<{
      resolvePartnerConversion: {
        conversion: { state: string; baseAmount: string };
      };
    }>("mutation ResolvePartnerConversion($input: X!) { x }", {
      input: {
        conversionId: held.rowId,
        decision: "COUNT",
        baseAmount: "20.00",
      },
    });

    expect(resolvePartnerConversion.conversion).toMatchObject({
      state: "counted",
      baseAmount: "20.00",
    });
  });

  it("counts a partly refunded sale only on the base left", async () => {
    type Conversion = { rowId: string; externalOrderId: string };
    const { conversions } = await resolveDemoOperation<{
      conversions: { nodes: Conversion[] };
    }>("query ReviewConversions($organizationId: String!) { x }");
    const held = conversions.nodes.find(
      (c) => c.externalOrderId === "4f7c2a91-5d3e-4b8a-9e61-2c0d8b7a3f15",
    );
    if (!held) throw new Error("missing partly refunded order");
    const resolve = (baseAmount?: string) =>
      resolveDemoOperation<{
        resolvePartnerConversion: {
          conversion: { state: string; baseAmount: string };
        };
      }>("mutation ResolvePartnerConversion($input: X!) { x }", {
        input: { conversionId: held.rowId, decision: "COUNT", baseAmount },
      });

    await expect(resolve()).rejects.toThrow("This sale was partly refunded");

    const { resolvePartnerConversion } = await resolve("32.00");
    expect(resolvePartnerConversion.conversion).toMatchObject({
      state: "counted",
      baseAmount: "32.00",
    });
  });
});

describe("demo partner payouts", () => {
  type Statement = {
    partnerId: string;
    partnerName: string;
    owed: string;
    payNow: boolean;
    dueCount: number;
  };
  type Commission = {
    rowId: string;
    partnerId: string;
    amount: string;
    status: string;
    conversion: { externalOrderId: string; occurredOn: string } | null;
  };
  type Payout = {
    rowId: string;
    partnerId: string;
    amount: string;
    voidedAt: string | null;
  };

  const programId = async () => {
    const id = (
      await resolveDemoOperation<{
        partnerPrograms: { nodes: { rowId: string }[] };
      }>("query PartnerPrograms($organizationId: String!) { x }")
    ).partnerPrograms.nodes[0]?.rowId;
    if (!id) throw new Error("missing sample program");

    return id;
  };
  const statement = async (name: string) => {
    const { partnerStatements } = await resolveDemoOperation<{
      partnerStatements: Statement[];
    }>("query PartnerStatements($organizationId: String!) { x }", {
      programId: await programId(),
    });
    const found = partnerStatements.find((s) => s.partnerName === name);
    if (!found) throw new Error(`missing statement for ${name}`);

    return found;
  };
  const commissions = async (status: string) =>
    (
      await resolveDemoOperation<{ commissions: { nodes: Commission[] } }>(
        "query StatusCommissions($organizationId: String!, $status: String!) { x }",
        { organizationId: "demo", status },
      )
    ).commissions.nodes;
  const payouts = async () =>
    (
      await resolveDemoOperation<{ payouts: { nodes: Payout[] } }>(
        "query WorkspacePayouts($organizationId: String!) { x }",
        { organizationId: "demo" },
      )
    ).payouts.nodes;
  const record = async (name: string, extra: Record<string, unknown> = {}) =>
    resolveDemoOperation<{
      recordPartnerPayout: { payout: { rowId: string; amount: string } };
    }>("mutation RecordPartnerPayout($input: X!) { x }", {
      input: {
        partnerId: (await statement(name)).partnerId,
        paidOn: new Date(),
        disclosureChecked: true,
        ...extra,
      },
    });

  it("lists commissions by status with the order each came from", async () => {
    const approved = await commissions("approved");

    expect(approved.every((c) => c.status === "approved")).toBe(true);
    expect(approved.map((c) => c.conversion?.externalOrderId)).toContain(
      "3525613588",
    );
  });

  it("approves commissions past their hold, once", async () => {
    expect((await statement("Felix Marsh")).dueCount).toBe(1);

    const approve = async () =>
      (
        await resolveDemoOperation<{
          approvePartnerCommissions: {
            approvedCount: number;
            approvedAmount: string;
          };
        }>("mutation ApprovePartnerCommissions($input: X!) { x }", {
          input: { organizationId: "demo", programId: await programId() },
        })
      ).approvePartnerCommissions;

    expect(await approve()).toEqual({
      approvedCount: 1,
      approvedAmount: "6.75",
    });
    expect(await approve()).toEqual({
      approvedCount: 0,
      approvedAmount: "0.00",
    });
    expect(await statement("Felix Marsh")).toMatchObject({
      owed: "6.75",
      dueCount: 0,
    });
  });

  it("refuses a payment without a signed agreement, a tax form or the disclosure check", async () => {
    await expect(record("Felix Marsh", { amount: "6.75" })).rejects.toThrow(
      "partner agreement",
    );
    await resolveDemoOperation("mutation UpdatePartner($input: X!) { x }", {
      input: {
        rowId: (await statement("Felix Marsh")).partnerId,
        patch: { agreementSignedOn: new Date("2026-10-16T00:00:00.000Z") },
      },
    });
    await expect(record("Felix Marsh", { amount: "6.75" })).rejects.toThrow(
      "W-9",
    );
    await expect(
      record("Nora Quill", { disclosureChecked: false }),
    ).rejects.toThrow("earn from their code");
    await expect(record("Nora Quill", { amount: "40" })).rejects.toThrow(
      "more than the $31.05 owed",
    );
    await expect(record("Nora Quill", { amount: "0.01" })).rejects.toThrow(
      "so every commission is paid whole",
    );
  });

  it("records a payment, marking approved commissions paid oldest first", async () => {
    const before = (await payouts()).length;
    const { recordPartnerPayout } = await record("Nora Quill");

    expect(recordPartnerPayout.payout.amount).toBe("31.05");
    expect(await statement("Nora Quill")).toMatchObject({
      owed: "0.00",
      payNow: false,
    });
    expect(await payouts()).toHaveLength(before + 1);
    await expect(record("Nora Quill")).rejects.toThrow("Nothing is owed");
  });

  it("voids a payment, returning its commissions to approved", async () => {
    const latest = (await payouts()).find(
      (p) => p.amount === "31.05" && !p.voidedAt,
    );
    if (!latest) throw new Error("missing recorded payment");

    const { voidPartnerPayout } = await resolveDemoOperation<{
      voidPartnerPayout: { payout: { voidedAt: string | null } };
    }>("mutation VoidPartnerPayout($input: X!) { x }", {
      input: { payoutId: latest.rowId },
    });

    expect(voidPartnerPayout.payout.voidedAt).not.toBeNull();
    expect(await statement("Nora Quill")).toMatchObject({
      owed: "31.05",
      payNow: true,
    });
  });

  it("reverses a commission by hand, so it stops counting", async () => {
    const nora = (await statement("Nora Quill")).partnerId;
    const oldest = (await commissions("approved")).find(
      (c) =>
        c.partnerId === nora && c.conversion?.externalOrderId === "3525613588",
    );
    if (!oldest) throw new Error("missing approved commission");

    const { reversePartnerCommission } = await resolveDemoOperation<{
      reversePartnerCommission: { commission: { status: string } };
    }>("mutation ReversePartnerCommission($input: X!) { x }", {
      input: { commissionId: oldest.rowId, reason: "FRAUD", note: null },
    });

    expect(reversePartnerCommission.commission.status).toBe("reversed");
    expect(await statement("Nora Quill")).toMatchObject({
      owed: "20.25",
      payNow: false,
    });
    await expect(record("Nora Quill")).rejects.toThrow("below the $25.00");
  });
});

describe("demo partner alerts", () => {
  type Alerts = {
    couponsToTurnOff: {
      referralCodeId: string;
      code: string;
      partnerName: string;
      reason: string;
    }[];
    codesUsedAfterEnd: {
      code: string;
      partnerName: string;
      orders: number;
      latestOn: string;
    }[];
  };
  const alerts = async () =>
    (
      await resolveDemoOperation<{ partnerCodeAlerts: Alerts }>(
        "query PartnerCodeAlerts($organizationId: String!) { x }",
        { organizationId: "demo" },
      )
    ).partnerCodeAlerts;

  it("counts coupon orders since the last import, cleared by an import", async () => {
    expect(demoImportStatus().unimportedCouponOrders).toBe(3);

    // The import test above already imported a file
    const { partnerImportStatus } = await resolveDemoOperation<{
      partnerImportStatus: {
        lastImportAt: string | null;
        lastImportedOrderOn: string | null;
        unimportedCouponOrders: number;
      };
    }>("query PartnerImportStatus($organizationId: String!) { x }", {
      organizationId: "demo",
    });

    expect(partnerImportStatus.unimportedCouponOrders).toBe(0);
    expect(partnerImportStatus.lastImportedOrderOn).toMatch(
      /^\d{4}-\d{2}-\d{2}$/,
    );
  });

  it("reports a code used after its partner ended, without crediting it", async () => {
    const { partnerPrograms } = await resolveDemoOperation<{
      partnerPrograms: { nodes: { rowId: string }[] };
    }>("query PartnerPrograms($organizationId: String!) { x }");
    const csv = [
      "Sale Date,Order ID,Buyer User ID,Coupon Code,Order Value,Discount Amount,Order Total,Adjusted Order Total,Currency",
      "12/30/27,4100000001,,IRIS,50.00,5.00,48.00,,USD",
    ].join("\n");

    const { importEtsyPartnerOrders } = await resolveDemoOperation<{
      importEtsyPartnerOrders: {
        newConversions: number;
        usedAfterEnd: { code: string; orders: number; latestOn: string }[];
      };
    }>("mutation ImportEtsyPartnerOrders($input: X!) { x }", {
      input: {
        organizationId: "demo",
        programId: partnerPrograms.nodes[0]?.rowId,
        files: [csv],
        dryRun: true,
      },
    });

    expect(importEtsyPartnerOrders).toMatchObject({
      newConversions: 0,
      usedAfterEnd: [{ code: "IRIS", orders: 1, latestOn: "2027-12-30" }],
    });
  });

  it("lists a removed partner's coupon to turn off, until it is marked off", async () => {
    const before = await alerts();
    const iris = before.couponsToTurnOff.find((c) => c.code === "IRIS");

    expect(iris).toMatchObject({
      partnerName: "Iris Vale",
      reason: "partner_removed",
    });
    expect(before.codesUsedAfterEnd).toContainEqual(
      expect.objectContaining({ code: "IRIS", orders: 2 }),
    );
    if (!iris) throw new Error("missing coupon to turn off");

    await resolveDemoOperation(
      "mutation UpdateReferralCode($input: X!) { x }",
      {
        input: {
          rowId: iris.referralCodeId,
          patch: { etsyCouponOffAt: new Date() },
        },
      },
    );

    const after = await alerts();
    expect(after.couponsToTurnOff.some((c) => c.code === "IRIS")).toBe(false);
    expect(after.codesUsedAfterEnd.some((c) => c.code === "IRIS")).toBe(false);
  });

  it("writes off a removed partner's clawback", async () => {
    const { partnerPrograms } = await resolveDemoOperation<{
      partnerPrograms: { nodes: { rowId: string }[] };
    }>("query PartnerPrograms($organizationId: String!) { x }");
    const { partnerStatements } = await resolveDemoOperation<{
      partnerStatements: {
        partnerName: string;
        owed: string;
        clawedBack: string;
        writtenOff: string;
      }[];
    }>("query PartnerStatements($organizationId: String!) { x }", {
      programId: partnerPrograms.nodes[0]?.rowId,
    });

    expect(
      partnerStatements.find((s) => s.partnerName === "Iris Vale"),
    ).toMatchObject({ owed: "0.00", clawedBack: "9.00", writtenOff: "9.00" });
    expect(
      partnerStatements.find((s) => s.partnerName === "Nora Quill"),
    ).toMatchObject({ clawedBack: "0.00", writtenOff: "0.00" });
  });

  it("keeps a used code and frees an unused one", async () => {
    type Partner = {
      rowId: string;
      referralCodes: { nodes: { rowId: string; code: string }[] };
    };
    const { partners } = await resolveDemoOperation<{
      partners: { nodes: Partner[] };
    }>("query Partners($organizationId: String!) { x }");
    const nora = partners.nodes.find((p) =>
      p.referralCodes.nodes.some((c) => c.code === "NORA"),
    );
    const noraCode = nora?.referralCodes.nodes[0];
    if (!nora || !noraCode) throw new Error("missing sample partner");

    await expect(
      resolveDemoOperation("mutation DeleteReferralCode($input: X!) { x }", {
        input: { rowId: noraCode.rowId },
      }),
    ).rejects.toThrow("Switch it off instead");

    await expect(
      resolveDemoOperation("mutation CreateReferralCode($input: X!) { x }", {
        input: { referralCode: { partnerId: nora.rowId, code: "FELIX" } },
      }),
    ).rejects.toThrow("Choose another code");

    const { createReferralCode } = await resolveDemoOperation<{
      createReferralCode: { referralCode: { rowId: string } };
    }>("mutation CreateReferralCode($input: X!) { x }", {
      input: { referralCode: { partnerId: nora.rowId, code: "NORASPARE" } },
    });
    await resolveDemoOperation(
      "mutation DeleteReferralCode($input: X!) { x }",
      {
        input: { rowId: createReferralCode.referralCode.rowId },
      },
    );
  });
});

describe("demo code requests", () => {
  const waiting = async () =>
    (
      await resolveDemoOperation<{
        partnerCodeRequests: { nodes: { rowId: string; code: string }[] };
      }>("query PartnerCodeRequests($organizationId: String!) { x }", {
        organizationId: "demo",
      })
    ).partnerCodeRequests.nodes;

  it("adds an approved code beside the partner's own, once", async () => {
    const [request] = await waiting();
    if (!request) throw new Error("missing code request");
    const approve = () =>
      resolveDemoOperation(
        "mutation ReviewPartnerCodeRequest($input: X!) { x }",
        { input: { requestId: request.rowId, approve: true } },
      );

    expect(await approve()).toMatchObject({
      reviewPartnerCodeRequest: { code: request.code, pending: true },
    });
    expect(await waiting()).toEqual([]);
    expect(approve()).rejects.toThrow("already reviewed");
  });
});

describe("demo partner applications", () => {
  type Application = {
    rowId: string;
    name: string;
    status: string;
    partnerId: string | null;
  };
  const applications = async () =>
    (
      await resolveDemoOperation<{
        partnerApplications: { nodes: Application[] };
      }>("query PartnerApplications($organizationId: String!) { x }", {
        organizationId: "demo",
      })
    ).partnerApplications.nodes;
  const byName = async (name: string) => {
    const found = (await applications()).find((a) => a.name === name);
    if (!found) throw new Error(`missing application from ${name}`);
    return found;
  };
  const toCreate = async () =>
    (
      await resolveDemoOperation<{
        partnerCodeAlerts: {
          couponsToCreate: {
            referralCodeId: string;
            code: string;
            partnerName: string;
          }[];
        };
      }>("query PartnerCodeAlerts($organizationId: String!) { x }", {
        organizationId: "demo",
      })
    ).partnerCodeAlerts.couponsToCreate;

  it("approves an application into a partner whose code waits for Etsy", async () => {
    const audrey = await byName("Audrey Hale");
    expect(audrey.status).toBe("new");

    const { approvePartnerApplication } = await resolveDemoOperation<{
      approvePartnerApplication: {
        code: string;
        partner: { rowId: string };
        partnerApplication: Application;
      };
    }>("mutation ApprovePartnerApplication($input: X!) { x }", {
      input: { applicationId: audrey.rowId },
    });

    expect(approvePartnerApplication.code).toBe("AUDREY");
    expect(approvePartnerApplication.partnerApplication).toMatchObject({
      status: "approved",
      partnerId: approvePartnerApplication.partner.rowId,
    });

    const pending = (await toCreate()).find((c) => c.code === "AUDREY");
    expect(pending).toMatchObject({ partnerName: "Audrey Hale" });
    if (!pending) throw new Error("missing code to create");

    await resolveDemoOperation(
      "mutation UpdateReferralCode($input: X!) { x }",
      {
        input: {
          rowId: pending.referralCodeId,
          patch: { etsyCouponPending: false },
        },
      },
    );
    expect((await toCreate()).some((c) => c.code === "AUDREY")).toBe(false);
  });

  it("refuses a taken code, then approves with another", async () => {
    const theo = await byName("Theo Brandt");

    await expect(
      resolveDemoOperation(
        "mutation ApprovePartnerApplication($input: X!) { x }",
        { input: { applicationId: theo.rowId, code: "NORA" } },
      ),
    ).rejects.toThrow("already another partner's code");

    const { approvePartnerApplication } = await resolveDemoOperation<{
      approvePartnerApplication: { code: string };
    }>("mutation ApprovePartnerApplication($input: X!) { x }", {
      input: { applicationId: theo.rowId, code: "theo10" },
    });
    expect(approvePartnerApplication.code).toBe("THEO10");
  });

  it("declines and deletes, and never approves a declined application", async () => {
    const spam = await byName("Best Deals Online");

    await expect(
      resolveDemoOperation(
        "mutation ApprovePartnerApplication($input: X!) { x }",
        { input: { applicationId: spam.rowId } },
      ),
    ).rejects.toThrow("was declined");

    await resolveDemoOperation(
      "mutation DeletePartnerApplication($input: X!) { x }",
      { input: { rowId: spam.rowId } },
    );
    expect(
      (await applications()).some((a) => a.name === "Best Deals Online"),
    ).toBe(false);
  });
});

describe("demo partner dispatch", () => {
  type PartnerRow = {
    rowId: string;
    person: { firstName: string } | null;
    welcomeSentOn: string | null;
    dispatchHeldOn: string | null;
    onboardingSentOn: string | null;
  };
  type Dispatch = {
    status: string;
    code: string;
    welcomeSent: boolean;
    onboardingSent: boolean;
  };
  const partner = async (firstName: string) => {
    const { partners } = await resolveDemoOperation<{
      partners: { nodes: PartnerRow[] };
    }>("query Partners($organizationId: String!) { x }", {
      organizationId: "demo",
    });
    const found = partners.nodes.find((p) => p.person?.firstName === firstName);
    if (!found) throw new Error(`missing partner ${firstName}`);
    return found;
  };
  const dispatch = (partnerId: string, code?: string) =>
    resolveDemoOperation<{ dispatchPartner: { dispatch: Dispatch } }>(
      "mutation DispatchPartner($input: X!) { x }",
      { input: { partnerId, ...(code ? { code } : {}) } },
    );

  it("sends a partner with a live code their welcome and agreement", async () => {
    const felix = await partner("Felix");
    expect(felix.welcomeSentOn).toBeNull();

    const { dispatchPartner } = await dispatch(felix.rowId);
    // An earlier test recorded Felix's signed agreement, so only the welcome goes
    expect(dispatchPartner.dispatch).toEqual({
      status: "sent",
      code: "FELIX",
      welcomeSent: true,
      onboardingSent: false,
    });
    expect((await partner("Felix")).welcomeSentOn).not.toBeNull();
    await expect(dispatch(felix.rowId)).rejects.toThrow("already dispatched");
  });

  it("refuses a removed partner", async () => {
    const iris = await partner("Iris");
    await expect(dispatch(iris.rowId)).rejects.toThrow("Bring them back");
  });

  it("holds a new Etsy code, then sends with Mark live and send", async () => {
    const { partnerPrograms } = await resolveDemoOperation<{
      partnerPrograms: { nodes: { rowId: string }[] };
    }>("query PartnerPrograms($organizationId: String!) { x }", {
      organizationId: "demo",
    });
    const { createPerson } = await resolveDemoOperation<{
      createPerson: { person: { rowId: string } };
    }>("mutation CreatePerson($input: X!) { x }", {
      input: {
        person: {
          organizationId: "demo",
          firstName: "Juno",
          lastName: "Reyes",
          emails: ["juno@example.com"],
        },
      },
    });
    const { createPartner } = await resolveDemoOperation<{
      createPartner: { partner: { rowId: string } };
    }>("mutation CreatePartner($input: X!) { x }", {
      input: {
        partner: {
          organizationId: "demo",
          programId: partnerPrograms.nodes[0]?.rowId,
          personId: createPerson.person.rowId,
        },
      },
    });
    const junoId = createPartner.partner.rowId;

    const { dispatchPartner } = await dispatch(junoId, "juno5");
    expect(dispatchPartner.dispatch).toMatchObject({
      status: "held",
      code: "JUNO5",
      welcomeSent: false,
    });
    expect((await partner("Juno")).dispatchHeldOn).not.toBeNull();

    const { partnerCodeAlerts } = await resolveDemoOperation<{
      partnerCodeAlerts: {
        couponsToCreate: { referralCodeId: string; code: string }[];
      };
    }>("query PartnerCodeAlerts($organizationId: String!) { x }", {
      organizationId: "demo",
    });
    const pending = partnerCodeAlerts.couponsToCreate.find(
      (c) => c.code === "JUNO5",
    );
    if (!pending) throw new Error("missing code to create");

    const { confirmEtsyCoupon } = await resolveDemoOperation<{
      confirmEtsyCoupon: { dispatch: Dispatch | null };
    }>("mutation ConfirmEtsyCoupon($input: X!) { x }", {
      input: { referralCodeId: pending.referralCodeId, dispatch: true },
    });
    expect(confirmEtsyCoupon.dispatch).toMatchObject({
      status: "sent",
      welcomeSent: true,
    });

    const juno = await partner("Juno");
    expect(juno.dispatchHeldOn).toBeNull();
    expect(juno.welcomeSentOn).not.toBeNull();
  });

  it("gives Mantle's default welcome and its blanks", async () => {
    const { defaultPartnerWelcome } = await resolveDemoOperation<{
      defaultPartnerWelcome: { subject: string; blanks: string[] };
    }>("query DefaultPartnerWelcome { x }");
    expect(defaultPartnerWelcome.subject).toContain("[BRAND]");
    expect(defaultPartnerWelcome.blanks).toContain("[CODE]");
  });
});

describe("demo partner terms", () => {
  type Rule = {
    rowId: string;
    partnerId: string | null;
    rate: string | null;
    effectiveOn: string | null;
  };
  type Statement = {
    partnerId: string;
    partnerName: string;
    owed: string;
    payNow: boolean;
    finalPayment: boolean;
    pendingCount: number;
  };

  const programId = async () => {
    const id = (
      await resolveDemoOperation<{
        partnerPrograms: { nodes: { rowId: string }[] };
      }>("query PartnerPrograms($organizationId: String!) { x }")
    ).partnerPrograms.nodes[0]?.rowId;
    if (!id) throw new Error("missing sample program");

    return id;
  };
  const rules = async () =>
    (
      await resolveDemoOperation<{ commissionRules: { nodes: Rule[] } }>(
        "query CommissionRules($organizationId: String!) { x }",
        { organizationId: "demo" },
      )
    ).commissionRules.nodes;
  const statement = async (name: string) => {
    const { partnerStatements } = await resolveDemoOperation<{
      partnerStatements: Statement[];
    }>("query PartnerStatements($organizationId: String!) { x }", {
      programId: await programId(),
    });
    const found = partnerStatements.find((s) => s.partnerName === name);
    if (!found) throw new Error(`missing statement for ${name}`);

    return found;
  };
  const updatePartner = async (rowId: string, patch: Record<string, unknown>) =>
    resolveDemoOperation<{
      updatePartner: {
        partner: { pausedOn: string | null; pauseReason: string | null };
      };
    }>("mutation UpdatePartner($input: X!) { x }", { input: { rowId, patch } });

  it("schedules a rate change without touching the rule in force, and cancels it", async () => {
    const before = (await rules()).filter((r) => !r.partnerId);

    const { setCommissionRule } = await resolveDemoOperation<{
      setCommissionRule: { commissionRule: Rule };
    }>("mutation SetCommissionRule($input: X!) { x }", {
      input: {
        organizationId: "demo",
        programId: await programId(),
        rate: "0.2",
        effectiveOn: new Date("2099-01-16T00:00:00.000Z"),
      },
    });

    expect(setCommissionRule.commissionRule).toMatchObject({
      rate: "0.2000",
      effectiveOn: "2099-01-16",
    });
    expect((await rules()).filter((r) => !r.partnerId)).toHaveLength(
      before.length + 1,
    );
    expect((await statement("Nora Quill")).partnerId).toBeTruthy();

    const { cancelCommissionRuleChange } = await resolveDemoOperation<{
      cancelCommissionRuleChange: { cancelledCount: number };
    }>("mutation CancelCommissionRuleChange($input: X!) { x }", {
      input: { organizationId: "demo", programId: await programId() },
    });

    expect(cancelCommissionRuleChange.cancelledCount).toBe(1);
    expect((await rules()).filter((r) => !r.partnerId)).toHaveLength(
      before.length,
    );
  });

  it("refuses a pause without a reason, and clears the reason on resume", async () => {
    const felix = (await statement("Felix Marsh")).partnerId;

    await expect(updatePartner(felix, { status: "paused" })).rejects.toThrow(
      "Say why you are pausing",
    );

    const paused = await updatePartner(felix, {
      status: "paused",
      pauseReason: "Posted the code on a deal site",
    });
    expect(paused.updatePartner.partner.pauseReason).toBe(
      "Posted the code on a deal site",
    );
    expect(paused.updatePartner.partner.pausedOn).not.toBeNull();

    const resumed = await updatePartner(felix, { status: "approved" });
    expect(resumed.updatePartner.partner).toMatchObject({
      pausedOn: null,
      pauseReason: null,
    });
  });

  it("pays a removed partner's last balance as a final payment, even below the minimum", async () => {
    const nora = (await statement("Nora Quill")).partnerId;
    await updatePartner(nora, { status: "removed" });

    // A sale still on hold keeps it from being final
    expect(await statement("Nora Quill")).toMatchObject({
      finalPayment: false,
    });

    const { commissions } = await resolveDemoOperation<{
      commissions: { nodes: { rowId: string; partnerId: string }[] };
    }>(
      "query StatusCommissions($organizationId: String!, $status: String!) { x }",
      {
        organizationId: "demo",
        status: "pending",
      },
    );
    for (const c of commissions.nodes.filter((c) => c.partnerId === nora))
      await resolveDemoOperation(
        "mutation ReversePartnerCommission($input: X!) { x }",
        { input: { commissionId: c.rowId, reason: "OTHER", note: null } },
      );

    const final = await statement("Nora Quill");
    expect(final).toMatchObject({ finalPayment: true, payNow: true });
    expect(Number(final.owed)).toBeLessThan(25);

    const { recordPartnerPayout } = await resolveDemoOperation<{
      recordPartnerPayout: {
        payout: { rowId: string; statementSentAt: string | null };
      };
    }>("mutation RecordPartnerPayout($input: X!) { x }", {
      input: { partnerId: nora, paidOn: new Date(), disclosureChecked: true },
    });
    expect(recordPartnerPayout.payout.statementSentAt).not.toBeNull();
    expect(await statement("Nora Quill")).toMatchObject({
      owed: "0.00",
      finalPayment: false,
    });
  });

  it("sends a statement again, refusing a voided payment", async () => {
    const { payouts } = await resolveDemoOperation<{
      payouts: { nodes: { rowId: string; voidedAt: string | null }[] };
    }>("query WorkspacePayouts($organizationId: String!) { x }", {
      organizationId: "demo",
    });
    const voided = payouts.nodes.find((p) => p.voidedAt);
    const live = payouts.nodes.find((p) => !p.voidedAt);
    if (!voided || !live) throw new Error("missing sample payments");

    await expect(
      resolveDemoOperation(
        "mutation ResendPartnerStatement($input: X!) { x }",
        {
          input: { payoutId: voided.rowId },
        },
      ),
    ).rejects.toThrow("voided");

    const { resendPartnerStatement } = await resolveDemoOperation<{
      resendPartnerStatement: { payout: { statementSentAt: string | null } };
    }>("mutation ResendPartnerStatement($input: X!) { x }", {
      input: { payoutId: live.rowId },
    });
    expect(resendPartnerStatement.payout.statementSentAt).not.toBeNull();
  });

  it("refuses a link program without recurring months, as the API does", async () => {
    const message =
      "A program whose partners share a link needs Recurring months: how many months a referred customer earns commission";

    await expect(
      resolveDemoOperation("mutation UpdatePartnerProgram($input: X!) { x }", {
        input: {
          rowId: await programId(),
          patch: { etsyShop: null, linkSite: "https://omni.dev" },
        },
      }),
    ).rejects.toThrow(message);
    await expect(
      resolveDemoOperation("mutation CreatePartnerProgram($input: X!) { x }", {
        input: {
          partnerProgram: {
            organizationId: "demo",
            name: "Referrals",
            linkSite: "https://omni.dev",
          },
        },
      }),
    ).rejects.toThrow(message);
  });
});
