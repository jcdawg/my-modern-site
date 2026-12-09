#!/usr/bin/env node
/**
 * Unit tests for /contact URL presets.
 * Run: node --experimental-strip-types scripts/test-contact-presets.mjs
 */
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const lib = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "lib", "contact-presets.ts");
const { parseContactPreset, CONTACT_TOPICS } = await import(pathToFileURL(lib).href);

const optionValues = CONTACT_TOPICS.map((t) => t.value);
const cases = [
    ["", {}],
    ["?topic=ai", { topic: "Hiring AI/Technical" }],
    ["topic=AI", { topic: "Hiring AI/Technical" }],
    ["?topic=technical", { topic: "Hiring AI/Technical" }],
    ["?topic=fractional", { topic: "Fractional" }],
    ["?topic=sales", { topic: "Hiring" }],
    ["?program=seat", { topic: "Fractional", program: "seat" }],
    ["?program=milestone", { program: "milestone" }],
    ["?program=directed", { program: "directed" }],
    ["?program=seat&practice=ai", { topic: "Hiring AI/Technical", program: "seat", practice: "ai" }],
    ["?program=milestone&practice=ai", { topic: "Hiring AI/Technical", program: "milestone", practice: "ai" }],
    ["?program=seat&practice=sales", { topic: "Fractional", program: "seat", practice: "sales" }],
    ["?program=milestone&practice=sales", { topic: "Hiring", program: "milestone", practice: "sales" }],
    // explicit topic beats practice and program
    ["?topic=sales&practice=ai&program=seat", { topic: "Hiring", program: "seat", practice: "ai" }],
    // unknown, hostile or oversized values are ignored
    ["?topic=<script>alert(1)</script>&program=gold&practice=x", {}],
    ["?topic=__proto__&program=constructor&practice=toString", {}],
    ["?topic=Hiring%20AI/Technical", {}],
    ["?topic=" + "a".repeat(500), {}],
];
for (const [search, expected] of cases) {
    assert.deepEqual(parseContactPreset(search), expected, search);
}
for (const [search] of cases) {
    const t = parseContactPreset(search).topic;
    assert.ok(t === undefined || optionValues.includes(t), "topic must be a real dropdown option: " + search);
}
console.log("contact-presets: " + cases.length + " cases passed");
