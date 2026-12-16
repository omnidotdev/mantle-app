import SectionCard from "@/components/core/SectionCard";
import { etsyCodeSteps } from "@/features/partners/links";

/** How to create a partner's code in Etsy, with their code and discount filled in */
const EtsyCodeCard = ({
  code,
  discountPercent,
}: {
  code: string;
  discountPercent: number;
}) => (
  <SectionCard title="Create the code on Etsy">
    <div className="space-y-3 text-sm">
      <p className="text-muted-foreground">
        Etsy has no way for Mantle to create codes, so create this one in your
        shop. Orders that use it are credited when you import your Etsy orders.
      </p>
      <ol className="list-decimal space-y-1.5 pl-5">
        {etsyCodeSteps({ code, discountPercent }).map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  </SectionCard>
);

export default EtsyCodeCard;
