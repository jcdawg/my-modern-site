/**
 * Market scan page: Sales vs AI & Data tracks, role lists, and form payload helpers.
 * Keep copy free of em dashes and en dashes.
 */

import type { ContactTopic } from "@/lib/contact-presets";

export type MarketScanTrack = "sales" | "ai";

export type WorkArrangement = "Remote" | "Hybrid" | "On-site";

export type RoleGroup = {
    category: string;
    titles: string[];
};

/** Cap pasted job details so a full JD fits without unbounded payloads. */
export const JOB_DETAILS_MAX_LENGTH = 15000;

export type MarketScanRequestInput = {
    track: MarketScanTrack;
    selectedRole: string;
    customRole: string;
    workArrangement: WorkArrangement | "";
    city: string;
    jobDescriptionUrl: string;
    jobDescriptionDetails: string;
    name: string;
    email: string;
};

export const MARKET_SCAN_TRACKS: {
    id: MarketScanTrack;
    label: string;
    topic: ContactTopic;
    topicLabel: string;
}[] = [
    { id: "sales", label: "Sales", topic: "Hiring", topicLabel: "sales hiring" },
    { id: "ai", label: "AI & Data", topic: "Hiring AI/Technical", topicLabel: "AI / data / technical" },
];

export const DEFAULT_MARKET_SCAN_TRACK: MarketScanTrack = "sales";

/** Shared page title/description for metadata and llms generation. */
export const MARKET_SCAN_PAGE_META = {
    title: "Free Market Scan for Sales and AI & Data Roles",
    description:
        "Tell us about the sales or AI and data role you are planning. Within 48 to 72 hours, we send you a free market scan of the talent pool. No obligation.",
} as const;

const TRACK_PARAMS = new Map<string, MarketScanTrack>([
    ["sales", "sales"],
    ["ai", "ai"],
    ["data", "ai"],
    ["technical", "ai"],
]);

export function parseMarketScanTrack(raw: string | null | undefined): MarketScanTrack {
    const key = (raw ?? "").trim().toLowerCase().slice(0, 32);
    return TRACK_PARAMS.get(key) ?? DEFAULT_MARKET_SCAN_TRACK;
}

export function marketScanTrackHref(track: MarketScanTrack): string {
    return `/market-scan?track=${track}`;
}

export function trackTopic(track: MarketScanTrack): ContactTopic {
    return MARKET_SCAN_TRACKS.find((t) => t.id === track)!.topic;
}

export function trackLabel(track: MarketScanTrack): string {
    return MARKET_SCAN_TRACKS.find((t) => t.id === track)!.label;
}

/** Short "Roles we recruit" lists shown on the page (not the full form dropdown). */
export const RECRUIT_ROLES: Record<MarketScanTrack, string[]> = {
    sales: [
        "SDR / BDR",
        "Account Executives (all levels)",
        "Account Managers",
        "Sales Engineers",
        "Customer Success",
        "Channel / Partnerships",
        "RevOps",
        "Sales Manager, Director, VP of Sales, CRO",
    ],
    ai: [
        "Head of AI / Chief Data Officer",
        "AI Architects",
        "Machine Learning Engineers and MLOps",
        "Data Scientists (NLP/LLM focus)",
        "Data Infrastructure and Data Engineers",
        "Analytics Engineers",
        "AI/ML Product Managers",
    ],
};

export const TRACK_COPY: Record<
    MarketScanTrack,
    { eyebrow: string; headline: string; support: string }
> = {
    sales: {
        eyebrow: "Hiring sales talent?",
        headline: "Start with a free sales market scan",
        support: "Not ready to commit to a search? Start here.",
    },
    ai: {
        eyebrow: "Hiring AI, ML, or data engineers?",
        headline: "Start with a free AI & Data market scan",
        support: "Not ready to commit to a search? Start here.",
    },
};

/** Deliverables already promised on the page. Do not invent new ones. */
export const SCAN_COVERS = [
    "What the talent pool looks like for that role",
    "Where the people you want are working now",
    "What it will take to attract them",
    "For specialized roles, how deep the pool really is, and which tradeoffs on location, comp, or requirements would widen it",
];

/** Shown beside the sample thumbnail and inside the viewer for both tracks. */
export const SAMPLE_REPORT_DISCLAIMER =
    "This is a sample. Your actual report will include more information specific to your role.";

/** Sample report assets shown beside the request form. Full pages load only when the viewer opens. */
export type SampleReportAssets = {
    company: string;
    role: string;
    thumbSrc: string;
    thumbWidth: number;
    thumbHeight: number;
    page1Src: string;
    page2Src: string;
    pageWidth: number;
    pageHeight: number;
    pdfSrc: string;
    thumbAlt: string;
    page1Alt: string;
    page2Alt: string;
    dialogTitle: string;
};

export const SAMPLE_REPORTS: Record<MarketScanTrack, SampleReportAssets> = {
    sales: {
        company: "Larkspire Software",
        role: "Enterprise Account Executive, Southeast",
        thumbSrc: "/images/market-scan/sales-sample-thumb.webp",
        thumbWidth: 480,
        thumbHeight: 621,
        page1Src: "/images/market-scan/sales-sample-page-1.webp",
        page2Src: "/images/market-scan/sales-sample-page-2.webp",
        pageWidth: 1600,
        pageHeight: 2071,
        pdfSrc: "/images/market-scan/sales-sample.pdf",
        thumbAlt:
            "Thumbnail of a sample sales market scan for Larkspire Software, a fictional company, covering an Enterprise Account Executive role",
        page1Alt:
            "Page 1 of a sample sales market scan for Larkspire Software, a fictional company, covering an Enterprise Account Executive role in the Southeast",
        page2Alt:
            "Page 2 of a sample sales market scan for Larkspire Software, a fictional company, with compensation ranges and a sourcing plan",
        dialogTitle: "Sample sales market scan",
    },
    ai: {
        company: "Tirandel Health",
        role: "Data Engineer, Healthcare Data Platforms",
        thumbSrc: "/images/market-scan/ai-sample-thumb.webp",
        thumbWidth: 480,
        thumbHeight: 621,
        page1Src: "/images/market-scan/ai-sample-page-1.webp",
        page2Src: "/images/market-scan/ai-sample-page-2.webp",
        pageWidth: 1600,
        pageHeight: 2071,
        pdfSrc: "/images/market-scan/ai-sample.pdf",
        thumbAlt:
            "Thumbnail of a sample AI and Data market scan for Tirandel Health, a fictional company, covering a Data Engineer role",
        page1Alt:
            "Page 1 of a sample AI and Data market scan for Tirandel Health, a fictional company, covering a Data Engineer role in healthcare data platforms",
        page2Alt:
            "Page 2 of a sample AI and Data market scan for Tirandel Health, a fictional company, with compensation ranges and a sourcing plan",
        dialogTitle: "Sample AI and Data market scan",
    },
};

/** Fire GA4 + Vercel Analytics when a visitor opens a sample report. Track id only, no visitor data. */
export function fireSampleReportOpened(track: MarketScanTrack) {
    if (typeof window === "undefined") return;

    const eventParams: Record<string, string> = { track };

    if (typeof window.gtag === "function") {
        window.gtag("event", "sample_report_opened", eventParams);
    }

    void import("@vercel/analytics")
        .then(({ track: vaTrack }) => {
            vaTrack("sample_report_opened", eventParams);
        })
        .catch(() => {
            // no-op if the package is unavailable
        });
}

/** Titles within each group are ordered junior to senior. */
export const SALES_ROLE_GROUPS: RoleGroup[] = [
    {
        category: "SDR / BDR",
        titles: [
            "Sales Development Representative (SDR)",
            "Business Development Representative (BDR)",
            "Senior Sales Development Representative",
            "Senior Business Development Representative",
            "SDR / BDR Manager",
            "Head of SDR / BDR",
        ],
    },
    {
        category: "Account Executive",
        titles: [
            "Junior Account Executive",
            "SMB Account Executive",
            "Commercial Account Executive",
            "Mid-Market Account Executive",
            "Account Executive",
            "Senior Account Executive",
            "Enterprise Account Executive",
            "Strategic Account Executive",
            "Founding Account Executive",
        ],
    },
    {
        category: "Account Management",
        titles: [
            "Account Manager",
            "Senior Account Manager",
            "Strategic Account Manager",
            "Enterprise Account Manager",
            "Client Partner",
        ],
    },
    {
        category: "Sales Engineering",
        titles: [
            "Sales Engineer",
            "Solutions Engineer",
            "Senior Sales Engineer",
            "Solutions Architect",
            "Sales Engineering Manager",
            "Director of Sales Engineering",
        ],
    },
    {
        category: "Customer Success",
        titles: [
            "Customer Success Manager",
            "Senior Customer Success Manager",
            "Customer Success Lead",
            "Director of Customer Success",
            "Head of Customer Success",
            "VP of Customer Success",
        ],
    },
    {
        category: "Channel / Partnerships",
        titles: [
            "Channel Manager",
            "Partnerships Manager",
            "Alliance Manager",
            "Head of Partnerships",
            "VP of Partnerships",
        ],
    },
    {
        category: "RevOps",
        titles: [
            "Revenue Operations Analyst",
            "Sales Operations Manager",
            "Revenue Operations Manager",
            "Head of Revenue Operations",
            "VP of Revenue Operations",
        ],
    },
    {
        category: "Sales Management and leadership",
        titles: [
            "Sales Manager",
            "Head of Sales",
            "Director of Sales",
            "Senior Director of Sales",
            "VP of Sales",
            "SVP of Sales",
            "Chief Revenue Officer (CRO)",
        ],
    },
];

/**
 * Dropdown titles are singular job titles only. The on-page "Roles we recruit"
 * list keeps the original wording separately in RECRUIT_ROLES.ai.
 */
export const AI_ROLE_GROUPS: RoleGroup[] = [
    {
        category: "Leadership",
        titles: [
            "Head of AI",
            "Chief Data Officer",
            "Chief AI Officer",
            "Head of Data",
            "Head of Machine Learning",
            "Head of Data Engineering",
            "Director of AI",
            "Director of Data Science",
            "Director of Data Engineering",
            "VP of AI",
            "VP of Data",
        ],
    },
    {
        category: "AI and ML engineering",
        titles: [
            "AI Engineer",
            "AI Architect",
            "Machine Learning Engineer",
            "Senior Machine Learning Engineer",
            "Staff Machine Learning Engineer",
            "MLOps Engineer",
            "LLM Engineer",
            "Applied Scientist",
            "Research Engineer",
        ],
    },
    {
        category: "Data science",
        titles: [
            "Data Scientist",
            "NLP / LLM Data Scientist",
            "Senior Data Scientist",
            "Staff Data Scientist",
            "Data Science Manager",
            "Machine Learning Scientist",
        ],
    },
    {
        category: "Data engineering and infrastructure",
        titles: [
            "Data Engineer",
            "Data Infrastructure Engineer",
            "Senior Data Engineer",
            "Staff Data Engineer",
            "Analytics Engineer",
            "Senior Analytics Engineer",
            "Data Platform Engineer",
            "Data Architect",
        ],
    },
    {
        category: "Analytics",
        titles: [
            "Data Analyst",
            "Senior Data Analyst",
            "Product Analyst",
            "BI Analyst",
            "Business Intelligence Engineer",
            "Analytics Manager",
        ],
    },
    {
        category: "Product",
        titles: [
            "AI Product Manager",
            "ML Product Manager",
            "AI / ML Product Manager",
            "Data Product Manager",
            "Technical Product Manager (AI / Data)",
        ],
    },
];

/** Original AI "Roles we recruit" labels → singular dropdown titles that cover them. */
export const AI_ORIGINAL_ROLE_COVERAGE: { original: string; coveredBy: string[] }[] = [
    { original: "Head of AI / Chief Data Officer", coveredBy: ["Head of AI", "Chief Data Officer"] },
    { original: "AI Architects", coveredBy: ["AI Architect"] },
    { original: "Machine Learning Engineers and MLOps", coveredBy: ["Machine Learning Engineer", "MLOps Engineer"] },
    { original: "Data Scientists (NLP/LLM focus)", coveredBy: ["NLP / LLM Data Scientist"] },
    { original: "Data Infrastructure and Data Engineers", coveredBy: ["Data Infrastructure Engineer", "Data Engineer"] },
    { original: "Analytics Engineers", coveredBy: ["Analytics Engineer"] },
    { original: "AI/ML Product Managers", coveredBy: ["AI / ML Product Manager"] },
];

export function roleGroupsForTrack(track: MarketScanTrack): RoleGroup[] {
    return track === "sales" ? SALES_ROLE_GROUPS : AI_ROLE_GROUPS;
}

/** Resolved role title: custom title wins when present, else the dropdown pick. */
export function resolveRoleTitle(selectedRole: string, customRole: string): string {
    const custom = customRole.trim();
    if (custom) return custom;
    return selectedRole.trim();
}

export function hasRoleSelection(selectedRole: string, customRole: string): boolean {
    return Boolean(resolveRoleTitle(selectedRole, customRole));
}

/**
 * Build the Formspree / mailto payload. Omits city when Remote so a stale value
 * never ships. Includes every field the page collects, plus topic + Free market scan tag.
 */
export function buildMarketScanPayload(input: MarketScanRequestInput): Record<string, string> {
    const track = trackLabel(input.track);
    const topic = trackTopic(input.track);
    const role = resolveRoleTitle(input.selectedRole, input.customRole);
    const custom = input.customRole.trim();
    const arrangement = input.workArrangement;
    const city =
        arrangement === "Hybrid" || arrangement === "On-site" ? input.city.trim() : "";
    const jobUrl = input.jobDescriptionUrl.trim();
    const jobDetails = input.jobDescriptionDetails.trim().slice(0, JOB_DETAILS_MAX_LENGTH);

    const messageLines = [
        `Track: ${track}`,
        `Role: ${role}`,
        custom && custom !== role ? `Custom role note: ${custom}` : "",
        input.selectedRole.trim() && custom
            ? `List selection (overridden by custom): ${input.selectedRole.trim()}`
            : "",
        `Work arrangement: ${arrangement}`,
        city ? `City: ${city}` : "",
        jobUrl ? `Job description URL: ${jobUrl}` : "",
        jobDetails ? `Job description / details:\n${jobDetails}` : "",
    ].filter(Boolean);

    const payload: Record<string, string> = {
        name: input.name.trim(),
        email: input.email.trim(),
        topic,
        request: "Free market scan",
        track,
        role,
        role_from_list: input.selectedRole.trim(),
        role_custom: custom,
        work_arrangement: arrangement,
        message: messageLines.join("\n"),
        _subject: `[Website] Free market scan - ${input.name.trim()}`,
        _replyto: input.email.trim(),
    };

    if (city) payload.city = city;
    if (jobUrl) payload.job_description_url = jobUrl;
    if (jobDetails) payload.job_description_details = jobDetails;

    return payload;
}
