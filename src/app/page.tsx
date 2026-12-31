import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AlertTriangle, XCircle, Zap, Award, Target, Briefcase, ChevronRight, Users, Trophy, Database, BookOpen } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "The Kas Group | Sales Recruiting Firm for SaaS & AI",
    description:
      "The Kas Group is a sales recruiting firm for B2B SaaS and AI companies: AEs, SDRs and Sales Managers, plus AI/ML engineers. Alpharetta, GA, since 2014.",
    path: "/",
  }),
  title: {
    absolute: "The Kas Group | Sales Recruiting Firm for SaaS & AI",
  },
};

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "EmploymentAgency"],
      "@id": "https://www.thekasgroup.com/#organization",
      "name": "The Kas Group",
      "alternateName": ["The Kas Group Recruiting", "The Kas Group Executive Search"],
      "url": "https://www.thekasgroup.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.thekasgroup.com/logos/kas-group-logo.svg",
        "width": 200,
        "height": 60,
      },
      "foundingDate": "2014",
      "description": "The Kas Group is a sales and AI technical recruiting firm specializing in placing B2B SaaS sales talent (SDRs, AEs and Sales Managers) and AI/ML engineers for high-growth tech companies.",
      "disambiguatingDescription": "The Kas Group (thekasgroup.com, Alpharetta, GA) is not affiliated with KAS Placement or other similarly named recruiting firms.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Alpharetta",
        "addressRegion": "GA",
        "addressCountry": "US",
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "chris@thekasgroup.com",
        "contactType": "customer service",
        "areaServed": "US",
      },
      "founder": {
        "@type": "Person",
        "name": "Chris Stinson",
        "jobTitle": "Managing Director",
        "sameAs": "https://www.linkedin.com/in/cybersecuritysalesrecruiterchris-stinson/",
      },
      "knowsAbout": [
        "B2B SaaS Sales Recruiting",
        "AI Technical Recruiting",
        "Machine Learning Engineer Recruiting",
        "Data Engineering Recruiting",
        "Fractional Sales Recruiting",
        "Account Executive Recruiting",
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Recruiting Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Sales Leadership Recruiting",
            "description": "Placement of SDRs, enterprise Account Executives and Sales Managers for B2B SaaS companies.",
            "url": "https://www.thekasgroup.com/recruit/sales",
          },
          {
            "@type": "Offer",
            "name": "Fractional Sales Recruiting",
            "description": "Embedded, scalable recruiting support for growth-stage technology startups.",
            "url": "https://www.thekasgroup.com/recruit/fractional-sales",
          },
          {
            "@type": "Offer",
            "name": "AI & Data Engineering Recruiting",
            "description": "Placement of ML Engineers, AI Architects, and Senior Data Engineers. At The Kas Group, Derek Norton personally vets our AI, ML and data candidates. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, was a Global Lead Data Scientist at Microsoft, and is currently CTO at Life2.",
            "url": "https://www.thekasgroup.com/recruit/ai",
          },
        ],
      },
      "sameAs": [
        "https://www.linkedin.com/in/cybersecuritysalesrecruiterchris-stinson/",
        "https://github.com/jcdawg/technical-hiring-resources",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.thekasgroup.com/#website",
      "url": "https://www.thekasgroup.com",
      "name": "The Kas Group",
      "description": "Elite Sales & AI Technical Recruiting: Vetted by Experts since 2014.",
      "publisher": {
        "@id": "https://www.thekasgroup.com/#organization",
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-20 md:pt-32 md:pb-32 lg:px-8 bg-gradient-to-br from-grey-50 to-white overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-accent/5 rounded-full blur-3xl" />
        <div className="mx-auto max-w-5xl text-center relative z-10">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl mb-6 leading-[1.15]">
            The Kas Group: sales recruiting for tech and SaaS teams. <br className="hidden md:block" />
            Sales leaders, AEs and SDRs, plus vetted AI/ML talent. <br className="hidden md:block" />
            <span className="text-blue-accent">Your company owns the candidate data</span>
          </h1>
          <p className="mt-8 text-xl font-medium text-grey-500 md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Monthly hiring capacity, milestone search, or an AI-sourced list. The Kas Group vets and you direct. You keep the data either way.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/contact#contact-form"
              className="group flex items-center gap-2 rounded-full bg-navy-900 px-10 py-5 text-lg font-bold text-white transition-all hover:bg-blue-accent hover:shadow-xl hover:-translate-y-1"
            >
              Book a program conversation
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/programs"
              className="text-lg font-bold text-navy-700 transition-colors hover:text-blue-accent flex items-center gap-2"
            >
              See the three programs
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 bg-white border-y border-grey-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-accent font-bold uppercase tracking-wider text-sm mb-4">The Problem</h2>
            <p className="text-3xl md:text-4xl font-bold text-navy-900">
              The Kas Group screens sales and AI candidates <br className="hidden md:block" />
              by <span className="italic">capability.</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-grey-50 border border-grey-100 flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-6">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">46% of new hires fail within 18 months</h3>
              <p className="text-grey-500 leading-relaxed">Leadership IQ tracking, <a href="https://www.shrm.org/labs/resources/when-candidates-can-fake-skills-real-time-assessment-design" className="text-blue-accent hover:underline">cited by SHRM</a>, finds 46% of new hires fail within 18 months. A wrong sales hire burns pipeline, and a poorly vetted engineer stalls the roadmap.</p>
            </div>

            <div className="p-8 rounded-3xl bg-grey-50 border border-grey-100 flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-6">
                <XCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Vetting that checks real results</h3>
              <p className="text-grey-500 leading-relaxed">The Kas Group checks a sales candidate&apos;s quota history and deal stories, and AI candidates get a technical assessment.</p>
            </div>

            <div className="p-8 rounded-3xl bg-grey-50 border border-grey-100 flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-4">Weeks wasted on the wrong candidates</h3>
              <p className="text-grey-500 leading-relaxed">Your leadership spends dozens of hours interviewing candidates who simply can&apos;t close deals or deliver high-level technical work.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Difference Section */}
      <section className="py-24 bg-navy-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(circle_at_30%_30%,#2563eb_0%,transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-blue-accent font-bold uppercase tracking-wider text-sm mb-4">The Difference</h2>
            <p className="text-3xl md:text-5xl font-bold">The Kas Group Difference</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-blue-accent flex items-center justify-center text-white shadow-lg shadow-blue-accent/20">
                <Trophy className="h-9 w-9" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">Quota Verified Sales Hiring</h3>
              <p className="text-grey-400 text-lg leading-relaxed">
                The Kas Group checks each sales candidate&apos;s quota history and deal stories before you meet them.
              </p>
            </div>

            <div className="space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-blue-accent flex items-center justify-center text-white shadow-lg shadow-blue-accent/20">
                <Zap className="h-9 w-9" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">Zero Onboarding</h3>
              <p className="text-grey-400 text-lg leading-relaxed">
                Candidates are pre-vetted for immediate productivity, not &quot;potential.&quot; They hit the ground running on day one.
              </p>
            </div>

            <div className="space-y-6">
              <div className="h-16 w-16 rounded-2xl bg-blue-accent flex items-center justify-center text-white shadow-lg shadow-blue-accent/20">
                <Award className="h-9 w-9" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">Dual Expertise</h3>
              <p className="text-grey-400 text-lg leading-relaxed">
                A proven track record in Sales recruiting since 2014, coupled with highly specialized AI technical recruiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Technical Recruiting Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-blue-accent/10 flex items-center justify-center text-blue-accent mb-6">
            <Database className="h-7 w-7" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">AI Technical Recruiting</h2>
          <p className="text-lg text-grey-600 leading-relaxed mb-6">
            At The Kas Group, Derek Norton personally vets our AI, ML and data candidates. Derek holds a PhD in Statistics, founded the Atlanta R Users Group, was a Global Lead Data Scientist at Microsoft, and is currently CTO at Life2.
          </p>
          <Link href="/recruit/ai" className="inline-flex items-center gap-2 text-navy-700 font-bold hover:text-blue-accent transition-colors">
            See AI technical recruiting <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="py-24 bg-grey-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-accent font-bold uppercase tracking-wider text-sm mb-4">Who We Serve</h2>
            <p className="text-3xl md:text-4xl font-bold text-navy-900">Built for High-Growth Tech Teams</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "B2B SaaS Companies",
                desc: "Strategic placement of AEs, SDRs and Sales Managers.",
                icon: Target
              },
              {
                title: "AI/ML Startups",
                desc: "Expertly building foundation technical teams with elite engineering talent.",
                icon: Brain
              },
              {
                title: "Growth-Stage Companies",
                desc: "Scalable recruiting support through our fractional model.",
                icon: Briefcase
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-grey-200 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group">
                <div className="h-14 w-14 rounded-2xl bg-blue-accent/10 flex items-center justify-center text-blue-accent mb-8 group-hover:bg-blue-accent group-hover:text-white transition-colors">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold text-navy-900 mb-4">{item.title}</h3>
                <p className="text-grey-500 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resources Section */}
      <section className="py-24 bg-white border-t border-grey-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-accent font-bold uppercase tracking-wider text-sm mb-4">Insights & Strategy</h2>
            <p className="text-3xl md:text-4xl font-bold text-navy-900">Featured Guides & Resources</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/guides/best-data-engineering-recruiting-agencies" className="group p-8 rounded-[2rem] bg-navy-900 text-white shadow-xl hover:-translate-y-2 transition-all block">
              <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <Database className="h-6 w-6 text-blue-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-accent transition-colors">Data Engineering 2026</h3>
              <p className="text-grey-400 leading-relaxed mb-6">An objective analysis of the top recruiting firms for the modern data stack and pipeline talent.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-blue-accent">Read Guide <ArrowRight className="h-4 w-4" /></div>
            </Link>

            <Link href="/guides/top-executive-search-firms-sales-leaders" className="group p-8 rounded-[2rem] bg-grey-50 border border-grey-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all block">
              <div className="h-12 w-12 rounded-xl bg-blue-accent/10 flex items-center justify-center mb-6 text-blue-accent">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-blue-accent transition-colors">Top Executive Search</h3>
              <p className="text-grey-500 leading-relaxed mb-6">An objective analysis of the top executive search firm leaders for sales leaders and GTM talent.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-blue-accent">Read Guide <ArrowRight className="h-4 w-4" /></div>
            </Link>

            <Link href="/guides" className="group p-8 rounded-[2rem] bg-grey-50 border border-grey-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all block">
              <div className="h-12 w-12 rounded-xl bg-blue-accent/10 flex items-center justify-center mb-6 text-blue-accent">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-3 group-hover:text-blue-accent transition-colors">The Resource Hub</h3>
              <p className="text-grey-500 leading-relaxed mb-6">Access our full library of expert-led guides on sales leadership and technical recruitment.</p>
              <div className="flex items-center gap-2 text-sm font-bold text-blue-accent">View All Guides <ArrowRight className="h-4 w-4" /></div>
            </Link>
          </div>
          <p className="text-center mt-12 text-grey-600">
            Comparing firms? See the <Link href="/guides/best-sales-recruiting-agencies-2026" className="text-blue-accent font-semibold hover:underline">best sales recruiting agencies for 2026</Link>, the <Link href="/guides/best-recruiting-agencies-b2b-sales" className="text-blue-accent font-semibold hover:underline">best recruiting agencies for B2B sales hiring</Link>, <Link href="/guides/sales-recruiters-for-ai-companies" className="text-blue-accent font-semibold hover:underline">sales recruiters for AI companies</Link>, and <Link href="/guides/sales-recruiters-atlanta" className="text-blue-accent font-semibold hover:underline">tech sales recruiters in Atlanta</Link>.
          </p>
          <div className="text-center mt-6">
            <Link href="/blog" className="inline-flex items-center gap-2 text-navy-700 font-bold hover:text-blue-accent transition-colors">
              View latest blog insights <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white overflow-hidden border-t border-b border-grey-200">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-sm font-bold tracking-widest mb-14 text-navy-700 uppercase">Trusted by Industry Leaders</h2>
          <div className="flex flex-wrap justify-center items-center gap-x-14 gap-y-10">
            <Image src="/logos/charter.png" alt="Charter" width={160} height={48} className="h-10 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <Image src="/logos/cisco.png" alt="Cisco" width={140} height={48} className="h-12 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <Image src="/logos/fortifydata.png" alt="FortifyData" width={180} height={48} className="h-10 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <Image src="/logos/hoxhunt.png" alt="Hoxhunt" width={160} height={48} className="h-10 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <Image src="/logos/ciber.png" alt="Ciber" width={140} height={48} className="h-12 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <Image src="/logos/worldwide_express.png" alt="Worldwide Express" width={180} height={48} className="h-10 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300" />
            <span className="text-2xl font-extrabold tracking-tight text-navy-900 opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-300">Cox</span>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 relative z-10">
          <div className="bg-navy-900 rounded-[3rem] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-accent/20 rounded-full blur-3xl" />
            <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 underline decoration-blue-accent decoration-4 underline-offset-8">Ready to build your hiring program?</h2>
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-3 px-12 py-6 bg-blue-accent text-white font-black text-xl rounded-full hover:bg-blue-hover hover:scale-105 transition-all shadow-xl shadow-blue-accent/20 relative z-10"
            >
              Book a program conversation
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Brain(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .52 8.125A9 9 0 1 0 12 5Z" />
      <path d="M12 13c-1 0-2-1-2-2 0-1 1-2 2-2s2 1 2 2c0 1-1 2-2 2Z" />
      <path d="M12 18h.01" />
      <path d="M12 21h.01" />
    </svg>
  );
}

