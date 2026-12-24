import unittest
from cohort_model import CohortParams, simulate_cohort, stress_test_defaults, compare_relay_paths

class TestCohortStressDefaults(unittest.TestCase):
    def test_monotonic_writeoffs(self):
        rows = stress_test_defaults(CohortParams(), (0.04, 0.10, 0.20))
        self.assertLess(rows[0]["write_offs"], rows[1]["write_offs"])
        self.assertLess(rows[1]["write_offs"], rows[2]["write_offs"])
        self.assertGreater(rows[0]["net"], rows[2]["net"])

    def test_relay_capex_vs_cohort_cash_flow(self):
        base_net = simulate_cohort(CohortParams())["net"]
        paths = compare_relay_paths(base_net)
        self.assertTrue(paths["hosted_payload_lease_12m"]["self_funded_by_cohort"])
        self.assertFalse(paths["owned_leo_mesh_slice_12m"]["self_funded_by_cohort"])

if __name__ == "__main__":
    unittest.main()
