import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import ToolCallout from "@/components/ToolCallout";

const PAGE = {
    title: "How to Hire a Sales Team (2027 Guide)",
    description:
        "How to hire a sales team: who to hire first, how to run the search, an AE scorecard, interview steps and pay from RepVue, The Bridge Group and BLS.",
    path: "/guides/how-to-hire-a-sales-team",
    headline: "How to Hire a Sales Team (2027 Guide)",
};

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    repvueAe: "https://www.repvue.com/salaries/account-executive",
    repvueGuide: "https://www.repvue.com/blog/sales-salary-guide",
    repvueManager: "https://www.repvue.com/salaries/sales-manager",
    bridge: "https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics",
    bls: "https://www.bls.gov/ooh/management/sales-managers.htm",
};

const UPDATED = { iso: "2026-12-09", label: "Dec 9, 2026" };

const STEPS = [
    {
        name: "Write the scorecard and the pay range first",
        text: "Decide the segment, deal size, sales cycle, quota and OTE split before you post. A scorecard written after the first interview gets bent to fit the first good talker.",
    },
    {
        name: "Source beyond applicants",
        text: "Strong AEs are usually working. Use referrals, direct outreach to reps who sell a product like yours, and a recruiter for seats you cannot fill from your own network.",
    },
    {
        name: "Phone screen for results in dollars",
        text: "Ask for quota and attainment in dollars by year, average deal size, sales cycle length and who they sold to. Listen for specifics. Vague answers on numbers are the signal.",
    },
    {
        name: "Walk through three recent deals",
        text: "Have the candidate pick one won deal, one lost deal and one that stalled. Ask who the buyer was, who else was involved, what changed the outcome and what they would do differently.",
    },
    {
        name: "Run a live discovery call",
        text: "Have a founder or sales leader play a buyer who has a real problem and limited time. Score how the candidate asks questions and qualifies, not how well they pitch.",
    },
    {
        name: "Test coachability",
        text: "Give two or three pieces of specific feedback on the discovery call, then run a short second round. You learn more from how they take feedback than from how the first call went.",
    },
    {
        name: "Check references on the numbers",
        text: "Speak to a former manager and a peer who saw their deals. Confirm quota, attainment and how the territory or accounts were set up.",
    },
    {
        name: "Make the offer with the plan in writing",
        text: "Put base, variable pay, quota, accelerators, the ramp period and how accounts are assigned in writing with the offer. Agree what you will review at 30, 60 and 90 days before day one.",
    },
];

const SCORECARD = [
    {
        dim: "Segment and motion match",
        good: "Has sold a product like yours, at a similar deal size and cycle length, to a similar buyer.",
        test: "Ask for their last three closed deals: size, cycle, buyer title and who else was involved.",
    },
    {
        dim: "Discovery and qualification",
        good: "Asks about problem, process, timing and budget before pitching, and is willing to walk away from a poor fit.",
        test: "Live discovery call with a founder or sales leader playing the buyer.",
    },
    {
        dim: "Pipeline creation",
        good: "Can describe where their last pipeline came from and what share they sourced themselves.",
        test: "Ask them to walk through how they built pipeline in their last territory, step by step.",
    },
    {
        dim: "Results in dollars",
        good: "States quota and attainment by year, and can explain a missed year without blaming everyone else.",
        test: "Phone screen numbers, then confirm them in references.",
    },
    {
        dim: "Deal control",
        good: "Maps the buying committee, agrees next steps in writing and handles pricing and procurement without panic.",
        test: "Deal walkthrough on a won deal and a stalled deal.",
    },
    {
        dim: "Coachability and judgment",
        good: "Takes feedback and uses it in the next attempt. Disagrees with a founder without making it personal.",
        test: "Feedback on the discovery call, then a second round.",
    },
];

const MISTAKES = [
    {
        name: "Hiring before the motion is written down",
        text: "A rep can sharpen a motion that works. A rep cannot create one for you. Write down the buyer, the message and the qualification rules first, as covered in the first sales hire playbook.",
    },
    {
        name: "Hiring several reps with no one to inspect deals",
        text: "A team of new AEs needs someone who reviews pipeline and coaches calls. If that is still the founder, keep the team small until it is not.",
    },
    {
        name: "Rewarding interview polish over deal evidence",
        text: "Sales candidates are good at interviews. Score the deal walkthrough and the live discovery call, not how smooth the introduction was.",
    },
    {
        name: "Setting pay from the wrong segment",
        text: "RepVue's AE medians roughly double from SMB to Enterprise. Use the segment you actually sell into, not the overall AE median.",
    },
    {
        name: "Leaving ramp out of the plan",
        text: "The Bridge Group puts average AE ramp at 6.2 months. If your plan needs revenue from the new rep in the first quarter, the plan is the problem.",
    },
    {
        name: "A vague comp plan",
        text: "If the rep cannot say how quota, accelerators and account assignment work, they will guess. Put it in the offer.",
    },
];

const FAQS = [
    {
        q: "How do you hire a sales team?",
        a: "Start with one or two AEs who have sold a product like yours to a buyer like yours. Write the scorecard and pay range first, then screen for quota and attainment in dollars, walk through recent deals, run a live discovery call and check references. Set pay from public data such as RepVue and The Bridge Group. Add SDRs and a sales manager once the motion repeats.",
    },
    {
        q: "Who should you hire first when building a sales team?",
        a: "In my view, an AE who has already sold this kind of product, not a VP of Sales. A VP is built to run a team and a process that an early company does not have yet. Hire the first AE when a founder can explain how deals close and someone else could repeat it.",
    },
    {
        q: "How much should I pay a sales rep?",
        a: "Set it from the segment you sell into. RepVue's self reported medians are $75,000 base and $140,000 OTE for SMB AEs, $95,000 and $180,000 for Mid Market, and $145,000 and $280,000 for Enterprise. The Bridge Group's 2026 survey of 158 B2B companies reports a median AE OTE of $200,000. These are medians, so adjust for your market and the seat.",
    },
    {
        q: "How long does it take a new sales rep to ramp?",
        a: "The Bridge Group's 2026 survey reports average AE ramp of 6.2 months, the longest in the study's history. Your own number depends on deal size, sales cycle and how much of the motion is written down. Plan the first months of a new rep as ramp, not as full quota.",
    },
    {
        q: "What is the 70/30 rule in hiring?",
        a: "It is a rule of thumb, not research, and the versions vary. A useful one for a sales seat: hire when a candidate meets about 70 percent of the requirements and the rest can be coached. Decide first which requirements cannot bend, such as having sold to your buyer at a similar deal size.",
    },
    {
        q: "When should you add a sales manager to the team?",
        a: "When a founder or sales leader can no longer inspect every deal and coach every rep. That usually comes after the first few AEs are ramped and the motion repeats. Decide whether the manager carries a number, then hire against a scorecard for coaching, forecasting and hiring.",
    },
    {
        q: "Where do you find salespeople besides job boards?",
        a: "Referrals, direct outreach to reps who sell a similar product, and a recruiter who works the market daily. Job boards reach people who are actively looking. Many of the strongest AEs are employed and not applying, so they only hear about a seat if someone contacts them.",
    },
    {
        q: "Should you hire commission only or freelance sales reps?",
        a: "In my view, a full time AE on a quota plan is the better first hire for a B2B SaaS or AI product, because the seat owns pipeline, forecast and customer feedback. A contractor can test a new segment for a short period. Confirm worker classification rules with employment counsel before you structure the deal.",
    },
    {
        q: "How much does it cost to use a recruiter to build a sales team?",
        a: "At The Kas Group, Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above. Kas Milestone Search lists a Senior AE / Sales Manager example fee of $10,000, quoted per role. Director, VP and CRO searches are specialist or retained quote only.",
    },
];

export default function HowToHireASalesTeam() {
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
                        <span className="text-grey-600">Hire a Sales Team</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        How to Hire a Sales Team (2027 Guide)
                    </h1>
                    <p className="text-sm text-grey-500">Published December 9, 2026 &middot; Updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time> &middot; Chris Stinson, Managing Director, The Kas Group</p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">
                    <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-base text-grey-700 leading-relaxed">
                            To hire a sales team, start with one or two account executives who have sold a product like yours to a buyer like yours, once a founder or sales leader can explain how deals close. Write the scorecard and pay range first, interview on real deals and a live discovery call, check references on the numbers, and set pay from public data such as RepVue and The Bridge Group. Add SDRs, then a sales manager, once the motion repeats.
                        </p>
                    </div>

                    <p className="text-sm text-grey-500">
                        This guide is for hiring leaders at B2B SaaS and AI companies, not job seekers. Pay figures come from named outside sources. Hiring one AE? See <Link href="/guides/how-to-hire-account-executive" className={link}>how to hire an account executive</Link>. Making a first sales hire? Read the <Link href="/blog/founder-led-sales-first-hire" className={link}>first sales hire playbook</Link>. Hiring the leader for this team? See <Link href="/guides/how-to-hire-a-sales-manager" className={link}>how to hire a sales manager</Link>.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>Who Should You Hire First When Hiring a Sales Team?</h2>
                        <p>
                            In my view, the first hire is an AE who has already sold this kind of product to this kind of buyer, not a VP of Sales. A VP is built to run a team and a process. An early company has neither yet, so the VP ends up building the playbook on your payroll. The <Link href="/blog/founder-led-sales-first-hire" className={link}>first sales hire playbook</Link> covers when a founder should hand off selling and what to write down before day one.
                        </p>
                        <p>
                            Match the AE to your motion. RepVue splits AE pay and attainment by segment because SMB, Mid Market and Enterprise are different jobs: deal size, cycle length and buying committee all change. A rep who closes quickly in SMB is not automatically right for a long Enterprise cycle, and the reverse is also true. If your seat sits above the middle of the market, read <Link href="/guides/how-to-hire-senior-account-executive" className={link}>how to hire a senior account executive</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>In What Order Do You Add Sales Roles?</h2>
                        <p>
                            There is no single correct order, but this sequence fits most B2B SaaS and AI companies. It is my view, not a benchmark.
                        </p>
                        <ul className="list-disc pl-6 space-y-3">
                            <li><strong className="text-navy-900">One or two AEs first.</strong> The founder stays close to deals and learns what works from the rep. Two AEs on a comparable segment also let you see whether the result comes from the rep or the motion.</li>
                            <li><strong className="text-navy-900">More AEs once the motion repeats.</strong> A motion repeats when different reps can win the same kind of deal using the same qualification rules. Until then, adding reps adds cost faster than it adds revenue.</li>
                            <li><strong className="text-navy-900">SDRs when AEs are short on pipeline, not before.</strong> An SDR needs a defined buyer, a message that gets meetings and an AE who will work what they book. Without those, the seat produces activity and not pipeline.</li>
                            <li><strong className="text-navy-900">A sales manager when the founder cannot inspect every deal.</strong> That is the point where coaching, forecasting and hiring need an owner. See <Link href="/guides/how-to-hire-a-sales-manager" className={link}>how to hire a sales manager</Link>.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Run the Search for a Sales Team?</h2>
                        <p>Eight steps for each AE or senior AE seat, in order. The scorecard below covers the scoring in steps 3 to 6.</p>
                        <ol className="list-decimal pl-6 space-y-3">
                            {STEPS.map((step) => (
                                <li key={step.name}>
                                    <strong className="text-navy-900">{step.name}.</strong> {step.text}
                                </li>
                            ))}
                        </ol>
                        <p>
                            For question banks, see <Link href="/guides/account-executive-interview-questions" className={link}>account executive interview questions</Link>. Start earlier than you think. A search takes weeks, and holidays slow it: see <Link href="/blog/hiring-sales-reps-january-start" className={link}>hiring sales reps for a January start</Link> and <Link href="/guides/how-long-does-it-take-to-hire-an-account-executive" className={link}>how long it takes to hire an account executive</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Should a Sales Hiring Scorecard Include?</h2>
                        <p>
                            Score each candidate 1 to 5 on each row, and have every interviewer submit scores before the debrief. For a senior AE, raise the bar on the first row: they should have sold a larger or more complex deal, and taken a product or segment to market without a finished playbook.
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
                            Build a role specific version with the <Link href="/hiring-scorecard" className={link}>hiring scorecard</Link> tool. Be careful with attainment as a single number. <a href={SRC.repvueAe} className={link}>RepVue</a> shows 42.7% of AEs attaining quota and <a href={SRC.bridge} className={link}>The Bridge Group</a> reports 48% of reps at quota, so missing quota is common. Ask how the quota was set and how the rest of the team did.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Much Does It Cost to Pay a Sales Team?</h2>
                        <p>
                            Use more than one public source and compare them. They measure different things, so treat them as a range check.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
                            <table className="w-full text-left border-collapse text-base">
                                <thead className="bg-grey-50">
                                    <tr>
                                        <th className="py-4 px-6 font-bold text-navy-900">Role</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">Median base and OTE</th>
                                        <th className="py-4 px-6 font-bold text-navy-900">Source</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">SDR</td>
                                        <td className="py-4 px-6 text-grey-600">$60,000 base, $85,000 OTE</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueGuide} className={link}>RepVue Sales Salary Guide</a>, self reported</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">SMB AE</td>
                                        <td className="py-4 px-6 text-grey-600">$75,000 base, $140,000 OTE</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueAe} className={link}>RepVue Account Executive</a>, self reported</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">Mid Market AE</td>
                                        <td className="py-4 px-6 text-grey-600">$95,000 base, $180,000 OTE</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueAe} className={link}>RepVue Account Executive</a>, self reported</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">Enterprise AE</td>
                                        <td className="py-4 px-6 text-grey-600">$145,000 base, $280,000 OTE</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueAe} className={link}>RepVue Account Executive</a>, self reported</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">All AEs</td>
                                        <td className="py-4 px-6 text-grey-600">$105,000 base, $200,000 OTE on RepVue. $200,000 median OTE on The Bridge Group.</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueAe} className={link}>RepVue</a>, 35,544 verified submissions. <a href={SRC.bridge} className={link}>The Bridge Group</a>, 158 B2B companies.</td>
                                    </tr>
                                    <tr className="border-t border-grey-100">
                                        <td className="py-4 px-6 font-medium text-navy-900">Sales manager</td>
                                        <td className="py-4 px-6 text-grey-600">$150,000 base, $280,000 OTE on RepVue. $148,270 median annual wage on BLS, May 2025.</td>
                                        <td className="py-4 px-6 text-grey-600"><a href={SRC.repvueManager} className={link}>RepVue</a>, 3,230 verified submissions. <a href={SRC.bls} className={link}>BLS</a>, all industries.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            Three things from the same sources change how you budget. First, The Bridge Group reports a median AE quota of $960,000 and says SaaS companies reported a median of $875,000, with AI native, services and physical goods companies reporting higher medians. Second, it reports average ramp of 6.2 months and 3.7 years of experience required at hire, up from 2.7 in 2022. Third, <a href={SRC.repvueGuide} className={link}>RepVue</a> finds base lands between 50% and 53% of OTE for closing AE roles, so roughly half of an AE&apos;s target pay is at risk. Quota and ramp belong in your cost model next to salary: try the <Link href="/ramp-time-calculator" className={link}>ramp time calculator</Link>, and see <Link href="/guides/account-executive-ote-by-level" className={link}>AE OTE by level</Link> for more on pay.
                        </p>
                        <p>
                            BLS covers all industries, and RepVue and The Bridge Group are self reported surveys. None of them isolates your stage or your market, so use them to set a range and adjust for your deal size.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Hire Salespeople Beyond Job Boards?</h2>
                        <p>
                            Job boards reach people who are actively looking, which works for volume and for entry level seats such as SDRs. For AEs and senior AEs, many of the strongest candidates are employed and not browsing, so they only hear about your seat if someone contacts them. That is the difference between <Link href="/guides/active-vs-passive-candidates" className={link}>active and passive candidates</Link>.
                        </p>
                        <p>
                            Write the posting so the right rep recognizes the seat: segment, average deal size, sales cycle, quota, OTE split, ramp period and who the rep reports to. Some states require a pay range in the posting, so confirm the rules where you advertise. Then reach out directly to reps at companies that sell a similar product, and ask your own team and investors for referrals. If you hire salespeople in volume or on a deadline, a recruiter who works the market every day can cover what your network cannot.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Do You Hire a Sales Rep: Employee, Contractor or Marketplace?</h2>
                        <p>
                            Searches for how to hire a sales rep often land on freelance marketplaces and commission only offers. Those can test a new segment or a channel for a short period, but my view is that they are a different decision from hiring a sales rep into your team. A full time AE on a quota plan owns pipeline, the forecast and what customers say about your product. A contractor typically does not carry that role, and you should confirm worker classification rules with employment counsel before you structure a contractor deal.
                        </p>
                        <p>
                            If your goal is a team that sells for years, hire employees against the scorecard above, put the comp plan in writing and plan for the ramp. For a founder hiring a first rep, start with the <Link href="/blog/founder-led-sales-first-hire" className={link}>first sales hire playbook</Link>.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Mistakes Should You Avoid When Hiring a Sales Team?</h2>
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
                            The Kas Group has recruited sales and GTM talent for B2B SaaS and AI companies since 2014. For a team build, there are two ways to work with us. Kas Seat is $5,000 a month for up to two open sales roles and $8,000 a month for three to five, up to $10,000 a month for senior AE and above, which suits a team hiring several AEs over a few months. Kas Milestone Search lists a Senior AE / Sales Manager example fee of $10,000, quoted per role. Kas Directed Pursuit is quoted on request. Director, VP and CRO searches are specialist or retained quote only. Details are on the <Link href="/programs" className={link}>programs page</Link>.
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
                            <li>Account Executive Salary, RepVue. Self reported. Median base $105,000 and median OTE $200,000 from 35,544 verified submissions; 42.7% attaining quota; SMB, Mid Market and Enterprise AE medians. <a href={SRC.repvueAe} className={link}>{SRC.repvueAe}</a></li>
                            <li>Sales Salary Guide: What Sales Reps are Earning in 2026, RepVue. Self reported. SDR median base $60,000 and OTE $85,000; closing AE base is 50% to 53% of OTE. <a href={SRC.repvueGuide} className={link}>{SRC.repvueGuide}</a></li>
                            <li>Sales Manager Salary, RepVue. Self reported. Median base $150,000 and median OTE $280,000 from 3,230 verified submissions. <a href={SRC.repvueManager} className={link}>{SRC.repvueManager}</a></li>
                            <li>AE Models, Motions &amp; Metrics: 2026 Research Report, The Bridge Group, June 22, 2026. Survey of 158 B2B companies. Median AE OTE $200,000; median quota $960,000; average ramp 6.2 months; 48% of reps at quota; 3.7 years of experience required at hire. <a href={SRC.bridge} className={link}>{SRC.bridge}</a></li>
                            <li>Sales Managers, Occupational Outlook Handbook, U.S. Bureau of Labor Statistics. Median annual wage $148,270 in May 2025, all industries. <a href={SRC.bls} className={link}>{SRC.bls}</a></li>
                        </ul>
                    </div>

                    <ToolCallout tool="hiring-scorecard" />

                    <ContactBand tone="dark" />

                    <p className="text-grey-600 text-base">
                        <strong>Further reading:</strong>{" "}
                        <Link href="/guides/how-to-hire-account-executive" className={link}>How to Hire an Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-senior-account-executive" className={link}>How to Hire a Senior Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-a-sales-manager" className={link}>How to Hire a Sales Manager</Link>
                        {" · "}
                        <Link href="/blog/founder-led-sales-first-hire" className={link}>Your First Sales Hire Needs a Playbook</Link>
                        {" · "}
                        <Link href="/blog/hiring-sales-reps-january-start" className={link}>Hiring Sales Reps for a January Start</Link>
                        {" · "}
                        <Link href="/programs" className={link}>Programs</Link>
                    </p>
                </div>
            </section>
        </div>
    );
}
