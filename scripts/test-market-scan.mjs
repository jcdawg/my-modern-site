#!/usr/bin/env node
/**
 * Unit tests for market-scan track parsing and Formspree payload shaping.
 * Run: node --experimental-strip-types scripts/test-market-scan.mjs
 */
import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const lib = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "lib", "market-scan.ts");
const {
    parseMarketScanTrack,
    buildMarketScanPayload,
    hasRoleSelection,
    resolveRoleTitle,
    RECRUIT_ROLES,
    SALES_ROLE_GROUPS,
    AI_ROLE_GROUPS,
    SCAN_COVERS,
} = await import(pathToFileURL(lib).href);

assert.equal(parseMarketScanTrack(undefined), "sales");
assert.equal(parseMarketScanTrack(""), "sales");
assert.equal(parseMarketScanTrack("sales"), "sales");
assert.equal(parseMarketScanTrack("AI"), "ai");
assert.equal(parseMarketScanTrack("data"), "ai");
assert.equal(parseMarketScanTrack("technical"), "ai");
assert.equal(parseMarketScanTrack("nope"), "sales");
assert.equal(parseMarketScanTrack("a".repeat(500)), "sales");

assert.ok(hasRoleSelection("Account Executive", ""));
assert.ok(hasRoleSelection("", "Founding GTM Engineer"));
assert.ok(!hasRoleSelection("", "  "));
assert.equal(resolveRoleTitle("Account Executive", "Custom Title"), "Custom Title");
assert.equal(resolveRoleTitle("Account Executive", "  "), "Account Executive");

const remotePayload = buildMarketScanPayload({
    track: "sales",
    selectedRole: "Account Executive",
    customRole: "",
    workArrangement: "Remote",
    city: "Atlanta",
    jobDescriptionUrl: "",
    name: "Chris Test",
    email: "chris@example.com",
});
assert.equal(remotePayload.topic, "Hiring");
assert.equal(remotePayload.track, "Sales");
assert.equal(remotePayload.request, "Free market scan");
assert.equal(remotePayload.role, "Account Executive");
assert.equal(remotePayload.work_arrangement, "Remote");
assert.equal(remotePayload.city, undefined);
assert.ok(!("city" in remotePayload));
assert.ok(!("job_description_url" in remotePayload));
assert.match(remotePayload._subject, /Free market scan/);

const hybridPayload = buildMarketScanPayload({
    track: "ai",
    selectedRole: "",
    customRole: "Staff LLM Engineer",
    workArrangement: "Hybrid",
    city: "Austin",
    jobDescriptionUrl: "https://example.com/jobs/1",
    name: "Alex",
    email: "alex@example.com",
});
assert.equal(hybridPayload.topic, "Hiring AI/Technical");
assert.equal(hybridPayload.track, "AI & Data");
assert.equal(hybridPayload.role, "Staff LLM Engineer");
assert.equal(hybridPayload.role_custom, "Staff LLM Engineer");
assert.equal(hybridPayload.city, "Austin");
assert.equal(hybridPayload.job_description_url, "https://example.com/jobs/1");
assert.match(hybridPayload.message, /Staff LLM Engineer/);
assert.match(hybridPayload.message, /Austin/);

const currentAiRoles = [
    "Head of AI / Chief Data Officer",
    "AI Architects",
    "Machine Learning Engineers and MLOps",
    "Data Scientists (NLP/LLM focus)",
    "Data Infrastructure and Data Engineers",
    "Analytics Engineers",
    "AI/ML Product Managers",
];
assert.deepEqual(RECRUIT_ROLES.ai, currentAiRoles);
for (const title of currentAiRoles) {
    assert.ok(
        AI_ROLE_GROUPS.some((g) => g.titles.includes(title)),
        "AI dropdown must keep current role: " + title
    );
}

assert.ok(SALES_ROLE_GROUPS.some((g) => g.category.includes("Sales Management")));
assert.ok(SALES_ROLE_GROUPS.flatMap((g) => g.titles).includes("CRO") || SALES_ROLE_GROUPS.flatMap((g) => g.titles).some((t) => t.includes("CRO")));
assert.ok(SCAN_COVERS.length >= 4);

console.log("market-scan: track, role, and payload cases passed");
