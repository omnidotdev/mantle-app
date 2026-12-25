import LinkedCopy, { copyKey } from "@/components/core/LinkedCopy";
import ProductLink from "@/components/core/ProductLink";
import SectionCard from "@/components/core/SectionCard";
import { haloCodeSteps } from "@/features/partners/links";

/**
 * How to create a partner's code in the Halo store's admin, with their code
 * and discount filled in
 */
const HaloCodeCard = ({
  code,
  discountPercent,
}: {
  code: string;
  discountPercent: number;
}) => (
  <SectionCard title="Create the code in Halo">
    <div className="space-y-3 text-sm">
      <p className="text-muted-foreground">
        Create this code under discounts in your <ProductLink product="halo" />{" "}
        store. Orders that use it are credited to the partner once they are
        paid, on the products the code covers.
      </p>
      <ol className="list-decimal space-y-1.5 pl-5">
        {haloCodeSteps({ code, discountPercent }).map((step) => (
          <li key={copyKey(step)}>
            <LinkedCopy parts={step} />
          </li>
        ))}
      </ol>
    </div>
  </SectionCard>
);

export default HaloCodeCard;
