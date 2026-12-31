"use client";

import { useMemo, useState } from "react";
import { Send, CheckCircle2, XCircle } from "lucide-react";
import {
    FORMSPREE_ENDPOINT,
    isFormspreeConfigured,
    CONTACT_EMAIL,
} from "@/lib/contact-config";
import {
    fireContactFormConversion,
    formatLeadSource,
    getFirstTouch,
    leadSourceFormFields,
} from "@/lib/lead-source";
import {
    JOB_DETAILS_MAX_LENGTH,
    buildMarketScanPayload,
    hasRoleSelection,
    roleGroupsForTrack,
    type MarketScanTrack,
    type WorkArrangement,
} from "@/lib/market-scan";
import RoleTitleSelect from "./RoleTitleSelect";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
    "w-full px-4 py-3 rounded-xl border border-grey-200 bg-white text-navy-900 placeholder:text-grey-400 focus:outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/20 transition-all text-sm";

const ARRANGEMENTS: WorkArrangement[] = ["Remote", "Hybrid", "On-site"];

type MarketScanFormProps = {
    track: MarketScanTrack;
};

export default function MarketScanForm({ track }: MarketScanFormProps) {
    // Parent remounts this form with key={track} when the track changes,
    // so role picks reset without an effect.
    const groups = useMemo(() => roleGroupsForTrack(track), [track]);
    const [selectedRole, setSelectedRole] = useState("");
    const [customRole, setCustomRole] = useState("");
    const [workArrangement, setWorkArrangement] = useState<WorkArrangement | "">("");
    const [city, setCity] = useState("");
    const [jobDescriptionUrl, setJobDescriptionUrl] = useState("");
    const [jobDescriptionDetails, setJobDescriptionDetails] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [roleError, setRoleError] = useState(false);
    const [arrangementError, setArrangementError] = useState(false);
    const [status, setStatus] = useState<Status>("idle");

    const needsCity = workArrangement === "Hybrid" || workArrangement === "On-site";

    const openMailto = (payload: Record<string, string>) => {
        const subject = encodeURIComponent(`[Free market scan] ${payload.name}`);
        const body = encodeURIComponent(
            [
                payload.message,
                "",
                "Name: " + payload.name,
                "Email: " + payload.email,
                "Topic: " + payload.topic,
                "Request: Free market scan",
                "",
                "Lead source:",
                formatLeadSource(getFirstTouch()),
            ].join("\n")
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const roleOk = hasRoleSelection(selectedRole, customRole);
        const arrangementOk = Boolean(workArrangement);
        setRoleError(!roleOk);
        setArrangementError(!arrangementOk);
        if (!roleOk || !arrangementOk) return;
        if (needsCity && !city.trim()) return;

        const payload = buildMarketScanPayload({
            track,
            selectedRole,
            customRole,
            workArrangement,
            city,
            jobDescriptionUrl,
            jobDescriptionDetails,
            name,
            email,
        });

        if (!isFormspreeConfigured()) {
            setStatus("idle");
            openMailto(payload);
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
                    ...payload,
                    ...leadSourceFormFields(getFirstTouch()),
                }),
            });
            if (res.ok) {
                // Same GA4 generate_lead event as the previous market-scan ContactForm.
                // Do not attach role, city, JD URL, or other typed values.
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
        <form onSubmit={handleSubmit} className="space-y-6" noValidate data-clarity-mask="True">
            <div>
                <label htmlFor="scan-role" className="block text-sm font-medium text-navy-900 mb-1.5">
                    What role are you hiring for? *
                </label>
                <RoleTitleSelect
                    id="scan-role"
                    groups={groups}
                    value={selectedRole}
                    onChange={(v) => {
                        setSelectedRole(v);
                        setRoleError(false);
                    }}
                    disabled={status === "submitting" || status === "success"}
                />
                <p className="mt-3 text-sm font-medium text-navy-900">Don&apos;t see your role? Add it here.</p>
                <label htmlFor="scan-role-custom" className="sr-only">
                    Custom role title
                </label>
                <input
                    type="text"
                    id="scan-role-custom"
                    name="role_custom"
                    value={customRole}
                    onChange={(e) => {
                        setCustomRole(e.target.value);
                        setRoleError(false);
                    }}
                    placeholder="Type a custom title"
                    className={`${inputClasses} mt-1.5`}
                    disabled={status === "submitting" || status === "success"}
                />
                {roleError ? (
                    <p className="mt-2 text-sm text-red-700" role="alert">
                        Choose a title from the list or add a custom title.
                    </p>
                ) : null}
            </div>

            <fieldset>
                <legend className="block text-sm font-medium text-navy-900 mb-2">Where would they work? *</legend>
                <div className="flex flex-wrap gap-2">
                    {ARRANGEMENTS.map((option) => {
                        const selected = workArrangement === option;
                        return (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => {
                                    setWorkArrangement(option);
                                    setArrangementError(false);
                                    if (option === "Remote") setCity("");
                                }}
                                disabled={status === "submitting" || status === "success"}
                                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors border ${
                                    selected
                                        ? "bg-navy-900 text-white border-navy-900"
                                        : "bg-white text-navy-800 border-grey-200 hover:border-blue-accent"
                                } disabled:opacity-60`}
                            >
                                {option}
                            </button>
                        );
                    })}
                </div>
                {arrangementError ? (
                    <p className="mt-2 text-sm text-red-700" role="alert">
                        Select Remote, Hybrid, or On-site.
                    </p>
                ) : null}
                {needsCity ? (
                    <div className="mt-4">
                        <label htmlFor="scan-city" className="block text-sm font-medium text-navy-900 mb-1.5">
                            City *
                        </label>
                        <input
                            type="text"
                            id="scan-city"
                            name="city"
                            required={needsCity}
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="City or metro"
                            className={inputClasses}
                            disabled={status === "submitting" || status === "success"}
                        />
                    </div>
                ) : null}
            </fieldset>

            <fieldset>
                <legend className="block text-sm font-medium text-navy-900 mb-1.5">
                    Job description or more details{" "}
                    <span className="font-normal text-grey-500">(optional)</span>
                </legend>
                <p className="text-sm text-grey-600 mb-3">
                    Paste a link to the posting, paste the job description, or add more details about the role.
                </p>
                <label htmlFor="scan-jd" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Link to the posting
                </label>
                <input
                    type="url"
                    id="scan-jd"
                    name="job_description_url"
                    value={jobDescriptionUrl}
                    onChange={(e) => setJobDescriptionUrl(e.target.value)}
                    placeholder="https://..."
                    className={inputClasses}
                    disabled={status === "submitting" || status === "success"}
                />
                <label htmlFor="scan-jd-details" className="mt-4 block text-sm font-medium text-navy-900 mb-1.5">
                    Paste the description or add details
                </label>
                <textarea
                    id="scan-jd-details"
                    name="job_description_details"
                    rows={4}
                    maxLength={JOB_DETAILS_MAX_LENGTH}
                    value={jobDescriptionDetails}
                    onChange={(e) => setJobDescriptionDetails(e.target.value)}
                    placeholder="Paste the job description or write a few notes about the role, team, or must-haves."
                    className={`${inputClasses} min-h-[6rem] resize-y`}
                    disabled={status === "submitting" || status === "success"}
                />
            </fieldset>

            <fieldset>
                <legend className="block text-sm font-medium text-navy-900 mb-3">Where should we send it?</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label htmlFor="scan-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                            Name *
                        </label>
                        <input
                            type="text"
                            id="scan-name"
                            name="name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className={inputClasses}
                            disabled={status === "submitting" || status === "success"}
                        />
                    </div>
                    <div>
                        <label htmlFor="scan-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                            Work Email *
                        </label>
                        <input
                            type="email"
                            id="scan-email"
                            name="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className={inputClasses}
                            disabled={status === "submitting" || status === "success"}
                        />
                    </div>
                </div>
            </fieldset>

            <div className="pt-1">
                {status === "success" ? (
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-4 flex items-center gap-3 font-semibold text-sm">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        Thanks! Your market scan request is on its way. We&apos;ll send your scan within 48 to 72 hours.
                    </div>
                ) : status === "error" ? (
                    <div className="rounded-2xl bg-red-50 border border-red-200 text-red-800 px-4 py-4 flex items-center gap-3 font-semibold text-sm">
                        <XCircle className="h-5 w-5 text-red-600" />
                        Something went wrong sending your request. Please email us directly at chris@thekasgroup.com.
                    </div>
                ) : (
                    <>
                        <button
                            type="submit"
                            disabled={status === "submitting"}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap px-5 py-4 sm:px-8 bg-blue-accent text-white text-sm sm:text-base font-bold rounded-full hover:bg-blue-hover hover:scale-[1.02] transition-all shadow-lg shadow-blue-accent/20 disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                        >
                            {status === "submitting" ? (
                                "Sending…"
                            ) : (
                                <>
                                    Request my free market scan
                                    <Send className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                                </>
                            )}
                        </button>
                        <p className="mt-3 text-sm text-grey-600">
                            We&apos;ll send your scan within 48 to 72 hours. No obligation.
                        </p>
                    </>
                )}
            </div>
        </form>
    );
}
