import unittest
from relay_continuity import RelayConfig, estimate_continuity, buffer_urgent_messages

class TestRelayContinuity(unittest.TestCase):
    def test_mesh_improves_availability_and_no_zero_disruption_claim(self):
        sparse = estimate_continuity(RelayConfig(1, 1, False, 1))
        mesh = estimate_continuity(RelayConfig(3, 6, True, 4))
        self.assertLess(mesh["expected_downtime_min_per_day"], sparse["expected_downtime_min_per_day"])
        self.assertFalse(mesh["zero_disruption_guaranteed"])

    def test_dtn_buffers_urgent_safety_first(self):
        out = buffer_urgent_messages([{"id": "n1", "urgent": False}, {"id": "u1", "urgent": True}], link_up=False)
        self.assertEqual(out["urgent_preserved"], 1)
        self.assertEqual(out["buffered_dtn"][0]["id"], "u1")

if __name__ == "__main__":
    unittest.main()
