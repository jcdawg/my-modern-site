import { pageMetadata } from "@/lib/seo";
import { MARKET_SCAN_PAGE_META, parseMarketScanTrack } from "@/lib/market-scan";
import MarketScanClient from "./MarketScanClient";

export const metadata = pageMetadata({
    title: MARKET_SCAN_PAGE_META.title,
    description: MARKET_SCAN_PAGE_META.description,
    path: "/market-scan",
});

type PageProps = {
    searchParams: Promise<{ track?: string | string[] }>;
};

function firstParam(value: string | string[] | undefined): string | undefined {
    if (Array.isArray(value)) return value[0];
    return value;
}

export default async function MarketScanPage({ searchParams }: PageProps) {
    const params = await searchParams;
    const initialTrack = parseMarketScanTrack(firstParam(params.track));

    return <MarketScanClient key={initialTrack} initialTrack={initialTrack} />;
}
