import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import ToolCallout from "@/components/ToolCallout";

const PAGE = {
    title: "How to Hire a Sales Manager (2027 Guide)",
    description:
        "How to hire a sales manager: hire or promote a top AE, player coach vs pure manager, interview scorecard, pay from BLS and RepVue, and mistakes to avoid.",
    path: "/guides/how-to-hire-a-sales-manager",
    headline: "How to Hire a Sales Manager: A Guide for B2B SaaS and AI Hiring Leaders",
};

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    bls: "https://www.bls.gov/ooh/management/sales-managers.htm",
    repvue: "https://www.repvue.com/salaries/sales-manager",
};

const UPDATED = { iso: "2026-12-09", label: "Dec 9, 2026" };

const STEPS = [
    {
        name: "Confirm the seat",
        text: "Write down how many reps the manager will lead, whether they carry a number themselves, and what the company needs to improve: pipeline, forecast accuracy, hiring or ramp.",
    },
    {
        name: "Choose player coach or pure manager",
        text: "A player coach carries a quota and manages a small team. A pure manager owns the team result and does not close deals. Pick based on team size and how much coaching time the team needs.",
    },
    {
        name: "Set pay from public data",
        text: "Set base and OTE from named sources such as BLS and RepVue before you post. Write down how the manager is paid: team attainment, personal quota or both.",
    },
    {
        name: "Source beyond applicants",
        text: "Strong sales managers are usually working. Use referrals, direct outreach to managers who lead a team like yours, and a recruiter for seats you cannot fill from your own network.",
    },
    {
        name: "Phone screen for results",
        text: "Ask for team size, team quota and attainment in dollars by year, how many reps they hired and how many of those reps made quota. Listen for confidence on the phone.",
    },
    {
        name: "Run a live deal review and a coaching role play",
        text: "Give the candidate a real, anonymized pipeline and have them inspect it. Then have them coach a colleague playing a rep who keeps missing on discovery calls.",
    },
    {
        name: "Interview on hiring and forecasting",
        text: "Have them walk through the last two reps they hired, and how they built their last forecast and how close it landed. Score every answer on a written scorecard.",
    },
    {
        name: "Check references with former reps and bosses",
        text: "Ask former reps what the manager did to help them hit quota. Ask former bosses how reliable the forecast was.",
    },
    {
        name: "Make the offer with a 30, 60 and 90 day plan",
        text: "Put the comp plan and the first 90 days in writing with the offer, and agree what you will judge at 30, 60 and 90 days before the first day.",
    },
];

const SCORECARD = [
    {
        dim: "Coaching",
        good: "Names specific reps they improved and what they changed. Coaches on the call, not only in the weekly one on one.",
        test: "Role play: coach a rep who keeps missing on discovery calls.",
    },
    {
        dim: "Forecasting",
        good: "Explains the rules for calling a deal commit, and can say how close their last forecasts landed against actuals.",
        test: "Ask them to walk through how they built their last forecast.",
    },
    {
        dim: "Hiring",
        good: "Uses a written scorecard, can describe what they got wrong on a hire and what they changed.",
        test: "Walk through the last two reps they hired, from sourcing to ramp.",
    },
    {
        dim: "Pipeline inspection",
        good: "Spots stalled deals, no next step and single threaded deals, and knows what to ask the rep.",
        test: "Hand them a sample pipeline with problems in it and ask what they would do first.",
    },
    {
        dim: "Presence and judgment",
        good: "Assertive, not aggressive. Confident on the phone. Can disagree with a founder without making it personal.",
        test: "Listen on the phone screen and watch how they handle a pushback question.",
    },
];

const MISTAKES = [
    {
        name: "Promoting on quota alone",
        text: "A top rep who has never coached anyone is a bet, not a safe move. Look for proof they already help teammates before you give them a team.",
    },
    {
        name: "Hiring on a good feeling",
        text: "\"I just have a good feeling about this one\" is not a hiring process. Write the scorecard first, and score every candidate on it.",
    },
    {
        name: "Mistaking aggressive for assertive",
        text: "Aggressive turns people off. Assertive attracts people and earns respect. Reps tend to copy what their manager models.",
    },
    {
        name: "No inherited process",
        text: "A manager cannot inspect a pipeline that has no stages, no definitions and no forecast rules. Fix the basics, or hire someone who has built them.",
    },
    {
        name: "Vague comp plan",
        text: "If the manager does not know whether they are paid on team attainment, personal quota or both, they will guess. Put it in writing in the offer.",
    },
    {
        name: "Skipping references from reps",
        text: "Former bosses tell you about the results. Former reps tell you how the manager got them.",
    },
];

const FAQS = [
    {
        q: "How do you hire a sales manager?",
        a: "Confirm the seat first: team size, whether the manager carries a number, and what needs fixing. Choose player coach or pure manager and set pay from public data. Then run a phone screen for results in dollars, a live deal review, a coaching role play and references from former reps, and score every candidate on the same scorecard.",
    },
    {
        q: "Should I promote my top salesperson to sales manager?",
        a: "Only if they already coach. Selling and managing are different skills, and you lose their quota when they step up. Promote when your top rep already helps teammates and you can cover their number. If not, hire an experienced manager, or start the rep as a player coach on a small team.",
    },
    {
        q: "What questions should I ask when hiring a sales manager?",
        a: "Ask for team quota and attainment in dollars by year. Ask who they hired last, how they found them and how the rep ramped. Ask how they build a forecast and how close it landed. Ask them to inspect a sample pipeline and coach a rep in a role play.",
    },
    {
        q: "How much does a sales manager make?",
        a: "BLS reports a median of $148,270 a year for sales managers in May 2025, across all industries, not B2B SaaS only. RepVue's self reported data puts the median sales manager at $150,000 base and $280,000 OTE. The two sources measure different things, so use them as a range check, not a single number.",
    },
    {
        q: "What is the 70/30 rule in hiring?",
        a: "It is a rule of thumb, not research, and the versions vary. A useful one for a sales manager seat: hire when a candidate meets about 70 percent of the requirements and the rest can be coached. Decide first which requirements cannot bend, such as having led quota carrying reps.",
    },
    {
        q: "What is the 30, 60 and 90 day plan for a new sales manager?",
        a: "It is a written plan for the first three months. A common shape is to learn the team, pipeline and forecast in the first 30 days, start coaching and fix the biggest process gaps by day 60, and own the forecast and a hiring plan by day 90. Agree it with the manager before day one.",
    },
    {
        q: "Should a sales manager carry a quota?",
        a: "Sometimes. A player coach carries a number and leads a small team, which can suit an early team. A pure manager owns the team result and does not close deals, which suits a larger team that needs coaching time. Decide before you write the job post, because it changes who you can hire.",
    },
    {
        q: "How much does it cost to use a recruiter to hire a sales manager?",
        a: "At The Kas Group, Kas Milestone Search lists a Senior AE / Sales Manager example fee of $10,000, quoted per role. Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Director, VP and CRO searches are specialist or retained quote only.",
    },
];

export default function HowToHireASalesManager() {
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
                        <span className="text-grey-600">Hire a Sales Manager</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        How to Hire a Sales Manager: A Guide for B2B SaaS and AI Hiring Leaders
                    </h1>
                    <p className="text-sm text-grey-500">Published December 4, 2026 &middot; Updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time> &middot; Chris Stinson, Managing Director, The Kas Group</p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">
                    <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-base text-grey-700 leading-relaxed">
                            To hire a sales manager, first confirm you have enough reps to manage, then decide between a player coach who still carries a number and a pure manager. Interview against a written scorecard for coaching, forecasting, hiring and pipeline inspection, check references with former reps, and set pay from public data such as BLS and RepVue.
                        </p>
                    </div>

                    <p className="text-sm text-grey-500">
                        This guide is for hiring leaders at B2B SaaS and AI companies, not job seekers. Pay figures come from named outside sources. Hiring one level up? See <Link href="/guides/who-to-hire-vp-sales-startup" className={link}>how to hire a VP of Sales</Link>. Hiring the reps this person will lead? See <Link href="/guides/how-to-hire-account-executive" className={link}>how to hire an account executive</Link>. Building the whole team? See <Link href="/guides/how-to-hire-a-sales-team" className={link}>how to hire a sales team</Link>.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>Should You Hire a Sales Manager or Promote Your Top AE?</h2>
                        <p>
                            Selling and managing are different jobs. A top AE closes deals. A sales manager gets a team to close deals, which means coaching, inspecting pipeline, forecasting and hiring. Being great at the first does not make someone great at the second.
                        </p>
                        <p>
                            Promote your top AE when they already help teammates without being asked, you can absorb the loss of their quota, and someone senior can coach them as they learn to manage. Hire an experienced manager when you need someone who has already run the playbook, when no one on the team has coached before, or when your best seller is worth more carrying a number.
                        </p>
                        <p>
                            There is a middle path: make the AE a player coach with two or three reps and review it after a quarter. It tests the move before you commit. The hire becomes the right call once the founder or the VP can no longer inspect every deal and coach every rep.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Player Coach or Pure Manager: Which Profile Do You Need?</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-navy-900">Player coach.</strong> Carries a quota and leads a small team. Fits an early team that still needs the manager to close, and where there is not yet enough team to fill a full time coaching job.</li>
                            <li><strong className="text-navy-900">Pure manager.</strong> Owns the team result and does not close deals. Fits a larger team that needs coaching, a forecast and a hiring plan more than another closer.</li>
                        </ul>
                        <p>
                            Whichever you pick, look for the same things: a record of reps who improved under them, a forecast you can trust, a way of hiring that is not a gut call, and the ability to inspect a pipeline without making reps defensive. Pick the profile before you write the job post, because it changes who you can hire and what you can pay.
                        </p>
                        <p>
                            My view: I listen for confidence on the phone. If someone sounds unsure on a call with me, nothing on their resume fixes that. I also watch how a candidate carries themselves. Aggressive turns people off. Assertive attracts people and earns respect.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Interview a Sales Manager?</h2>
                        <p>Nine steps, in order. The scorecard below covers the scoring in steps 5 to 7.</p>
                        <ol className="list-decimal pl-6 space-y-3">
                            {STEPS.map((step) => (
                                <li key={step.name}>
                                    <strong className="text-navy-900">{step.name}.</strong> {step.text}
                                </li>
                            ))}
                        </ol>
                        <p>
                            Most strong sales managers are <Link href="/guides/active-vs-passive-candidates" className={link}>passive candidates</Link>, which is why step 4 matters.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Should a Sales Manager Scorecard Include?</h2>
                        <p>
                            My view: &quot;I just have a good feeling about this one&quot; is not a hiring process. Use a system. Score each candidate 1 to 5 on each row, and have every interviewer submit scores before the debrief.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
                            <table className="w-full text-left border-collapse text-base">
                                <thead className="bg-grey-50">
                                    <tr>
                                        <th className="py-4 px-6 font-bold text-navy-900">Dimension</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">What good looks like</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">How to test it</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SCORECARD.map((row) => (
                                        <tr key={row.dim} className="border-t border-grey-100">
                                            <td className="py-4 px-6 font-medium text-navy-900">{row.dim}</td>
                                            <td className="py-4 px-6 text-grey-600">{row.good}</td>
                                            <td className="py-4 px-6 text-grey-600">{row.test}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p>
                            Generate a role specific scorecard on the <Link href="/hiring-scorecard" className={link}>hiring scorecard</Link> tool.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Much Does a Sales Manager Make?</h2>
                        <p>
                            Use two public sources and compare them. They measure different things, so treat them as a range check.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
                            <table className="w-full text-left border-collapse text-base">
                                <thead className="bg-grey-50">
                                    <tr>
                                        <th className="py-4 px-6 font-bold text-navy-900">Source</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">Figure</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">What it covers</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900"><a href={SRC.bls} className={link}>BLS, Sales Managers (SOC 11-2022)</a></td>
                                        <td className="py-4 px-6 text-grey-600">$148,270 median annual wage, May 2025</td>
                                        <td className="py-4 px-6 text-grey-600">All industries, not B2B SaaS only. Includes commissions and bonuses for meeting production targets.</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900"><a href={SRC.repvue} className={link}>RepVue, Sales Manager</a></td>
                                        <td className="py-4 px-6 text-grey-600">$150,000 median base, $280,000 median OTE</td>
                                        <td className="py-4 px-6 text-grey-600">Self reported, 3,240 verified submissions.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            BLS covers every industry, not B2B SaaS or AI companies specifically. RepVue is self reported by sales professionals. Neither isolates your stage or segment, so use both as a range check and adjust for the size of the team and whether the manager carries a number. For pay one level up, see <Link href="/guides/who-to-hire-vp-sales-startup" className={link}>how to hire a VP of Sales</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Mistakes Should You Avoid When Hiring a Sales Manager?</h2>
                        <ul className="list-disc pl-6 space-y-3">
                            {MISTAKES.map((m) => (
                                <li key={m.name}>
                                    <strong className="text-navy-900">{m.name}.</strong> {m.text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Where Does The Kas Group Fit?</h2>
                        <p>
                            The Kas Group has recruited sales and GTM talent for B2B SaaS and AI companies since 2014. For a sales manager hire, there are two ways to work with us. Kas Milestone Search lists a Senior AE / Sales Manager example fee of $10,000, quoted per role. Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above, which suits a team hiring a manager and the reps under them. Kas Directed Pursuit is quoted on request. Director, VP and CRO searches are specialist or retained quote only. Details are on the <Link href="/programs" className={link}>programs page</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>When to Use a Sales Manager Recruiter</h2>
                        <p>
                            You can usually hire a sales manager directly if you already have a strong internal candidate who wants to coach, or if your founder network includes proven front-line managers from your exact deal size and sales motion. Bring in a sales manager recruiter when you need an outside player-coach who has built pipeline and managed AEs at your stage, and when inbound applicants are mostly career managers from larger teams who have not closed deals in years.
                        </p>
                        <p>
                            Watch for common recruiter red flags before you start: firms that forward unvetted resumes within 48 hours without verifying team attainment, recruiters who cannot explain the difference between a player-coach and a second-line director, or agencies that pitch every candidate on the same generic script. A specialist should screen for both personal quota history and the reps that candidate actually coached.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className={h2}>Frequently Asked Questions</h2>
                        {FAQS.map((f) => (
                            <div key={f.q} className="space-y-2">
                                <h3 className="text-xl font-bold text-navy-900">{f.q}</h3>
                                <p className="text-grey-600 leading-relaxed">{f.a}</p>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Sources</h2>
                        <ul className="list-disc pl-6 space-y-2 text-base">
                            <li>Sales Managers, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics. SOC 11-2022. Median annual wage $148,270 in May 2025, all industries. <a href={SRC.bls} className={link}>{SRC.bls}</a></li>
                            <li>Sales Manager Salary, RepVue. Self reported. Median base $150,000 and median OTE $280,000 from 3,240 verified submissions. <a href={SRC.repvue} className={link}>{SRC.repvue}</a></li>
                        </ul>
                    </div>

                    <ToolCallout tool="hiring-scorecard" />

                    <ContactBand tone="dark" />

                    <p className="text-grey-600 text-base">
                        <strong>Further reading:</strong>{" "}
                        <Link href="/guides/how-to-hire-account-executive" className={link}>How to Hire an Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-a-sales-team" className={link}>How to Hire a Sales Team</Link>
                        {" · "}
                        <Link href="/guides/who-to-hire-vp-sales-startup" className={link}>How to Hire a VP of Sales</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-senior-account-executive" className={link}>How to Hire a Senior Account Executive</Link>
                        {" · "}
                        <Link href="/guides/account-executive-interview-questions" className={link}>AE Interview Questions</Link>
                        {" · "}
                        <Link href="/hiring-scorecard" className={link}>Hiring Scorecard</Link>
                        {" · "}
                        <Link href="/programs" className={link}>Programs</Link>
                    </p>
                </div>
            </section>
        </div>
    );
}
