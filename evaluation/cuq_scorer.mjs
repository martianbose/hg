export function scoreCuqRecords(payload, { includeSynthetic = false } = {}) {
  const isSynthetic = payload?.data_origin === "SYNTHETIC_FIXTURE_DO_NOT_REPORT";
  if (isSynthetic && !includeSynthetic) {
    throw new Error("Refusing to score synthetic CUQ fixture without includeSynthetic=true");
  }
  const validScores = [];
  let excluded = 0;
  for (const rec of payload?.records || []) {
    const pos = rec.positive_ratings;
    const neg = rec.negative_ratings;
    const ok =
      rec.consent_confirmed === true &&
      Array.isArray(pos) &&
      Array.isArray(neg) &&
      pos.length === 8 &&
      neg.length === 8 &&
      pos.every((v) => Number.isInteger(v) && v >= 1 && v <= 5) &&
      neg.every((v) => Number.isInteger(v) && v >= 1 && v <= 5);
    if (!ok) {
      excluded += 1;
      continue;
    }
    const score = (((pos.reduce((a, b) => a + b, 0) - 8) + (40 - neg.reduce((a, b) => a + b, 0))) / 64) * 100;
    validScores.push(Math.round(score * 100) / 100);
  }
  const mean =
    validScores.length === 0
      ? null
      : Math.round((validScores.reduce((a, b) => a + b, 0) / validScores.length) * 100) / 100;
  return {
    dataOrigin: payload?.data_origin || "UNKNOWN",
    validCount: validScores.length,
    excludedCount: excluded,
    meanScore: mean,
    scores: validScores,
  };
}
