import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "How to Hire a Data Scientist (2026 Guide)",
    description:
        "How to hire a data scientist: pick the right seat, set a production ready bar, find candidates, test statistics, SQL and Python, and read BLS pay data.",
    path: "/guides/how-to-hire-a-data-scientist",
    headline: "How to Hire a Data Scientist: A Guide for Hiring Leaders",
};

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    bls: "https://www.bls.gov/ooh/math/data-scientists.htm",
    upwork: "https://www.upwork.com/hire/data-scientists/cost/",
    firstRound: "https://review.firstround.com/the-startup-founders-guide-to-hiring-a-data-scientist/",
};

const PRICING_LINE =
    "AI, ML and data technical roles are success fee or retained, with a custom quote based on your search and hiring needs.";

const DIRECT_ANSWER =
    "To hire a data scientist, first decide whether you need analysis, experiments or models that run in production. Then test statistics, SQL and Python, and work that actually shipped, and keep any take home short. BLS reports a $120,230 median wage for May 2025. The Kas Group recruits data scientists with PhD led vetting by Derek Norton.";

const FAQS = [
    {
        q: "How do I hire a data scientist?",
        a: "Decide the seat first: analysis, experimentation or production models. Check that your data is reachable and that someone will use the results. Then write a short scorecard, source through referrals, communities and a specialist recruiter, and test statistics, SQL and Python, experiment design and work that ran in production. Keep any take home short, or replace it with a review of work they already shipped.",
    },
    {
        q: "How much does it cost to hire a data scientist?",
        a: "The U.S. Bureau of Labor Statistics reports a median annual wage of $120,230 for data scientists in May 2025. The lowest 10 percent earned less than $67,240 and the highest 10 percent earned more than $199,130. For freelancers, Upwork's own page lists $35 to $250 an hour depending on experience. BLS wages are national figures, so check current offers for your market and seat.",
    },
    {
        q: "What is the difference between a data scientist and a machine learning engineer?",
        a: "A data scientist analyzes data, runs experiments and builds models that answer a business question. A machine learning engineer takes models into production and keeps them working, with deployment, monitoring and retraining. Some seats need both skills, so write down which one is the main job before you start recruiting.",
    },
    {
        q: "Should I give a data scientist candidate a take home assignment?",
        a: "Keep it short or skip it. A long take home costs strong candidates hours they may not have, and it tells you less than a conversation about work they already shipped. A one to two hour exercise on a messy table, or a review of a real project, shows how they think. Pay for anything longer.",
    },
    {
        q: "Is a data scientist still in demand?",
        a: "Yes, by the public numbers. BLS projects data scientist employment to grow 35 percent from 2025 to 2035, much faster than the average for all occupations, with about 24,800 openings a year. BLS also says firms are expected to keep adding AI based systems to their workflows and that data scientists will be needed to help businesses use them. That is national data for one occupation, not a forecast for your seat.",
    },
    {
        q: "Do I need a data scientist with a PhD?",
        a: "Not for every seat. BLS says data scientists typically need at least a bachelor's degree in mathematics, statistics, computer science or a related field, and that some employers require or prefer a master's or doctoral degree. Match the degree to the work. Research heavy seats are where a statistician on the technical screen helps most, whatever degree the candidate holds.",
    },
    {
        q: "How does The Kas Group vet data scientists?",
        a: "Derek Norton, who holds a PhD in Statistics, runs the technical vetting for AI, ML and data roles. He founded the Atlanta R Users Group and is a former Global Lead Data Scientist at Microsoft. The Kas Group presents candidates who are ready for production work only, with a written assessment on each.",
    },
    {
        q: "How does The Kas Group price data scientist searches?",
        a: PRICING_LINE,
    },
];

const SEATS = [
    {
        role: "Data analyst",
        output: "Reports, dashboards and answers to known questions, mostly in SQL.",
        when: "You have data and need people to read it and report on it.",
    },
    {
        role: "Data scientist",
        output: "Analysis, experiments and models that answer a business question.",
        when: "You have a decision to improve and enough clean data to test ideas on.",
    },
    {
        role: "Machine learning engineer",
        output: "Models that run in production, with deployment, monitoring and retraining.",
        when: "A model already works in a notebook and now has to run for customers.",
    },
    {
        role: "Data engineer",
        output: "The pipelines and tables the other three depend on.",
        when: "Your data is not clean or reachable yet. Start here.",
    },
];

export default function HowToHireADataScientist() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
    };

    const link = "text-blue-accent hover:underline";
    const h2 = "text-3xl font-bold text-navy-900";
    const h3 = "text-xl font-bold text-navy-900";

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
                        <span className="text-grey-600">How to Hire a Data Scientist</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        How to Hire a Data Scientist: A Guide for Hiring Leaders
                    </h1>
                    <p className="text-sm text-grey-500">Published December 4, 2026 &middot; Updated December 4, 2026 &middot; Chris Stinson, The Kas Group</p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">
                    <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-base text-grey-700 leading-relaxed">{DIRECT_ANSWER}</p>
                    </div>

                    <p className="text-sm text-grey-500">
                        How to read this guide: it is written for hiring leaders, not job seekers. Sections labeled &quot;My view&quot; are observations from live searches at The Kas Group. Pay and demand numbers come from the U.S. Bureau of Labor Statistics and Upwork, linked in the text and listed at the end. We do not publish Kas placement or time to fill numbers here. Looking for a recruiting firm instead? Read <Link href="/guides/data-scientist-machine-learning-recruiters" className={link}>how to choose a data scientist or machine learning recruiter</Link>.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>Which Do You Need: A Data Scientist, ML Engineer or Data Analyst?</h2>
                        <p>
                            <a href={SRC.bls} className={link}>BLS</a> describes data scientists as people who use analytical tools and techniques to extract insights from data, build and test algorithms and models, and make business recommendations to stakeholders. That is a wide job, and four different seats get called by the same title. Settle which one you need before you write anything.
                        </p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-base text-left border border-grey-200">
                                <thead className="bg-grey-50 text-navy-900">
                                    <tr>
                                        <th className="p-3 border-b border-grey-200">Seat</th>
                                        <th className="p-3 border-b border-grey-200">Main output</th>
                                        <th className="p-3 border-b border-grey-200">Hire it when</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SEATS.map((s) => (
                                        <tr key={s.role} className="align-top">
                                            <td className="p-3 border-b border-grey-200 font-semibold text-navy-900">{s.role}</td>
                                            <td className="p-3 border-b border-grey-200">{s.output}</td>
                                            <td className="p-3 border-b border-grey-200">{s.when}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p>
                            My view: most weak data science hires start as a seat mismatch, such as asking a data scientist to build the pipelines or the production system. Before you hire, ask a few readiness questions. <a href={SRC.firstRound} className={link}>First Round Review</a>, in a guide by Notion&apos;s growth data science lead, frames them as whether you have enough data, the foundational infrastructure, and a return you can justify. For the engineering seats, see <Link href="/guides/how-to-hire-ai-ml-engineers" className={link}>how to hire AI and ML engineers</Link> and <Link href="/guides/data-engineer-vs-analytics-engineer-hiring-guide" className={link}>data engineer vs analytics engineer</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Define the Role and the Production Ready Bar?</h2>
                        <p>Write the role as a business problem and a bar, not a list of tools. A short scorecard is enough:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">The problem.</strong> Name the decision this person improves, such as churn, pricing, forecasting or fraud.</li>
                            <li><strong className="text-navy-900">The data.</strong> Say where it lives and who keeps it clean. If nobody does, you may need a data engineer first.</li>
                            <li><strong className="text-navy-900">The first six months.</strong> Write two or three outcomes you could check, such as a model in use or an experiment read out.</li>
                            <li><strong className="text-navy-900">The production ready bar.</strong> Ready means they have put analysis or a model into use that the business relied on, watched it, and fixed it when the data changed.</li>
                            <li><strong className="text-navy-900">The partners.</strong> Say who they work with, and how they explain results to people who do not write code.</li>
                        </ul>
                        <p>
                            Do not ask one person to be a deep statistician, a machine learning engineer, a data engineer and an analytics lead at once. If you need all four, you are hiring a team.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Where Do You Find Data Scientist Candidates?</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Your own network.</strong> Ask data leaders you trust who they would work with again.</li>
                            <li><strong className="text-navy-900">Communities.</strong> R and Python user groups, meetups, conference talks and open source projects show how people work in public.</li>
                            <li><strong className="text-navy-900">Job posts.</strong> A post brings applicants, and many are early career. It rarely reaches the experienced people who are happy where they are. See <Link href="/guides/active-vs-passive-candidates" className={link}>active vs passive candidates</Link>.</li>
                            <li><strong className="text-navy-900">Freelance marketplaces.</strong> Upwork and Toptal fit a short, scoped project with a clear deliverable. They are a weaker fit for a full time seat that owns models over time.</li>
                            <li><strong className="text-navy-900">A specialist recruiter.</strong> This fits a full time seat where the hard part is finding and testing people who are not applying. Our guide to <Link href="/guides/data-scientist-machine-learning-recruiters" className={link}>choosing a data scientist or ML recruiter</Link> lists the questions to ask.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Evaluate a Data Scientist?</h2>
                        <p>My view: test the work the person will do, in the order it matters. Five areas cover most seats.</p>
                        <div className="space-y-3">
                            <h3 className={h3}>Statistics</h3>
                            <p>Ask them to explain a result to a non technical partner, then to say what would make them doubt it. Strong candidates can explain what a p value does and does not tell you, and when a simple model beats a complex one.</p>
                        </div>
                        <div className="space-y-3">
                            <h3 className={h3}>Experimentation</h3>
                            <p>Give them a product change and ask how they would test it. Listen for the metric they pick, how they size the test, what could bias it, and what they do when the result is flat.</p>
                        </div>
                        <div className="space-y-3">
                            <h3 className={h3}>SQL and Python</h3>
                            <p>Watch them work on a messy table for 30 to 45 minutes, live or in a shared notebook. You see how they join, clean and check their own output, which a polished project cannot show.</p>
                        </div>
                        <div className="space-y-3">
                            <h3 className={h3}>Production work</h3>
                            <p>Ask which model or analysis of theirs is still in use, how they knew it worked, what broke, and how they handled changes in the data. This is where production ready candidates separate from the rest. For more on the engineering side, see the <Link href="/guides/senior-data-engineer-skills-assessment-vetting" className={link}>skills assessment and vetting guide</Link>.</p>
                        </div>
                        <div className="space-y-3">
                            <h3 className={h3}>Take homes that do not waste time</h3>
                            <p>A long take home mostly screens for people with free evenings. Use a one to two hour exercise, or review a real project and ask them to walk you through it. If you want more than that, pay for it, and tell them up front how you will judge it.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Much Does It Cost to Hire a Data Scientist?</h2>
                        <p>
                            Start with public data. Pay figures below are from <a href={SRC.bls} className={link}>BLS</a>, which draws on its May 2025 Occupational Employment and Wage Statistics for data scientists (SOC 15-2051).
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Median:</strong> $120,230 a year in May 2025.</li>
                            <li><strong className="text-navy-900">Range:</strong> the lowest 10 percent earned less than $67,240 and the highest 10 percent earned more than $199,130.</li>
                            <li><strong className="text-navy-900">By industry (median):</strong> publishing, broadcasting and content providers $142,240; computer systems design $132,380; credit intermediation $129,490; management of companies $128,050; insurance carriers $108,650.</li>
                            <li><strong className="text-navy-900">Freelance:</strong> <a href={SRC.upwork} className={link}>Upwork</a> lists $35 to $250 an hour for data scientists on its marketplace, depending on experience.</li>
                        </ul>
                        <p>
                            This is one occupation as BLS defines it, at national level. It does not cover every machine learning or research seat, and it is not a quote for your market. Check current offers before you set a band.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Mistakes Should You Avoid When Hiring a Data Scientist?</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Hiring before the data is ready.</strong> A data scientist without reachable, clean data spends the first months on plumbing.</li>
                            <li><strong className="text-navy-900">Writing a unicorn job description.</strong> One person cannot be statistician, engineer and analyst at once.</li>
                            <li><strong className="text-navy-900">Hiring the wrong seat.</strong> Check the table above before you post.</li>
                            <li><strong className="text-navy-900">Testing only theory or only code.</strong> You need both, plus proof that something ran in production.</li>
                            <li><strong className="text-navy-900">Setting a long unpaid take home.</strong> Strong candidates often have other offers and skip it.</li>
                            <li><strong className="text-navy-900">Judging by degree alone.</strong> BLS says some employers require or prefer a master&apos;s or doctoral degree. Match the degree to the work.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Where Does The Kas Group Fit?</h2>
                        <p>
                            Chris Stinson, Managing Director, runs your intake and the search. Derek Norton runs the technical vetting. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, and is a former Global Lead Data Scientist at Microsoft. He is now CTO at Life2, where he puts advanced analytics and machine learning into production.
                        </p>
                        <p>
                            Most recruiters do not have a resource like Derek on the technical screen, and many do strong work without one. We built the search around him because production readiness is the hard part of these seats. The Kas Group presents candidates who are ready for production work only, with a written assessment on each.
                        </p>
                        <p>
                            PhD led vetting covers AI, ML and data roles only. Read the full process in our <Link href="/guides/phd-vetted-ai-recruiting-methodology" className={link}>PhD led vetting methodology</Link> or see the <Link href="/recruit/ai" className={link}>AI and data recruiting page</Link>. If you also hire for sales or GTM roles, see our <Link href="/programs" className={link}>programs</Link>.
                        </p>
                        <p>{PRICING_LINE}</p>
                    </div>

                    <div className="p-10 rounded-3xl bg-navy-900 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.25),transparent)]" />
                        <h2 className="text-2xl font-bold mb-4 relative z-10">Hiring a data scientist?</h2>
                        <p className="text-grey-400 mb-6 max-w-xl leading-relaxed relative z-10">
                            Email me the seat, the problem it solves and your data stack. You get a straight read on the search and whether it needs Derek on the technical screen.
                        </p>
                        <a
                            href="mailto:chris@thekasgroup.com"
                            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                        >
                            Email chris@thekasgroup.com
                            <ChevronRight className="h-5 w-5" />
                        </a>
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
                            <li>Data Scientists, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics. May 2025 median wage $120,230, 10th and 90th percentile cutoffs, industry medians, education and 35 percent projected growth 2025 to 2035. <a href={SRC.bls} className={link}>{SRC.bls}</a></li>
                            <li>Data Scientist Hourly Rates, Cost to Hire Data Scientist, Upwork. Hourly rates as published by Upwork. <a href={SRC.upwork} className={link}>{SRC.upwork}</a></li>
                            <li>The Startup Founder&apos;s Guide to Hiring a Data Scientist, First Round Review. Readiness questions before a first data science hire. <a href={SRC.firstRound} className={link}>{SRC.firstRound}</a></li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
