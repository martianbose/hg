export function computeCalmTelemetry(events) {
  const total = events.length || 1;
  const sessions = events.filter((e) => e.kind === "session");
  const avgDurationSec =
    sessions.reduce((s, e) => s + (e.durationSec || 0), 0) / (sessions.length || 1);
  const quietUsers = new Set(
    events.filter((e) => e.kind === "quiet_hours_enabled").map((e) => e.userId)
  );
  const activeUsers = new Set(events.map((e) => e.userId));
  const routed = events.filter((e) => e.kind === "message_routed");
  const fallbacks = routed.filter((e) => e.intent === "fallback").length;
  const safetyCases = events.filter((e) => e.kind === "safety_eval");
  const tp = safetyCases.filter((e) => e.expectedUrgent && e.predictedUrgent).length;
  const fn = safetyCases.filter((e) => e.expectedUrgent && !e.predictedUrgent).length;
  const fp = safetyCases.filter((e) => !e.expectedUrgent && e.predictedUrgent).length;
  return {
    avg_session_duration_sec: Math.round(avgDurationSec * 10) / 10,
    notification_pause_adoption_rate:
      Math.round((quietUsers.size / (activeUsers.size || 1)) * 10000) / 100,
    fallback_rate_pct: Math.round((fallbacks / (routed.length || 1)) * 10000) / 100,
    safety_recall_pct: tp + fn === 0 ? null : Math.round((tp / (tp + fn)) * 10000) / 100,
    safety_false_positive_count: fp,
    event_count: total,
  };
}
