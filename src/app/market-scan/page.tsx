import { pageMetadata } from "@/lib/seo";
import MarketScanClient from "./MarketScanClient";

export const metadata = pageMetadata({
    title: "Free Market Scan for Sales and AI & Data Roles",
    description:
        "Tell us about the sales or AI and data role you are planning. Within 48 to 72 hours, we send you a free market scan of the talent pool. No obligation.",
    path: "/market-scan",
});

export default function MarketScanPage() {
    return <MarketScanClient />;
}
