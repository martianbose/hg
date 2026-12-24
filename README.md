# hg

## Overview

**hg** is a practical software and simulation workspace that brings together everyday mobile connectivity, device payment math, satellite link resilience, and calm, non-clinical mental wellness tools.

Instead of treating each piece as a disconnected idea, the repository tests how they work together under real limits:
- **Eunoia (Wellness & Safety):** Routes everyday check-ins, supports quiet hours and calm mode, tracks basic usage metrics, and prioritizes urgent safety prompts with local helpline fallbacks. It is not a medical service or therapy replacement.
- **Plans & Cohort Economics:** Models 12-month device buyout math and subscriber group cash flow, including payment-default stress tests so pricing stays grounded.
- **Satellite Relay Simulation:** Estimates pass timing, latency, and mesh store-and-forward buffering so messages can wait safely during gaps—while explicitly avoiding unrealistic "zero-outage" claims.
- **Checks & Proof:** Uses automated scripts, unit tests, consent gates, and GitHub Actions (`hg-ci`) to verify changes before trusting results.

Monorepo vertical slice combining Eunoia (non-clinical wellness routing, quiet-hours state, and telemetry), 12-month device buyout economics, MVNO cohort stress testing, and LEO relay continuity modeling.

## Scope & Guardrails
- **License:** MIT — see [LICENSE](LICENSE). Licensing does not grant clinical, telecom, or orbital regulatory authority.
- **Non-Clinical Boundary:** Eunoia is not a medical device or clinical therapy replacement; urgent prompts route to emergency/crisis numbers and DTN buffering.
- **Pre-Orbital & Regulatory Gate:** Satellite relay models do not claim zero disruption; hosted-payload vs. rideshare CapEx and ITU/national spectrum filings are in [docs/regulatory-gate.md](docs/regulatory-gate.md).
- **Empirical Pilot Data Gate:** [evaluation/cuq_p01_p30_template.json](evaluation/cuq_p01_p30_template.json) stays uncollected until consented `P01-P30` responses are recorded; synthetic fixtures are rejected by [evaluation/cuq_scorer.mjs](evaluation/cuq_scorer.mjs).
