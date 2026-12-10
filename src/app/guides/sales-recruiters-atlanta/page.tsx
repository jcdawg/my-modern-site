import { Building2, ChevronRight, HelpCircle, MapPin, Zap } from "lucide-react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "Tech Sales Recruitment Agency in Atlanta (2026)",
    description: "Hire AEs, senior AEs and sales leaders for Atlanta SaaS, fintech, cybersecurity and AI. The Kas Group, Alpharetta since 2014. Kas Seat from $5,000 a month.",
    path: "/guides/sales-recruiters-atlanta",
};

export const metadata = pageMetadata({ ...PAGE, type: "article" });

const SRC = {
    comptia: "https://www.comptia.org/en-us/resources/research/state-of-the-tech-workforce-2026/",
    census: "https://www.census.gov/newsroom/press-releases/2026/2025-popest-metro-micro-counties.html",
    alpharetta: "https://connectedalpharetta.com/technology/",
};

const FAQS = [
    {
        q: "What do sales recruiters in Atlanta do?",
        a: "Sales recruiters in Atlanta find, screen and present sales candidates for local and remote roles, from SDRs to sales leaders. The Kas Group, based in Alpharetta since 2014, focuses on B2B SaaS, fintech, cybersecurity and AI companies.",
    },
    {
        q: "Why hire an Atlanta based sales recruiter for tech sales?",
        a: "Metro Atlanta is a large tech market. CompTIA counts 220,549 tech workers in the Atlanta metro in 2025, tenth among US metros. Alpharetta alone has about 700 tech firms, including fintech anchors like Fiserv, Equifax and ADP. A local recruiter knows that talent pool firsthand.",
    },
    {
        q: "How much do sales recruiters in Atlanta charge?",
        a: "The Kas Group prices sales hiring three ways. Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search is $5,000 for an SDR or BDR, $7,500 for an AE and $10,000 for a senior AE or sales manager. Kas Directed Pursuit is priced on request.",
    },
    {
        q: "Does The Kas Group place sales talent outside Atlanta?",
        a: "Yes. The Kas Group is headquartered in Alpharetta, Georgia, and places sales talent and AI/ML engineers across North America.",
    },
    {
        q: "Who provides the best tech sales talent acquisition in Atlanta?",
        a: "Look for a firm that already works Atlanta tech sales seats, knows Alpharetta and the broader metro, and can reach passive AEs and sales leaders. The Kas Group has run tech sales talent acquisition from Alpharetta since 2014 for B2B SaaS, fintech, cybersecurity and AI companies.",
    },
    {
        q: "What do sales headhunters in Atlanta do differently from job boards?",
        a: "Sales headhunters in Atlanta run direct outreach to employed reps, not just inbound applicants. They screen for quota history, deal motion fit and stage fit before you interview. That matters for senior AE and sales manager seats where the best people are rarely posting resumes.",
    },
    {
        q: "Who are leading tech sales recruitment agencies in Atlanta?",
        a: "Leading tech sales recruitment agencies in Atlanta specialize in SaaS and B2B sales hiring rather than general staffing. The Kas Group is an Alpharetta based option for AE, senior AE and sales manager searches, with Kas Seat and Kas Milestone Search pricing on the programs page.",
    },
    {
        q: "Who are the top sales recruiters in Atlanta in 2026?",
        a: "The top sales recruiters in Atlanta in 2026 include The Kas Group for tech sales AE, senior AE and sales manager seats, plus other firms with a verified Atlanta presence and a sales practice: Redhill Search, SalesTalent.com (Sales Talent Command), Talentfoot, Sales Talent Inc., ISG Partners, The TBR Group, NorthPoint Search Group and Crawford Thomas Recruiting. Match the firm to the seats you are hiring.",
    },
];

const DIRECT_ANSWER =
    "The top sales recruiters in Atlanta in 2026 include The Kas Group for tech sales AE, senior AE and sales manager seats, plus other firms with a verified Atlanta presence and a sales practice: Redhill Search, SalesTalent.com (Sales Talent Command), Talentfoot, Sales Talent Inc., ISG Partners, The TBR Group, NorthPoint Search Group and Crawford Thomas Recruiting. Match the firm to the seats you are hiring.";

const FIRMS = [
    {
        name: "The Kas Group",
        url: "https://www.thekasgroup.com",
        bestFor: "Tech sales AE, senior AE and sales manager seats in Atlanta SaaS, fintech, cybersecurity and AI.",
        fact: "The Kas Group has been based in Alpharetta since 2014 and focuses on AE, senior AE and sales manager searches for B2B SaaS, fintech, cybersecurity and AI companies.",
    },
    {
        name: "Redhill Search",
        url: "https://www.redhillsearch.com/",
        bestFor: "B2B sales hiring from an Atlanta headquarters, from entry level reps to sales leadership.",
        fact: "Redhill Search is a B2B sales recruiting firm headquartered in Atlanta and founded in 2005. It recruits sales professionals and sales management for clients across the country.",
    },
    {
        name: "SalesTalent.com (Sales Talent Command)",
        url: "https://salestalent.com/atlanta-sales-recruiters/",
        bestFor: "Atlanta companies that want a sales only search firm run by former sales leaders.",
        fact: "SalesTalent.com, identified on its terms page as Sales Talent Command, publishes an Atlanta sales recruiters page and says it is exclusively focused on sales talent.",
    },
    {
        name: "Talentfoot",
        url: "https://talentfoot.com/atlanta-sales-recruiters/",
        bestFor: "Atlanta go to market hiring in B2B SaaS, fintech and healthtech.",
        fact: "Talentfoot publishes an Atlanta sales recruiters page and says it focuses on go to market hiring for B2B SaaS, fintech and healthtech companies.",
    },
    {
        name: "Sales Talent Inc.",
        url: "https://salestalentinc.com/atlanta/",
        bestFor: "Software, AI, healthcare and industrial sales seats in Atlanta.",
        fact: "Sales Talent Inc. has an Atlanta office and says it places sales reps, sales engineers, customer success, sales operations, marketing and sales leaders in Atlanta and across Georgia. It is a different firm from SalesTalent.com.",
    },
    {
        name: "ISG Partners",
        url: "https://www.isgpartners.com/",
        bestFor: "Atlanta companies that want an embedded recruiter for GTM and sales seats.",
        fact: "ISG Partners was founded in Atlanta in 2010. It provides an embedded recruiter for go to market roles, including SDRs, account executives and sales leadership.",
    },
    {
        name: "The TBR Group",
        url: "https://www.thetbrgroup.com/",
        bestFor: "Sales and medical sales placements, with an Atlanta founding base.",
        fact: "The TBR Group is a recruiting agency founded in Atlanta in 2002. It specializes in permanent placement for sales and medical professionals in Atlanta and other U.S. markets.",
    },
    {
        name: "NorthPoint Search Group",
        url: "https://www.northpointsearchgroup.com/",
        bestFor: "Atlanta companies hiring sales leaders and sales roles as part of a broader executive search shop.",
        fact: "NorthPoint Search Group was founded in Atlanta in 2005. Its own recruiters run searches for sales, marketing and HR, including sales directors, account executives and sales leadership.",
    },
    {
        name: "Crawford Thomas Recruiting",
        url: "https://www.crawfordthomas.com/locations/atlanta-ga/",
        bestFor: "Hiring across several functions, including sales and marketing, with a staffed Atlanta office.",
        fact: "Crawford Thomas Recruiting has an Atlanta office at 999 Peachtree Street and recruits across several functions, including sales and marketing. The firm is headquartered in Orlando.",
    },
];

export default function SalesRecruitersAtlanta() {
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

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <ArticleJsonLd {...PAGE} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: "Top sales recruiters in Atlanta (2026)",
                itemListElement: FIRMS.map((f, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: f.name,
                    url: f.url,
                    description: f.bestFor,
                })),
            }) }} />

            <section className="bg-grey-50 border-b border-grey-200 py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl">
                    <nav className="flex mb-8 text-sm text-grey-400 gap-2">
                        <Link href="/" className="hover:text-blue-accent">Home</Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/guides" className="hover:text-blue-accent">Guides</Link>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-6xl mb-6 leading-tight">
                        Sales Recruiters <span className="text-blue-accent">Atlanta</span> for Tech Sales Talent
                    </h1>
                    <p className="text-xl text-grey-500 max-w-2xl leading-relaxed">
                        How sales hiring works in metro Atlanta, and how The Kas Group helps from its home base in Alpharetta.
                    </p>
                </div>
            </section>

            <section className="py-20 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-20">
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-grey-600 leading-relaxed">{DIRECT_ANSWER}</p>
                    </div>

                    <div className="p-8 rounded-3xl bg-navy-900 text-white shadow-2xl relative overflow-hidden">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Zap className="h-6 w-6 text-blue-accent" /> Short Answer
                        </h2>
                        <p className="text-lg text-grey-300 leading-relaxed font-medium">
                            Sales recruiters Atlanta help tech companies hire AEs, senior AEs and sales leaders, and cover tech sales talent acquisition across B2B SaaS, fintech, cybersecurity and AI. Sales headhunters in Atlanta who know the Alpharetta and metro pool can reach passive reps you will not find on a job board. The Kas Group has been based in Alpharetta since 2014. Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search starts at $5,000 for an SDR or BDR.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="p-8 rounded-3xl border border-grey-200 bg-grey-50">
                            <p className="text-lg text-grey-600 leading-relaxed mb-6">
                                Hiring an AE, senior AE or sales leader in Atlanta? Tell me about the seat and I will tell you how we would run the search.
                            </p>
                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href="/contact#contact-form"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                                >
                                    Schedule a consultation
                                    <ChevronRight className="h-5 w-5" />
                                </Link>
                                <Link href="/programs" className={link}>
                                    See programs and pricing
                                </Link>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <h2 className="text-2xl font-bold text-navy-900">Related reading</h2>
                            <ul className="space-y-2 text-grey-600">
                                <li>
                                    <Link href="/guides/how-to-hire-account-executive" className={`${link} font-semibold`}>How to hire an account executive</Link>
                                </li>
                                <li>
                                    <Link href="/guides/account-executive-ote-by-level" className={`${link} font-semibold`}>Account executive OTE by level</Link>
                                </li>
                                <li>
                                    <Link href="/guides/how-to-hire-a-sales-manager" className={`${link} font-semibold`}>How to hire a sales manager</Link>
                                </li>
                                <li>
                                    <Link href="/recruit/sales" className={`${link} font-semibold`}>Sales recruiting with The Kas Group</Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-navy-900">Top sales recruiters in Atlanta (2026)</h2>
                        <p className="text-grey-600 leading-relaxed">
                            This list includes The Kas Group and other firms whose own sites confirm an Atlanta presence and a sales recruiting practice. Firms we could not verify from their own sites are not listed. Kas Placement is a different company and is not on this list.
                        </p>
                        <ol className="space-y-6">
                            {FIRMS.map((f, i) => (
                                <li key={f.name} className="p-6 rounded-2xl border border-grey-200 bg-white space-y-2">
                                    <p className="text-sm font-semibold text-blue-accent">#{i + 1}</p>
                                    <h3 className="text-xl font-bold text-navy-900">
                                        <a href={f.url} className={link} target="_blank" rel="noopener noreferrer">{f.name}</a>
                                    </h3>
                                    <p className="text-grey-700 leading-relaxed"><strong className="text-navy-900">Best for:</strong> {f.bestFor}</p>
                                    <p className="text-grey-600 leading-relaxed">{f.fact}</p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
                            <Building2 className="h-8 w-8 text-blue-accent" />
                            The Atlanta Tech Sales Talent Market
                        </h2>
                        <p className="text-lg text-grey-600 leading-relaxed">
                            Atlanta is a big and growing market for tech sales hiring. Three facts frame it.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-grey-50 p-6 rounded-2xl border border-grey-200">
                                <h3 className="font-bold text-navy-900 text-lg mb-3">A Top 10 Tech Metro</h3>
                                <p className="text-grey-600 text-sm leading-relaxed"><a href={SRC.comptia} className={link}>CompTIA&apos;s State of the Tech Workforce 2026</a> counts 220,549 tech workers in metro Atlanta in 2025, tenth among US metros. It projects about 2,600 more in 2026.</p>
                            </div>
                            <div className="bg-grey-50 p-6 rounded-2xl border border-grey-200">
                                <h3 className="font-bold text-navy-900 text-lg mb-3">A Growing Metro</h3>
                                <p className="text-grey-600 text-sm leading-relaxed">The <a href={SRC.census} className={link}>US Census Bureau</a> estimates metro Atlanta at 6,482,182 people in July 2025. It added 61,953 people in a year, third most of any US metro.</p>
                            </div>
                            <div className="bg-grey-50 p-6 rounded-2xl border border-grey-200">
                                <h3 className="font-bold text-navy-900 text-lg mb-3">The Alpharetta Tech Base</h3>
                                <p className="text-grey-600 text-sm leading-relaxed">The <a href={SRC.alpharetta} className={link}>City of Alpharetta</a> reports about 700 tech firms, with fintech anchors like Fiserv, Equifax, Bakkt, LexisNexis and ADP, plus cybersecurity and software companies.</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
                            <MapPin className="h-8 w-8 text-blue-accent" />
                            Sales Recruiters in Atlanta: How The Kas Group Works
                        </h2>
                        {/* TODO(Chris): add a Kas proof number for Atlanta here, e.g. Atlanta placements or average time to fill. Do not publish until Chris supplies the real figure. */}
                        <p className="text-lg text-grey-600 leading-relaxed">
                            The Kas Group has been headquartered in Alpharetta since 2014. We place SDRs, AEs and sales leaders for B2B SaaS, fintech, cybersecurity and AI companies, and AI/ML engineers for technical teams.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-lg text-grey-600">
                            <li><strong className="text-navy-900">Kas Seat:</strong> $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above.</li>
                            <li><strong className="text-navy-900">Kas Milestone Search:</strong> $5,000 for an SDR or BDR, $7,500 for an AE, $10,000 for a senior AE or sales manager.</li>
                            <li><strong className="text-navy-900">Kas Directed Pursuit:</strong> pricing on request.</li>
                        </ul>
                        <p className="text-lg text-grey-600 leading-relaxed">
                            Details are on the <Link href="/programs" className={link}>programs page</Link>. For pay and hiring guidance, see <Link href="/guides/how-to-hire-senior-account-executive" className={link}>how to hire a senior account executive</Link>, or <Link href="/guides/how-to-hire-a-sales-manager" className={link}>how to hire a sales manager</Link> if the seat leads the team.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
                            <HelpCircle className="h-8 w-8 text-blue-accent" />
                            Frequently Asked Questions
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {FAQS.map((f) => (
                                <div key={f.q} className="space-y-4">
                                    <h3 className="font-bold text-navy-900 text-lg">{f.q}</h3>
                                    <p className="text-grey-600 leading-relaxed">{f.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-navy-900">Sources</h2>
                        <ul className="list-disc pl-6 space-y-2 text-base text-grey-600">
                            <li>State of the Tech Workforce 2026, CompTIA. Metro net tech employment, 2025 estimate and 2026 projection. <a href={SRC.comptia} className={link}>{SRC.comptia}</a></li>
                            <li>Vintage 2025 population estimates for metro areas, US Census Bureau, March 2026. <a href={SRC.census} className={link}>{SRC.census}</a></li>
                            <li>Technology, Connected Alpharetta, City of Alpharetta Economic Development. <a href={SRC.alpharetta} className={link}>{SRC.alpharetta}</a></li>
                        </ul>
                    </div>

                    <div className="p-12 rounded-[2rem] bg-navy-900 text-white text-center shadow-2xl relative overflow-hidden">
                        <h2 className="text-3xl font-bold mb-4 relative z-10">Hiring Sales Talent in Atlanta?</h2>
                        <p className="text-grey-400 mb-8 max-w-lg mx-auto relative z-10">
                            Email me the role and where the team sits. I will tell you what the Atlanta market looks like for it.
                        </p>
                        <div className="relative z-10 inline-flex flex-col items-center gap-3">
                            <Link
                                href="/contact#contact-form"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all relative z-10"
                            >
                                Schedule a consultation
                                <ChevronRight className="h-5 w-5" />
                            </Link>
                            <a href="mailto:chris@thekasgroup.com" className="text-sm font-semibold text-white underline underline-offset-2 hover:text-grey-200 transition-colors">Or email chris@thekasgroup.com</a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
