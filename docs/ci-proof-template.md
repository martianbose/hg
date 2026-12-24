# Hg CI Proof Record
- Commit SHA: b888ab7b6c4a6419ba7ac19c6641ad4b5560fdd7
- Workflow: hg-ci
- Workflow Run URL: https://github.com/martianbose/hg/actions/runs/51590985707
- Status: success
- CUQ Pilot Gate: TEMPLATE_ONLY_PENDING_CONSENTED_P01_P30 (synthetic excluded)

## Verified Local & CI Gate Summaries
- validate_repo.py: Validation passed.
- test_helplines.py: OK
- js-tests (eunoia, buyout, cuq_scorer): pass
- sat-sim tests & relay_continuity.py: MESH_ISL: {'total_sats': 18, 'isl_enabled': True, 'effective_availability': 0.984, 'expected_downtime_min_per_day': 23.02, 'buffer_s': 300, 'zero_disruption_guaranteed': False}
- cohort tests & cohort_model.py: STRESS: [{'net': 189278.03, 'write_offs': 13395.82, 'feasible': True, 'buyout_default_rate': 0.04}, {'net': 170135.68, 'write_offs': 32538.17, 'feasible': True, 'buyout_default_rate': 0.1}, {'net': 140627.0, 'write_offs': 62046.85, 'feasible': True, 'buyout_default_rate': 0.2}]
