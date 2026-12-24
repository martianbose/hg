# hg

Monorepo vertical slice combining Eunoia (non-clinical wellness routing, quiet-hours state, and telemetry), 12-month device buyout economics, MVNO cohort stress testing, and LEO relay continuity modeling.

## Scope & Guardrails
- **License:** MIT — see [LICENSE](LICENSE). Licensing does not grant clinical, telecom, or orbital regulatory authority.
- **Non-Clinical Boundary:** Eunoia is not a medical device or clinical therapy replacement; urgent prompts route to emergency/crisis numbers and DTN buffering.
- **Pre-Orbital & Regulatory Gate:** Satellite relay models do not claim zero disruption; hosted-payload vs. rideshare CapEx and ITU/national spectrum filings are documented in [docs/regulatory-gate.md](docs/regulatory-gate.md).
- **Empirical Pilot Data Gate:** [evaluation/cuq_p01_p30_template.json](evaluation/cuq_p01_p30_template.json) remains an uncollected template until consented `P01-P30` responses are recorded; synthetic fixtures are blocked from reporting by [evaluation/cuq_scorer.mjs](evaluation/cuq_scorer.mjs).
