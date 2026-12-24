# hg

Monorepo vertical slice combining:
- **Eunoia** (`apps/eunoia-web`): safety-first routing, false-positive guards, calm-mode / quiet-hours state, and 12 functional assertions.
- **Telemetry** (`packages/eunoia-telemetry`): observable session, quiet-hours, fallback, and safety-recall metrics.
- **Plans & Cohort** (`packages/hg-plans`, `packages/hg-cohort`): 12-month device buyout calculator and MVNO + buyout default stress tests.
- **LEO Link Sim** (`packages/sat-sim`): pass-window and RTT percentile simulator.
- **Governance & Gates** (`config/helplines.json`, `evaluation/`, `scripts/validate_repo.py`, `.github/workflows/ci.yml`).
