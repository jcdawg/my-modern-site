"use client";

import Link from "next/link";
import { useCallback, useState, useSyncExternalStore } from "react";
import { Check, ArrowRight } from "lucide-react";
import {
    DEFAULT_MARKET_SCAN_TRACK,
    MARKET_SCAN_TRACKS,
    RECRUIT_ROLES,
    SCAN_COVERS,
    TRACK_COPY,
    parseMarketScanTrack,
    type MarketScanTrack,
} from "@/lib/market-scan";
import MarketScanForm from "./MarketScanForm";

const noopSubscribe = () => () => {};

/** Client-only flag so SSR and first paint stay on Sales (static HTML / clean hydrate). */
function useHasMounted(): boolean {
    return useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false
    );
}

function readTrackFromLocation(): MarketScanTrack {
    if (typeof window === "undefined") return DEFAULT_MARKET_SCAN_TRACK;
    return parseMarketScanTrack(new URLSearchParams(window.location.search).get("track"));
}

export default function MarketScanClient() {
    const mounted = useHasMounted();
    const [override, setOverride] = useState<MarketScanTrack | null>(null);
    const track = override ?? (mounted ? readTrackFromLocation() : DEFAULT_MARKET_SCAN_TRACK);

    const selectTrack = useCallback((next: MarketScanTrack) => {
        setOverride(next);
        const url = new URL(window.location.href);
        url.searchParams.set("track", next);
        window.history.replaceState(window.history.state, "", `${url.pathname}?${url.searchParams.toString()}`);
    }, []);

    const copy = TRACK_COPY[track];
    const roles = RECRUIT_ROLES[track];

    return (
        <div className="bg-white">
            <div className="relative bg-navy-950 py-20 sm:py-28">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-accent/10 to-transparent" />
                </div>
                <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <div
                        className="mb-8 inline-flex rounded-full border border-white/15 bg-white/5 p-1"
                        role="group"
                        aria-label="Choose hiring track"
                    >
                        {MARKET_SCAN_TRACKS.map((option) => {
                            const selected = track === option.id;
                            return (
                                <button
                                    key={option.id}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => selectTrack(option.id)}
                                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                                        selected
                                            ? "bg-blue-accent text-white shadow-sm"
                                            : "text-grey-200 hover:text-white"
                                    }`}
                                >
                                    {option.label}
                                </button>
                            );
                        })}
                    </div>
                    <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-accent">{copy.eyebrow}</p>
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{copy.headline}</h1>
                    <p className="mt-6 text-lg leading-8 text-grey-200">{copy.support}</p>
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

            <section className="bg-grey-50 py-16 border-b border-grey-200">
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
                <div className="mx-auto max-w-6xl px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                            Request my free market scan
                        </h2>
                        <p className="mt-4 text-grey-600">Tell us about the role you are thinking about.</p>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:items-start">
                        <div className="lg:col-span-3 rounded-3xl border border-grey-200 bg-white p-6 shadow-sm sm:p-10">
                            <MarketScanForm key={track} track={track} />
                        </div>

                        <aside className="lg:col-span-2 lg:sticky lg:top-28">
                            <div className="rounded-3xl border border-grey-200 bg-grey-50 p-6 sm:p-8">
                                <h3 className="text-xl font-semibold text-navy-900">What you&apos;ll get</h3>
                                <p className="mt-3 text-sm text-grey-600 leading-relaxed">
                                    Within 48 to 72 hours, we will send you a free market scan:
                                </p>
                                <ul className="mt-5 space-y-4">
                                    {SCAN_COVERS.map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-200">
                                                <Check className="h-4 w-4 text-navy-900" aria-hidden="true" />
                                            </div>
                                            <span className="text-sm font-medium text-navy-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-sm text-grey-600 leading-relaxed">
                                    It is free, with no obligation. It is a good way to see how we think before you decide anything.
                                </p>
                            </div>
                        </aside>
                    </div>

                    <p className="mt-10 text-center text-sm text-grey-600">
                        <Link
                            href={track === "ai" ? "/contact?topic=ai#contact-form" : "/contact?topic=sales#contact-form"}
                            className="font-semibold text-blue-accent hover:underline"
                        >
                            Prefer to send a general message?
                        </Link>{" "}
                        <a
                            href="mailto:chris@thekasgroup.com"
                            className="font-semibold text-navy-900 hover:text-blue-accent transition-colors"
                        >
                            Or email chris@thekasgroup.com
                        </a>
                    </p>
                </div>
            </section>
        </div>
    );
}
