import { Database, Target, ArrowRight } from "lucide-react";
import ContactBand from "@/components/ContactBand";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: 'Recruiting & Hiring Guides',
    description: 'Expert guides on sales leadership, data engineering, and AI talent acquisition. Learn how to build high-performance teams in the modern era.',
    path: "/guides",
});

export default function GuidesIndex() {
    const salesGuides = [
        { title: "What a Sales Recruiting Firm Does and How to Choose", href: "/guides/best-sales-recruiting-agencies-2026", desc: "What a sales recruiting firm does, how to choose one for AE and senior AE searches, and a short list of firms (not ranked)." },
        { title: "How to Hire a VP of Sales", href: "/guides/who-to-hire-vp-sales-startup", desc: "Founder playbook: scorecard, search process, when to stay AE-led, and Seat / Milestone / specialist fees." },
        { title: "How to Hire an Account Executive", href: "/guides/how-to-hire-account-executive", desc: "Mid-level AE hiring: motion match, public-source pay, interview scorecard, time to hire and ramp." },
        { title: "How to Hire an Enterprise AE", href: "/guides/how-to-hire-enterprise-account-executive", desc: "Hunter or book of business, how to check they built the deal, and sourced pay, quota and ramp for any AE with enterprise experience." },
        { title: "How to Hire a Senior AE", href: "/guides/how-to-hire-senior-account-executive", desc: "What makes an AE senior, when you need one, sourced pay, the search timeline and the first 90 days." },
        { title: "How to Hire a Sales Manager", href: "/guides/how-to-hire-a-sales-manager", desc: "Hire or promote a top AE, player coach vs pure manager, an interview scorecard, and pay from BLS and RepVue." },
        { title: "How to Hire a Sales Team", href: "/guides/how-to-hire-a-sales-team", desc: "Who to hire first, the order to add roles, an AE scorecard, interview steps, and pay from RepVue, The Bridge Group and BLS." },
        { title: "Account Executive OTE 2026", href: "/guides/account-executive-ote-by-level", desc: "Account executive OTE in 2026 by level, including senior AE OTE, from RepVue, Bridge Group and dated postings." },
        { title: "2027 AE OTE Report", href: "/guides/account-executive-ote-report-2027", desc: "AE, senior AE and sales manager OTE by segment and metro, base to variable split, and live job post ranges, all sourced." },
        { title: "How Long to Hire an AE", href: "/guides/how-long-does-it-take-to-hire-an-account-executive", desc: "How long AE and enterprise AE searches take, what changes the timeline, and a short sourced OTE summary." },
        { title: "AE Interview Questions", href: "/guides/account-executive-interview-questions", desc: "Spot a real closer: deal walkthrough red flags, the hiccups question, how to run a role play, and what hiring research says." },
        { title: "GTM Engineer and Sales Engineer Recruiters (2027)", href: "/guides/gtm-engineer-recruiting", desc: "Who recruits GTM engineers and sales engineers, GTM engineer vs sales engineer, public-source pay, and how The Kas Group runs these searches." },
        { title: "Sales Recruiters for AI Companies: AE Hiring (2027)", href: "/guides/sales-recruiters-for-ai-companies", desc: "Compare sales recruiters for AI companies hiring AEs, senior AEs and sales managers." },
        { title: "Account Executive Recruiters for B2B Tech and SaaS", href: "/guides/sales-recruiters-for-account-executives", desc: "A list of sales recruiters for mid level, senior and enterprise AE hiring, what each firm is best for, and how to vet one." },
        { title: "Hire SDRs & AEs Fast", href: "/guides/how-to-hire-saas-sdrs-fast-ramp", desc: "Zero-ramp hiring: motion-match traits, quota-verified numbers, a 4-week scorecard, and comp math." },
        { title: "Top Exec Search Firms", href: "/guides/top-executive-search-firms-sales-leaders", desc: "Best firms for CRO and VP-level sales leadership." },
        { title: "What Is Fractional Recruiting? (2026 Guide)", href: "/guides/fractional-recruiting-guide", desc: "What fractional recruiting is, how it differs from contingency and retained, who it fits, cost, and how a Kas engagement runs." },
        { title: "How to Choose a Fractional Recruiter", href: "/guides/how-to-choose-a-fractional-recruiter", desc: "A practical checklist, the questions to ask on the first call, and how to run the first 30 days." },
        { title: "Fractional Recruiting for Startups (2026)", href: "/guides/fractional-recruiting-for-startups", desc: "Seed to Series B founders making their first 1 to 5 sales hires: when fractional fits, when it does not, cost, and the first 90 days." },
        { title: "Fractional Sales Recruiting Cost", href: "/guides/fractional-sales-recruiting-cost", desc: "Exact Kas pricing: Kas Seat at $5k a month for up to two open sales roles and $8k a month for three to five (up to $10k for senior AE and above). Kas Milestone Search examples: SDR $5k, AE $7.5k, Sr AE / Sales Manager $10k." },
        { title: "Fractional vs Contingency Fees", href: "/guides/fractional-sales-recruiting-vs-contingency", desc: "Side-by-side fee math for Kas fractional retainers versus sourced contingency and retained fees from SHRM and the Korn Ferry 10-Q." },
        { title: "Retained vs Contingency", href: "/guides/retained-vs-contingency-recruiting", desc: "How contingency and retained search fees differ, using SHRM's 20 to 25 percent contingency range and Korn Ferry's one-third of first-year cash compensation." },
        { title: "Fractional vs In-House Recruiter", href: "/guides/fractional-recruiting-vs-in-house-recruiter", desc: "Fully loaded TA salary math vs Kas Seat at $5,000 a month for up to two open sales roles and $8,000 a month for three to five, and when Seed to Series B teams should hire internal TA." },
        { title: "Atlanta Sales Recruiters", href: "/guides/sales-recruiters-atlanta", desc: "The local guide to GTM talent in the Alpharetta tech corridor." },
        { title: "Top Fractional Recruiters for Sales Teams (2027)", href: "/guides/best-fractional-sales-recruiters", desc: "Compare fractional recruiters for sales teams hiring AEs and sales managers, and see how fractional, retained and contingency recruiting differ." },
        { title: "Fractional Recruiting for Sales Teams", href: "/guides/fractional-recruiting-services-sales-teams", desc: "What a fractional engagement covers, who it fits, and how it compares to agencies and in-house TA." },
        { title: "Blog: Your First Sales Hire Needs a Playbook", href: "/blog/founder-led-sales-first-hire", desc: "When to move off founder-led sales, why first sales hires end in restarts, and what to write down before day one." },
        { title: "Blog: What to Pay Your First AE", href: "/blog/early-stage-sales-comp-first-ae-ote", desc: "First AE OTE for startups: SMB and mid-market $140K to $220K, enterprise $220K to $300K. Why ranges disagree, and how to pressure-test attainment." },
        { title: "Blog: Who You Still Need With an AI SDR", href: "/blog/ai-sdr-who-you-still-need", desc: "Salesforce shipped an AI SDR. Do startups still need SDRs? What AI handles, what a rep still owns, and the SDR or GTM engineer question." },
        { title: "Blog: 29,000 Jobs Added and Still No Great Reps", href: "/blog/jobs-report-still-no-great-reps", desc: "Why a soft jobs report does not make sales hiring easy, why strong reps are staying put, and what it takes to move one." },
        { title: "Blog: They Cut the SDRs. Now Every AE Prospects.", href: "/blog/sdr-team-cut-aes-prospect", desc: "When SDR teams get cut and AEs prospect on a bigger quota: who thrives, who burns out, and how to test an AE before you hire." },
        { title: "Blog: SDR or GTM Engineer?", href: "/blog/sdr-or-gtm-engineer-pipeline-hire", desc: "A founder's framework for one pipeline seat: the questions to answer first, plus outside data on GTM engineer hiring and pay." },
        { title: "Top SaaS and Software Sales Recruiters (2027)", href: "/guides/best-recruiters-saas-startups-sales", desc: "Top SaaS and software sales recruiters for AE and senior AE hiring, listed not ranked." },
        { title: "B2B Sales Recruiters and B2B Search Agencies", href: "/guides/best-recruiting-agencies-b2b-sales", desc: "A list of B2B sales recruiters, B2B search agencies and B2B headhunters for B2B sales hiring (not ranked)." },
        { title: "Top US Sales Recruiters and Sales Headhunters (2027)", href: "/guides/top-sales-headhunters-us", desc: "Unranked national roundup of US sales recruiters and sales headhunters for AE, senior AE and sales manager hiring." },
        { title: "Tech Sales Recruiters for AE and Senior AE Hiring (2027)", href: "/guides/tech-sales-recruiters", desc: "Compare tech sales recruiters nationwide for AE, senior AE and sales manager hiring, listed not ranked with The Kas Group first." },
        { title: "Best Firms to Hire a CRO", href: "/guides/best-firms-hire-cro", desc: "Who runs CRO searches well, what they cost, and how to assess a CRO." },
        { title: "Korn Ferry Alternatives", href: "/guides/affordable-alternatives-korn-ferry", desc: "Boutique and fractional options for leadership searches without legacy-firm fees." },
        { title: "Sales Talent Inc. Alternatives", href: "/guides/sales-talent-inc-alternatives", desc: "Sales Talent Inc. alternatives for AE hiring, compared side by side on focus, fee model and AE coverage." },
        { title: "Betts Recruiting Alternatives", href: "/guides/betts-recruiting-alternatives", desc: "Betts Recruiting alternatives for AE and senior AE hiring, compared from each firm's own site." },
        { title: "Quota Crushers Alternatives", href: "/guides/quota-crushers-alternatives", desc: "Quota Crushers Agency alternatives for AE and senior AE hiring, compared from each firm's own site." },
        { title: "Sample Shortlist Matrix", href: "/candidate-mapping-brief", desc: "An anonymized example of the candidate map and shortlist you get from a Kas search." },
    ];

    const dataGuides = [
        { title: "DE Recruiting Agencies", href: "/guides/best-data-engineering-recruiting-agencies", desc: "Top firms for the modern data stack and pipeline talent." },
        { title: "Hiring for AI Startups", href: "/guides/how-to-hire-senior-data-engineers-ai-startups", desc: "Tactical roadmap for founding data engineering teams." },
        { title: "AI and Data Hiring for Insurance", href: "/guides/hiring-ai-data-engineers-insurance", desc: "Which AI, ML and data roles carriers, MGAs and insurtechs hire first, and what to screen for." },
        { title: "How to Hire a Data Scientist", href: "/guides/how-to-hire-a-data-scientist", desc: "Which seat you need, the production ready bar, where to find candidates, how to test them, and BLS pay data." },
        { title: "Data Scientist and ML Recruiters", href: "/guides/data-scientist-machine-learning-recruiters", desc: "How to choose a data scientist or machine learning recruiter, questions to ask, and how PhD led technical vetting works." },
        { title: "Top DE Headhunters", href: "/guides/top-data-engineering-headhunters-2026", desc: "Finding elite, passive data engineering talent." },
        { title: "DE Skills Assessment", href: "/guides/senior-data-engineer-skills-assessment-vetting", desc: "Technical vetting framework and interview questions." },
        { title: "Engineer vs. Analytics", href: "/guides/data-engineer-vs-analytics-engineer-hiring-guide", desc: "Which role to hire first and how to sequence them." },
        { title: "Cost of a Bad Technical Hire", href: "/guides/cost-of-hiring-wrong-data-engineer", desc: "What a wrong data engineer decision costs in time and revenue." },
        { title: "Active vs. Passive Candidates", href: "/guides/active-vs-passive-candidates", desc: "Which pool produces better senior hires, and how to reach people who aren't looking." },
        { title: "Do AI Resume Screeners Work?", href: "/guides/do-ai-resume-screeners-work", desc: "What AI screening catches, what it misses, and how to vet senior technical candidates by capability." },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header Section */}
            <section className="bg-navy-950 py-24 px-6 lg:px-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                        Resource <span className="text-blue-accent">Hub</span>
                    </h1>
                    <p className="text-xl text-grey-200 leading-relaxed max-w-2xl mx-auto">
                        Actionable intelligence for building elite Sales and Data teams. Vetted by experts, powered by data.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        
                        {/* Sales Section */}
                        <div className="space-y-12">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-blue-accent/10 flex items-center justify-center text-blue-accent">
                                    <Target className="h-6 w-6" />
                                </div>
                                <h2 className="text-3xl font-bold text-navy-900">Sales Leadership Guides</h2>
                            </div>
                            
                            <div className="grid gap-6">
                                {salesGuides.map((guide) => (
                                    <Link key={guide.href} href={guide.href} className="group p-6 rounded-2xl border border-grey-100 hover:border-blue-accent/20 hover:bg-grey-50 transition-all shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-bold text-navy-900 group-hover:text-blue-accent transition-colors">{guide.title}</h3>
                                            <ArrowRight className="h-5 w-5 text-grey-300 group-hover:text-blue-accent group-hover:translate-x-1 transition-all" />
                                        </div>
                                        <p className="text-sm text-grey-500 leading-relaxed">{guide.desc}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Data Section */}
                        <div className="space-y-12">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-blue-accent/10 flex items-center justify-center text-blue-accent">
                                    <Database className="h-6 w-6" />
                                </div>
                                <h2 className="text-3xl font-bold text-navy-900">Data Engineering Guides</h2>
                            </div>
                            
                            <div className="grid gap-6">
                                {dataGuides.map((guide) => (
                                    <Link key={guide.href} href={guide.href} className="group p-6 rounded-2xl border border-grey-100 hover:border-blue-accent/20 hover:bg-grey-50 transition-all shadow-sm">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-lg font-bold text-navy-900 group-hover:text-blue-accent transition-colors">{guide.title}</h3>
                                            <ArrowRight className="h-5 w-5 text-grey-300 group-hover:text-blue-accent group-hover:translate-x-1 transition-all" />
                                        </div>
                                        <p className="text-sm text-grey-500 leading-relaxed">{guide.desc}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Vetting Banner */}
                    <div className="mt-24 p-12 rounded-[3rem] bg-navy-900 text-white flex flex-col md:flex-row items-center gap-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-accent/10 rounded-full blur-3xl" />
                        <div className="md:w-2/3 relative z-10">
                            <h2 className="text-3xl font-bold mb-4">Elite Technical Vetting</h2>
                            <p className="text-grey-400 text-lg leading-relaxed">
                                Our data engineering guides are supported by a <strong>Ph.D. Statistician and former Microsoft Global Lead Data Scientist</strong>. We don't just provide keywords; we provide the architectural frameworks needed to scale.
                            </p>
                        </div>
                        <div className="md:w-1/3 relative z-10 flex justify-center">
                            <Link
                                href="/recruit/ai"
                                className="px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                            >
                                Meet our Vetting Partner
                            </Link>
                        </div>
                    </div>

                </div>
            </section>
            <ContactBand />
        </div>
    );
}