import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";

const root = process.env.PLACEHOLDER_SUBJECT
  ? pathToFileURL(`${process.env.PLACEHOLDER_SUBJECT}/`)
  : new URL("../", import.meta.url);
const node = await import(new URL("src/invariants.js", root));
await import(new URL("docs/core.js", root));
const browser = globalThis.RewriteRoomCore;

const cases = [
  "On 2026-08-28, 1 draft was checked.",
  "On 2026-08-28, 0 drafts were checked.",
  "Il 28 agosto 2026 sono state controllate 0 bozze e 1 citazione.",
  "Keep [PV-02] literal. A 3 draft.",
  "Keep [PV-01], [PV-02] and [PV-100] literal. 0 drafts and 1 review.",
  "Read https://example.com/a?x=1. 0 drafts cost €10.",
];

for (const source of cases) {
  test(`Node and browser preserve the complete placeholder round trip: ${source}`, () => {
    const values = node.extractInvariants(source);
    const masked = node.maskProtectedValues(source, values);
    assert.equal(node.restoreProtectedPlaceholders(masked, values), source);
    const browserValues = browser.extractProtectedValues(source, "");
    const prompt = browser.buildPrecisionRewritePrompt(source, browserValues, "en");
    const match = prompt.match(/<<<BEGIN SOURCE MATERIAL>>>\n([\s\S]*?)\n<<<END SOURCE MATERIAL>>>/u);
    assert.ok(match, "the actual browser prompt includes its masked source");
    assert.equal(browser.restoreProtectedPlaceholders(match[1], browserValues), source);
  });
}

test("literal metacharacters and replacement-looking text survive both runtimes", () => {
  const source = "Keep a+b [x] $& C:\\tmp (value) exact; 0 reviews.";
  const extras = ["a+b", "[x]", "$&", "C:\\tmp", "(value)"];
  const values = node.extractInvariants(source, extras);
  assert.equal(node.restoreProtectedPlaceholders(node.maskProtectedValues(source, values), values), source);
  const protectedValues = browser.extractProtectedValues(source, extras.join("\n"));
  const prompt = browser.buildPrecisionRewritePrompt(source, protectedValues, "en");
  const masked = prompt.match(/<<<BEGIN SOURCE MATERIAL>>>\n([\s\S]*?)\n<<<END SOURCE MATERIAL>>>/u)[1];
  assert.equal(browser.restoreProtectedPlaceholders(masked, protectedValues), source);
});

test("restoration leaves unknown identifiers intact and never rescans restored values", () => {
  const values = [{ type: "manual", value: "[PV-02]" }, { type: "manual", value: "42" }];
  for (const restore of [node.restoreProtectedPlaceholders, browser.restoreProtectedPlaceholders]) {
    assert.equal(restore("[PV-01] [PV-03] [PV-999]", values), "[PV-02] 42 [PV-999]");
  }
});

test("a candidate that drops a protected value remains rejected", () => {
  const source = "On 2026-08-28, 1 draft was checked.";
  const values = node.extractInvariants(source);
  assert.ok(node.missingInvariants("1 draft was checked.", values).some((item) => item.value === "2026-08-28"));
  assert.ok(browser.missingProtectedValues("1 draft was checked.", browser.extractProtectedValues(source, "")).length > 0);
});

for (const quote of ['"Use [PV-01] exactly"', '“Use [PV-02] exactly”']) {
  test(`quotes containing reserved-looking markers remain protected as a whole: ${quote}`, () => {
    const source = `Keep ${quote} on 2026-08-28 with 1 review.`;
    const values = node.extractInvariants(source);
    const browserValues = browser.extractProtectedValues(source, "");
    for (const items of [values, browserValues]) {
      assert.ok(items.some((item) => item.type === "quote" && item.value === quote));
    }
    const drift = source.replace("exactly", "loosely");
    assert.ok(node.missingInvariants(drift, values).some((item) => item.value === quote));
    assert.ok(browser.missingProtectedValues(drift, browserValues).some((item) => item.value === quote));
    assert.equal(node.restoreProtectedPlaceholders(node.maskProtectedValues(source, values), values), source);
  });
}

test("existing marker literals cannot be decoded again on a manual or restored draft", () => {
  const source = 'Keep "Use [PV-01] exactly" and [PV-02] on 2026-08-28 with 1 review.';
  const values = node.extractInvariants(source);
  assert.equal(node.restoreProtectedPlaceholders(source, values), source);
  const restored = node.restoreProtectedPlaceholders(node.maskProtectedValues(source, values), values);
  assert.equal(node.restoreProtectedPlaceholders(restored, values), source);
  const browserValues = browser.extractProtectedValues(source, "");
  assert.equal(browser.restoreProtectedPlaceholders(source, browserValues), source);
  const changedQuote = source.replace("exactly", "loosely");
  assert.ok(node.missingInvariants(node.restoreProtectedPlaceholders(changedQuote, values), values).some((item) => item.type === "quote"));
  assert.ok(browser.missingProtectedValues(browser.restoreProtectedPlaceholders(changedQuote, browserValues), browserValues).some((item) => item.type === "quote"));
});
