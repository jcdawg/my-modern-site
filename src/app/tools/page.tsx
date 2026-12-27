import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Hiring Tools",
    description: "Free sales hiring tools from The Kas Group: PIP and territory leak, bad hire cost and ramp time calculators, a scorecard builder and a GTM diagnostic.",
    path: "/tools",
});

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.thekasgroup.com/tools#collection",
  "url": "https://www.thekasgroup.com/tools",
  "name": "Hiring Tools",
  "description": "Free sales hiring tools from The Kas Group: PIP and territory leak, bad hire cost and ramp time calculators, a scorecard builder and a GTM diagnostic.",
  "publisher": { "@id": "https://www.thekasgroup.com/#organization" },
  "mainEntity": {
    "@type": "ItemList",
    "numberOfItems": 5,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "WebApplication",
          "name": "Sales Territory Optimization Calculator",
          "url": "https://www.thekasgroup.com/pip-calculator",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web browser",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "publisher": { "@id": "https://www.thekasgroup.com/#organization" }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "WebApplication",
          "name": "Cost of a Bad Sales Hire Calculator",
          "url": "https://www.thekasgroup.com/bad-hire-calculator",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web browser",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "publisher": { "@id": "https://www.thekasgroup.com/#organization" }
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "WebApplication",
          "name": "Sales Ramp Time Calculator",
          "url": "https://www.thekasgroup.com/ramp-time-calculator",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web browser",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "publisher": { "@id": "https://www.thekasgroup.com/#organization" }
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "WebApplication",
          "name": "Hiring Scorecard Builder",
          "url": "https://www.thekasgroup.com/hiring-scorecard",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web browser",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "publisher": { "@id": "https://www.thekasgroup.com/#organization" }
        }
      },
      {
        "@type": "ListItem",
        "position": 5,
        "item": {
          "@type": "WebApplication",
          "name": "GTM Role Mismatch Diagnostic",
          "url": "https://www.thekasgroup.com/gtm-role-mismatch",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web browser",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "publisher": { "@id": "https://www.thekasgroup.com/#organization" }
        }
      }
    ]
  }
};

const tools = [
    {
        title: "Sales Territory Optimization Calculator",
        description:
            "Estimate the quota dollars a territory can lose while an underperforming rep is on a PIP, while the seat is empty, and while a replacement ramps. Free calculator from The Kas Group.",
        href: "/pip-calculator",
        cta: "Open the calculator",
        image: "/images/tools/territory.jpg",
        imageAlt: "Sales Territory Optimization Calculator. A $100,000 monthly quota at 40% attainment, with $470,000 in total revenue leak: $120,000 during a PIP, $200,000 from an empty chair, and $150,000 during ramp.",
    },
    {
        title: "Cost of a Bad Sales Hire Calculator",
        description:
            "Add up the cost of a bad sales hire with your own numbers: ramp time, lost revenue, manager hours and any other costs. Free calculator from The Kas Group.",
        href: "/bad-hire-calculator",
        cta: "Open the calculator",
        image: "/images/tools/bad-hire.jpg",
        imageAlt: "Cost of a Bad Sales Hire Calculator for an account executive. Seat cost $12,500 a month, six months in the seat, 28% attainment. Total cost of this hire: $176,460.",
    },
    {
        title: "Sales Ramp Time Calculator",
        description:
            "Estimate weeks to first deal and full productivity for a new sales hire. See the revenue leak during ramp. Free tool from The Kas Group.",
        href: "/ramp-time-calculator",
        cta: "Open the calculator",
        image: "/images/tools/ramp.jpg",
        imageAlt: "Sales Ramp Time Calculator for an experienced rep new to the product. $100,000 monthly quota and 3 weeks of onboarding. 13 weeks to first deal, 21 weeks to full productivity, $165,334 of ramp leak.",
    },
    {
        title: "Hiring Scorecard Builder",
        description:
            "Build a free hiring scorecard from a job description: outcomes, competencies rated 1 to 5, interview questions and reference checks. From The Kas Group.",
        href: "/hiring-scorecard",
        cta: "Open the scorecard",
        image: "/images/tools/scorecard.jpg",
        imageAlt: "Example hiring scorecard for a mid-market B2B SaaS account executive, with 90-day outcomes, a hunting competency, what a 5 and a 3 look like, red flags, and interview questions.",
    },
    {
        title: "GTM Role Mismatch Diagnostic",
        description:
            "Paste a sales job description next to your company text. Twelve separate questions score your GTM stage and the seat. Free diagnostic from The Kas Group.",
        href: "/gtm-role-mismatch",
        cta: "Run the diagnostic",
        image: "/images/tools/gtm.jpg",
        imageAlt: "GTM Role Mismatch Diagnostic result. A VP or CRO job description against a founder-led first sales hire: 96% computed mismatch and 4% GTM stage fit.",
    },
];

export default function HiringToolsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
            <section className="bg-navy-950 py-24 px-6 lg:px-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                        Hiring <span className="text-blue-accent">Tools</span>
                    </h1>
                    <p className="text-lg text-grey-200 leading-relaxed max-w-3xl mx-auto">
                        These free hiring tools are built by The Kas Group, a sales recruiting firm led by Chris Stinson, Managing Director. Employers use them before and during a sales search: to estimate the quota a territory loses when an underperforming rep is on a PIP and replaced, to add up the cost of a bad sales hire, to estimate ramp time for a new hire, to build an interview scorecard from a job description, and to check whether a sales job description matches the company&apos;s GTM stage. Each tool uses only the numbers you enter.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-6 gap-8 max-w-5xl xl:max-w-6xl mx-auto">
                        {tools.map((tool, index) => (
                            <div
                                key={tool.href}
                                className={`flex flex-col overflow-hidden rounded-2xl border border-grey-100 hover:border-blue-accent/20 hover:bg-grey-50 transition-all shadow-sm md:col-span-2 ${
                                    index === 3 ? "xl:col-start-2" : ""
                                } ${index === 4 ? "md:col-start-2 xl:col-start-4" : ""}`}
                            >
                                <img
                                    src={tool.image}
                                    alt={tool.imageAlt}
                                    className="aspect-[16/10] w-full object-cover"
                                />
                                <div className="flex flex-1 flex-col p-8">
                                    <h2 className="text-xl font-bold text-navy-900 mb-3">{tool.title}</h2>
                                    <p className="text-sm text-grey-500 leading-relaxed flex-1 mb-6">{tool.description}</p>
                                    <Link
                                        href={tool.href}
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-navy-900 text-white font-medium rounded-full hover:bg-blue-accent transition-colors self-start"
                                    >
                                        {tool.cta}
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 mx-auto max-w-3xl">
                        <h2 className="text-2xl font-bold text-navy-900 mb-4">Guides that go with these tools</h2>
                        <ul className="list-disc pl-6 space-y-2 text-grey-600 leading-relaxed">
                            <li>Setting AE pay before you post a role? See the <Link href="/guides/account-executive-ote-report-2027" className="text-blue-accent hover:underline font-semibold">2027 Account Executive OTE Report</Link> and <Link href="/guides/account-executive-ote-by-level" className="text-blue-accent hover:underline font-semibold">account executive OTE by level</Link>.</li>
                            <li>Planning an AE search? Read <Link href="/guides/how-to-hire-account-executive" className="text-blue-accent hover:underline font-semibold">how to hire an account executive</Link>, <Link href="/guides/how-to-hire-senior-account-executive" className="text-blue-accent hover:underline font-semibold">how to hire a senior account executive</Link> and <Link href="/guides/how-to-hire-enterprise-account-executive" className="text-blue-accent hover:underline font-semibold">how to hire an enterprise account executive</Link>.</li>
                            <li>Comparing recruiters? See <Link href="/guides/sales-recruiters-for-account-executives" className="text-blue-accent hover:underline font-semibold">account executive recruiters for B2B tech and SaaS</Link>.</li>
                        </ul>
                    </div>

                    <div className="mt-24 p-12 rounded-[3rem] bg-navy-900 text-white flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-accent/10 rounded-full blur-3xl" />
                        <p className="relative z-10 text-2xl md:text-3xl font-bold mb-6">
                            Ready to Build Your Elite Team?
                        </p>
                        <Link
                            href="/contact#contact-form"
                            className="relative z-10 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover transition-all"
                        >
                            Schedule a consultation
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
