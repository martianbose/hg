export function createQuietHoursState({ startHour = 22, endHour = 7, enabled = false } = {}) {
  return { enabled, startHour, endHour, pauseCount: 0, activeMode: "standard" };
}

export function isInQuietHours(state, hourOfDay) {
  if (!state.enabled) return false;
  if (state.startHour === state.endHour) return true;
  if (state.startHour < state.endHour) return hourOfDay >= state.startHour && hourOfDay < state.endHour;
  return hourOfDay >= state.startHour || hourOfDay < state.endHour;
}

export function toggleQuietHours(state, enabled) {
  const next = { ...state, enabled: Boolean(enabled) };
  if (next.enabled && !state.enabled) {
    next.pauseCount += 1;
    next.activeMode = "quiet";
  } else if (!next.enabled && state.activeMode === "quiet") {
    next.activeMode = "standard";
  }
  return next;
}
