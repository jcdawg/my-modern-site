/**
 * URL presets for /contact. Links such as /contact?topic=ai#contact-form
 * preselect the form. Only values on the allowlists below are honoured;
 * anything else is ignored and the form keeps its normal defaults.
 */

export type ContactTopic = "Hiring" | "Hiring AI/Technical" | "Fractional" | "Candidate" | "Other";
export type ContactProgram = "seat" | "milestone" | "directed";
export type ContactPractice = "ai" | "sales";

export type ContactPreset = {
    topic?: ContactTopic;
    program?: ContactProgram;
    practice?: ContactPractice;
};

/** Option values used by the topic dropdown in ContactForm. */
export const CONTACT_TOPICS: { value: ContactTopic; label: string }[] = [
    { value: "Hiring", label: "Hiring sales talent" },
    { value: "Hiring AI/Technical", label: "Hiring AI / data / technical talent" },
    { value: "Fractional", label: "Fractional sales recruiting" },
    { value: "Candidate", label: "I'm a candidate" },
    { value: "Other", label: "Something else" },
];

/** Names match the programs page. */
export const PROGRAM_LABELS: Record<ContactProgram, string> = {
    seat: "Kas Seat",
    milestone: "Kas Milestone Search",
    directed: "Kas Directed Pursuit",
};

const TOPIC_PARAMS = new Map<string, ContactTopic>([
    ["sales", "Hiring"],
    ["ai", "Hiring AI/Technical"],
    ["technical", "Hiring AI/Technical"],
    ["data", "Hiring AI/Technical"],
    ["fractional", "Fractional"],
    ["candidate", "Candidate"],
    ["other", "Other"],
]);
const PROGRAM_PARAMS = new Map<string, ContactProgram>([
    ["seat", "seat"],
    ["milestone", "milestone"],
    ["directed", "directed"],
]);
const PRACTICE_PARAMS = new Map<string, ContactPractice>([
    ["ai", "ai"],
    ["sales", "sales"],
]);

function clean(value: string | null): string {
    return (value ?? "").trim().toLowerCase().slice(0, 32);
}

/**
 * Reads topic, program and practice from a query string (with or without the
 * leading "?"). Unknown values are dropped. Precedence for the dropdown:
 * topic, then practice, then program (Seat is the monthly fractional offer).
 */
export function parseContactPreset(search: string): ContactPreset {
    const params = new URLSearchParams(search);
    const topicParam = TOPIC_PARAMS.get(clean(params.get("topic")));
    const program = PROGRAM_PARAMS.get(clean(params.get("program")));
    const practice = PRACTICE_PARAMS.get(clean(params.get("practice")));

    let topic: ContactTopic | undefined = topicParam;
    if (!topic && practice === "ai") topic = "Hiring AI/Technical";
    if (!topic && practice === "sales") topic = program === "seat" ? "Fractional" : "Hiring";
    if (!topic && program === "seat") topic = "Fractional";

    const preset: ContactPreset = {};
    if (topic) preset.topic = topic;
    if (program) preset.program = program;
    if (practice) preset.practice = practice;
    return preset;
}
