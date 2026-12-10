import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "How to Hire a Data Scientist (2027 Guide)",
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
    "To hire a data scientist, first decide whether the seat is analysis, experimentation or models that run in production. Then test statistics, SQL and Python, and work that has actually shipped, and keep any take home short. BLS reports a $120,230 median wage for May 2025. The Kas Group recruits data scientists with PhD led vetting by Derek Norton.";

const FAQS = [
    {
        q: "How do I hire a data scientist?",
        a: "Decide the seat first: analysis, experimentation or production models. Confirm that your data is reachable and that someone will act on the results. Then write a short scorecard, source through referrals, communities and a specialist recruiter, and test statistics and experiment design, SQL and Python, model evaluation, and work that ran in production. Keep any take home to one or two hours, or replace it with a review of work they already shipped.",
    },
    {
        q: "How much does it cost to hire a data scientist?",
        a: "The U.S. Bureau of Labor Statistics reports a median annual wage of $120,230 for data scientists in May 2025. The lowest 10 percent earned less than $67,240 and the highest 10 percent earned more than $199,130. For freelancers, Upwork's own cost page lists $35 to $250 an hour, from $35 to $50 at entry level to $120 to $250 for experts. BLS wages are a national median for one occupation, so check current offers for your market and seat.",
    },
    {
        q: "What is the difference between a data scientist and a machine learning engineer?",
        a: "A data scientist analyzes data, designs and reads experiments, and builds models that answer a business question. A machine learning engineer builds the systems that deploy those models and keep them running, including serving, monitoring and retraining. Some seats need both, so write down which one is the main job before you start recruiting.",
    },
    {
        q: "Should I give a data scientist candidate a take home assignment?",
        a: "Keep it short or skip it. A long take home screens for free time more than skill, and it tells you less than a walkthrough of work the candidate already shipped. A one to two hour exercise on a realistic messy dataset, or a review of a real project, shows how they think. Pay for anything longer, and score every candidate against the same written rubric.",
    },
    {
        q: "Is a data scientist still in demand?",
        a: "Yes, by the public numbers. BLS projects data scientist employment to grow 35 percent from 2025 to 2035, much faster than the average for all occupations, with about 24,800 openings a year. BLS also says firms are expected to keep adding AI based systems to their workflows and that data scientists will be needed to help businesses use them. That is national data for one occupation, not a forecast for your seat.",
    },
    {
        q: "Do I need a data scientist with a PhD?",
        a: "Not for every seat. BLS says data scientists typically need at least a bachelor's degree in mathematics, statistics, computer science or a related field, and that some employers require or prefer a master's or doctoral degree. Match the degree to the work. A statistician on the technical screen helps most on seats that depend on inference and experiment design, whatever degree the candidate holds.",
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
        output: "Reports, dashboards and answers to defined questions, mostly in SQL and BI tools.",
        when: "You have usable data and need it measured and reported on.",
    },
    {
        role: "Data scientist",
        output: "Analysis, experiments and models that answer an open business question.",
        when: "You have a decision to improve and enough reliable data to test ideas on.",
    },
    {
        role: "Machine learning engineer",
        output: "The systems that serve models in production, including deployment, monitoring and retraining.",
        when: "A model already shows value offline and now has to serve predictions reliably.",
    },
    {
        role: "Data engineer",
        output: "The pipelines, warehouse tables and data quality checks the other three depend on.",
        when: "Your data does not land in a usable, reliable form yet. Start here.",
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
    const callout = "p-5 rounded-2xl bg-grey-50 border border-grey-200 space-y-2 text-base text-grey-700";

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
                            <a href={SRC.bls} className={link}>BLS</a> describes data scientists as people who use analytical tools and techniques to extract insights from data, create, validate and test algorithms and models, and make business recommendations to stakeholders. That is a wide job, and four different seats get called by the same title. Settle which one you need before you write anything.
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
                            The lines blur, and a small team may need one person to cover two of them. Name the main job anyway. A common cause of a weak data science hire is a seat mismatch, such as asking a data scientist to build the pipelines or own the serving stack. Before you hire, ask the readiness questions <a href={SRC.firstRound} className={link}>First Round Review</a> lays out in a February 2023 guide by Notion&apos;s growth data science lead: whether you have enough data, a working storage and pipeline foundation, and a return you can justify. For the engineering seats, see <Link href="/guides/how-to-hire-ai-ml-engineers" className={link}>how to hire AI and ML engineers</Link> and <Link href="/guides/data-engineer-vs-analytics-engineer-hiring-guide" className={link}>data engineer vs analytics engineer</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Define the Role and the Production Ready Bar?</h2>
                        <p>Write the role as a business problem and a bar, not a list of tools. A short scorecard is enough:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">The problem.</strong> Name the decision this person improves, such as churn, pricing, forecasting or fraud.</li>
                            <li><strong className="text-navy-900">The data.</strong> Say where it lives and who keeps it reliable. If nobody does, you may need a data engineer first.</li>
                            <li><strong className="text-navy-900">The first six months.</strong> Write two or three outcomes you can check, such as a model in use, an experiment that settled a decision, or a metric definition the business now trusts.</li>
                            <li><strong className="text-navy-900">The production ready bar.</strong> Ready means they have put an analysis or model into use that the business relied on, monitored it, and responded when the inputs or outcomes shifted.</li>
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
                            <li><strong className="text-navy-900">Job posts.</strong> A post brings applicants. It rarely reaches experienced people who are not looking. See <Link href="/guides/active-vs-passive-candidates" className={link}>active vs passive candidates</Link>.</li>
                            <li><strong className="text-navy-900">Freelance marketplaces.</strong> Upwork and Toptal fit a short, scoped project with a clear deliverable. They are a weaker fit for a full time seat that owns models over time.</li>
                            <li><strong className="text-navy-900">A specialist recruiter.</strong> This fits a full time seat where the hard part is finding and testing people who are not applying. Our guide to <Link href="/guides/data-scientist-machine-learning-recruiters" className={link}>choosing a data scientist or ML recruiter</Link> lists the questions to ask.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Evaluate a Data Scientist?</h2>
                        <p>My view: test the work the person will do. Each area below has one question to ask and what a precise answer contains. Score every candidate against the same written rubric.</p>

                        <div className="space-y-3">
                            <h3 className={h3}>Statistics</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;A test returns p = 0.03. What does that tell you, and what does it not tell you?&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>A p value is the probability of a result at least this extreme if the null hypothesis were true, under the test&apos;s assumptions. It is not the probability that the null is true, and it says nothing about whether the effect is large enough to matter.</li>
                                <li>A 95 percent confidence interval comes from a procedure that captures the true value in 95 percent of repeated samples. It does not mean there is a 95 percent chance the true value sits inside this one interval. Good candidates report the interval and the effect size, not only significance.</li>
                                <li>Power is the probability of detecting a true effect of a given size at a chosen significance level. Required sample size follows from the minimum detectable effect, the variance of the metric, the significance level and the target power.</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>Experimentation</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;We are changing the checkout page. Design the test, then tell me how it could mislead us.&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>A randomization unit and a primary metric chosen before launch, with sample size set from the minimum detectable effect.</li>
                                <li>Peeking. Checking significance repeatedly and stopping at the first significant result inflates false positives. The fix is a fixed horizon, or a sequential method built for repeated looks.</li>
                                <li>Multiple comparisons. Many metrics or segments produce false positives by chance. Look for a correction such as Bonferroni or Holm, false discovery rate control, or one primary metric named in advance.</li>
                                <li>Sample ratio mismatch (SRM). If the observed split between arms differs from the planned split by more than chance allows, usually shown with a chi square test, assignment or logging is broken and the result should not be trusted.</li>
                                <li>Novelty and primacy effects. Early behavior can differ from steady state, so check whether the effect holds across the full test period and for new and returning users.</li>
                                <li>Interference. When users affect each other, as in marketplaces or social products, randomizing individual users can bias the estimate.</li>
                                <li>A flat result with an interval too wide to rule out a meaningful effect is inconclusive. It is not evidence of no effect.</li>
                            </ul>
                            <aside className={callout}>
                                <p className="font-bold text-navy-900">Worth knowing</p>
                                <p>Simpson&apos;s paradox. A trend in the aggregate can reverse inside every segment when the mix of segments differs between groups.</p>
                            </aside>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>SQL</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;For each customer, return the most recent order and the number of days since the order before it.&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Window functions: ROW_NUMBER over a partition by customer ordered by order date to find the latest order, and LAG to reach the previous one, with ties broken deterministically. A common table expression (CTE) to keep the query readable.</li>
                                <li>Join keys. Joining on a column that is not unique multiplies rows and inflates counts and sums. Good candidates check row counts before and after each join.</li>
                            </ul>
                            <aside className={callout}>
                                <p className="font-bold text-navy-900">SQL traps</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>A LEFT JOIN followed by a WHERE condition on a right table column discards the unmatched rows, so it behaves like an inner join. To keep them, the condition belongs in the ON clause.</li>
                                    <li>NULL handling. NULL = NULL is not true, so use IS NULL. COUNT(column) skips NULLs and COUNT(*) does not.</li>
                                    <li>NOT IN returns no rows if the subquery returns a NULL, so NOT EXISTS is the safer form.</li>
                                </ul>
                            </aside>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>Python and pandas</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;You merge two DataFrames and the row count doubles. What happened, and how do you catch it?&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Duplicate keys on both sides turned the merge into many to many. The pandas merge function takes a validate argument that raises an error when the key relationship is not what you expected, and row count and null rate checks after each step catch the rest.</li>
                                <li>Vectorized operations instead of row loops on large frames, and explicit handling of dtypes, missing values and time zones.</li>
                                <li>Work someone else can rerun end to end: version control, fixed random seeds and pinned dependencies.</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>Modeling and evaluation</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;Your churn model scores 0.97 AUC on validation. What do you check first?&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Leakage. Features that would not exist at prediction time, such as a field filled in after the customer cancels. Preprocessing such as scaling, imputation or feature selection fit on the full dataset before splitting. The same customer in both train and test. A random split on time ordered data, where a time based split is the correct one.</li>
                                <li>Splits. Training data fits the model, validation data or cross validation tunes it, and the test set is used once at the end. Cross validation should be stratified for rare classes, grouped by customer when rows repeat, and time ordered for temporal data.</li>
                                <li>Class imbalance. Accuracy misleads when one class is rare. Precision is TP divided by TP plus FP, and recall is TP divided by TP plus FN. ROC AUC is the probability that a random positive scores above a random negative, and it can look strong while precision is poor when positives are rare, so check the precision recall curve.</li>
                                <li>A decision threshold chosen from the cost of false positives against false negatives, not left at 0.5 by default.</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>Production work</h3>
                            <p><strong className="text-navy-900">Ask:</strong> &quot;Which model or analysis of yours is still in use, and how do you know it works?&quot;</p>
                            <p className="font-semibold text-navy-900">Listen for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>A measured outcome, not only an offline metric: an A/B test, a holdout group, or a business metric tied to the decisions the model drives.</li>
                                <li>Monitoring of input data quality, the distribution of inputs and predictions, and performance once labels arrive. Labels often arrive late, so they should say what they watch in the meantime.</li>
                                <li>Drift in two senses. Data drift is a change in the input distribution. Concept drift is a change in the relationship between inputs and the outcome. Also training serving skew, where features are computed differently in training and in production.</li>
                                <li>A retraining and rollback plan: when to retrain, how a new model is compared with the current one, and how to revert.</li>
                                <li>Realistic scope. A data scientist does not need to run the serving infrastructure alone, but should have shipped with engineers and be able to say how the work was deployed, what they owned and what broke. If the seat owns serving and pipelines end to end, it is closer to an ML engineer. For the engineering side, see the <Link href="/guides/senior-data-engineer-skills-assessment-vetting" className={link}>skills assessment and vetting guide</Link>.</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h3 className={h3}>Take homes that do not waste time</h3>
                            <p>A long take home screens for free time more than skill. Use a one to two hour exercise on a realistic messy dataset, or review a real project and have the candidate walk you through it. If you want more than that, pay for it, and tell them up front how you will judge it.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Much Does It Cost to Hire a Data Scientist?</h2>
                        <p>
                            Start with public data. The pay figures below are from <a href={SRC.bls} className={link}>BLS</a>, whose Occupational Outlook Handbook uses its May 2025 Occupational Employment and Wage Statistics for data scientists (SOC 15-2051).
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Median:</strong> $120,230 a year in May 2025.</li>
                            <li><strong className="text-navy-900">Range:</strong> the lowest 10 percent earned less than $67,240 and the highest 10 percent earned more than $199,130.</li>
                            <li><strong className="text-navy-900">By industry (median):</strong> publishing, broadcasting and content providers $142,240; computer systems design and related services $132,380; credit intermediation and related activities $129,490; management of companies and enterprises $128,050; insurance carriers and related activities $108,650.</li>
                            <li><strong className="text-navy-900">Freelance:</strong> <a href={SRC.upwork} className={link}>Upwork&apos;s own cost page</a> lists $35 to $250 an hour for data scientists, from $35 to $50 at entry level to $120 to $250 for experts. It is a marketplace figure, not a market survey.</li>
                        </ul>
                        <p>
                            This is one occupation as BLS defines it, at national level. It does not cover every machine learning or research seat, and it is not a quote for your market. Check current offers before you set a band.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Mistakes Should You Avoid When Hiring a Data Scientist?</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Hiring before the data is ready.</strong> Without reachable, reliable data, a data scientist spends their time on access and cleanup instead of the problem.</li>
                            <li><strong className="text-navy-900">Writing a unicorn job description.</strong> One person cannot be statistician, engineer and analyst at once.</li>
                            <li><strong className="text-navy-900">Hiring the wrong seat.</strong> Check the table above before you post.</li>
                            <li><strong className="text-navy-900">Testing only theory or only code.</strong> You need both, plus proof that something ran in production.</li>
                            <li><strong className="text-navy-900">Accepting a metric without asking how it was validated.</strong> A high AUC or a significant p value means little until leakage, peeking and sample ratio checks are ruled out.</li>
                            <li><strong className="text-navy-900">Setting a long unpaid take home.</strong> Candidates with other options often decline it.</li>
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
                            <li>Data Scientists, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics. May 2025 median wage $120,230, 10th and 90th percentile cutoffs, industry medians, education and 35 percent projected growth 2025 to 2035. <a href={SRC.bls} className={link}>{SRC.bls}</a></li>
                            <li>Data Scientist Hourly Rates, Cost to Hire Data Scientist, Upwork. Hourly ranges as published by Upwork: $35 to $250 overall, $35 to $50 entry level, $50 to $120 intermediate, $120 to $250 expert. <a href={SRC.upwork} className={link}>{SRC.upwork}</a></li>
                            <li>The Startup Founder&apos;s Guide to Hiring a Data Scientist, First Round Review. Readiness questions before a first data science hire, February 13, 2023. <a href={SRC.firstRound} className={link}>{SRC.firstRound}</a></li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
