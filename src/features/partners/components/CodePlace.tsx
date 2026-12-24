import ProductLink from "@/components/core/ProductLink";
import { alertChannel } from "@/features/partners/alerts";

/** Where a code is created and turned off by hand, with Halo linked */
const CodePlace = ({ channel }: { channel?: string | null }) =>
  alertChannel(channel) === "halo" ? <ProductLink product="halo" /> : "Etsy";

export default CodePlace;
