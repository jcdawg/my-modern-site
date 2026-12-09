import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import ContactForm from "../contact/ContactForm";

export const metadata = pageMetadata({
    title: "Free Market Scan for AI, ML and Data Roles",
    description:
        "Tell us about the AI, ML or data role you are planning. Within 48 to 72 hours, we send you a free market scan of the talent pool. No obligation.",
    path: "/market-scan",
});

// Wording below is taken from the /insurance page's market scan section.
const scanCovers = [
    "What the talent pool looks like for that role",
    "Where the people you want are working now",
    "What it will take to attract them",
    "For specialized roles, how deep the pool really is, and which tradeoffs on location, comp, or requirements would widen it",
];

const roles = [
    "Head of AI / Chief Data Officer",
    "AI Architects",
    "Machine Learning Engineers and MLOps",
    "Data Scientists (NLP/LLM focus)",
    "Data Infrastructure and Data Engineers",
    "Analytics Engineers",
    "AI/ML Product Managers",
];

export default function MarketScanPage() {
    return (
        <div className="bg-white">
            <div className="relative bg-navy-950 py-24 sm:py-32">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-accent/10 to-transparent" />
                </div>
                <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-accent">Hiring AI, ML, or data engineers?</p>
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Start with a free market scan</h1>
                    <p className="mt-6 text-lg leading-8 text-grey-200">Not ready to commit to a search? Start here.</p>
                    <div className="mt-10">
                        <a
                            href="#request-scan"
                            className="inline-flex items-center gap-2 rounded-full bg-blue-accent px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-accent/20 transition-all hover:bg-blue-hover"
                        >
                            Request my free market scan <ArrowRight className="h-5 w-5" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>

            <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">What you get</h2>
                <p className="mt-6 text-lg text-grey-600 leading-relaxed">
                    Tell us about the role you are thinking about. Within 48 to 72 hours, we will send you a free market scan:
                </p>
                <ul className="mt-6 space-y-4">
                    {scanCovers.map((x) => (
                        <li key={x} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-200">
                                <Check className="h-4 w-4 text-navy-900" aria-hidden="true" />
                            </div>
                            <span className="text-base font-medium text-navy-700">{x}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-8 text-lg text-grey-600 leading-relaxed">
                    It is free, with no obligation. It is a good way to see how we think before you decide anything.
                </p>
            </section>

            <section className="bg-grey-50 py-20 border-t border-grey-200">
                <div className="mx-auto max-w-4xl px-6 lg:px-8">
                    <div className="rounded-2xl border border-grey-100 bg-white p-8 shadow-sm">
                        <h2 className="text-xl font-semibold text-navy-900 mb-6">Roles we recruit</h2>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {roles.map((role) => (
                                <li key={role} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-200">
                                        <Check className="h-4 w-4 text-navy-900" aria-hidden="true" />
                                    </div>
                                    <span className="text-sm font-medium text-navy-700">{role}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section id="request-scan" className="scroll-mt-24 border-t border-grey-100 py-20">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Request my free market scan</h2>
                    <p className="mt-4 text-grey-600">Tell us about the role you are thinking about.</p>
                    <div className="mt-8 rounded-3xl border border-grey-200 bg-white p-6 shadow-sm sm:p-10">
                        <ContactForm intent="market-scan" />
                    </div>
                    <p className="mt-8 text-center text-sm text-grey-600">
                        <Link href="/contact?topic=ai#contact-form" className="font-semibold text-blue-accent hover:underline">
                            Prefer to send a general message?
                        </Link>{" "}
                        <a href="mailto:chris@thekasgroup.com" className="font-semibold text-navy-900 hover:text-blue-accent transition-colors">
                            Or email chris@thekasgroup.com
                        </a>
                    </p>
                </div>
            </section>
        </div>
    );
}
