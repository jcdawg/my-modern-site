#!/usr/bin/env node
/**
 * Unit tests for market-scan track parsing and Formspree payload shaping.
 * Run: node --experimental-strip-types scripts/test-market-scan.mjs
 */
import assert from "node:assert/strict";
import { accessSync, constants } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const lib = join(root, "src", "lib", "market-scan.ts");
const {
    parseMarketScanTrack,
    buildMarketScanPayload,
    hasRoleSelection,
    resolveRoleTitle,
    RECRUIT_ROLES,
    SALES_ROLE_GROUPS,
    AI_ROLE_GROUPS,
    AI_ORIGINAL_ROLE_COVERAGE,
    SCAN_COVERS,
    TRACK_COPY,
    MARKET_SCAN_PAGE_META,
    JOB_DETAILS_MAX_LENGTH,
    SAMPLE_REPORTS,
    SAMPLE_REPORT_DISCLAIMER,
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
    jobDescriptionDetails: "",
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
assert.ok(!("job_description_details" in remotePayload));
assert.match(remotePayload._subject, /Free market scan/);

const hybridPayload = buildMarketScanPayload({
    track: "ai",
    selectedRole: "",
    customRole: "Staff LLM Engineer",
    workArrangement: "Hybrid",
    city: "Austin",
    jobDescriptionUrl: "https://example.com/jobs/1",
    jobDescriptionDetails: "Looking for someone who has shipped LLM features in production.",
    name: "Alex",
    email: "alex@example.com",
});
assert.equal(hybridPayload.topic, "Hiring AI/Technical");
assert.equal(hybridPayload.track, "AI & Data");
assert.equal(hybridPayload.role, "Staff LLM Engineer");
assert.equal(hybridPayload.role_custom, "Staff LLM Engineer");
assert.equal(hybridPayload.city, "Austin");
assert.equal(hybridPayload.job_description_url, "https://example.com/jobs/1");
assert.equal(
    hybridPayload.job_description_details,
    "Looking for someone who has shipped LLM features in production."
);
assert.match(hybridPayload.message, /Staff LLM Engineer/);
assert.match(hybridPayload.message, /Austin/);
assert.match(hybridPayload.message, /shipped LLM features/);

const longDetails = "x".repeat(JOB_DETAILS_MAX_LENGTH + 500);
const capped = buildMarketScanPayload({
    track: "sales",
    selectedRole: "Account Executive",
    customRole: "",
    workArrangement: "Remote",
    city: "",
    jobDescriptionUrl: "",
    jobDescriptionDetails: longDetails,
    name: "Cap Test",
    email: "cap@example.com",
});
assert.equal(capped.job_description_details.length, JOB_DETAILS_MAX_LENGTH);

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

const aiTitles = AI_ROLE_GROUPS.flatMap((g) => g.titles);
const salesTitles = SALES_ROLE_GROUPS.flatMap((g) => g.titles);

// Dropdown options must be unique singular titles (no plural near-duplicates).
assert.equal(new Set(aiTitles).size, aiTitles.length, "AI dropdown titles must be unique");
for (const title of aiTitles) {
    assert.ok(!/Engineers$|Architects$|Scientists$|Managers$/.test(title), "plural title in AI dropdown: " + title);
    assert.ok(!title.includes(" and "), "compound list label in AI dropdown: " + title);
}
for (const { original, coveredBy } of AI_ORIGINAL_ROLE_COVERAGE) {
    assert.ok(currentAiRoles.includes(original), "coverage maps a known original role: " + original);
    for (const title of coveredBy) {
        assert.ok(aiTitles.includes(title), original + " must be covered by dropdown title: " + title);
    }
}
assert.ok(aiTitles.includes("Head of Data"));
assert.ok(aiTitles.includes("Data Science Manager"));

assert.ok(salesTitles.includes("Sales Development Representative (SDR)"));
assert.ok(salesTitles.includes("Business Development Representative (BDR)"));
assert.ok(salesTitles.includes("SMB Account Executive"));
assert.ok(salesTitles.includes("Director of Sales Engineering"));
assert.ok(salesTitles.includes("Director of Customer Success"));
assert.ok(!salesTitles.includes("Partner Manager"));
assert.ok(!salesTitles.includes("RevOps Lead"));
assert.equal(new Set(salesTitles).size, salesTitles.length, "Sales dropdown titles must be unique");

assert.match(TRACK_COPY.sales.headline, /sales market scan/i);
assert.match(TRACK_COPY.ai.headline, /AI & Data market scan/);
assert.ok(MARKET_SCAN_PAGE_META.title.includes("Sales"));
assert.ok(!MARKET_SCAN_PAGE_META.title.includes("AI, ML"));
assert.ok(SALES_ROLE_GROUPS.some((g) => g.category.includes("Sales Management")));
assert.ok(salesTitles.some((t) => t.includes("CRO")));
assert.ok(SCAN_COVERS.length >= 4);

assert.match(SAMPLE_REPORT_DISCLAIMER, /actual report will include more information specific to your role/i);
assert.ok(!/[—–]/.test(SAMPLE_REPORT_DISCLAIMER));
assert.equal(SAMPLE_REPORTS.sales.company, "Larkspire Software");
assert.equal(SAMPLE_REPORTS.ai.company, "Tirandel Health");
assert.equal(SAMPLE_REPORTS.sales.thumbWidth, 480);
assert.equal(SAMPLE_REPORTS.sales.pageWidth, 1600);
assert.equal(SAMPLE_REPORTS.ai.thumbHeight, 621);
assert.equal(SAMPLE_REPORTS.ai.pageHeight, 2071);
for (const track of ["sales", "ai"]) {
    const sample = SAMPLE_REPORTS[track];
    for (const src of [sample.thumbSrc, sample.page1Src, sample.page2Src, sample.pdfSrc]) {
        assert.ok(src.startsWith("/images/market-scan/"), `${track} asset path: ${src}`);
        accessSync(join(root, "public", src.slice(1)), constants.R_OK);
    }
    assert.ok(!/[—–]/.test(sample.thumbAlt + sample.page1Alt + sample.page2Alt + sample.dialogTitle));
}

console.log("market-scan: track, role, and payload cases passed");
