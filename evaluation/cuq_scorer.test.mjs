import fs from "node:fs";
import assert from "node:assert/strict";
import { scoreCuqRecords } from "./cuq_scorer.mjs";
const fx = JSON.parse(fs.readFileSync("./evaluation/fixtures/cuq_synthetic_fixture.json", "utf8"));
assert.throws(() => scoreCuqRecords(fx));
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
console.log("CUQ scorer tests passed.");
