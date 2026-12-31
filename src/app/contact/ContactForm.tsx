"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Send, CheckCircle2, XCircle } from "lucide-react";
import {
    FORMSPREE_ENDPOINT,
    isFormspreeConfigured,
    CONTACT_EMAIL,
} from "@/lib/contact-config";
import {
    CONTACT_TOPICS,
    PROGRAM_LABELS,
    parseContactPreset,
    type ContactTopic,
} from "@/lib/contact-presets";
import {
    fireContactFormConversion,
    formatLeadSource,
    getFirstTouch,
    leadSourceFormFields,
} from "@/lib/lead-source";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
    "w-full px-4 py-3 rounded-xl border border-grey-200 bg-white text-navy-900 placeholder:text-grey-400 focus:outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/20 transition-all text-sm";

const noopSubscribe = () => () => {};
const readSearch = () => window.location.search;
const readServerSearch = () => "";

type ContactFormProps = {
    /** Topic used when the URL carries no (valid) preset. Defaults to sales hiring. */
    defaultTopic?: ContactTopic;
    /** "market-scan" fixes the topic to AI/technical, ignores URL presets and tags the submission. */
    intent?: "market-scan";
};

export default function ContactForm({ defaultTopic = "Hiring", intent }: ContactFormProps = {}) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        message: "",
    });
    const [status, setStatus] = useState<Status>("idle");

    // Presets come from the URL (?topic=, ?program=, ?practice=). Read on the
    // client so /contact stays statically rendered; the server snapshot is
    // empty, so the static HTML always shows the normal defaults.
    const search = useSyncExternalStore(noopSubscribe, readSearch, readServerSearch);
    const preset = useMemo(() => (intent ? {} : parseContactPreset(search)), [search, intent]);
    const [topicChoice, setTopicChoice] = useState<ContactTopic | null>(null);
    const topic: ContactTopic = intent
        ? "Hiring AI/Technical"
        : (topicChoice ?? preset.topic ?? defaultTopic);
    const programLabel = preset.program ? PROGRAM_LABELS[preset.program] : "";
    const isScan = intent === "market-scan";

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // Fallback: open a pre-filled email if Formspree isn't configured yet.
    const openMailto = () => {
        const subject = encodeURIComponent(
            `[${isScan ? "Free market scan" : topic}] ${form.name}${form.company ? ` - ${form.company}` : ""}`
        );
        const body = encodeURIComponent(
            [
                "Name: " + form.name,
                "Email: " + form.email,
                form.company && "Company: " + form.company,
                "Topic: " + topic,
                isScan && "Request: Free market scan",
                programLabel && "Program: " + programLabel,
                "",
                "Message:",
                form.message,
                "",
                "Lead source:",
                formatLeadSource(getFirstTouch()),
            ]
                .filter(Boolean)
                .join("\n")
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!isFormspreeConfigured()) {
            setStatus("idle");
            openMailto();
            return;
        }

        setStatus("submitting");
        try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    company: form.company,
                    topic,
                    ...(isScan ? { request: "Free market scan" } : {}),
                    ...(programLabel ? { program: programLabel } : {}),
                    message: form.message,
                    _subject: isScan
                        ? `[Website] Free market scan - ${form.name}`
                        : `[Website] ${topic}${programLabel ? ` (${programLabel})` : ""} - ${form.name}`,
                    _replyto: form.email,
                    ...leadSourceFormFields(getFirstTouch()),
                }),
            });
            if (res.ok) {
                fireContactFormConversion(getFirstTouch());
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5" data-clarity-mask="True">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClasses}
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Work Email *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={inputClasses}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="company" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Company
                    </label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className={inputClasses}
                    />
                </div>
                {isScan ? null : (
                    <div>
                        <label htmlFor="topic" className="block text-sm font-medium text-navy-900 mb-1.5">
                            I&apos;m interested in *
                        </label>
                        <select
                            id="topic"
                            name="topic"
                            value={topic}
                            onChange={(e) => setTopicChoice(e.target.value as ContactTopic)}
                            className={inputClasses}
                        >
                            {CONTACT_TOPICS.map((t) => (
                                <option key={t.value} value={t.value}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                        {programLabel ? (
                            <p className="mt-2 text-xs text-grey-500">Program: {programLabel}</p>
                        ) : null}
                    </div>
                )}
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium text-navy-900 mb-1.5">
                    How can we help? *
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about the role, your team, or the talent you're looking for."
                    className={inputClasses}
                />
            </div>

            <div className="pt-2">
                {status === "success" ? (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-4 flex items-center gap-3 font-semibold text-sm">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Thanks! Your message is on its way. We&apos;ll get back to you within one business day.
                    </div>
                ) : status === "error" ? (
                    <div className="rounded-2xl bg-red-50 border border-red-200 text-red-800 px-4 py-4 flex items-center gap-3 font-semibold text-sm">
                        <XCircle className="h-5 w-5 text-red-600" />
                        Something went wrong sending your message. Please email us directly at chris@thekasgroup.com.
                    </div>
                ) : (
                    <>
                        <button
                            type="submit"
                            disabled={status === "submitting"}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-accent text-white font-bold rounded-full hover:bg-blue-hover hover:scale-[1.02] transition-all shadow-lg shadow-blue-accent/20 disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                        >
                            {status === "submitting" ? (
                                "Sending…"
                            ) : (
                                <>
                                    {isScan ? "Request my free market scan" : "Send message"}
                                    <Send className="h-5 w-5" />
                                </>
                            )}
                        </button>
                        <p className="mt-3 text-xs text-grey-500">
                            Your message goes straight to our inbox. We reply within one business day.
                        </p>
                    </>
                )}
            </div>
        </form>
    );
}
