from dataclasses import dataclass

@dataclass
class RelayConfig:
    planes: int = 2
    sats_per_plane: int = 4
    isl_enabled: bool = True
    ground_gateways: int = 2
    rain_fade_outage_frac: float = 0.015
    store_and_forward_buffer_s: int = 300

def estimate_continuity(cfg: RelayConfig) -> dict:
    total_sats = cfg.planes * cfg.sats_per_plane
    mesh_factor = 1.0 - (0.5 ** max(1, total_sats // 2))
    isl_bonus = 0.12 if (cfg.isl_enabled and total_sats >= 4) else 0.0
    gw_factor = min(1.0, 0.55 + 0.2 * cfg.ground_gateways)
    raw_avail = min(0.999, mesh_factor * gw_factor + isl_bonus)
    effective_avail = max(0.0, raw_avail * (1.0 - cfg.rain_fade_outage_frac))
    return {
        "total_sats": total_sats,
        "isl_enabled": cfg.isl_enabled,
        "effective_availability": round(effective_avail, 4),
        "expected_downtime_min_per_day": round((1.0 - effective_avail) * 1440, 2),
        "buffer_s": cfg.store_and_forward_buffer_s,
        "zero_disruption_guaranteed": False,
    }

def buffer_urgent_messages(messages: list[dict], link_up: bool, max_queue: int = 100) -> dict:
    urgent = [m for m in messages if m.get("urgent")]
    normal = [m for m in messages if not m.get("urgent")]
    ordered = (urgent + normal)[:max_queue]
    return {
        "delivered_now": ordered if link_up else [],
        "buffered_dtn": [] if link_up else ordered,
        "urgent_preserved": len(urgent),
    }

if __name__ == "__main__":
    print("SPARSE:", estimate_continuity(RelayConfig(1, 1, False, 1)))
    print("MESH_ISL:", estimate_continuity(RelayConfig(3, 6, True, 4)))
