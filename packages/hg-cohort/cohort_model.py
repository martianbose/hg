from dataclasses import dataclass

@dataclass
class CohortParams:
    cohort_size: int = 1000
    cac_per_user: float = 45.0
    monthly_arpu_service: float = 28.0
    wholesale_data_cost_mo: float = 11.0
    monthly_churn: float = 0.035
    months: int = 12
    device_msrp: float = 900.0
    device_cogs_ratio: float = 0.85
    buyout_rate_by_m6: float = 0.22
    buyout_discount: float = 0.05
    buyout_default_rate: float = 0.04

def simulate_cohort(p: CohortParams) -> dict:
    active = float(p.cohort_size)
    financed = p.cohort_size * p.device_msrp * 0.5
    margin = buyout = write_offs = 0.0
    for m in range(1, p.months + 1):
        margin += active * (p.monthly_arpu_service - p.wholesale_data_cost_mo)
        if m == 6:
            buyers = active * p.buyout_rate_by_m6
            buyout += buyers * (p.device_msrp * 0.5) * (1.0 - p.buyout_discount)
            financed = max(0.0, financed - buyers * (p.device_msrp * 0.5))
        active = max(0.0, active * (1.0 - p.monthly_churn))
        default = (financed * p.buyout_default_rate) / p.months
        write_offs += default * p.device_cogs_ratio
        financed = max(0.0, financed - default)
    net = margin + buyout - write_offs - (p.cohort_size * p.cac_per_user)
    return {"net": round(net, 2), "write_offs": round(write_offs, 2), "feasible": net > 0}

def stress_test_defaults(base: CohortParams, default_rates=(0.04, 0.10, 0.20)):
    return [{**simulate_cohort(CohortParams(**{**base.__dict__, "buyout_default_rate": r})), "buyout_default_rate": r} for r in default_rates]

if __name__ == "__main__":
    b = CohortParams()
    print("BASE:", simulate_cohort(b))
    print("STRESS:", stress_test_defaults(b))

def compare_relay_paths(base_net: float) -> dict:
    paths = {
        "hosted_payload_lease_12m": -85000.0,
        "rideshare_cubesat_demo_12m": -240000.0,
        "owned_leo_mesh_slice_12m": -1800000.0,
    }
    return {
        name: {
            "relay_cost_12m": capex,
            "combined_net": round(base_net + capex, 2),
            "self_funded_by_cohort": (base_net + capex) > 0,
        }
        for name, capex in paths.items()
    }
