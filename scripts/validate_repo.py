import json
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main() -> int:
    errors = []
    cfg = json.loads((ROOT / "config/helplines.json").read_text(encoding="utf-8"))
    max_age = int(cfg.get("max_age_days", 180))
    today = date.today()
    for code, entry in cfg.get("regions", {}).items():
        age_days = (today - date.fromisoformat(entry["last_verified"])).days
        if age_days > max_age:
            errors.append(f"Region {code} stale: {age_days}d")
    tmpl = json.loads((ROOT / "evaluation/cuq_p01_p30_template.json").read_text(encoding="utf-8"))
    if len(tmpl.get("participants", [])) != 30:
        errors.append("Expected P01-P30 template")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("Validation passed.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
