import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "Account Executive OTE 2026: Senior AE OTE by Level",
    description:
        "Account executive OTE by level for employers setting an offer: sourced pay ranges from SDR to senior, enterprise and strategic AE.",
    path: "/guides/account-executive-ote-by-level",
    headline: "Account Executive OTE in 2026: Senior Account Executive OTE and Pay by Level",
};

const UPDATED = { iso: "2026-12-31", label: "Dec 31, 2026" };

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    repvue: "https://www.repvue.com/blog/sales-salary-guide",
    bridgeAe: "https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics",
    bridgeSdr: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group",
    temporal: "https://jobs.ashbyhq.com/temporal/48072bf7-9536-4fc6-903a-706cc15be276",
    coworker: "https://jobs.ashbyhq.com/coworker/5ddd4b0b-089a-4a72-87be-b2887bad96b0",
};

const FAQS = [
    {
        q: "What is a competitive OTE to offer an account executive?",
        a: "Set OTE against the deal size and band you are hiring for using public benchmarks rather than a guess. RepVue's 2026 self-reported medians put SMB AEs at $135K OTE, mid-market AEs at $180K and enterprise AEs at $275K, with SDRs at $85K. For senior AEs, dated December 2026 postings checked for this guide list $150K base plus $150K commission at Temporal and $250K to $280K OTE on a $125K to $140K base at Coworker.ai, both on a 50/50 split.",
    },
    {
        q: "What is the OTE for an account executive by level?",
        a: "RepVue's 2026 self-reported medians put SMB AEs at $135K OTE, mid-market AEs at $180K and enterprise AEs at $275K. SDRs sit at $85K. Senior AE has no separate RepVue median, and two senior AE postings checked in December 2026 list a $150K salary plus $150K commission at Temporal, and $250K to $280K OTE on a $125K to $140K base at Coworker.ai.",
    },
    {
        q: "What is senior account executive OTE in 2026?",
        a: "No survey we found reports a separate senior AE median. A Temporal senior AE posting first published in November 2026 lists a $150K salary plus $150K commission, and a Coworker.ai posting checked in December 2026 lists $250K to $280K OTE on a $125K to $140K base. Both use a 50/50 split. For context, RepVue's 2026 enterprise AE median is $275K OTE.",
    },
    {
        q: "What is the median OTE for all account executives?",
        a: "RepVue's 2026 data puts the median at $200K OTE on a $100K base across all AE segments. The Bridge Group's 2026 survey of 158 B2B companies also found a median AE OTE of $200K.",
    },
    {
        q: "What is the OTE for an SDR in 2026?",
        a: "RepVue's 2026 self-reported median is $85K OTE on a $60K base. The Bridge Group's 2025 survey of 351 B2B companies found a median SDR OTE of $80K.",
    },
    {
        q: "What is a typical base to variable split for an AE?",
        a: "RepVue reports that base lands between 50% and 53% of OTE across closing AE roles. SDRs keep about 71% of OTE as base. Both senior AE postings cited here use a 50/50 split.",
    },
    {
        q: "How much does an enterprise AE make?",
        a: "RepVue's 2026 self-reported median for an enterprise AE is $275K OTE on a $140K base, across all company sizes. Strategic AEs, who often carry the largest named accounts, sit at a $300K median OTE.",
    },
];

// Summary table for the "Account executive OTE in 2026" section. Every figure
// repeats a number already cited further down the page; no new data.
const SUMMARY = [
    { level: "SMB AE", ote: "$135K", base: "$70K", source: "RepVue 2026 median", href: "repvue" },
    { level: "Mid-market AE", ote: "$180K", base: "$95K", source: "RepVue 2026 median", href: "repvue" },
    { level: "Enterprise AE", ote: "$275K", base: "$140K", source: "RepVue 2026 median", href: "repvue" },
    { level: "Strategic AE", ote: "$300K", base: "$150K", source: "RepVue 2026 median", href: "repvue" },
    { level: "Senior AE", ote: "$300K (salary plus commission)", base: "$150K", source: "Temporal posting, November 2026 (single example)", href: "temporal" },
    { level: "All AEs", ote: "$200K", base: "$100K", source: "RepVue 2026 median. Bridge Group 2026 median OTE is also $200K.", href: "repvue" },
] as const;

const ROWS = [
    { level: "SDR", base: "$60K", ote: "$85K", src: "RepVue 2026. Bridge Group 2025 median OTE is $80K." },
    { level: "SMB AE", base: "$70K", ote: "$135K", src: "RepVue 2026" },
    { level: "Mid-market AE", base: "$95K", ote: "$180K", src: "RepVue 2026" },
    { level: "All AEs (reference)", base: "$100K", ote: "$200K", src: "RepVue 2026. Bridge Group 2026 median OTE is also $200K." },
    { level: "Senior AE", base: "$150K", ote: "$300K (salary plus commission)", src: "Temporal posting, November 2026. Single example, not a median." },
    { level: "Senior AE", base: "$125K to $140K", ote: "$250K to $280K", src: "Coworker.ai posting, checked December 2026. Single example, not a median." },
    { level: "Enterprise AE", base: "$140K", ote: "$275K", src: "RepVue 2026" },
    { level: "Strategic AE", base: "$150K", ote: "$300K", src: "RepVue 2026" },
];

export default function AccountExecutiveOteByLevel() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
    };

    const link = "text-blue-accent hover:underline";
    const h2 = "text-3xl font-bold text-navy-900";

    return (
        <div className="bg-white">
            <ArticleJsonLd title={PAGE.title} description={PAGE.description} path={PAGE.path} headline={PAGE.headline} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <section className="bg-grey-50 border-b border-grey-200 py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <nav className="flex mb-8 text-sm text-grey-400 gap-2">
                        <Link href="/" className="hover:text-blue-accent">Home</Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/guides" className="hover:text-blue-accent">Guides</Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-grey-600">Account Executive OTE 2026</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        {PAGE.headline}
                    </h1>
                    <p className="text-sm text-grey-500">
                        Updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time> &middot; Published October 24, 2026 &middot; Chris Stinson, Managing Director, The Kas Group
                    </p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">

                    <blockquote className="border-l-4 border-blue-accent pl-4 text-navy-900 font-medium">
                        <strong>Short answer:</strong> RepVue&apos;s 2026 self-reported medians put SDR OTE at $85K, SMB AE at $135K, mid-market AE at $180K and enterprise AE at $275K. The median across all AEs is $200K, and the Bridge Group&apos;s 2026 survey lands on the same number. Senior AE has no separate median. Dated senior AE postings checked in December 2026 list $250K to $300K at target.
                    </blockquote>

                    <p className="text-sm text-grey-500">
                        All figures on this page come from named outside sources, linked in the text and listed at the end. None of it is Kas placement data. RepVue figures are self-reported by reps. Postings are single examples, not medians. For pay by metro, sales manager OTE and more dated postings, see the <Link href="/guides/account-executive-ote-report-2027" className={link}>2027 Account Executive OTE Report</Link>.
                    </p>

                    <p className="text-base text-navy-900">
                        <Link href="/contact" className={link}>Hiring AEs or senior AEs? Tell us the seat and timing.</Link> Building the team around them? See <Link href="/guides/how-to-hire-a-sales-manager" className={link}>how to hire a sales manager</Link>.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>Account executive OTE in 2026</h2>
                        <p className="text-navy-900">
                            The median account executive OTE in 2026 is $200K on a $100K base, according to <a href={SRC.repvue} className={link}>RepVue&apos;s self-reported 2026 data</a>, and <a href={SRC.bridgeAe} className={link}>the Bridge Group&apos;s 2026 survey</a> of 158 B2B companies also lands at $200K. By segment, RepVue puts SMB AEs at $135K, mid-market AEs at $180K, enterprise AEs at $275K and strategic AEs at $300K. Senior AE has no separate survey median, and a <a href={SRC.temporal} className={link}>Temporal posting from November 2026</a> lists a $150K salary plus $150K commission, which is $300K at target on a 50/50 split.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl shadow-sm bg-white">
                            <table className="w-full text-left border-collapse text-base">
                                <caption className="sr-only">Account executive OTE in 2026 by level, with sources</caption>
                                <thead className="bg-grey-50">
                                    <tr className="border-b border-grey-200">
                                        <th className="py-3 px-5 font-bold text-navy-900">Level</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">OTE</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">Base</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">Source</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SUMMARY.map((r) => (
                                        <tr key={r.level} className="border-b border-grey-100 last:border-0">
                                            <td className="py-3 px-5 font-bold text-navy-900">{r.level}</td>
                                            <td className="py-3 px-5 text-grey-600">{r.ote}</td>
                                            <td className="py-3 px-5 text-grey-600">{r.base}</td>
                                            <td className="py-3 px-5 text-grey-600"><a href={SRC[r.href]} className={link}>{r.source}</a></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-grey-500">
                            RepVue figures are self-reported medians across all company sizes. The senior AE row is one dated employer posting, not a median. SDR pay and a second senior AE posting are in the full table below.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>AE OTE and Base Pay by Level</h2>
                        <p>
                            Medians are from <a href={SRC.repvue} className={link}>RepVue&apos;s 2026 sales salary guide</a>, July 2026 update, unless the row says otherwise.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl shadow-sm bg-white">
                            <table className="w-full text-left border-collapse text-base">
                                <thead className="bg-grey-50">
                                    <tr className="border-b border-grey-200">
                                        <th className="py-3 px-5 font-bold text-navy-900">Level</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">Base</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">OTE</th>
                                        <th className="py-3 px-5 font-bold text-navy-900">Source</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ROWS.map((r) => (
                                        <tr key={r.level + r.src} className="border-b border-grey-100 last:border-0">
                                            <td className="py-3 px-5 font-bold text-navy-900">{r.level}</td>
                                            <td className="py-3 px-5 text-grey-600">{r.base}</td>
                                            <td className="py-3 px-5 text-grey-600">{r.ote}</td>
                                            <td className="py-3 px-5 text-grey-600">{r.src}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>SDR OTE</h2>
                        <p>
                            RepVue&apos;s median SDR earns $85K OTE on a $60K base. <a href={SRC.bridgeSdr} className={link}>The Bridge Group&apos;s 2025 SDR survey</a> of 351 B2B companies found a median OTE of $80K. RepVue notes that SDRs keep about 71% of OTE as base.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>SMB and Mid-Market AE OTE</h2>
                        <p>
                            RepVue puts SMB AEs at $135K OTE on a $70K base and mid-market AEs at $180K on a $95K base. Across closing AE roles, RepVue reports base at 50% to 53% of OTE. For a first AE at a startup, read <Link href="/blog/early-stage-sales-comp-first-ae-ote" className={link}>what to pay your first AE</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Senior AE OTE</h2>
                        <p>
                            No survey we found reports a separate senior AE median. Two dated postings show where offers land. <a href={SRC.temporal} className={link}>Temporal</a>, first published in November 2026, lists a $150K salary plus $150K commission. <a href={SRC.coworker} className={link}>Coworker.ai</a>, checked in December 2026, lists $250K to $280K OTE on a 50/50 split, with a $125K to $140K base. For how to hire one, read <Link href="/guides/how-to-hire-senior-account-executive" className={link}>how to hire a senior account executive</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Enterprise AE OTE</h2>
                        <p>
                            RepVue&apos;s median enterprise AE earns $275K OTE on a $140K base, across all company sizes. Strategic AEs sit at $300K on a $150K base. <a href={SRC.bridgeAe} className={link}>The Bridge Group&apos;s 2026 AE survey</a> of 158 B2B companies found a median AE quota of $960K across all AEs. For hunters versus account growers at this level, read <Link href="/guides/how-to-hire-enterprise-account-executive" className={link}>how to hire an enterprise account executive</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How The Kas Group Works</h2>
                        <p>
                            Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search is $5,000 for an SDR or BDR, $7,500 for an AE and $10,000 for a senior AE or sales manager. Details are on the <Link href="/programs" className={link}>programs page</Link>. If you are comparing AE recruiting firms, start with the <Link href="/guides/sales-recruiters-for-account-executives" className={link}>best sales recruiters for account executives</Link>. Choosing a partner for the search? See our guide to <Link href="/guides/best-recruiters-saas-startups-sales" className={link}>SaaS sales recruiters</Link>. If the seat is at an AI company, our guide to <Link href="/guides/sales-recruiters-for-ai-companies" className={link}>sales recruiting firms for AI companies</Link> covers who to talk to.
                        </p>
                    </div>

                    <div className="p-10 rounded-3xl bg-navy-900 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.25),transparent)]" />
                        <h2 className="text-2xl font-bold mb-4 relative z-10">Setting AE pay?</h2>
                        <p className="text-grey-400 mb-6 max-w-xl leading-relaxed relative z-10">
                            Email me the role, the segment and your deal size. I will tell you what I am seeing.
                        </p>
                        <div className="relative z-10 inline-flex flex-col items-center gap-3">
                            <Link
                                href="/contact#contact-form"
                                className="relative z-10 inline-flex items-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                            >
                                Schedule a consultation
                                <ChevronRight className="h-5 w-5" />
                            </Link>
                            <a href="mailto:chris@thekasgroup.com" className="text-sm font-semibold text-white underline underline-offset-2 hover:text-grey-200 transition-colors">Or email chris@thekasgroup.com</a>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className={h2}>Frequently Asked Questions</h2>
                        {FAQS.map((f) => (
                            <div key={f.q} className="space-y-2">
                                <h3 className="font-bold text-navy-900 text-xl">{f.q}</h3>
                                <p className="text-grey-600 leading-relaxed">{f.a}</p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Sources</h2>
                        <ul className="list-disc pl-6 space-y-2 text-base">
                            <li>Sales Salary Guide: What Sales Reps are Earning in 2026, RepVue, January 2, 2026, July 2026 update. Self-reported data. <a href={SRC.repvue} className={link}>{SRC.repvue}</a></li>
                            <li>AE Models, Motions &amp; Metrics: 2026 Research Report, The Bridge Group, June 22, 2026. Survey of 158 B2B companies. <a href={SRC.bridgeAe} className={link}>{SRC.bridgeAe}</a></li>
                            <li>SDR Models &amp; Metrics Report, The Bridge Group, 2025. Survey of 351 B2B companies. <a href={SRC.bridgeSdr} className={link}>{SRC.bridgeSdr}</a></li>
                            <li>Senior Account Executive, New Logo, West posting, Temporal, first published November 2026, checked December 27, 2026. Single employer example. <a href={SRC.temporal} className={link}>{SRC.temporal}</a></li>
                            <li>Senior Account Executive posting, Coworker.ai, checked December 27, 2026. Single employer example. <a href={SRC.coworker} className={link}>{SRC.coworker}</a></li>
                        </ul>
                    </div>

                    <p className="text-grey-600 text-base">
                        <strong>Further reading:</strong>{" "}
                        <Link href="/guides/how-to-hire-senior-account-executive" className={link}>How to Hire a Senior Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-enterprise-account-executive" className={link}>How to Hire an Enterprise Account Executive</Link>
                        {" · "}
                        <Link href="/guides/sales-recruiters-for-account-executives" className={link}>Best Sales Recruiters for Account Executives</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-a-sales-manager" className={link}>How to Hire a Sales Manager</Link>
                        {" · "}
                        <Link href="/guides/account-executive-interview-questions" className={link}>AE Interview Questions</Link>
                        {" · "}
                        <Link href="/hiring-scorecard" className={link}>Hiring Scorecard</Link>
                        {" · "}
                        <Link href="/guides/how-long-does-it-take-to-hire-an-account-executive" className={link}>How Long It Takes to Hire an AE</Link>
                        {" · "}
                        <Link href="/blog/early-stage-sales-comp-first-ae-ote" className={link}>What to Pay Your First AE</Link>
                        {" · "}
                        <Link href="/programs" className={link}>Programs</Link>
                    
                        {" · "}
                        <Link href="/pip-calculator" className={link}>Sales territory PIP calculator</Link>
                        </p>

                </div>
            </section>
        </div>
    );
}
