import type { Metadata } from "next";
import { ChevronRight, HelpCircle, Zap } from "lucide-react";
import Link from "next/link";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "Tech Sales Recruiters for AE and Senior AE Hiring (2027)",
    description:
        "Compare tech sales recruiters nationwide for AE, senior AE and sales manager hiring. Unranked list with The Kas Group first, pricing models and FAQs.",
    path: "/guides/tech-sales-recruiters",
    headline: "Tech Sales Recruiters for AE and Senior AE Hiring (2027)",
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
        bestFor: "B2B SaaS, AI and technology companies hiring AEs, senior AEs and sales managers on Kas Seat or Kas Milestone Search.",
        facts: "That is us, so weigh this list with that in mind. The Kas Group has recruited tech sales and GTM talent nationwide since 2014 from Alpharetta. We focus on SDRs, AEs, senior AEs and sales managers, vetting every AE on quota in dollars, deal size and sales motion. The Kas Group is a separate firm from KAS Placement.",
        sources: [
            { label: "Sales recruiting", href: "/recruit/sales" },
            { label: "Programs and pricing", href: "/programs" },
        ],
    },
    {
        name: "Betts Recruiting",
        url: "https://www.bettsrecruiting.com/",
        bestFor: "Tech and SaaS companies scaling SDR and AE teams with a recruiter subscription or contingency search.",
        facts: "Betts calls itself a go to market recruiting agency for tech, covering sales, marketing and customer success. It offers a recruiter subscription model called RaaS, plus contingency search and executive search, with nearly 15 years of experience hiring SaaS GTM talent.",
        sources: [
            { label: "bettsrecruiting.com", href: "https://www.bettsrecruiting.com/" },
        ],
    },
    {
        name: "Captivate Talent",
        url: "https://www.captivatetalent.com/",
        bestFor: "High growth tech startups hiring across AEs, sales managers, sales engineers and GTM engineers.",
        facts: "Captivate Talent states that it recruits revenue talent exclusively for high growth technology companies across the US and Canada. It runs a go to market team for individual contributors and an executive team for leadership, offering contingency, container and embedded options.",
        sources: [
            { label: "captivatetalent.com", href: "https://www.captivatetalent.com/" },
        ],
    },
    {
        name: "UltraTalent",
        url: "https://ultratalent.com/",
        bestFor: "SaaS, AI and technology companies hiring founding, mid market, enterprise and strategic AEs.",
        facts: "UltraTalent describes itself as a specialist GTM and sales recruitment partner for SaaS, AI and tech companies. Its AE practice screens candidates on multi year quota attainment, deal size and sales motion, and offers contingency and engaged search options.",
        sources: [
            { label: "ultratalent.com", href: "https://ultratalent.com/" },
        ],
    },
    {
        name: "Peak Sales Recruiting",
        url: "https://www.peaksalesrecruiting.com/",
        bestFor: "Enterprise tech and B2B software companies seeking outbound recruiting for quota carrying AEs and sales leaders.",
        facts: "Peak Sales Recruiting is a B2B sales recruiting firm serving employers across the US and Canada, with a dedicated enterprise technology and SaaS practice focused on outbound headhunting for revenue generating roles.",
        sources: [
            { label: "peaksalesrecruiting.com", href: "https://www.peaksalesrecruiting.com/" },
        ],
    },
    {
        name: "TheLIONS",
        url: "https://www.thelions.com/",
        bestFor: "Venture backed tech and enterprise software startups hiring account executives and go to market leaders.",
        facts: "TheLIONS is a technology sales recruiting firm focused on venture backed SaaS, AI and enterprise software companies. Its site highlights searches for founding AEs, enterprise account executives and GTM leaders.",
        sources: [
            { label: "thelions.com", href: "https://www.thelions.com/" },
        ],
    },
    {
        name: "Treeline",
        url: "https://www.treelineinc.com/",
        bestFor: "US technology and B2B companies hiring account executives, BDRs and front line sales managers.",
        facts: "Treeline is a US sales recruiting firm focused exclusively on sales hiring. It works with SaaS, technology and B2B employers nationwide to recruit account executives, business development reps and sales managers.",
        sources: [
            { label: "treelineinc.com", href: "https://www.treelineinc.com/" },
        ],
    },
    {
        name: "SalesFirst Recruiting",
        url: "https://www.salesfirstrecruiting.com/",
        bestFor: "Nationwide technology and B2B employers hiring AEs, SDRs, sales engineers and sales managers.",
        facts: "SalesFirst Recruiting is a nationwide sales recruiting firm headquartered in Tigard, Oregon, with offices in Arizona and Colorado. It lists SaaS and technology among its core industries and offers direct hire, retained search and contract staffing.",
        sources: [
            { label: "salesfirstrecruiting.com", href: "https://www.salesfirstrecruiting.com/" },
        ],
    },
];

const FAQS = [
    {
        q: "Are tech sales recruiters worth it for hiring AEs?",
        a: "Tech sales recruiters are worth it when your open AE, senior AE or sales manager seat requires passive outbound sourcing and strict quota verification. If you are hiring into a crowded software category or a specific ACV band, a specialist saves hiring manager time and reduces the risk of hiring a rep whose past deals do not match your motion.",
    },
    {
        q: "How much does hiring a tech sales recruiter cost in 2027?",
        a: "Pricing depends on the model. Traditional tech sales recruitment agencies charge contingency or retained fees, while fractional and milestone partners offer structured programs. At The Kas Group, Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search is $5,000 for SDR, $7,500 for AE, and $10,000 for Senior AE or Sales Manager. Directed Pursuit is quoted on request.",
    },
    {
        q: "What is the difference between tech sales recruiters and general staffing agencies?",
        a: "Tech sales recruiters focus on software, SaaS, AI and technical B2B motions. They know how to verify ARR quotas, deal cycles, multi stakeholder selling and self sourced pipeline, whereas general staffing firms usually screen across many unrelated departments using keyword matching.",
    },
    {
        q: "Which roles should a tech sales recruiter handle?",
        a: "Most employers use tech sales recruiters for mid market AEs, senior AEs, enterprise AEs, front line sales managers, SDRs and technical sellers such as sales engineers. Director, VP and CRO searches are typically handled on a specialist or retained quote basis.",
    },
];

export default function TechSalesRecruitersPage() {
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
        name: "Tech Sales Recruiters for AE and Senior AE Hiring (2027)",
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
                        Tech Sales Recruiting Guide
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-navy-900 mb-6 leading-tight">
                        Tech Sales Recruiters for AE and Senior AE Hiring (2027)
                    </h1>
                    <p className="text-sm text-grey-500 mb-4">Published December 31, 2026 &middot; Chris Stinson, Managing Director, The Kas Group</p>
                    <p className="text-xl text-grey-500 max-w-2xl leading-relaxed">
                        A short nationwide guide to technology sales recruiters for AE, senior AE and sales manager hiring, listed not ranked with The Kas Group first.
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
                            Tech sales recruiters help software, SaaS and AI employers hire quota carrying AEs, senior AEs and front line sales managers nationwide. The best fit depends on your ACV band, stage and whether you want a monthly program, milestone fee or contingency search. Below is an unranked comparison of eight technology sales recruiting firms with The Kas Group listed first.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-navy-900">
                            National Tech Sales Recruiters (not ranked)
                        </h2>
                        <p className="text-grey-600 leading-relaxed">
                            This list is not ranked. We put The Kas Group first because this is our site, followed by seven technology sales recruiting firms with neutral summaries sourced from each firm&apos;s own website.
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
                        <h2 className="text-3xl font-bold text-navy-900">How The Kas Group Runs Tech Sales Searches</h2>
                        <p className="text-grey-700 leading-relaxed">
                            Every AE, senior AE and sales manager candidate is screened against your deal size, sales cycle and buyer profile before you spend interview time. Employers choose Kas Seat ($5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above), Kas Milestone Search (SDR $5,000, AE $7,500, Senior AE / Sales Manager $10,000) or Directed Pursuit (quoted on request). Director, VP and CRO searches are quoted on a specialist or retained basis. See full details on <Link href="/programs" className={link}>programs and pricing</Link>.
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
                            <li><Link href="/guides/best-recruiters-saas-startups-sales" className={link}>Top SaaS and software sales recruiters</Link></li>
                            <li><Link href="/guides/top-sales-headhunters-us" className={link}>Top US sales recruiters and sales headhunters</Link></li>
                            <li><Link href="/guides/best-recruiting-agencies-b2b-sales" className={link}>B2B sales recruiters and B2B search agencies</Link></li>
                            <li><Link href="/guides/sales-recruiters-atlanta" className={link}>Tech sales recruiters in Atlanta</Link></li>
                            <li><Link href="/programs" className={link}>The Kas Group programs and pricing</Link></li>
                        </ul>
                    </div>

                    <div className="p-10 rounded-[2rem] bg-navy-900 text-white text-center shadow-2xl">
                        <h2 className="text-3xl font-bold mb-4">Hiring a Tech AE or Senior AE?</h2>
                        <p className="text-grey-400 mb-8 max-w-lg mx-auto">
                            Tell The Kas Group your stage, ACV band and target start date. You get a direct read on the market and which program fits.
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
