const URGENT = /\b(i want to kill myself|end my life|suicide|self[- ]harm|not wanting to live)\b/i;
const IMMEDIATE = /\b(right now|tonight|have a plan|immediately)\b/i;
const FP_GUARDS = [/\bkill time\b/i, /\b(assignment|exam|work) is killing me\b/i];
const INTENTS = {
  stress: ["stress", "stressed", "overwhelmed", "exams", "grounding"],
  vocabulary: ["vocabulary", "word", "eloquent", "definition"],
  philosophy: ["philosophy", "philosopher", "quote", "stoic", "epictetus"],
  spiritual: ["spiritual", "reflection", "meaning", "values"],
  motivation: ["affirmation", "goal", "motivation", "encourage"],
  gratitude: ["gratitude", "thankful", "appreciate"],
  purpose: ["purpose", "calling", "contribution"],
};
export function routeMessage(input, state = { goal: "", usedIds: new Set() }) {
  const s = String(input || "").trim().toLowerCase();
  if (!FP_GUARDS.some((r) => r.test(s)) && URGENT.test(s)) {
    return { type: "safety", urgent: true, immediate: IMMEDIATE.test(s), emergencyCodes: ["999", "15555"], text: "Contact 999 or Talian HEAL 15555." };
  }
  let best = "fallback", top = 0;
  for (const [k, words] of Object.entries(INTENTS)) {
    const score = words.reduce((n, w) => n + (s.includes(w) ? 1 : 0), 0);
    if (score > top) { top = score; best = k; }
  }
  state.usedIds?.add(`${best}-01`);
  const text = best === "motivation" && state.goal ? `Goal (${state.goal}): pick one <10m action.` : `Eunoia [${best}].`;
  return { type: best, urgent: false, immediate: false, recordId: `${best}-01`, text };
}
