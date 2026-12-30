import math
import random
from dataclasses import dataclass

@dataclass
class LinkMetrics:
    pass_count: int
    coverage_fraction: float
    p50_ms: float
    p95_ms: float
    p99_ms: float

def simulate_leo_link(minutes=1440, pass_period_min=95, visible_min=11, base_rtt_ms=42.0, seed=42):
    rng = random.Random(seed)
    samples, visible = [], 0
    for t in range(minutes):
        if (t % pass_period_min) < visible_min:
            visible += 1
            elev = math.sin(math.pi * ((t % pass_period_min) / max(1, visible_min)))
            samples.append(max(20.0, base_rtt_ms + rng.gauss(6.0 * (1.0 - elev), 2.5)))
        else:
            samples.append(base_rtt_ms * 3.5 + rng.expovariate(1 / 25.0))
    samples.sort()
    n = len(samples)
    def pct(p):
        return round(samples[min(n - 1, int(p * n))], 2)
    return LinkMetrics(math.ceil(minutes / pass_period_min), round(visible / minutes, 4), pct(0.50), pct(0.95), pct(0.99))

if __name__ == "__main__":
    print(simulate_leo_link())
