import argparse
import json
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed
from statistics import mean, median


def fetch_url(url: str, timeout: float = 5.0):
    start = time.perf_counter()
    status = 0
    error = None
    try:
        req = urllib.request.Request(url, headers={"Accept": "application/json"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            status = resp.getcode()
            resp.read()
    except urllib.error.HTTPError as e:
        status = e.code
    except Exception as e:
        error = str(e)
    elapsed_ms = (time.perf_counter() - start) * 1000.0
    return status, elapsed_ms, error


def get_metrics(base_url: str):
    metrics_url = base_url.rstrip("/") + "/api/metrics"
    status, elapsed_ms, error = fetch_url(metrics_url, timeout=5.0)
    body = None
    if error is None and status == 200:
        try:
            req = urllib.request.Request(metrics_url, headers={"Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=5.0) as resp:
                body = resp.read().decode("utf-8", errors="replace")
        except Exception as e:
            error = str(e)
    return {"status": status, "latency_ms": round(elapsed_ms, 2), "error": error, "body": body}


def run_step(base_url: str, target_rps: int, duration_sec: int, workers: int = 20):
    # Capped strictly at 50 requests/second per assignment requirement
    effective_rps = max(1, min(target_rps, 50))
    interval = 1.0 / effective_rps
    endpoints = [
        base_url.rstrip("/"),
        base_url.rstrip("/") + "/api/metrics",
        base_url.rstrip("/") + "/partner/v1/orders?page=1",
    ]

    results = []
    start_time = time.perf_counter()
    end_time = start_time + duration_sec
    seq = 0

    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = []
        while time.perf_counter() < end_time:
            target_tick = start_time + seq * interval
            now = time.perf_counter()
            if target_tick > now:
                time.sleep(target_tick - now)
            url = endpoints[seq % len(endpoints)]
            futures.append(pool.submit(fetch_url, url))
            seq += 1

        for fut in as_completed(futures):
            results.append(fut.result())

    actual_elapsed = max(0.001, time.perf_counter() - start_time)
    latencies = [r[1] for r in results]
    errors = [r[2] for r in results if r[2] is not None]
    statuses = {}
    for st, _, _ in results:
        statuses[str(st)] = statuses.get(str(st), 0) + 1

    sorted_lat = sorted(latencies)
    p95_idx = int(0.95 * (len(sorted_lat) - 1)) if sorted_lat else 0

    return {
        "target_rps": effective_rps,
        "duration_sec": duration_sec,
        "actual_elapsed_sec": round(actual_elapsed, 2),
        "total_requests": len(results),
        "actual_rps": round(len(results) / actual_elapsed, 2),
        "status_counts": statuses,
        "error_count": len(errors),
        "sample_errors": errors[:5],
        "avg_latency_ms": round(mean(latencies), 2) if latencies else 0,
        "median_latency_ms": round(median(latencies), 2) if latencies else 0,
        "p95_latency_ms": round(sorted_lat[p95_idx], 2) if sorted_lat else 0,
        "max_latency_ms": round(max(latencies), 2) if latencies else 0,
    }


def main():
    parser = argparse.ArgumentParser(description="WholeCart Load Test (capped <= 50 RPS)")
    parser.add_argument("--base-url", default="http://13.200.185.1/c/kingshuk-0d6041")
    parser.add_argument("--duration", type=int, default=20, help="Seconds per step")
    parser.add_argument("--steps", type=str, default="10,25,40", help="Comma-separated RPS steps (max 50)")
    args = parser.parse_args()

    raw_steps = [int(x.strip()) for x in args.steps.split(",") if x.strip()]
    steps = [min(50, max(1, s)) for s in raw_steps]

    report = {
        "base_url": args.base_url,
        "max_rps_cap": 50,
        "metrics_before": get_metrics(args.base_url),
        "step_results": [],
        "metrics_after": None,
    }

    for rps in steps:
        print(f"Running step at {rps} RPS for {args.duration}s...")
        step_res = run_step(args.base_url, rps, args.duration)
        report["step_results"].append(step_res)
        print(json.dumps(step_res))

    report["metrics_after"] = get_metrics(args.base_url)

    with open("load_test_results.json", "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    print("Saved load_test_results.json")


if __name__ == "__main__":
    main()