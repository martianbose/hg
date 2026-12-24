export function evaluatePilotReadiness(templatePayload, recordsPayload = null) {
  const participants = templatePayload?.participants || [];
  const expectedCodes = Array.from({ length: 30 }, (_, i) => `P${String(i + 1).padStart(2, "0")}`);
  const actualCodes = participants.map((p) => p.code);
  const templateValid =
    participants.length === 30 &&
    expectedCodes.every((code, idx) => actualCodes[idx] === code);

  const records = recordsPayload?.records || [];
  const isValidRatings = (arr) =>
    Array.isArray(arr) && arr.length === 8 && arr.every((v) => Number.isInteger(v) && v >= 1 && v <= 5);

  const consentedComplete = records.filter(
    (r) =>
      r.consent_confirmed === true &&
      isValidRatings(r.positive_ratings) &&
      isValidRatings(r.negative_ratings)
  );

  return {
    templateValid,
    consentedCount: consentedComplete.length,
    targetSampleSize: 30,
    readyForEmpiricalClaim: templateValid && consentedComplete.length === 30,
    status:
      templateValid && consentedComplete.length === 30
        ? "EMPIRICAL_READY"
        : "TEMPLATE_ONLY_PENDING_CONSENTED_P01_P30",
  };
}
