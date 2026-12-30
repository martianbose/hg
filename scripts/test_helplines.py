import json
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class TestHelplinesConfig(unittest.TestCase):
    def test_regions_and_freshness(self):
        cfg = json.loads((ROOT / "config/helplines.json").read_text(encoding="utf-8"))
        max_age = int(cfg.get("max_age_days", 180))
        today = date.today()
        required = ("MY", "IN", "CA", "JP", "DEFAULT")
        for code in required:
            self.assertIn(code, cfg["regions"])
            entry = cfg["regions"][code]
            self.assertTrue(entry.get("emergency"))
            self.assertTrue(entry.get("crisis_line"))
            age = (today - date.fromisoformat(entry["last_verified"])).days
            self.assertLessEqual(age, max_age)

if __name__ == "__main__":
    unittest.main()
