import type { Metadata } from "next";
import { ChevronRight, HelpCircle, Zap } from "lucide-react";
import Link from "next/link";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "Top US Sales Recruiters and Sales Headhunters (2027)",
    description:
        "Compare top US sales recruiters and sales headhunters for AE, senior AE and sales manager hiring. Unranked national roundup with verified firm facts.",
    path: "/guides/top-sales-headhunters-us",
    headline: "Top US Sales Recruiters and Sales Headhunters (2027)",
};

export const metadata: Metadata = {
    ...pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" }),
    title: { absolute: PAGE.title },
};

type Firm = {
    name: string;
    url: string;
    bestFor: string;
    facts: string;
    sources: { label: string; href: string }[];
};

const FIRMS: Firm[] = [
    {
        name: "The Kas Group",
        url: SITE_URL,
        bestFor: "B2B SaaS, AI and growth stage companies hiring AEs, senior AEs and sales managers on Kas Seat or Kas Milestone Search.",
        facts: "That is us, so weigh this list with that in mind. The Kas Group has recruited sales and GTM talent nationwide since 2014 from Alpharetta. We recruit SDRs, AEs, senior AEs and sales managers, and screen every AE on quota in dollars and the deals they actually ran. Note that The Kas Group is a separate firm from KAS Placement.",
        sources: [
            { label: "Sales recruiting", href: "/recruit/sales" },
            { label: "Programs and pricing", href: "/programs" },
        ],
    },
    {
        name: "SalesFirst Recruiting",
        url: "https://www.salesfirstrecruiting.com/",
        bestFor: "B2B companies in SaaS, manufacturing, industrial, logistics or health hiring AEs, SDRs and sales managers nationwide.",
        facts: "SalesFirst Recruiting is a nationwide sales recruiting and staffing firm headquartered in Tigard, Oregon, with additional offices in Arizona and Colorado. It recruits SDRs, BDRs, account executives, sales managers, sales engineers and sales leaders, and offers direct hire, retained search, contract staffing and temp to hire.",
        sources: [
            { label: "salesfirstrecruiting.com", href: "https://www.salesfirstrecruiting.com/" },
        ],
    },
    {
        name: "Blue Signal",
        url: "https://bluesignal.com/",
        bestFor: "US companies hiring enterprise, technical or territory sales talent, including account executives, across B2B industries.",
        facts: "Blue Signal is a US executive search and recruiting firm with a dedicated sales recruiting practice covering B2B sales, enterprise software, telecom and industrial markets. It handles individual contributor AE searches as well as sales leadership roles nationwide.",
        sources: [
            { label: "bluesignal.com", href: "https://bluesignal.com/" },
        ],
    },
    {
        name: "Betts Recruiting",
        url: "https://www.bettsrecruiting.com/",
        bestFor: "Tech and SaaS companies scaling SDR and AE teams across major US hubs through a recruiter subscription or contingency search.",
        facts: "Betts calls itself a go to market recruiting agency for tech, covering sales, marketing and customer success. It offers a recruiter subscription model it calls RaaS, plus contingency search and executive search, and lists nearly 15 years of experience hiring GTM talent for SaaS companies.",
        sources: [
            { label: "bettsrecruiting.com", href: "https://www.bettsrecruiting.com/" },
        ],
    },
    {
        name: "Peak Sales Recruiting",
        url: "https://www.peaksalesrecruiting.com/",
        bestFor: "B2B companies looking for an outbound sales headhunter focused on mid market and enterprise AEs and sales leaders.",
        facts: "Peak Sales Recruiting is a B2B sales recruiting firm serving clients across the US and Canada. Its site emphasizes outbound headhunting for revenue generating sales roles across SaaS, enterprise technology, manufacturing and business services.",
        sources: [
            { label: "peaksalesrecruiting.com", href: "https://www.peaksalesrecruiting.com/" },
        ],
    },
    {
        name: "Talentfoot",
        url: "https://talentfoot.com/sales-recruiting-new/",
        bestFor: "Growth stage and enterprise B2B teams hiring account executives, sales managers and revenue leaders nationwide.",
        facts: "Talentfoot is a US executive search and sales recruiting firm specializing in digital, SaaS and B2B sales talent. Its sales recruiting practice covers account executives, sales directors and commercial leaders across the United States.",
        sources: [
            { label: "talentfoot.com", href: "https://talentfoot.com/sales-recruiting-new/" },
        ],
    },
    {
        name: "Pinnacle Sales Recruitment",
        url: "https://pinnaclesalesrecruitment.com/",
        bestFor: "B2B organizations seeking a dedicated US sales recruiting agency for quota carrying reps and front line managers.",
        facts: "Pinnacle Sales Recruitment focuses exclusively on placing B2B sales professionals across the United States, including account executives, business development reps and regional sales managers across technology and commercial sectors.",
        sources: [
            { label: "pinnaclesalesrecruitment.com", href: "https://pinnaclesalesrecruitment.com/" },
        ],
    },
    {
        name: "Treeline",
        url: "https://www.treelineinc.com/",
        bestFor: "US companies hiring B2B sales reps and managers that want structured sales search and hiring support.",
        facts: "Treeline is a US sales recruiting firm focused exclusively on sales hiring. Its site highlights searches for account executives, business development reps and sales managers for SaaS, tech and B2B employers nationwide.",
        sources: [
            { label: "treelineinc.com", href: "https://www.treelineinc.com/" },
        ],
    },
];

const FAQS = [
    {
        q: "What are the top sales recruiting firms in the USA in 2027?",
        a: "This guide lists eight US sales recruiters and sales headhunters, not ranked, with The Kas Group first: The Kas Group, SalesFirst Recruiting, Blue Signal, Betts Recruiting, Peak Sales Recruiting, Talentfoot, Pinnacle Sales Recruitment and Treeline. The right choice depends on your industry, AE deal size, role level and preferred fee model.",
    },
    {
        q: "How much does hiring a US sales recruiter cost?",
        a: "Fee models vary by firm. Many traditional agencies work on contingency or retained search, while fractional and milestone firms publish structured programs. At The Kas Group, Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search is $5,000 for SDR, $7,500 for AE, and $10,000 for Senior AE or Sales Manager. Directed Pursuit and executive Director, VP or CRO searches are quoted on request.",
    },
    {
        q: "What is the difference between a sales headhunter and a general staffing agency?",
        a: "A sales headhunter actively recruits passive, quota carrying AEs, senior AEs and sales managers who are not applying to job boards. General staffing agencies tend to rely on inbound applicants and cover many unrelated job functions rather than verifying deal size, sales cycle and quota attainment.",
    },
    {
        q: "When should an employer use a national US sales recruiter instead of a local agency?",
        a: "Use a national sales recruiter when your AE or sales manager role is remote, covers a regional or national territory, or requires niche B2B SaaS or technical selling experience that is scarce in a single metro area.",
    },
];

export default function TopSalesHeadhuntersUS() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Top US Sales Recruiters and Sales Headhunters (2027)",
        url: `${SITE_URL}${PAGE.path}`,
        itemListOrder: "https://schema.org/ItemListOrderUnordered",
        numberOfItems: FIRMS.length,
        itemListElement: FIRMS.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "Organization",
                name: f.name,
                url: f.url,
                description: `Best for: ${f.bestFor}`,
            },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
            { "@type": "ListItem", position: 3, name: PAGE.headline, item: `${SITE_URL}${PAGE.path}` },
        ],
    };

    const link = "text-blue-accent hover:underline";

    return (
        <div className="bg-white">
            <ArticleJsonLd
                title={PAGE.title}
                description={PAGE.description}
                path={PAGE.path}
                headline={PAGE.headline}
                author={{ jobTitle: "Managing Director" }}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

            <section className="relative py-20 lg:py-28 bg-grey-50 border-b border-grey-200 overflow-hidden">
                <div className="mx-auto max-w-4xl px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-accent/10 text-blue-accent text-xs font-bold uppercase tracking-wider mb-6">
                        National Sales Recruiting Guide
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-navy-900 mb-6 leading-tight">
                        Top US Sales Recruiters and Sales Headhunters (2027)
                    </h1>
                    <p className="text-sm text-grey-500 mb-4">Updated December 31, 2026 &middot; Chris Stinson, Managing Director, The Kas Group</p>
                    <p className="text-xl text-grey-500 max-w-2xl leading-relaxed">
                        An unranked national roundup of US sales recruiters and sales recruitment agencies for AE, senior AE and sales manager hiring, with The Kas Group listed first.
                    </p>
                </div>
            </section>

            <section className="py-16 lg:py-24">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-14">
                    <div className="p-8 rounded-3xl bg-navy-900 text-white shadow-xl">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Zap className="h-6 w-6 text-blue-accent" />
                            Direct answer
                        </h2>
                        <p className="text-lg text-grey-300 leading-relaxed">
                            US employers hiring AEs, senior AEs or sales managers get the best results from specialist sales headhunters that verify quota history and deal size rather than forwarding job board resumes. Below are eight US sales recruiting firms (not ranked, with The Kas Group first), covering B2B SaaS, technology and broader commercial sales. For software and tech focused searches, also see our <Link href="/guides/tech-sales-recruiters" className="text-blue-accent hover:underline font-semibold">tech sales recruiters</Link> guide.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-navy-900">
                            US Sales Recruiters and Sales Headhunters (not ranked)
                        </h2>
                        <p className="text-grey-600 leading-relaxed">
                            This list is not ranked. We list The Kas Group first because this is our site, followed by seven national US sales recruiting firms with neutral descriptions drawn from each firm&apos;s own public website.
                        </p>
                        <div className="space-y-6">
                            {FIRMS.map((firm) => (
                                <div key={firm.name} className="p-8 rounded-2xl border border-grey-200 bg-grey-50/50 space-y-3">
                                    <h3 className="text-2xl font-bold text-navy-900">
                                        {firm.url === SITE_URL ? (
                                            <Link href="/recruit/sales" className={link}>{firm.name}</Link>
                                        ) : (
                                            <a href={firm.url} target="_blank" rel="noopener noreferrer" className={link}>{firm.name}</a>
                                        )}
                                    </h3>
                                    <p className="text-sm font-semibold text-navy-900">
                                        Best for: <span className="font-normal text-grey-700">{firm.bestFor}</span>
                                    </p>
                                    <p className="text-grey-700 leading-relaxed">{firm.facts}</p>
                                    <p className="text-xs text-grey-500">
                                        Source:{" "}
                                        {firm.sources.map((s, idx) => (
                                            <span key={s.href}>
                                                {idx > 0 ? ", " : ""}
                                                {s.href.startsWith("/") ? (
                                                    <Link href={s.href} className={link}>{s.label}</Link>
                                                ) : (
                                                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a>
                                                )}
                                            </span>
                                        ))}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-navy-900">How to Choose a US Sales Headhunter</h2>
                        <p className="text-grey-700 leading-relaxed">
                            Match the recruiting firm to the exact seat you are filling. For AE, senior AE and sales manager roles, ask how the recruiter verifies quota attainment, average deal size and self sourced pipeline before presenting a candidate. Director, VP and CRO searches are typically handled on a specialist or retained quote basis rather than standard AE programs.
                        </p>
                        <p className="text-grey-700 leading-relaxed">
                            At The Kas Group, employers choose between Kas Seat ($5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above), Kas Milestone Search (SDR $5,000, AE $7,500, Senior AE / Sales Manager $10,000) or Directed Pursuit (quoted on request). Review full details on our <Link href="/programs" className={link}>programs and pricing page</Link>.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
                            <HelpCircle className="h-8 w-8 text-blue-accent" />
                            Frequently Asked Questions
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {FAQS.map((f) => (
                                <div key={f.q} className="space-y-3">
                                    <h3 className="font-bold text-navy-900 text-lg">{f.q}</h3>
                                    <p className="text-grey-600 leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold text-navy-900">Related Guides</h2>
                        <ul className="list-disc pl-6 space-y-2 text-grey-700">
                            <li><Link href="/guides/tech-sales-recruiters" className={link}>Tech sales recruiters for AE and senior AE hiring</Link></li>
                            <li><Link href="/guides/best-recruiters-saas-startups-sales" className={link}>Top SaaS and software sales recruiters</Link></li>
                            <li><Link href="/guides/best-recruiting-agencies-b2b-sales" className={link}>B2B sales recruiters and B2B search agencies</Link></li>
                            <li><Link href="/guides/sales-recruiters-for-account-executives" className={link}>Account executive recruiters for B2B tech and SaaS</Link></li>
                            <li><Link href="/programs" className={link}>The Kas Group recruiting programs and pricing</Link></li>
                        </ul>
                    </div>

                    <div className="p-10 rounded-[2rem] bg-navy-900 text-white text-center shadow-2xl">
                        <h2 className="text-3xl font-bold mb-4">Hiring an AE, Senior AE or Sales Manager?</h2>
                        <p className="text-grey-400 mb-8 max-w-lg mx-auto">
                            Share your role, ACV band and target start window. We will give you a straight read on the search.
                        </p>
                        <Link
                            href="/contact?topic=sales"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                        >
                            Schedule a consultation
                            <ChevronRight className="h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
