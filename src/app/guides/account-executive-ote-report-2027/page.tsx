import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ArticleJsonLd from "@/components/ArticleJsonLd";

const PAGE = {
    title: "2027 Account Executive OTE Report",
    description:
        "Account executive OTE going into 2027: AE, senior AE and sales manager pay by segment and metro, base to variable split, from RepVue, BLS and live job posts.",
    path: "/guides/account-executive-ote-report-2027",
    headline: "2027 Account Executive OTE Report: AE, Senior AE and Sales Manager Pay",
};

export const metadata = pageMetadata({ title: PAGE.title, description: PAGE.description, path: PAGE.path, type: "article" });

const SRC = {
    repvueAe: "https://www.repvue.com/salaries/account-executive",
    repvueEnt: "https://www.repvue.com/salaries/enterprise-account-executive",
    repvueMgr: "https://www.repvue.com/salaries/sales-manager",
    repvueAtl: "https://www.repvue.com/salaries/account-executive/atlanta-ga",
    repvueChi: "https://www.repvue.com/salaries/account-executive/chicago-il",
    repvueGuide: "https://www.repvue.com/blog/sales-salary-guide",
    bridge: "https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics",
    levels: "https://www.levels.fyi/t/sales/title/account-executive",
    glassdoorAe: "https://www.glassdoor.com/Salaries/account-executive-salary-SRCH_KO0,17.htm",
    glassdoorSr: "https://www.glassdoor.com/Salaries/senior-account-executive-salary-SRCH_KO0,24.htm",
    indeedAe: "https://www.indeed.com/career/account-executive/salaries",
    indeedSr: "https://www.indeed.com/career/senior-account-executive/salaries",
    indeedMgr: "https://www.indeed.com/career/sales-manager/salaries",
    indeedAtl: "https://www.indeed.com/career/account-executive/salaries/Atlanta--GA",
    indeedNy: "https://www.indeed.com/career/account-executive/salaries/New-York--NY",
    indeedSf: "https://www.indeed.com/career/account-executive/salaries/San-Francisco--CA",
    indeedAus: "https://www.indeed.com/career/account-executive/salaries/Austin--TX",
    indeedChi: "https://www.indeed.com/career/account-executive/salaries/Chicago--IL",
    blsTables: "https://www.bls.gov/oes/tables.htm",
    blsWages: "https://www.bls.gov/oes/oes_ques.htm",
    blsApi: "https://www.bls.gov/developers/",
    blsAtl: "https://www.bls.gov/regions/southeast/news-release/occupationalemploymentandwages_atlanta.htm",
    onet4011: "https://www.onetonline.org/link/summary/41-4011.00",
    onet3091: "https://www.onetonline.org/link/summary/41-3091.00",
};

const UPDATED = { iso: "2026-12-10", label: "Dec 10, 2026" };

const SEGMENTS = [
    { role: "SMB AE", base: "$75,000", ote: "$140,000", share: "54%", attain: "42%" },
    { role: "Mid Market AE", base: "$95,000", ote: "$180,000", share: "53%", attain: "42%" },
    { role: "Enterprise AE", base: "$145,000", ote: "$280,000", share: "52%", attain: "41%" },
    { role: "Strategic AE", base: "$150,000", ote: "$300,000", share: "50%", attain: "46%" },
    { role: "All AEs", base: "$105,000", ote: "$200,000", share: "53%", attain: "42.7%" },
];

const METROS = [
    { metro: "Atlanta", repvue: "$110,000 base, $213,500 OTE", indeed: "$94,593 base plus $20,000 commission", rep4011: "$126,330", rep3091: "$78,950", mgr: "$166,920" },
    { metro: "New York", repvue: "$110,000 base, $210,000 OTE", indeed: "$109,174 base plus $35,000 commission", rep4011: "$133,690", rep3091: "$93,750", mgr: "$215,150" },
    { metro: "San Francisco Bay Area", repvue: "$110,000 base, $215,000 OTE, San Francisco Oakland (RepVue)", indeed: "$139,308 base plus $25,000 commission", rep4011: "$130,710", rep3091: "$96,960", mgr: "$170,810" },
    { metro: "Austin", repvue: "$95,000 base, $180,000 OTE", indeed: "$95,173 base plus $20,000 commission", rep4011: "$83,170", rep3091: "$62,900", mgr: "$151,760" },
    { metro: "Chicago", repvue: "$95,000 base, $185,000 OTE", indeed: "$90,570 base plus $15,000 commission", rep4011: "$112,150", rep3091: "$70,710", mgr: "$158,690" },
    { metro: "United States", repvue: "$105,000 base, $200,000 OTE", indeed: "$86,426 base plus $20,000 commission", rep4011: "$104,920", rep3091: "$69,990", mgr: "$148,270" },
];

const POSTINGS = [
    { seg: "SMB / commercial", company: "Asana", role: "SMB Account Executive", loc: "Chicago", ote: "$140,000 to $156,000", base: "$70,000 to $78,000", split: "", posted: "Nov 16, 2026", href: "https://www.asana.com/jobs/apply/8357334?gh_jid=8357334" },
    { seg: "SMB / commercial", company: "Samsara", role: "Account Executive, Commercial", loc: "Atlanta or remote US", ote: "$106,050 to $151,500", base: "Not listed", split: "", posted: "Sep 3, 2026", href: "https://www.samsara.com/company/careers/roles/8162034?gh_jid=8162034" },
    { seg: "SMB / commercial", company: "Temporal", role: "Account Executive, Commercial New Logo", loc: "Atlanta", ote: "Not listed as a total", base: "$100,000 salary plus $100,000 commission", split: "", posted: "Nov 6, 2026", href: "https://jobs.ashbyhq.com/temporal/e036fe33-9540-4c4c-b519-e33181eab2fd" },
    { seg: "SMB / commercial", company: "Fivetran", role: "Account Executive, Commercial", loc: "Austin", ote: "$110,000 to $155,000", base: "Not listed", split: "", posted: "Nov 24, 2026", href: "https://www.fivetran.com/careers/job?gh_jid=8215273003" },
    { seg: "SMB / commercial", company: "Zip", role: "Commercial Account Executive", loc: "New York", ote: "$170,000 to $200,000", base: "Not listed", split: "", posted: "Nov 12, 2026", href: "https://jobs.ashbyhq.com/zip/8ef39d2b-fb74-4207-99db-0b00046b5d09" },
    { seg: "SMB / commercial", company: "Rogo", role: "Commercial Account Executive, Americas", loc: "New York", ote: "$200,000 to $250,000", base: "$100,000 to $125,000", split: "", posted: "Aug 3, 2026", href: "https://jobs.ashbyhq.com/Rogo/e4de91da-ac42-4a4d-9da3-989c4760662e" },
    { seg: "SMB / commercial", company: "Benchling", role: "SMB Account Executive", loc: "San Francisco", ote: "Not listed as a total", base: "$75,000 to $105,300 salary plus $75,000 to $105,300 commission", split: "", posted: "Oct 6, 2026", href: "https://jobs.ashbyhq.com/benchling/3b86037a-3b17-4334-b03a-4caa470cd665" },
    { seg: "Mid market", company: "Samsara", role: "Account Executive, Mid Market (Southeast)", loc: "Atlanta", ote: "$152,000 to $190,000", base: "Not listed", split: "", posted: "Oct 20, 2026", href: "https://www.samsara.com/company/careers/roles/8304486?gh_jid=8304486" },
    { seg: "Mid market", company: "Sprout Social", role: "Account Executive, Mid Market", loc: "Chicago", ote: "$123,600 to $154,500", base: "Not listed", split: "", posted: "Sep 4, 2026", href: "https://sproutsocial.com/careers/open-positions/8148178/?gh_jid=8148178" },
    { seg: "Mid market", company: "Gong", role: "Mid Market Account Executive, Financial Services and Healthcare", loc: "Chicago", ote: "$160,000 to $210,000", base: "Not listed", split: "", posted: "Aug 11, 2026", href: "https://job-boards.greenhouse.io/gongio/jobs/4704232006" },
    { seg: "Mid market", company: "Fivetran", role: "Account Executive, Mid Market", loc: "Austin", ote: "$185,000 to $225,000", base: "Not listed", split: "", posted: "Jul 17, 2026", href: "https://www.fivetran.com/careers/job?gh_jid=7796447003" },
    { seg: "Mid market", company: "Fivetran", role: "Account Executive, Mid Market", loc: "Oakland", ote: "$200,000 to $245,000", base: "Not listed", split: "", posted: "Nov 24, 2026", href: "https://www.fivetran.com/careers/job?gh_jid=8215262003" },
    { seg: "Mid market", company: "Lattice", role: "Account Executive, Mid Market", loc: "Remote US", ote: "$186,000 to $233,000", base: "Not listed", split: "50/50", posted: "Dec 7, 2026", href: "https://lattice.com/job?gh_jid=8969771002" },
    { seg: "Enterprise", company: "Samsara", role: "Core Enterprise Account Executive, South East", loc: "Atlanta or remote", ote: "$222,400 to $278,000", base: "Not listed", split: "", posted: "Aug 5, 2026", href: "https://www.samsara.com/company/careers/roles/7679100?gh_jid=7679100" },
    { seg: "Enterprise", company: "Checkr", role: "Enterprise Account Executive", loc: "Atlanta", ote: "$229,724 to $270,264 (Chicago and Dallas: $252,697 to $297,290)", base: "Not listed", split: "", posted: "Jul 15, 2026", href: "https://job-boards.greenhouse.io/checkr/jobs/7397715" },
    { seg: "Enterprise", company: "Axonius", role: "Strategic Account Executive", loc: "Atlanta", ote: "$308,700 to $348,800", base: "Not listed", split: "", posted: "Sep 25, 2026", href: "https://www.axonius.com/company/careers/open-jobs?gh_jid=8002943003" },
    { seg: "Enterprise", company: "Asana", role: "Enterprise Account Executive, Healthcare", loc: "New York", ote: "$291,000 to $330,000", base: "$145,500 to $165,000", split: "", posted: "Nov 9, 2026", href: "https://www.asana.com/jobs/apply/8317270?gh_jid=8317270" },
    { seg: "Enterprise", company: "Harvey", role: "Account Executive, Enterprise", loc: "New York", ote: "$330,000", base: "Not listed", split: "50/50", posted: "Nov 20, 2026", href: "https://jobs.ashbyhq.com/harvey/d1132fc6-8da7-48df-93f9-fef31c68dc7f" },
    { seg: "Enterprise", company: "Zip", role: "Enterprise Account Executive", loc: "New York", ote: "$250,000 to $315,000", base: "Not listed", split: "", posted: "Nov 12, 2026", href: "https://jobs.ashbyhq.com/zip/dceace45-8473-49a4-a05c-901112601d88" },
    { seg: "Enterprise", company: "Gong", role: "Enterprise Account Executive", loc: "Remote US", ote: "$240,000 to $270,000", base: "Not listed", split: "", posted: "Oct 31, 2026", href: "https://job-boards.greenhouse.io/gongio/jobs/4726188006" },
    { seg: "Enterprise", company: "Sprout Social", role: "Account Executive, Enterprise", loc: "Remote US", ote: "$182,400 to $250,800", base: "Not listed", split: "", posted: "Nov 2, 2026", href: "https://sproutsocial.com/careers/open-positions/8335144/?gh_jid=8335144" },
    { seg: "Enterprise", company: "Grafana Labs", role: "Enterprise Account Executive, Acquisition (New York)", loc: "Remote US", ote: "$280,000 to $310,000", base: "Not listed", split: "", posted: "Nov 3, 2026", href: "https://job-boards.greenhouse.io/grafanalabs/jobs/6240857004" },
    { seg: "Senior AE", company: "Checkr", role: "Senior Enterprise Account Executive", loc: "Atlanta", ote: "$240,943 to $283,462 (Chicago and Dallas: $265,037 to $311,808)", base: "Not listed", split: "", posted: "Aug 21, 2026", href: "https://job-boards.greenhouse.io/checkr/jobs/8144106" },
    { seg: "Senior AE", company: "Braze", role: "Senior Account Executive, Emerging Enterprise", loc: "Chicago (US range)", ote: "$214,000 to $321,000", base: "$105,000 to $158,000", split: "", posted: "Jul 20, 2026", href: "https://job-boards.greenhouse.io/braze/jobs/8069434" },
    { seg: "Senior AE", company: "Temporal", role: "Senior Account Executive, New Logo, West", loc: "San Francisco", ote: "Not listed as a total", base: "$150,000 salary plus $150,000 commission", split: "", posted: "Nov 18, 2026", href: "https://jobs.ashbyhq.com/temporal/48072bf7-9536-4fc6-903a-706cc15be276" },
    { seg: "Senior AE", company: "Carta", role: "Senior Account Executive, Venture Capital", loc: "San Francisco or New York", ote: "$332,000", base: "Not listed", split: "", posted: "Oct 13, 2026", href: "https://job-boards.greenhouse.io/carta/jobs/8031301003" },
    { seg: "Senior AE", company: "Grafana Labs", role: "Senior Commercial Account Executive, Acquisition", loc: "Remote US", ote: "$200,000 to $220,000", base: "Not listed", split: "", posted: "Nov 19, 2026", href: "https://job-boards.greenhouse.io/grafanalabs/jobs/6265775004" },
    { seg: "Senior AE", company: "Instacart", role: "Senior Enterprise Account Executive", loc: "Remote US", ote: "$255,500 to $323,000", base: "$128,000 to $161,500, by state", split: "", posted: "Nov 9, 2026", href: "https://instacart.careers/job/?gh_jid=8368675" },
    { seg: "Sales manager", company: "Intercom", role: "Manager, Account Executives", loc: "Chicago", ote: "$247,860 to $314,440", base: "Not listed", split: "", posted: "Nov 11, 2026", href: "https://job-boards.greenhouse.io/intercom/jobs/8381974" },
    { seg: "Sales manager", company: "Intercom", role: "Manager, Account Executives", loc: "San Francisco", ote: "$275,400 to $349,375", base: "Not listed", split: "", posted: "Nov 11, 2026", href: "https://job-boards.greenhouse.io/intercom/jobs/8357053" },
    { seg: "Sales manager", company: "Harvey", role: "Sales Manager, SMB", loc: "New York", ote: "$280,000 to $320,000", base: "Not listed", split: "50/50", posted: "Dec 1, 2026", href: "https://jobs.ashbyhq.com/harvey/6be9a875-eb12-4d02-939d-1221f01a711f" },
    { seg: "Sales manager", company: "Hex", role: "Manager, Mid Market Sales", loc: "New York", ote: "$320,000 to $340,000", base: "Not listed", split: "", posted: "Nov 9, 2026", href: "https://jobs.ashbyhq.com/hex/7e3d63a0-ea5b-4ed2-b79b-7981f3267b8b" },
    { seg: "Sales manager", company: "Hex", role: "Manager, Enterprise Sales", loc: "Remote US", ote: "$288,000 to $400,000", base: "Not listed", split: "", posted: "Nov 19, 2026", href: "https://jobs.ashbyhq.com/hex/c0a7687c-6d22-4a6e-bdf8-d09cca4c032c" },
    { seg: "Sales manager", company: "Flexport", role: "Sales Manager", loc: "Chicago", ote: "$220,000 to $260,000", base: "$110,000 to $130,000", split: "", posted: "Nov 13, 2026", href: "https://job-boards.greenhouse.io/flexport/jobs/8386969" },
];

const FAQS = [
    {
        q: "What is a good OTE for an account executive?",
        a: "It depends on the segment. RepVue's live medians, updated December 9, 2026, are $140,000 OTE for SMB AEs, $180,000 for mid market and $280,000 for enterprise, and $200,000 across all AEs. The Bridge Group's 2026 survey of 158 B2B companies also reports a $200,000 median AE OTE. Price the seat against the segment it sells into, not the overall median.",
    },
    {
        q: "Is OTE on top of salary?",
        a: "No. OTE, or on target earnings, is base salary plus the variable pay a rep earns at 100% of quota. A $200,000 OTE on a 50/50 split is a $100,000 base and $100,000 of target variable pay. Equity is usually separate: Axonius, for example, states in its postings that equity is in addition to OTE.",
    },
    {
        q: "What is a 70/30 split in sales?",
        a: "It means 70% of OTE is base salary and 30% is variable pay. RepVue reports that SDRs and sales engineers keep about 71% of OTE as base, close to 70/30, while closing AE roles land at 50% to 53% base, close to 50/50. Several December 2026 AE and sales manager postings, including Lattice and Harvey, state a 50/50 split outright.",
    },
    {
        q: "How much do SaaS account executives make?",
        a: "No major public source isolates SaaS only. RepVue reports a $105,000 median base and $200,000 median OTE for AEs from 35,605 verified submissions. Levels.fyi reports a $240,000 median total compensation for AEs, which includes stock. Indeed's average for account executives in all industries is $86,426 base plus $20,000 commission, so check which population a source covers before you compare.",
    },
    {
        q: "How much do senior account executives earn?",
        a: "No major survey publishes a separate senior AE OTE median. Glassdoor shows $162,000 median total pay for senior AEs across all industries, and Indeed shows a $117,760 average base plus $44,500 commission from job postings. Software company postings live on December 10, 2026 list senior AE OTE from $200,000 at Grafana Labs to $332,000 at Carta.",
    },
    {
        q: "What does $200,000 OTE mean?",
        a: "It means the rep earns $200,000 in a year at 100% of quota. On a 50/50 plan that is a $100,000 base and $100,000 of variable pay. Fewer than half of reps hit quota on recent data: RepVue shows 42.7% of AEs attaining quota and The Bridge Group reports 48% of reps at quota, so many reps earn less than their OTE in a given year.",
    },
    {
        q: "How much should I pay an enterprise account executive?",
        a: "RepVue's live median for enterprise AEs is $280,000 OTE on a $145,000 base, from 13,100 verified submissions. Enterprise AE postings live on December 10, 2026 list OTE from $182,400 at the low end of Sprout Social's range to $330,000 at Asana and Harvey in New York. Set the number from your deal size and quota, and check the quota: The Bridge Group's median AE quota is 4.6 times OTE.",
    },
    {
        q: "Do account executives make 6 figures?",
        a: "At the median, on most sources, yes. RepVue's median AE base alone is $105,000, and BLS reports a $104,920 median annual wage, including commissions, for technical and scientific products sales representatives in May 2025, a broader group than software AEs. Indeed's average AE base across all industries is $86,426 plus $20,000 commission, and RepVue's SMB AE median base is $75,000.",
    },
];

const CITATION = "The Kas Group, \u201c2027 Account Executive OTE Report,\u201d thekasgroup.com, December 2026, https://www.thekasgroup.com/guides/account-executive-ote-report-2027";

export default function AccountExecutiveOteReport2027() {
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
    const th = "py-3 px-4 font-bold text-navy-900";
    const td = "py-3 px-4 text-grey-600";

    const postingTable = (seg: string) => (
        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-sm">
                <caption className="sr-only">{seg + " OTE ranges from public job postings live on December 10, 2026"}</caption>
                <thead className="bg-grey-50">
                    <tr>
                        <th className={th}>Company and role</th>
                        <th className={th}>Location</th>
                        <th className={th}>OTE as posted</th>
                        <th className={th}>Base as posted</th>
                        <th className={th}>First posted</th>
                    </tr>
                </thead>
                <tbody>
                    {POSTINGS.filter((p) => p.seg === seg).map((p) => (
                        <tr key={p.href} className="border-t border-grey-100">
                            <td className="py-3 px-4 text-navy-900"><a href={p.href} className={link}>{p.company}</a>, {p.role}</td>
                            <td className={td}>{p.loc}</td>
                            <td className={td}>{p.split ? p.ote + ", " + p.split + " split stated" : p.ote}</td>
                            <td className={td}>{p.base}</td>
                            <td className={td}>{p.posted}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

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
                        <span className="text-grey-600">2027 AE OTE Report</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl mb-6 leading-tight">
                        {PAGE.headline}
                    </h1>
                    <p className="text-sm text-grey-500">Published December 10, 2026 &middot; Updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time> &middot; Chris Stinson, Managing Director, The Kas Group</p>
                </div>
            </section>

            <section className="py-16 px-6 lg:px-8">
                <div className="mx-auto max-w-4xl space-y-12 text-grey-700 leading-relaxed text-lg">
                    <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                        <h2 className="text-xl font-bold text-navy-900">Direct answer</h2>
                        <p className="text-base text-grey-700 leading-relaxed">
                            The median account executive OTE is $200,000 on a $105,000 base in RepVue&apos;s self reported data, updated December 9, 2026, and The Bridge Group&apos;s 2026 survey of 158 B2B companies also reports a $200,000 median AE OTE. By segment, RepVue&apos;s medians are $140,000 OTE for SMB AEs, $180,000 for mid market and $280,000 for enterprise, with base at 52% to 54% of OTE, close to a 50/50 split. Sales managers sit at a $280,000 median OTE on a $150,000 base on RepVue. No survey publishes a senior AE median; senior AE job postings live on December 10, 2026 list $200,000 to $332,000 OTE.
                        </p>
                    </div>

                    <p className="text-sm text-grey-500">
                        This report is for hiring leaders setting pay for AE, senior AE and sales manager seats going into 2027. Every figure comes from a named public source, linked in the text and listed under Sources, with the date we accessed it. None of it is Kas placement data. Where a source did not report a number, the table says so. For the hiring process, see <Link href="/guides/how-to-hire-account-executive" className={link}>how to hire an account executive</Link>, <Link href="/guides/how-to-hire-senior-account-executive" className={link}>how to hire a senior account executive</Link> and <Link href="/guides/how-to-hire-a-sales-manager" className={link}>how to hire a sales manager</Link>.
                    </p>

                    <div className="space-y-4">
                        <h2 className={h2}>What Is Account Executive OTE Going Into 2027?</h2>
                        <p>
                            Two independent sources land on the same median. <a href={SRC.repvueAe} className={link}>RepVue</a> reports a $200,000 median AE OTE and a $105,000 median base from 35,605 verified submissions, with data updated December 9, 2026. <a href={SRC.bridge} className={link}>The Bridge Group</a>, which surveyed 158 B2B companies in the first half of 2026, also reports a $200,000 median AE OTE, up from $190,000 in 2024 and $167,000 in 2022.
                        </p>
                        <p>
                            The median hides a wide spread. AE is not one job, and segment is the biggest driver. RepVue&apos;s medians by segment:
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
                            <table className="w-full text-left border-collapse text-base">
                                <caption className="sr-only">Account executive median base and OTE by segment, RepVue, data updated December 9, 2026</caption>
                                <thead className="bg-grey-50">
                                    <tr>
                                        <th className={th}>Segment</th>
                                        <th className={th}>Median base</th>
                                        <th className={th}>Median OTE</th>
                                        <th className={th}>Base as share of OTE</th>
                                        <th className={th}>Share attaining quota</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SEGMENTS.map((r) => (
                                        <tr key={r.role} className="border-t border-grey-100">
                                            <td className="py-3 px-4 font-medium text-navy-900">{r.role}</td>
                                            <td className={td}>{r.base}</td>
                                            <td className={td}>{r.ote}</td>
                                            <td className={td}>{r.share}</td>
                                            <td className={td}>{r.attain}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-grey-500">
                            Source: <a href={SRC.repvueAe} className={link}>RepVue Account Executive salary data</a>, self reported, data updated December 9, 2026, accessed December 10, 2026. Base as share of OTE is our arithmetic on RepVue&apos;s medians (median base divided by median OTE, rounded). RepVue&apos;s <a href={SRC.repvueEnt} className={link}>enterprise AE page</a> reports 13,100 verified submissions and an average deal size of $180,000, against $110,000 for all AEs.
                        </p>
                        <p>
                            Moving from SMB to enterprise doubles median OTE on RepVue, from $140,000 to $280,000, while the share of reps attaining quota stays in the low 40s. Bigger deals and longer cycles pay more per deal, not more often.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Do Senior Account Executives Earn?</h2>
                        <p>
                            No major survey publishes a senior AE OTE median. RepVue splits AEs by segment, not seniority. Three public sources come closest, and each measures something different:
                        </p>
                        <ul className="list-disc pl-6 space-y-3">
                            <li><a href={SRC.glassdoorSr} className={link}>Glassdoor</a> shows $162,000 median total pay for senior account executives, with base pay of $79,000 to $129,000 and additional pay of $46,000 to $86,000. This covers all industries, including advertising and media, where the title means something different.</li>
                            <li><a href={SRC.indeedSr} className={link}>Indeed</a> shows a $117,760 average base plus $44,500 commission per year, from 8,300 salaries in job postings over the past 36 months, updated December 6, 2026. Also all industries.</li>
                            <li>Software company postings live on December 10, 2026 list senior AE OTE from $200,000 (Grafana Labs, Senior Commercial AE, remote US) to $332,000 (Carta, Senior AE, Venture Capital, San Francisco or New York). The full list is in the postings section below.</li>
                        </ul>
                        <p>
                            In practice, senior AE pay tracks the segment the seat sells into. A senior AE carrying enterprise deals should be benchmarked against RepVue&apos;s $280,000 enterprise median, not the $200,000 overall AE median.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Do Sales Managers Earn?</h2>
                        <p>
                            <a href={SRC.repvueMgr} className={link}>RepVue</a> reports a $280,000 median OTE and $150,000 median base for sales managers from 3,237 verified submissions, with 56.5% attaining quota. Its account executive manager level, the closest match to a front line manager of AEs, shows a $295,000 median OTE on a $150,000 base. Base is about 54% of OTE for sales managers, by our arithmetic on RepVue&apos;s medians.
                        </p>
                        <p>
                            The <a href={SRC.blsTables} className={link}>BLS Occupational Employment and Wage Statistics</a> survey reports a $148,270 median annual wage for sales managers (SOC 11-2022) in May 2025, and $166,920 in the Atlanta-Sandy Springs-Roswell metro. BLS covers sales managers in every industry, including retail and wholesale, and its wage measure includes commissions. <a href={SRC.indeedMgr} className={link}>Indeed</a>, also all industries, shows a $97,913 average base plus $25,200 commission. Use RepVue and current postings for a software sales manager, and treat BLS and Indeed as a floor check.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Does AE Pay Differ in Atlanta, New York, San Francisco, Austin and Chicago?</h2>
                        <p>
                            Three sources report pay by metro, and they measure different things. RepVue is self reported OTE from sales reps. Indeed is pay listed in job postings for any account executive title. BLS is employer reported wages, including commissions, for broad occupation codes that are not limited to software.
                        </p>
                        <div className="overflow-x-auto border border-grey-200 rounded-2xl">
                            <table className="w-full text-left border-collapse text-sm">
                                <caption className="sr-only">Account executive and sales manager pay by metro from RepVue, Indeed and BLS</caption>
                                <thead className="bg-grey-50">
                                    <tr>
                                        <th className={th}>Metro</th>
                                        <th className={th}>RepVue AE median</th>
                                        <th className={th}>Indeed AE average</th>
                                        <th className={th}>BLS 41-4011 median</th>
                                        <th className={th}>BLS 41-3091 median</th>
                                        <th className={th}>BLS 11-2022 median</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {METROS.map((m) => (
                                        <tr key={m.metro} className="border-t border-grey-100">
                                            <td className="py-3 px-4 font-medium text-navy-900">{m.metro}</td>
                                            <td className={td}>{m.repvue}</td>
                                            <td className={td}>{m.indeed}</td>
                                            <td className={td}>{m.rep4011}</td>
                                            <td className={td}>{m.rep3091}</td>
                                            <td className={td}>{m.mgr}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-grey-500">
                            RepVue: <a href={SRC.repvueAtl} className={link}>Atlanta, GA</a> and <a href={SRC.repvueChi} className={link}>Chicago, IL</a> pages, data updated December 9, 2026; <a href="https://www.repvue.com/salaries/account-executive/austin-round-rock-tx" className={link}>Austin (Austin Round Rock)</a>, data updated December 9, 2026; <a href="https://www.repvue.com/salaries/account-executive/greater-new-york-ny-nj-ct" className={link}>New York (Greater New York)</a> and <a href="https://www.repvue.com/salaries/account-executive/san-francisco-oakland-ca" className={link}>San Francisco Oakland</a>, data updated December 8, 2026. All accessed December 10, 2026. RepVue lists San Jose and Silicon Valley as a separate location from San Francisco Oakland, so that figure is labeled San Francisco Oakland (RepVue) in the table. Indeed: city pages for <a href={SRC.indeedAtl} className={link}>Atlanta</a>, <a href={SRC.indeedNy} className={link}>New York</a>, <a href={SRC.indeedSf} className={link}>San Francisco</a>, <a href={SRC.indeedAus} className={link}>Austin</a> and <a href={SRC.indeedChi} className={link}>Chicago</a>, updated December 5 and 6, 2026. BLS: May 2025 OEWS, metropolitan statistical areas (Atlanta-Sandy Springs-Roswell, GA; New York-Newark-Jersey City, NY-NJ; San Francisco-Oakland-Fremont, CA; Austin-Round Rock-San Marcos, TX; Chicago-Naperville-Elgin, IL-IN), retrieved through the <a href={SRC.blsApi} className={link}>BLS Public Data API</a>. SOC 41-4011 is <a href={SRC.onet4011} className={link}>sales representatives, wholesale and manufacturing, technical and scientific products</a>; SOC 41-3091 is <a href={SRC.onet3091} className={link}>sales representatives of services</a> outside advertising, insurance, financial services and travel. Remote US roles have no metro figure; see the postings below.
                        </p>
                        <p>
                            Atlanta shows why one source is not enough. RepVue&apos;s Atlanta AE median OTE is $213,500, above its $200,000 national median, with 38.0% of Atlanta AEs attaining quota. Indeed puts the Atlanta AE average base 9% above its national average. BLS reports a $126,330 median for technical and scientific products sales reps in the Atlanta metro against $104,920 nationally. Some employers still price Atlanta below other hubs: Checkr lists its Atlanta enterprise AE range at $229,724 to $270,264, below the $252,697 to $297,290 it lists for Chicago and Dallas. If you hire in Atlanta, benchmark against both national software pay and the specific companies you compete with for reps.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>What Is the Typical Base to Variable Split for an AE?</h2>
                        <p>
                            Close to 50/50. <a href={SRC.repvueGuide} className={link}>RepVue&apos;s 2026 Sales Salary Guide</a> reports that base lands between 50% and 53% of OTE across closing AE roles. On RepVue&apos;s live medians, base is 54% of OTE for SMB AEs, 53% for mid market and 52% for enterprise, by our arithmetic. Roles further from the close carry more base: RepVue reports SDRs and sales engineers keep about 71% of OTE as base, which is close to 70/30.
                        </p>
                        <p>
                            Employer postings match. Lattice&apos;s mid market AE posting and Harvey&apos;s enterprise AE and SMB sales manager postings state a 50/50 split. Asana lists its SMB AE in Chicago at $140,000 to $156,000 OTE on a $70,000 to $78,000 base, and its enterprise AE in New York at $291,000 to $330,000 OTE on a $145,500 to $165,000 base, both half base. Flexport lists its Chicago sales manager at $220,000 to $260,000 OTE on a $110,000 to $130,000 base.
                        </p>
                        <p>
                            A plan well away from 50/50 for a closing AE is worth a second look on either side. A rich base with little variable can weaken the link between pay and results. A thin base shifts more risk onto the rep, which can make the seat harder to fill with experienced AEs.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h2 className={h2}>What Are Employers Posting for AE and Sales Manager Pay?</h2>
                        <p>
                            These are US postings at B2B software and AI companies, pulled from public Greenhouse and Ashby job boards and live on December 10, 2026. Each lists an OTE, or a base and commission, in the posting. They are examples, not a census, and we did not average them. Several companies post a range that changes by location zone, so the range here is the one shown for the location listed.
                        </p>
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-navy-900">SMB and commercial AE</h3>
                            {postingTable("SMB / commercial")}
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-navy-900">Mid market AE</h3>
                            {postingTable("Mid market")}
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-navy-900">Enterprise AE</h3>
                            {postingTable("Enterprise")}
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-navy-900">Senior AE</h3>
                            {postingTable("Senior AE")}
                        </div>
                        <div className="space-y-3">
                            <h3 className="text-xl font-bold text-navy-900">Sales manager</h3>
                            {postingTable("Sales manager")}
                        </div>
                        <p className="text-sm text-grey-500">
                            Checkr labels its ranges &ldquo;On-target Earnings OR Base Salary range&rdquo; by city; they are shown as posted. Temporal and Benchling list salary and commission as separate figures without a total, so no OTE total is shown for them. Postings change or close; check the link for the current range.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How Should You Read These Numbers?</h2>
                        <ul className="list-disc pl-6 space-y-3">
                            <li><strong className="text-navy-900">OTE is pay at 100% of quota, not expected pay.</strong> RepVue shows 42.7% of AEs attaining quota, and The Bridge Group reports 48% of reps at quota, down from 51% in 2024. Many reps earn less than OTE in a given year, and reps above quota earn more.</li>
                            <li><strong className="text-navy-900">Quota sets the real cost of the seat.</strong> The Bridge Group reports a median AE quota of $960,000, 4.6 times the median OTE, and a median of $875,000 at SaaS companies. Compare OTE and quota together. A high OTE on an unrealistic quota is not a high paying job.</li>
                            <li><strong className="text-navy-900">Accelerators decide the upside.</strong> Two plans with the same OTE can pay very differently above quota depending on accelerators and caps. None of the public sources here reports accelerator rates, so ask for the plan document.</li>
                            <li><strong className="text-navy-900">Self reported, posted and employer survey data are different measures.</strong> RepVue, Levels.fyi and Glassdoor are self reported. Indeed and the postings in this report are what employers advertise. BLS is what employers report paying, including commissions, for broad occupation codes. Levels.fyi&apos;s $240,000 median AE total compensation includes stock, so it is not an OTE figure.</li>
                            <li><strong className="text-navy-900">Title and industry change the number.</strong> &ldquo;Account executive&rdquo; also covers advertising, media, insurance and staffing roles. Glassdoor&apos;s $139,000 median total pay and Indeed&apos;s $86,426 average base cover all of them. BLS 41-4011 covers technical and scientific product reps at wholesalers and manufacturers, not software only.</li>
                            <li><strong className="text-navy-900">Ramp delays the payback.</strong> The Bridge Group reports average AE ramp of 6.2 months, the longest in the study&apos;s history, and 3.7 years of experience required at hire. Plan the first months of a new AE as ramp, not full quota. Model it with the <Link href="/ramp-time-calculator" className={link}>ramp time calculator</Link>.</li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>Methodology</h2>
                        <p>
                            We compiled this report from public sources only, accessed on December 10, 2026 unless a different date is noted: RepVue salary pages and its 2026 Sales Salary Guide; The Bridge Group&apos;s 2026 AE report; Levels.fyi; Glassdoor and Indeed salary pages; BLS May 2025 OEWS estimates for SOC 41-4011, 41-3091 and 11-2022, nationally and for five metros, pulled from the BLS Public Data API; and US job postings at B2B software and AI companies from public Greenhouse and Ashby job boards. We kept postings that state an OTE, or a base and commission, for AE, senior AE and sales manager roles, and left out postings that list only a base or where it was unclear whether a figure was base or OTE.
                        </p>
                        <p>
                            We report each source&apos;s figure as published and do not blend sources. The only calculation is base as a share of OTE, which divides a source&apos;s median base by its median OTE. We did not compute medians from postings. If a source did not report a figure, the cell would say not reported; every cell in this edition is filled. The report contains no Kas placement or client data.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className={h2}>How to Cite This Report</h2>
                        <p className="text-base p-4 rounded-xl bg-grey-50 border border-grey-200 text-navy-900">{CITATION}</p>
                        <p className="text-base">Journalists and analysts are welcome to quote figures with a link to this page. Please also cite the original source named next to each figure.</p>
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
                            <li>Account Executive Salary, RepVue. Self reported. Median base $105,000, median OTE $200,000, 35,605 verified submissions, 42.7% attaining quota, segment medians. Data updated December 9, 2026; accessed December 10, 2026. <a href={SRC.repvueAe} className={link}>{SRC.repvueAe}</a></li>
                            <li>Enterprise Account Executive Salary, RepVue. 13,100 verified submissions; average deal size $180,000. Accessed December 10, 2026. <a href={SRC.repvueEnt} className={link}>{SRC.repvueEnt}</a></li>
                            <li>Sales Manager Salary, RepVue. Median base $150,000, median OTE $280,000, 3,237 verified submissions; account executive manager $150,000 base and $295,000 OTE. Accessed December 10, 2026. <a href={SRC.repvueMgr} className={link}>{SRC.repvueMgr}</a></li>
                            <li>Account Executive Salary in Atlanta, GA and in Chicago, IL, RepVue. Data updated December 9, 2026; accessed December 10, 2026. <a href={SRC.repvueAtl} className={link}>{SRC.repvueAtl}</a> and <a href={SRC.repvueChi} className={link}>{SRC.repvueChi}</a></li>
                            <li>Account Executive Salary in New York, NY (Greater New York, NY NJ CT) and in San Francisco, CA (San Francisco Oakland), RepVue. Data updated December 8, 2026. Account Executive Salary in Austin, TX (Austin Round Rock), RepVue. Data updated December 9, 2026. All accessed December 10, 2026. <a href="https://www.repvue.com/salaries/account-executive/greater-new-york-ny-nj-ct" className={link}>https://www.repvue.com/salaries/account-executive/greater-new-york-ny-nj-ct</a>, <a href="https://www.repvue.com/salaries/account-executive/san-francisco-oakland-ca" className={link}>https://www.repvue.com/salaries/account-executive/san-francisco-oakland-ca</a>, <a href="https://www.repvue.com/salaries/account-executive/austin-round-rock-tx" className={link}>https://www.repvue.com/salaries/account-executive/austin-round-rock-tx</a></li>
                            <li>Sales Salary Guide: What Sales Reps are Earning in 2026, RepVue, January 2, 2026, mid year update. Closing AE base 50% to 53% of OTE; SDRs and sales engineers about 71%. Accessed December 10, 2026. <a href={SRC.repvueGuide} className={link}>{SRC.repvueGuide}</a></li>
                            <li>AE Models, Motions &amp; Metrics: 2026 Research Report, The Bridge Group, June 22, 2026. Survey of 158 B2B companies. Median AE OTE $200,000; median quota $960,000; 48% of reps at quota; average ramp 6.2 months. Accessed December 10, 2026. <a href={SRC.bridge} className={link}>{SRC.bridge}</a></li>
                            <li>Account Executive Salary, Levels.fyi. Self reported total compensation including stock; median $240,000 from 200+ salaries; updated December 10, 2026. <a href={SRC.levels} className={link}>{SRC.levels}</a></li>
                            <li>Account Executive and Senior Account Executive salary pages, Glassdoor. Self reported, all industries. Accessed December 10, 2026. <a href={SRC.glassdoorAe} className={link}>{SRC.glassdoorAe}</a> and <a href={SRC.glassdoorSr} className={link}>{SRC.glassdoorSr}</a></li>
                            <li>Account executive, senior account executive and sales manager salary pages, Indeed, plus Atlanta, New York, San Francisco, Austin and Chicago city pages. Job posting data over the past 36 months, updated December 5 and 6, 2026. <a href={SRC.indeedAe} className={link}>{SRC.indeedAe}</a>, <a href={SRC.indeedSr} className={link}>{SRC.indeedSr}</a>, <a href={SRC.indeedMgr} className={link}>{SRC.indeedMgr}</a></li>
                            <li>Occupational Employment and Wage Statistics, May 2025, U.S. Bureau of Labor Statistics, retrieved through the BLS Public Data API on December 10, 2026. SOC 41-4011, 41-3091 and 11-2022, national and five metropolitan areas. <a href={SRC.blsTables} className={link}>{SRC.blsTables}</a>. Wage definition: <a href={SRC.blsWages} className={link}>{SRC.blsWages}</a>. Atlanta metro release: <a href={SRC.blsAtl} className={link}>{SRC.blsAtl}</a></li>
                            <li>O*NET OnLine occupation summaries for 41-4011.00 and 41-3091.00. <a href={SRC.onet4011} className={link}>{SRC.onet4011}</a> and <a href={SRC.onet3091} className={link}>{SRC.onet3091}</a></li>
                            <li>Employer job postings listed in the tables above, each linked, live on December 10, 2026.</li>
                        </ul>
                    </div>

                    <p className="text-base text-navy-900">
                        Setting pay for an open AE, senior AE or sales manager seat? <Link href="/contact" className={link}>Tell us the seat and timing.</Link>
                    </p>

                    <p className="text-grey-600 text-base">
                        <strong>Further reading:</strong>{" "}
                        <Link href="/guides/account-executive-ote-by-level" className={link}>Account Executive OTE by Level</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-a-sales-team" className={link}>How to Hire a Sales Team</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-account-executive" className={link}>How to Hire an Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-senior-account-executive" className={link}>How to Hire a Senior Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-enterprise-account-executive" className={link}>How to Hire an Enterprise Account Executive</Link>
                        {" · "}
                        <Link href="/guides/how-to-hire-a-sales-manager" className={link}>How to Hire a Sales Manager</Link>
                        {" · "}
                        <Link href="/blog/founder-led-sales-first-hire" className={link}>Your First Sales Hire Needs a Playbook</Link>
                        {" · "}
                        <Link href="/programs" className={link}>Programs</Link>
                    </p>
                </div>
            </section>
        </div>
    );
}
