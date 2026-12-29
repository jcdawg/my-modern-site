import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "Data Scientist & ML Recruiters: How to Pick",
    description:
        "How to choose a data scientist or machine learning recruiter, what to ask, and how The Kas Group runs PhD led technical vetting for AI and ML seats.",
    path: "/guides/data-scientist-machine-learning-recruiters",
    headline: "Data Scientist and Machine Learning Recruiters: How to Choose One",
};

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    bls: "https://www.bls.gov/ooh/math/data-scientists.htm",
};

const PRICING_LINE =
    "AI, ML and data technical roles are success fee or retained, with a custom quote based on your search and hiring needs.";

const QUESTIONS = [
    "Who runs the technical screen, and what is their background?",
    "What does the screen cover: statistics and modeling, code, and work that ran in production?",
    "Which seat is this: data scientist, machine learning engineer, or data engineer? How do you tell from the job description?",
    "How do you check for production experience, such as deployment, monitoring, drift and retraining?",
    "Will I get a written assessment on each candidate, or only a resume?",
    "Have you worked a seat close to mine, in my industry and with my data stack?",
    "How do you reach candidates who are not applying to jobs right now?",
    "How are you paid: contingency, retained or success fee, and when is each payment due?",
    "Who do I talk to week to week during the search?",
];

const FAQS = [
    {
        q: "What does a data scientist or machine learning recruiter do?",
        a: "A data scientist or machine learning recruiter finds, screens and presents candidates for modeling, analytics and ML seats. A good one also tests technical depth, so you meet people who can do the work and not only people with the right keywords. The Kas Group does this with technical vetting by Derek Norton, who holds a PhD in Statistics.",
    },
    {
        q: "Who are the top data science recruiters?",
        a: "No single list fits every search, and we do not rank firms. Judge any firm on who runs the technical screen, whether candidates have shipped work that ran in production, and whether the firm has worked a seat close to yours. The Kas Group recruits data scientists and ML engineers for hiring leaders, with PhD led technical vetting.",
    },
    {
        q: "Is there a demand for data scientists?",
        a: "The U.S. Bureau of Labor Statistics projects data scientist employment to grow 35 percent from 2025 to 2035, much faster than the average for all occupations, with about 24,800 openings a year. BLS reports a median annual wage of $120,230 for data scientists in May 2025. That is public data, not a Kas dataset.",
    },
    {
        q: "Is machine learning still in demand in 2026?",
        a: "BLS does not publish a separate count for machine learning engineers. Its data scientist profile notes that data scientists build algorithms and models that support machine learning, and it projects 35 percent growth for that occupation from 2025 to 2035. Treat that as direction, and ask a recruiter how hard your specific stack is to hire for.",
    },
    {
        q: "How do I hire a machine learning engineer?",
        a: "Decide first whether the seat is research, applied modeling or production engineering. Then screen for work that ran in production, such as deployment, monitoring and retraining, and not only notebooks. Our guide to hiring AI and ML engineers covers the screen in detail.",
    },
    {
        q: "How does The Kas Group vet data scientists and ML engineers?",
        a: "Derek Norton, who holds a PhD in Statistics, runs the technical vetting for AI, ML and data roles. He is the former Global Lead Data Scientist at Microsoft and is now CTO at Life2. We present candidates who are ready for production work, with a written assessment on each.",
    },
    {
        q: "How does The Kas Group price data scientist and ML searches?",
        a: PRICING_LINE,
    },
];

export default function DataScientistMachineLearningRecruiters() {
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
                        <span className="text-grey-600">Data Scientist and ML Recruiters</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        Data Scientist and Machine Learning Recruiters: How to Choose One
                    </h1>
                    <p className="text-sm text-grey-500">Published December 2, 2026 &middot; Updated December 4, 2026 &middot; Chris Stinson, The Kas Group</p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">
                    <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-base text-grey-700 leading-relaxed">
                            A data scientist or machine learning recruiter finds, screens and presents candidates for modeling, analytics and ML seats, so you meet people who can do the work and not only people with the right keywords. Pick one who can test technical depth, can show work close to your seat, and can tell you whether you need a data scientist, an ML engineer or a data engineer. The Kas Group runs these searches with technical vetting by Derek Norton, who holds a PhD in Statistics, and presents candidates who are ready for production work.
                        </p>
                    </div>

                    <p className="text-sm text-grey-500">
                        How to read this guide: it is written for hiring leaders. Sections labeled &quot;My view&quot; are observations from live searches at The Kas Group. Labor market numbers come from the U.S. Bureau of Labor Statistics, linked in the text and listed at the end. We do not publish Kas placement or time to fill numbers here.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>What a Data Scientist or ML Recruiter Does</h2>
                        <p>
                            The job is to find people who fit a technical seat and to prove it before you spend interview time. That means defining the seat with you, sourcing people who are not always applying to jobs, running a technical screen, and presenting a short list with a clear read on each person.
                        </p>
                        <p>
                            <a href={SRC.bls} className={link}>BLS</a> describes data scientists as people who use analytical tools and techniques to extract insights from data, and who build and test the algorithms and models behind machine learning. A recruiter who cannot talk about that work will not be able to separate a strong candidate from a well written resume.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Data Scientist, ML Engineer or Data Engineer: Which Seat?</h2>
                        <p>My view: most weak searches start with the wrong seat. Settle this before you brief a recruiter.</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Data scientist:</strong> analysis, experiments and models that answer a business question. The work ends in a recommendation or a model someone else may run.</li>
                            <li><strong className="text-navy-900">Machine learning engineer:</strong> takes models into production and keeps them working. Deployment, monitoring and retraining sit here. See <Link href="/guides/how-to-hire-ai-ml-engineers" className={link}>how to hire AI and ML engineers</Link>.</li>
                            <li><strong className="text-navy-900">Data engineer:</strong> builds the pipelines the other two depend on. If your data is not clean and reachable yet, start here. See <Link href="/guides/data-engineer-vs-analytics-engineer-hiring-guide" className={link}>data engineer vs analytics engineer</Link> and <Link href="/guides/how-to-hire-senior-data-engineers-ai-startups" className={link}>hiring senior data engineers for AI startups</Link>.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How to Pick a Data Science or ML Recruiter</h2>
                        <p>My view on what separates firms in this niche:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Who does the technical screen.</strong> A recruiter can learn the vocabulary. A statistician or practicing data leader can test the work behind it.</li>
                            <li><strong className="text-navy-900">Production proof.</strong> Ask how the firm checks that a candidate shipped something that ran, not only trained a model.</li>
                            <li><strong className="text-navy-900">Seat fit.</strong> A firm that works your seat, industry and stack will brief faster and screen better.</li>
                            <li><strong className="text-navy-900">Honest scope.</strong> Look for a firm that tells you when the seat should be a data engineer or an ML engineer instead.</li>
                        </ul>
                        <p>
                            For a view of the data engineering side of the market, see <Link href="/guides/best-data-engineering-recruiting-agencies" className={link}>data engineering recruiting agencies</Link> and <Link href="/guides/top-data-engineering-headhunters-2026" className={link}>data engineering headhunters</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Questions to Ask a Data Science or ML Recruiter</h2>
                        <p>Use these on a first call with any firm, including ours.</p>
                        <ul className="list-disc pl-6 space-y-2">
                            {QUESTIONS.map((x) => (
                                <li key={x}>{x}</li>
                            ))}
                        </ul>
                        <p>
                            Hiring the person yourself? Read <Link href="/guides/how-to-hire-a-data-scientist" className={link}>how to hire a data scientist</Link> for the seat, the production ready bar and how to test candidates.
                        </p>
                        <p>
                            For the interview side once you have candidates, see the <Link href="/guides/senior-data-engineer-skills-assessment-vetting" className={link}>skills assessment and vetting guide</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How The Kas Group Runs Data Science and ML Searches</h2>
                        <p>
                            Chris Stinson, Managing Director, runs your intake and the search. Derek Norton runs the technical vetting. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, is a former Global Lead Data Scientist at Microsoft, and is now CTO at Life2, where he puts advanced analytics and machine learning into production.
                        </p>
                        <p>
                            Most recruiters do not have a resource like Derek on the technical screen, and many do strong work without one. We built the search around him because production readiness is the hard part of these seats. Each candidate we present is ready for production work and comes with a written assessment.
                        </p>
                        <p>
                            PhD led vetting covers AI, ML and data roles only, not sales seats. Read the full process in our <Link href="/guides/phd-vetted-ai-recruiting-methodology" className={link}>PhD led vetting methodology</Link>, or see the <Link href="/recruit/ai" className={link}>AI and data recruiting page</Link>. For carriers and insurtechs, see <Link href="/guides/hiring-ai-data-engineers-insurance" className={link}>AI and data hiring for insurance</Link>. To see what a wrong technical hire costs, read <Link href="/guides/cost-of-hiring-wrong-data-engineer" className={link}>the cost of a bad data engineer hire</Link>.
                        </p>
                        <p>{PRICING_LINE}</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What the Public Data Says</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Pay:</strong> <a href={SRC.bls} className={link}>BLS Occupational Outlook Handbook</a>, May 2025 median annual wage for data scientists $120,230.</li>
                            <li><strong className="text-navy-900">Growth:</strong> BLS projects employment of data scientists to grow 35 percent from 2025 to 2035, with about 24,800 openings a year on average. BLS counted 275,600 jobs in 2025.</li>
                            <li><strong className="text-navy-900">Education:</strong> BLS says data scientists typically need at least a bachelor&apos;s degree, and some employers require or prefer a master&apos;s or doctoral degree.</li>
                        </ul>
                        <p>
                            This is one occupation as BLS defines it. It does not cover every ML engineer or research seat. Read it as direction, not as a quote for your seat.
                        </p>
                    </div>

                    <div className="p-10 rounded-3xl bg-navy-900 text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.25),transparent)]" />
                        <h2 className="text-2xl font-bold mb-4 relative z-10">Hiring a data scientist or ML engineer?</h2>
                        <p className="text-grey-400 mb-6 max-w-xl leading-relaxed relative z-10">
                            Email me the seat, the problem it solves and your data stack. You get a straight read on the search and whether it needs Derek on the technical screen.
                        </p>
                        <div className="relative z-10 inline-flex flex-col items-center gap-3">
                            <Link
                                href="/contact?topic=ai#contact-form"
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
                            <li>Data Scientists, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics. May 2025 median wage $120,230; 35 percent projected growth 2025 to 2035; about 24,800 openings a year. <a href={SRC.bls} className={link}>{SRC.bls}</a></li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
