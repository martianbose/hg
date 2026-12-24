# Hg System Architecture

```mermaid
flowchart LR
  subgraph Client["Eunoia Client & Safety"]
    APP["apps/eunoia-web/app.js<br/>Routing & Safety Guards"]
    CALM["apps/eunoia-web/calm_mode.mjs<br/>Quiet Hours"]
    HELP["config/helplines.json<br/>MY / IN / CA / JP / DEFAULT"]
  end

  subgraph Econ["Commercial & Cohort Layer"]
    BUY["packages/hg-plans/buyout.mjs<br/>12m Buyout Math"]
    COH["packages/hg-cohort/cohort_model.py<br/>Cohort P&L, Stress & CapEx"]
  end

  subgraph Relay["LEO Relay & DTN Layer"]
    PASS["packages/sat-sim/pass_latency.py<br/>Pass & RTT Percentiles"]
    DTN["packages/sat-sim/relay_continuity.py<br/>ISL Mesh & Store-and-Forward"]
    REG["docs/regulatory-gate.md<br/>Spectrum & Pre-Orbital Gates"]
  end

  subgraph Eval["Telemetry, CUQ & CI Proof"]
    TEL["packages/eunoia-telemetry/metrics.mjs"]
    CUQ["evaluation/cuq_scorer.mjs<br/>& cuq_pilot_gate.mjs"]
    CI[".github/workflows/ci.yml<br/>hg-ci + hg-ci-proof"]
    PROOF["docs/ci-proof-template.md"]
  end

  APP --> HELP
  APP --> CALM
  APP --> TEL
  BUY --> COH
  COH --> REG
  APP -. "Urgent / Offline Queue" .-> DTN
  PASS --> DTN
  DTN --> REG
  TEL --> CUQ
  CI --> APP
  CI --> BUY
  CI --> COH
  CI --> PASS
  CI --> DTN
  CI --> CUQ
  CI --> PROOF
```

## Data & Control Notes
- **Safety First:** Urgent prompts bypass normal routing and preserve priority ordering in the DTN store-and-forward buffer during link gaps.
- **Financial Realism:** 12-month buyout payoffs feed cohort default stress tests (`4%`, `10%`, `20%`) and relay CapEx comparisons (`hosted_payload_lease_12m`, `rideshare_cubesat_demo_12m`, `owned_leo_mesh_slice_12m`).
- **Epistemic Gates:** Synthetic CUQ fixtures are rejected by default, `P01-P30` remains gated until consented pilot records exist, and orbital links never claim zero disruption.
