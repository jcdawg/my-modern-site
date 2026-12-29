/**
 * Markdown representations of site pages for content negotiation (acceptmarkdown.com)
 * and agent-friendly recovery.
 */

import { GENERATED_MARKDOWN_MAP } from "./generated-guide-markdown";

export const SITE_MARKDOWN_MAP: Record<string, string> = {
    "/": `# The Kas Group | Sales Recruiting Firm for SaaS & AI

> Elite Sales & AI Talent. Vetted by Experts. Dedicated to building high-performing teams since 2014.

## Overview
The Kas Group specializes in two distinct recruiting pillars:
1. **Elite Sales Talent**: Proven revenue drivers, Account Executives (AEs), SDRs and Sales Managers for B2B SaaS companies.
2. **AI Technical Recruiting**: At The Kas Group, Derek Norton personally vets our AI, ML and data candidates. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, was a Global Lead Data Scientist at Microsoft, and is currently CTO at Life2.

## Why The Kas Group
- **Quota Verified Sales Hiring**: The Kas Group checks each sales candidate's quota history and deal stories before you meet them.
- **Dual Domain Expertise**: Over a decade of B2B sales placement experience combined with deep technical evaluation.
- **Zero Onboarding Friction**: Pre-vetted candidates equipped for immediate high-impact productivity.

## Core Services
- [Sales Recruiting](/recruit/sales): Strategic AEs, RevOps, and SDR leadership.
- [Fractional Sales Recruiting](/recruit/fractional-sales): Scalable, high-impact hiring for early-stage and growth startups.
- [AI Technical Recruiting](/recruit/ai): ML Engineers, AI Architects, and Senior Data Engineers.

## Leadership & Contact
- **Managing Director**: Chris Stinson
- **AI Candidate Vetting**: Derek Norton, PhD in Statistics, founder of the Atlanta R Users Group, former Global Lead Data Scientist at Microsoft, currently CTO at Life2
- **Email**: chris@thekasgroup.com
- **Website**: https://www.thekasgroup.com
- **Headquarters**: Alpharetta, GA, USA
- **Brand Facts**: [/brand-facts](/brand-facts)
- **Agent Instructions**: [/llms.txt](/llms.txt)
`,

    "/about": `# About The Kas Group

> Your Partner for Top Talent. Dedicated to Building High-Performing Teams since 2014.

## Company Overview
For over a decade, The Kas Group has specialized in building high-performing sales and engineering teams for high-growth technology companies.

## What Sets Us Apart
- **Exclusive Access to Passive Talent**: Curated relationships with top revenue producers and engineering leaders.
- **Consultative Org Design**: Strategic guidance on comp models, territory splits, and tech stack alignment.
- **Speed to Hire**: Streamlined vetting pipelines without sacrificing quality.
- **Retention-Focused Vetting**: Rigorous behavioral and technical vetting to minimize turnover risk.

## Contact
- **Email**: chris@thekasgroup.com
- **Website**: https://www.thekasgroup.com
- **Explore Services**: [/recruit/sales](/recruit/sales) | [/recruit/ai](/recruit/ai)
`,

    "/brand-facts": `# The Kas Group: Brand Facts & Official Company Information

> The authoritative source for official company facts, history, leadership, and service models for The Kas Group.

## Key Facts
- **Legal Entity**: The Kas Group
- **Founded**: 2014
- **Headquarters**: Alpharetta, GA, USA
- **Managing Director**: Chris Stinson
- **AI Candidate Vetting**: At The Kas Group, Derek Norton personally vets our AI, ML and data candidates. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, was a Global Lead Data Scientist at Microsoft, and is currently CTO at Life2.
- **Core Focus**: B2B Sales Leadership & AI/ML Engineering
- **Engagement Models**: Retained (Sales & AI Leadership), Fractional (Sales Only), and flexible milestone-based technical search.
- **Placement Range**: Industry retained search often runs ~$25k to $150k+; Kas sales list prices are Seat / Milestone. Tech fees are quote-only.

## Primary Specializations
1. **B2B SaaS Sales Recruitment**: Enterprise AEs, SDRs, Sales Managers, RevOps. Senior searches are quoted on request.
2. **AI & ML Technical Recruitment**: Machine Learning Engineers, AI Architects, Senior Data Engineers, LLM/NLP Specialists.
3. **Fractional Talent Acquisition**: Embedded recruiting partnership for early-stage tech teams.

## Verification & Official Links
- **Website**: https://www.thekasgroup.com
- **LinkedIn**: https://www.linkedin.com/in/cybersecuritysalesrecruiterchris-stinson/
- **GitHub Technical Resources**: https://github.com/jcdawg/technical-hiring-resources
- **Contact**: chris@thekasgroup.com
`,

    "/recruit/sales": `# Sales Recruiter for B2B SaaS Teams | The Kas Group

> Sales recruiter for B2B SaaS: AE, SDR and Sales Manager hires. Quota-verified shortlists from The Kas Group.

## Roles We Place
- **Sales Leadership**: Sales Managers. Senior searches are quoted on request.
- **Individual Contributors**: Enterprise Account Executives (AEs), Mid-Market AEs, Strategic SDRs/BDRs.
- **Go-To-Market Operations**: RevOps Directors, Sales Enablement Leads, Customer Success Leaders.

## Our Approach
- Proven track record placing $200k to $500k+ OTE revenue leaders.
- Verification of quota attainment, average deal size, sales cycles, and outbound methodologies.
- Deep candidate network built since 2014 across North America.

## Related
- [Top Fractional Recruiters for Sales Teams (2026)](/guides/best-fractional-sales-recruiters)
- [Top Software Sales Recruiters for SaaS Startups](/guides/best-recruiters-saas-startups-sales)
- [Programs](/programs)

## Get Started
Email chris@thekasgroup.com
`,

    "/recruit/fractional-sales": `# Fractional Sales Recruiting | The Kas Group

> Flexible, Embedded Sales Recruiting for Early-Stage and Growth Companies.

## Why Fractional Sales Recruiting?
- **Cost-Effective**: Avoid excessive contingent placement fees while securing dedicated search bandwidth.
- **Agile Hiring**: Scale recruiting efforts up or down based on your funding rounds and hiring sprints.
- **Embedded Expertise**: Act as an extension of your leadership team to define comp bands and pitch candidates directly.

## Kas Seat Pricing
- $5,000 a month for up to two open sales roles
- $8,000 a month for three to five open sales roles
- Up to $10,000 a month when the seat covers senior AE and above
- Zero success fees

## Contact
Email chris@thekasgroup.com to discuss fractional search engagements.
`,

    "/recruit/ai": `# Data & AI Technical Recruiting | The Kas Group

> Ph.D.-Vetted AI, Machine Learning, and Data Engineering Recruiting.

## The Ph.D.-Led Vetting Advantage
Unlike generalist recruitment agencies that rely on keyword matching, every technical candidate at The Kas Group is evaluated by our Chief Technical Advisor:
- **Credentials**: Ph.D. in Statistics, Former Microsoft Lead Data Scientist.
- **Evaluation**: Live assessment of algorithmic depth, system architecture, data modeling, and practical AI delivery.

## Key Technical Roles
- Machine Learning Engineers & ML Ops
- AI Architects & Foundation Model Engineers
- Senior & Staff Data Engineers (Modern Data Stack, Distributed Computing)
- Lead Data Scientists & Quantitative Researchers

## Get in Touch
Email chris@thekasgroup.com for AI and data engineering search inquiries.
`,

    "/market-scan": `# Free Market Scan for Sales and AI & Data Roles | The Kas Group

> Tell us about the sales or AI and data role you are planning. Within 48 to 72 hours, we send you a free market scan of the talent pool. No obligation.

Choose Sales or AI & Data. Not ready to commit to a search? Start here.

Tell us about the role you are thinking about. Within 48 to 72 hours, we will send you a free market scan:
- What the talent pool looks like for that role
- Where the people you want are working now
- What it will take to attract them
- For specialized roles, how deep the pool really is, and which tradeoffs on location, comp, or requirements would widen it

It is free, with no obligation. It is a good way to see how we think before you decide anything.

- **Request a scan**: [/market-scan](/market-scan), [/market-scan?track=sales](/market-scan?track=sales), [/market-scan?track=ai](/market-scan?track=ai)
- **Related**: [/recruit/sales](/recruit/sales), [/recruit/ai](/recruit/ai), [/insurance](/insurance), [/contact](/contact)
- **Contact**: chris@thekasgroup.com
`,

    "/methodology": `# The Kas Group Recruiting Methodology

> Precision Vetting for Revenue and Technical Talent.

## 1. Requirement & Org Architecture Alignment
We calibrate deeply on company stage, revenue targets, tech stack, and cultural DNA before launching a search.

## 2. Targeted Talent Mapping & Sourcing
Direct outreach to high-performing passive candidates, avoiding recycled applicant pools.

## 3. Rigorous Multi-Tier Vetting
- **Sales Candidates**: Quota verification, sales methodology audit, deal teardowns.
- **AI/Technical Candidates**: Live Ph.D.-led technical review on coding, architecture, and mathematical foundation.

## 4. Offer Negotiation & Smooth Onboarding
High closing rate achieved through clear expectations and compensation alignment from Day 1.
`,

    "/pip-calculator": `# Sales Territory Optimization Calculator | The Kas Group

> Calculate the true organizational cost of a Performance Improvement Plan vs. Proactive Replacement.

Explore the hidden expenses of bad hires and prolonged PIPs, including lost pipeline velocity, management overhead, and team morale impact.

- **Learn more**: [/guides/cost-of-a-bad-hire](/guides/cost-of-a-bad-hire)
- **Contact**: chris@thekasgroup.com
`,

    "/tools": `# Hiring Tools | The Kas Group

> Free sales hiring tools from The Kas Group: PIP and territory leak, bad hire cost and ramp time calculators, a scorecard builder and a GTM diagnostic.

These free hiring tools are built by The Kas Group, a sales recruiting firm led by Chris Stinson, Managing Director. Employers use them before and during a sales search: to estimate the quota a territory loses when an underperforming rep is on a PIP and replaced, to add up the cost of a bad sales hire, to estimate ramp time for a new hire, to build an interview scorecard from a job description, and to check whether a sales job description matches the company's GTM stage. Each tool uses only the numbers you enter.

- [Sales Territory Optimization Calculator](/pip-calculator): Estimate the quota dollars a territory can lose while an underperforming rep is on a PIP, while the seat is empty, and while a replacement ramps. Free calculator from The Kas Group.
- [Cost of a Bad Sales Hire Calculator](/bad-hire-calculator): Add up the cost of a bad sales hire with your own numbers: ramp time, lost revenue, manager hours and any other costs. Free calculator from The Kas Group.
- [Sales Ramp Time Calculator](/ramp-time-calculator): Estimate weeks to first deal and full productivity for a new sales hire. See the revenue leak during ramp. Free tool from The Kas Group.
- [Hiring Scorecard Builder](/hiring-scorecard): Build a free hiring scorecard from a job description: outcomes, competencies rated 1 to 5, interview questions and reference checks. From The Kas Group.
- [GTM Role Mismatch Diagnostic](/gtm-role-mismatch): Paste a sales job description next to your company text. Twelve separate questions score your GTM stage and the seat. Free diagnostic from The Kas Group.

## Guides that go with these tools

- Setting AE pay before you post a role? See the [2027 Account Executive OTE Report](/guides/account-executive-ote-report-2027) and [account executive OTE by level](/guides/account-executive-ote-by-level).
- Planning an AE search? Read [how to hire an account executive](/guides/how-to-hire-account-executive), [how to hire a senior account executive](/guides/how-to-hire-senior-account-executive) and [how to hire an enterprise account executive](/guides/how-to-hire-enterprise-account-executive).
- Comparing recruiters? See [account executive recruiters for B2B tech and SaaS](/guides/sales-recruiters-for-account-executives).
`,

    "/ramp-time-calculator": `# Sales Ramp Time Calculator | The Kas Group

> Estimate weeks to first deal and full productivity for a new sales hire. See the revenue leak during ramp. Free tool from The Kas Group.

Pick a scenario (first-time in category, experienced new to product, or exact category match), then adjust monthly quota, onboarding weeks, years of experience, and demos-to-close. The calculator estimates weeks to first deal, weeks to full productivity, and the revenue gap during ramp. Inputs are not stored.

- **Related**: [/tools](/tools), [/pip-calculator](/pip-calculator), [/bad-hire-calculator](/bad-hire-calculator), [/hiring-scorecard](/hiring-scorecard)
- **Contact**: chris@thekasgroup.com
`,

    "/gtm-role-mismatch": `# GTM Role Mismatch Diagnostic | The Kas Group

> Paste a sales job description next to your company text. Twelve separate questions score your GTM stage and the seat. Free diagnostic from The Kas Group.

Paste the job description next to the company. Twelve separate questions score the stage and the seat. The percentage is the distance between those answers, not a number a model wrote.

- Two classifications: the company stage, and the seat the job description will attract.
- Ten yes-or-no checks, such as whether a founder is still selling and whether the job description expects a team.
- The mismatch number is computed in code from those answers. Quotes are shown only if they appear verbatim in the pasted text.
- Pasted text is not stored.

- **Related**: [/hiring-scorecard](/hiring-scorecard), [/tools](/tools)
- **Contact**: chris@thekasgroup.com
`,

    "/guides": `# The Kas Group Resource Hub & Hiring Guides

> Comprehensive, practitioner-grade guides for hiring sales leaders and AI/data engineers.

## Featured Guides
- [Best Sales Recruiting Agencies 2026](/guides/best-sales-recruiting-agencies-2026)
- [How to Hire AI & ML Engineers](/guides/how-to-hire-ai-ml-engineers)
- [How to Hire AI, ML and Data Engineers for Insurance](/guides/hiring-ai-data-engineers-insurance)
- [Best Data Engineering Recruiting Agencies](/guides/best-data-engineering-recruiting-agencies)
- [Top Executive Search Firms for Sales Leaders](/guides/top-executive-search-firms-sales-leaders)
- [Who to Hire: VP of Sales for Startups](/guides/who-to-hire-vp-sales-startup)
- [Sales Recruiters in Atlanta: Tech and SaaS](/guides/sales-recruiters-atlanta)
- [Retained vs Contingency Recruiting](/guides/retained-vs-contingency-recruiting)
- [Cost of a Bad Hire](/guides/cost-of-a-bad-hire)
- [Ph.D.-Vetted AI Recruiting Methodology](/guides/phd-vetted-ai-recruiting-methodology)
- [What Is Fractional Recruiting? (2026 Guide)](/guides/fractional-recruiting-guide)
- [How to Choose a Fractional Recruiter](/guides/how-to-choose-a-fractional-recruiter)
- [Top Software Sales Recruiters for SaaS Startups](/guides/best-recruiters-saas-startups-sales)
- [Top Sales Headhunters in the US](/guides/top-sales-headhunters-us)
- [Best Firms to Hire a CRO](/guides/best-firms-hire-cro)
- [Sales Recruiting Alternatives to Korn Ferry](/guides/affordable-alternatives-korn-ferry)
- [Data Engineer vs Analytics Engineer Hiring Guide](/guides/data-engineer-vs-analytics-engineer-hiring-guide)
- [Senior Data Engineer Skills Assessment & Vetting](/guides/senior-data-engineer-skills-assessment-vetting)
- [Top Data Engineering Headhunters 2026](/guides/top-data-engineering-headhunters-2026)
- [How to Hire Senior Data Engineers for AI Startups](/guides/how-to-hire-senior-data-engineers-ai-startups)
- [Fractional Recruiting for Startups (2026)](/guides/fractional-recruiting-for-startups)
- [Fractional Sales Recruiting Cost](/guides/fractional-sales-recruiting-cost)
- [Fractional Sales Recruiting vs Contingency](/guides/fractional-sales-recruiting-vs-contingency)
- [Fractional Recruiting vs In-House Recruiter](/guides/fractional-recruiting-vs-in-house-recruiter)
- [How to Hire SaaS SDRs and AEs Fast](/guides/how-to-hire-saas-sdrs-fast-ramp)
- [How to Hire an Enterprise Account Executive](/guides/how-to-hire-enterprise-account-executive)
- [How to Hire a Senior Account Executive](/guides/how-to-hire-senior-account-executive)
- [How to Hire a Sales Manager](/guides/how-to-hire-a-sales-manager)
- [How to Hire a Sales Team](/guides/how-to-hire-a-sales-team)
- [Account Executive OTE 2026: Senior AE OTE by Level](/guides/account-executive-ote-by-level)
- [2027 Account Executive OTE Report](/guides/account-executive-ote-report-2027)
- [Account Executive Interview Questions: How to Spot a Real Closer](/guides/account-executive-interview-questions)
- [Top Fractional Recruiters for Sales Teams (2026)](/guides/best-fractional-sales-recruiters)
- [Fractional Recruiting Services for Sales Teams](/guides/fractional-recruiting-services-sales-teams)
- [Best Recruiting Agencies for B2B Sales](/guides/best-recruiting-agencies-b2b-sales)
- [Active vs. Passive Candidates](/guides/active-vs-passive-candidates)
- [Do AI Resume Screeners Actually Work?](/guides/do-ai-resume-screeners-work)
- [Sample Shortlist Matrix](/candidate-mapping-brief)

Visit https://www.thekasgroup.com/guides for the complete interactive library.
`,

    "/blog": `# The Kas Group Insights Blog

> Industry perspectives on GTM hiring, executive search, and AI recruitment trends.

## Featured Articles
- [400 Applications and Not One of Them Means Anything](/blog/ai-resume-boom-old-school-recruiting)
- [Fractional SaaS Sales Recruiting: The Modern Playbook](/blog/fractional-saas-sales-recruiting)
- [Your First Sales Hire Needs a Playbook Before Day One](/blog/founder-led-sales-first-hire)
- [What to Pay Your First AE: OTE Ranges That Hold Up](/blog/early-stage-sales-comp-first-ae-ote)
- [Salesforce Just Shipped an AI SDR. Here's Who You Still Need.](/blog/ai-sdr-who-you-still-need)
- [29,000 Jobs Added and Still No Great Reps](/blog/jobs-report-still-no-great-reps)
- [They Cut the SDRs. Now Every AE Prospects.](/blog/sdr-team-cut-aes-prospect)
- [SDR or GTM Engineer? What Your Next Pipeline Hire Should Actually Be.](/blog/sdr-or-gtm-engineer-pipeline-hire)
- [Hiring Sales Reps for a January Start: Why the Search Begins Now](/blog/hiring-sales-reps-january-start)

Contact chris@thekasgroup.com for guest inquiries and research collaborations.
`,

    "/programs": `# Programs | The Kas Group

> Three ways to hire with The Kas Group: monthly hiring capacity, milestone search, or a list you direct. Programs, not contingency. You own the candidate data.

Programs, not contingency. Your company owns the candidate data.

Most firms rent you a recruiter and keep the database. The Kas Group runs a search inside your process and leaves you with the names. Pick the model that matches how many seats you need to fill.

## Kas Seat

Monthly sales-fractional capacity. Tech roles are never monthly.

$5,000 a month for up to two open sales roles and $8,000 a month for three to five; up to $10,000 for senior AE and above. Hire as many people as the search produces that month. The monthly price does not jump per hire. The Kas Group works inside your process. You own every name.

Best when: you need capacity, not a one-off req.

## Kas Milestone Search

For one critical seat.

Three payments tied to milestones, not a monthly retainer.

- Payment one starts the search.
- Payment two unlocks once you receive the agreed number of qualified candidates.
- Payment three is due when the person is hired.

Best when: you are not ready for a monthly seat and you have one role that cannot slip.

## Kas Directed Pursuit

For teams that want speed and control.

A search returns a list. The Kas Group reviews it. You mark who we hunt. You own the list.

Best when: you will tell us who is worth hunting.

## Who this is for

- Tech and SaaS companies
- Founders, CROs, Heads of People

## Who this is not for

- Volume staffing
- Ten agencies on the same req
- Anyone who expects The Kas Group to keep the candidate database

## How a program starts

1. You tell us the seats, the motion, and the timing.
2. We recommend Seat, Milestone, or Directed Pursuit.
3. Search runs. You own the data from day one.

- [Book a program conversation](/contact)
`,

    "/site-map": `# Sitemap | The Kas Group

> Index of all public pages, services, and hiring guides.

## Main Pages
- [Home](/)
- [Programs](/programs)
- [About Us](/about)
- [Brand Facts](/brand-facts)
- [Resource Hub](/guides)
- [Blog](/blog)
- [Agent Instructions](/llms.txt)

## Services
- [Sales Recruiting](/recruit/sales)
- [Fractional Sales Recruiting](/recruit/fractional-sales)
- [Data & AI Recruiting](/recruit/ai)

## Top Guides
- [Best Sales Recruiting Agencies 2026](/guides/best-sales-recruiting-agencies-2026)
- [How to Hire AI & ML Engineers](/guides/how-to-hire-ai-ml-engineers)
- [Best Data Engineering Recruiting Agencies](/guides/best-data-engineering-recruiting-agencies)
- [Fractional Recruiting for Startups (2026)](/guides/fractional-recruiting-for-startups)
- [Fractional Sales Recruiting Cost](/guides/fractional-sales-recruiting-cost)
- [Top Fractional Recruiters for Sales Teams (2026)](/guides/best-fractional-sales-recruiters)
- [Fractional Recruiting Services for Sales Teams](/guides/fractional-recruiting-services-sales-teams)
- [Top Software Sales Recruiters for SaaS Startups](/guides/best-recruiters-saas-startups-sales)
- [Best Recruiting Agencies for B2B Sales](/guides/best-recruiting-agencies-b2b-sales)
- [Top Sales Headhunters in the US](/guides/top-sales-headhunters-us)
- [Best Firms to Hire a CRO](/guides/best-firms-hire-cro)
- [Sales Recruiting Alternatives to Korn Ferry](/guides/affordable-alternatives-korn-ferry)
- [Do AI Resume Screeners Actually Work?](/guides/do-ai-resume-screeners-work)
- [Sample Shortlist Matrix](/candidate-mapping-brief)
- [All Guides](/guides)
`
};

/**
 * Generate an agent-friendly 404 markdown recovery document.
 */
export function getAgentFriendly404Markdown(requestedPath: string): string {
    return `# 404: Resource Not Found

The requested path \`${requestedPath}\` does not exist on **The Kas Group** (https://www.thekasgroup.com).

## How to Recover & Find What You Need

### Machine-Readable Agent Indices
- **Agent Instructions & When-to-Use Guide**: https://www.thekasgroup.com/llms.txt
- **Full LLM Documentation**: https://www.thekasgroup.com/llms-full.txt
- **Agent Instructions Protocol**: https://www.thekasgroup.com/.well-known/agent-instructions
- **XML Sitemap**: https://www.thekasgroup.com/sitemap.xml

### Core Service Offerings
- **Sales Leadership & GTM Recruiting**: https://www.thekasgroup.com/recruit/sales
- **Fractional Sales Recruiting**: https://www.thekasgroup.com/recruit/fractional-sales
- **Ph.D.-Vetted AI & Data Engineering Recruiting**: https://www.thekasgroup.com/recruit/ai

### Knowledge Base & Guides
- **All Guides**: https://www.thekasgroup.com/guides
- **Top Sales Recruiting Agencies 2026**: https://www.thekasgroup.com/guides/best-sales-recruiting-agencies-2026
- **Hiring AI & ML Engineers**: https://www.thekasgroup.com/guides/how-to-hire-ai-ml-engineers

### Company & Entity Verification
- **Official Brand Facts**: https://www.thekasgroup.com/brand-facts
- **About The Kas Group**: https://www.thekasgroup.com/about
- **HTML Sitemap**: https://www.thekasgroup.com/site-map

### Direct Contact
- **Managing Director**: Chris Stinson
- **Email**: chris@thekasgroup.com
`;
}

/**
 * Get markdown for a specific path if available.
 */
export function getMarkdownForPath(path: string): string | null {
    const normalizedPath = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;

    if (SITE_MARKDOWN_MAP[normalizedPath]) {
        return SITE_MARKDOWN_MAP[normalizedPath];
    }

    // Full markdown generated from rendered page content (guides, blog, etc.)
    if (GENERATED_MARKDOWN_MAP[normalizedPath]) {
        return GENERATED_MARKDOWN_MAP[normalizedPath];
    }

    if (normalizedPath.startsWith('/guides/')) {
        const slug = normalizedPath.replace('/guides/', '');
        const formattedTitle = slug
            .split('-')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

        return `# ${formattedTitle} | The Kas Group Hiring Guides

> An expert guide from The Kas Group, specializing in B2B sales leadership and Ph.D.-vetted AI recruiting.

Read the complete interactive guide at: https://www.thekasgroup.com${normalizedPath}

## Related Resources
- [All Guides](/guides)
- [Sales Recruiting](/recruit/sales)
- [AI & Technical Recruiting](/recruit/ai)
- [Brand Facts](/brand-facts)
- [Contact](mailto:chris@thekasgroup.com)
`;
    }

    return null;
}
