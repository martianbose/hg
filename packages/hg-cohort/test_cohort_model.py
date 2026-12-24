import unittest
from cohort_model import CohortParams, stress_test_defaults

class TestCohortStressDefaults(unittest.TestCase):
    def test_monotonic_writeoffs(self):
        rows = stress_test_defaults(CohortParams(), (0.04, 0.10, 0.20))
        self.assertLess(rows[0]["write_offs"], rows[1]["write_offs"])
        self.assertLess(rows[1]["write_offs"], rows[2]["write_offs"])
        self.assertGreater(rows[0]["net"], rows[2]["net"])

if __name__ == "__main__":
    unittest.main()
