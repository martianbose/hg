import fs from "node:fs";
import assert from "node:assert/strict";
import { scoreCuqRecords } from "./cuq_scorer.mjs";
import { evaluatePilotReadiness } from "./cuq_pilot_gate.mjs";

const fx = JSON.parse(fs.readFileSync("./evaluation/fixtures/cuq_synthetic_fixture.json", "utf8"));
assert.throws(() => scoreCuqRecords(fx));

const tmpl = JSON.parse(fs.readFileSync("./evaluation/cuq_p01_p30_template.json", "utf8"));
const readiness = evaluatePilotReadiness(tmpl, null);
assert.equal(readiness.templateValid, true);
assert.equal(readiness.consentedCount, 0);
assert.equal(readiness.readyForEmpiricalClaim, false);

const mixed = scoreCuqRecords({
  data_origin: "CONSENTED_PILOT",
  records: [
    { participant_code: "P01", consent_confirmed: true, positive_ratings: [5,5,5,5,5,5,5,5], negative_ratings: [1,1,1,1,1,1,1,1] },
    { participant_code: "P02", consent_confirmed: false, positive_ratings: [5,5,5,5,5,5,5,5], negative_ratings: [1,1,1,1,1,1,1,1] },
  ],
});
assert.equal(mixed.validCount, 1);
assert.equal(mixed.excludedCount, 1);
assert.equal(mixed.meanScore, 100);
console.log("CUQ scorer & P01-P30 gate tests passed.");
