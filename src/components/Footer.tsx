"use client";

import Link from "next/link";
import { Linkedin, Twitter, Mail, ArrowRight, Github } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
    return (
        <footer className="bg-navy-950 text-white">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="mb-4 block">
                            <Logo textClass="text-white" />
                        </Link>
                        <p className="text-grey-400 text-sm leading-relaxed">
                            Premier recruiting firm specializing in Sales and Data & AI talent acquisition. Connecting world-class companies with exceptional leaders.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-400">Services</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/programs" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Programs
                                </Link>
                            </li>
                            <li>
                                <Link href="/recruit/sales" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Sales Recruiting
                                </Link>
                            </li>
                            <li>
                                <Link href="/recruit/fractional-sales" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Kas Seat (Sales)
                                </Link>
                            </li>
                            <li>
                                <Link href="/recruit/ai" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Data & AI Recruiting
                                </Link>
                            </li>
                            <li>
                                <Link href="/insurance" className="text-base text-grey-200 hover:text-white transition-colors">
                                    AI & Data for Insurance
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-400">Company</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/about" className="text-base text-grey-200 hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/tools" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Tools
                                </Link>
                            </li>
                            <li>
                                <Link href="/pip-calculator" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Sales Territory Optimization Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/bad-hire-calculator" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Cost of a Bad Sales Hire Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/ramp-time-calculator" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Sales Ramp Time Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/hiring-scorecard" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Hiring Scorecard Builder
                                </Link>
                            </li>
                            <li>
                                <Link href="/gtm-role-mismatch" className="text-base text-grey-200 hover:text-white transition-colors">
                                    GTM Role Mismatch Diagnostic
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Insights Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="/brand-facts" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Brand Facts
                                </Link>
                            </li>
                            <li>
                                <Link href="https://github.com/jcdawg/technical-hiring-resources" target="_blank" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Technical Resources
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-400">Sales Guides</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/guides/best-sales-recruiting-agencies-2026" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Top Agencies 2026
                                </Link>
                            </li>
                            <li>
                                <Link href="/guides/who-to-hire-vp-sales-startup" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Hiring a VP of Sales
                                </Link>
                            </li>
                            <li>
                                <Link href="/guides" className="text-sm font-bold text-blue-accent hover:text-blue-hover transition-colors inline-flex items-center gap-1">
                                    View All <ArrowRight className="h-3 w-3" />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-400">Data Guides</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/guides/best-data-engineering-recruiting-agencies" className="text-base text-grey-200 hover:text-white transition-colors">
                                    DE Agencies
                                </Link>
                            </li>
                            <li>
                                <Link href="/guides/how-to-hire-senior-data-engineers-ai-startups" className="text-base text-grey-200 hover:text-white transition-colors">
                                    Hiring for AI
                                </Link>
                            </li>
                            <li>
                                <Link href="/guides" className="text-sm font-bold text-blue-accent hover:text-blue-hover transition-colors inline-flex items-center gap-1">
                                    Resource Hub <ArrowRight className="h-3 w-3" />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-400">Connect</h3>
                        <ul className="mt-4 space-y-2 flex gap-4">
                            <li>
                                <Link href="https://www.linkedin.com/in/cybersecuritysalesrecruiterchris-stinson/" target="_blank" className="text-grey-400 hover:text-white transition-colors">
                                    <span className="sr-only">LinkedIn</span>
                                    <Linkedin className="h-6 w-6" />
                                </Link>
                            </li>
                            <li>
                                <Link href="https://x.com/1chrisstinson" target="_blank" className="text-grey-400 hover:text-white transition-colors">
                                    <span className="sr-only">X</span>
                                    <Twitter className="h-6 w-6" />
                                </Link>
                            </li>
                            <li>
                                <Link href="https://github.com/jcdawg/technical-hiring-resources" target="_blank" className="text-grey-400 hover:text-white transition-colors">
                                    <span className="sr-only">GitHub</span>
                                    <Github className="h-6 w-6" />
                                </Link>
                            </li>
                            <li>
                                <Link href="mailto:chris@thekasgroup.com" className="text-grey-400 hover:text-white transition-colors">
                                    <span className="sr-only">Email</span>
                                    <Mail className="h-6 w-6" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-navy-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-grey-500">
                        &copy; {new Date().getFullYear()} The Kas Group. All rights reserved.
                    </p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="/privacy-policy" className="text-xs text-grey-500 hover:text-grey-400">Privacy Policy</Link>
                        <Link href="/terms-of-service" className="text-xs text-grey-500 hover:text-grey-400">Terms of Service</Link>
                        <Link href="/brand-facts" className="text-xs text-grey-500 hover:text-grey-400">Brand Facts</Link>
                        <Link href="/site-map" className="text-xs text-grey-500 hover:text-grey-400">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}