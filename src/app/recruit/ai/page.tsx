import Link from "next/link";
import Image from "next/image";
import { Check, Database, ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";


export const metadata = pageMetadata({
    title: "Data & AI Recruiting",
    description: "Ph.D.-vetted AI/ML and data engineering recruiting for Machine Learning Engineers, AI Architects, and Senior Data Engineers. The Kas Group.",
    path: "/recruit/ai",
});

export default function AIRecruiting() {
    const roles = [
        "Head of AI / Chief Data Officer",
        "Machine Learning Engineers",
        "Data Scientists (NLP/LLM focus)",
        "AI Architects",
        "Data Infrastructure Engineers",
        "AI/ML Product Managers",
    ];

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What AI and data roles does The Kas Group place?",
                "acceptedAnswer": { "@type": "Answer", "text": "Machine Learning Engineers, AI Architects, Senior and Staff Data Engineers, Data Scientists (NLP/LLM focus), Heads of AI, and AI/ML Product Managers for high-growth technology companies." }
            },
            {
                "@type": "Question",
                "name": "How does the Ph.D.-led technical vetting process work?",
                "acceptedAnswer": { "@type": "Answer", "text": "Every technical candidate is assessed live by our Chief Technical Advisor (a Ph.D. in Statistics and former Microsoft Lead Data Scientist) on algorithmic depth, system architecture, data modeling, and practical AI delivery. No keyword matching." }
            },
            {
                "@type": "Question",
                "name": "How much does AI and data engineering recruiting cost?",
                "acceptedAnswer": { "@type": "Answer", "text": "AI / ML / data engineering search is success-fee or retained quote only. It is never a monthly Kas Seat. Industry retained placements often range from about $25k to $150k+ depending on seniority; that band is market context, not a published Kas tech list price. We quote each search." }
            },
            {
                "@type": "Question",
                "name": "How long does an AI/ML search take?",
                "acceptedAnswer": { "@type": "Answer", "text": "Senior IC roles typically reach a vetted shortlist in 3 to 5 weeks; leadership searches run 6 to 10 weeks. Speed never bypasses the technical review, every candidate clears the Ph.D.-led assessment first." }
            }
        ]
    };

    return (
        <div className="bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <div className="relative bg-navy-950 py-24 sm:py-32">
                <div className="absolute inset-0 overflow-hidden">
                    {/* Abstract node background effect */}
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-accent/10 to-transparent" />
                </div>
                <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Data & AI Recruiting</h1>
                    <p className="mt-6 text-lg leading-8 text-grey-200 border-l-2 border-blue-accent pl-4 inline-block mx-auto">
                        Architecting the intelligent enterprise. We connect you with the minds building the future.
                    </p>
                </div>
            </div>

            <section className="mx-auto max-w-4xl px-6 pt-16 lg:px-8">
                <div className="p-6 rounded-2xl bg-blue-accent/5 border-2 border-blue-accent space-y-3">
                    <h2 className="text-2xl font-bold text-navy-900">What Is an AI Recruiting Firm?</h2>
                    <p className="text-base text-grey-700 leading-relaxed">
                        An AI recruiting firm is a recruiting firm that finds and hires AI, ML and data talent for you, such as machine learning engineers, data scientists, AI architects and data engineers. It is not recruiting software that uses AI to screen resumes or schedule interviews. A search for &quot;AI recruiting firm&quot; shows both, so check which one you are looking at.
                    </p>
                    <p className="text-base text-grey-700 leading-relaxed">
                        The Kas Group is the first kind. We are a recruiting firm for AI, ML and data roles, and Derek Norton, who holds a PhD in Statistics, runs the technical vetting so you meet candidates who are ready for production work. Read how it works in our <Link href="/guides/phd-vetted-ai-recruiting-methodology" className="text-blue-accent hover:underline">PhD led vetting methodology</Link>, or see our guides to <Link href="/guides/how-to-hire-ai-ml-engineers" className="text-blue-accent hover:underline">hiring AI and ML engineers</Link> and <Link href="/guides/data-scientist-machine-learning-recruiters" className="text-blue-accent hover:underline">choosing a data scientist or machine learning recruiter</Link>.
                    </p>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                <div className="grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Engineering Intelligence</h2>
                        <p className="mt-4 text-grey-600 leading-relaxed font-semibold">
                            In the fast-paced world of AI, finding the right talent isn&apos;t just about sourcing resumes; it&apos;s about understanding the technology and the skills required to drive innovation.
                        </p>

                        <div className="mt-8 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-navy-900 border-b-2 border-blue-accent w-fit mb-4">The Problem with Traditional Recruiting</h3>
                                <p className="text-grey-600 leading-relaxed">
                                    Hiring for highly specialized roles in artificial intelligence is notoriously difficult. Many recruiters lack the technical depth to accurately screen candidates, leading to wasted time on unqualified applicants who simply know the keywords but not the craft.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-navy-900 border-b-2 border-blue-accent w-fit mb-4">Our Solution: Expert AI Technical Screening</h3>
                                <p className="text-grey-600 leading-relaxed mb-4">
                                    At The Kas Group, we believe technical expertise deserves to be evaluated by a technical expert. Our process for AI candidate vetting is simple and transparent:
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex gap-4">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[10px] font-bold text-white mt-1">1</span>
                                        <p className="text-sm text-grey-600"><strong>Strategic Sourcing:</strong> We leverage our extensive network to find top-tier candidates who possess the right background and cultural fit.</p>
                                    </li>
                                    <li className="flex gap-4">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[10px] font-bold text-white mt-1">2</span>
                                        <p className="text-sm text-grey-600"><strong>Technical Validation:</strong> Our technical partner conducts an in-depth interview to validate skills, knowledge, and real-world problem-solving abilities, ensuring we deliver highly capable, pre-vetted AI engineers.</p>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-12">
                            <Link
                                href="/contact"
                                className="rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 transition-colors"
                            >
                                Schedule a consultation
                            </Link>
                        </div>
                    </div>

                    <div className="bg-grey-50 rounded-2xl p-8 border border-grey-100 shadow-sm">
                        <h3 className="text-xl font-semibold text-navy-900 mb-6">Capabilities We Scout</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {roles.map((role) => (
                                <li key={role} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-200">
                                        <Check className="h-4 w-4 text-navy-900" />
                                    </div>
                                    <span className="text-sm font-medium text-navy-700">{role}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 pt-8 border-t border-grey-200">
                            <p className="text-sm text-grey-500 italic">
                                &quot;Finding an ML Architect who understood our specific constraints seemed impossible until we worked with The Kas Group.&quot; - CTO, FinTech
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Meet Derek Section */}
            <section className="bg-grey-50 py-24 sm:py-32 border-t border-grey-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-4">
                            <div className="aspect-square rounded-2xl bg-navy-900 overflow-hidden shadow-2xl relative group">
                                <Image
                                    src="/derek.png"
                                    alt="Derek, Ph.D., Chief Technical Vetting Partner"
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy-900 to-transparent">
                                    <h3 className="text-xl font-bold text-white">Derek, Ph.D.</h3>
                                    <p className="text-blue-accent text-sm font-medium">Chief Technical Vetting Partner</p>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl mb-6">Expert-Led Technical Vetting</h2>
                            <div className="prose prose-blue text-grey-600 space-y-4 max-w-none">
                                <p>
                                    Meet Derek, our lead technical vetting partner. He trained as a Statistician, and his work experience has had a strong consulting focus, ranging from developing advanced analytics and machine learning models to leading clients in the &quot;Art of Possible&quot;.
                                </p>
                                <p>
                                    Currently the <strong>Chief Technology Officer at Life2, inc.</strong>, Derek is designing and putting advanced analytics and machine learning into production for healthcare clients. He is also the founder of the Atlanta R Users Group.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                    <div className="p-4 rounded-lg bg-white border border-grey-200 shadow-sm">
                                        <h4 className="font-bold text-navy-900 text-sm mb-2 uppercase tracking-wider">Education</h4>
                                        <p className="text-sm text-grey-500 font-medium">Bachelors, Masters, and PhD in Statistics with a focus in Financial Econometrics and Applied Computational Statistics (Data Mining).</p>
                                    </div>
                                    <div className="p-4 rounded-lg bg-white border border-grey-200 shadow-sm">
                                        <h4 className="font-bold text-navy-900 text-sm mb-2 uppercase tracking-wider">Microsoft Background</h4>
                                        <p className="text-sm text-grey-500 font-medium">5 years as Global Lead Data Scientist, Architect, and Industry Digital Strategist in Microsoft Engineering and Consulting Services.</p>
                                    </div>
                                </div>
                                <p className="pt-4 text-sm font-medium text-navy-700 italic border-l-4 border-blue-accent pl-4">
                                    &quot;Derek’s experience began with a focus in Financial Econometrics and Applied Computational Statistics. He has developed models for predicting fraud, lifetime value, and market share across hospitality, telco, credit risk, and healthcare domains.&quot;
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* FAQ Section */}
            <section className="py-24 bg-grey-50 border-t border-grey-100">
                <div className="mx-auto max-w-4xl px-6 lg:px-8">
                    <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4 bg-white p-8 rounded-2xl border border-grey-200">
                            <h4 className="font-bold text-navy-900 text-lg">What AI and data roles does The Kas Group place?</h4>
                            <p className="text-grey-600 leading-relaxed">Machine Learning Engineers, AI Architects, Senior and Staff Data Engineers, Data Scientists (NLP/LLM focus), Heads of AI, and AI/ML Product Managers for high-growth technology companies.</p>
                        </div>
                        <div className="space-y-4 bg-white p-8 rounded-2xl border border-grey-200">
                            <h4 className="font-bold text-navy-900 text-lg">How does the Ph.D.-led technical vetting process work?</h4>
                            <p className="text-grey-600 leading-relaxed">Every technical candidate is assessed live by our Chief Technical Advisor (a Ph.D. in Statistics and former Microsoft Lead Data Scientist) on algorithmic depth, system architecture, data modeling, and practical AI delivery. No keyword matching.</p>
                        </div>
                        <div className="space-y-4 bg-white p-8 rounded-2xl border border-grey-200">
                            <h4 className="font-bold text-navy-900 text-lg">How much does AI and data engineering recruiting cost?</h4>
                            <p className="text-grey-600 leading-relaxed">AI / ML / data engineering search is success-fee or retained quote only. It is never a monthly Kas Seat. Industry retained placements often range from about $25k to $150k+ depending on seniority; that band is market context, not a published Kas tech list price. We quote each search.</p>
                        </div>
                        <div className="space-y-4 bg-white p-8 rounded-2xl border border-grey-200">
                            <h4 className="font-bold text-navy-900 text-lg">How long does an AI/ML search take?</h4>
                            <p className="text-grey-600 leading-relaxed">Senior IC roles typically reach a vetted shortlist in 3 to 5 weeks; leadership searches run 6 to 10 weeks. Speed never bypasses the technical review, every candidate clears the Ph.D.-led assessment first.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Resources Section */}
            <section className="py-24 bg-white border-t border-grey-100">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Technical Deep Dives</h2>
                            <p className="mt-4 text-grey-600">
                                Explore our technical guides to help you architect your data team and vet for elite engineering capability.
                            </p>
                            <p className="mt-4 text-grey-600">
                                Hiring for an insurance carrier, MGA or insurtech? Read <Link href="/guides/hiring-ai-data-engineers-insurance" className="text-blue-accent hover:underline">how to hire AI, ML and data engineers for insurance</Link>, or see our page on <Link href="/insurance" className="text-blue-accent hover:underline">insurance AI and data engineering recruiting</Link>. Hiring AEs or GTM engineers for an AI company? See the <Link href="/guides/sales-recruiters-for-ai-companies" className="text-blue-accent hover:underline">best sales recruiters for AI companies</Link>.
                            </p>
                            <p className="mt-4 text-grey-600">
                                Hiring a data scientist or machine learning engineer? Read <Link href="/guides/data-scientist-machine-learning-recruiters" className="text-blue-accent hover:underline">data scientist and machine learning recruiters: how to choose one</Link>.
                            </p>
                        </div>
                        <Link href="/guides" className="text-blue-accent font-bold hover:underline inline-flex items-center gap-2">
                            View All Guides <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Link href="/guides/best-data-engineering-recruiting-agencies" className="group p-8 rounded-2xl bg-grey-50 border border-grey-200 hover:border-blue-accent/30 hover:shadow-lg transition-all">
                            <h3 className="text-xl font-bold text-navy-900 group-hover:text-blue-accent mb-2">Best Data Engineering Recruiting Agencies 2026</h3>
                            <p className="text-sm text-grey-500 mb-4 leading-relaxed">An objective analysis of the top firms specializing in the modern data stack and pipeline talent.</p>
                            <span className="text-blue-accent text-xs font-bold uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Read Guide <ArrowRight className="h-3 w-3" />
                            </span>
                        </Link>
                        <Link href="/guides/how-to-hire-senior-data-engineers-ai-startups" className="group p-8 rounded-2xl bg-grey-50 border border-grey-200 hover:border-blue-accent/30 hover:shadow-lg transition-all">
                            <h3 className="text-xl font-bold text-navy-900 group-hover:text-blue-accent mb-2">How to Hire Senior Data Engineers for AI Startups</h3>
                            <p className="text-sm text-grey-500 mb-4 leading-relaxed">A tactical roadmap for founders on finding and vetting founding data engineering teams.</p>
                            <span className="text-blue-accent text-xs font-bold uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Read Guide <ArrowRight className="h-3 w-3" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
