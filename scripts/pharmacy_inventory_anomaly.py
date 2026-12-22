#!/usr/bin/env python3
"""
PharmAI 藥庫高警訊藥品異常耗用與近效期自動預警腳本
(Pharmacy Inventory Anomaly & Near-Expiry Radar)

用途：
  協助藥劑部藥庫／調劑組將每日匯出之 CSV/Excel 調劑耗用報表自動化分析：
  1. 以歷史移動平均與標準差計算 Z-score，自動標記異常突增請領品項（防範帳務異常或季節性缺藥）。
  2. 自動掃描批號效期，針對剩餘 <= 90 天之品項產出先進先出（FEFO）移撥建議清單。
"""
import csv
import os
import statistics
from datetime import datetime, date


def analyze_dispensing_log(
    csv_path: str,
    z_threshold: float = 2.0,
    expiry_warn_days: int = 90,
    ref_date: date = date(2026, 12, 22),
) -> list[str]:
    with open(csv_path, mode="r", encoding="utf-8-sig") as f:
        records = list(csv.DictReader(f))

    by_drug: dict[str, list[dict[str, str]]] = {}
    for r in records:
        by_drug.setdefault(r["drug_code"], []).append(r)

    alerts: list[str] = []
    for code, rows in by_drug.items():
        if len(rows) < 3:
            continue
        baseline_qtys = [float(x["daily_qty"]) for x in rows[:-1]]
        latest = rows[-1]
        latest_qty = float(latest["daily_qty"])

        mean_q = statistics.mean(baseline_qtys)
        std_q = statistics.stdev(baseline_qtys) if len(baseline_qtys) > 1 else 1.0
        z_score = (latest_qty - mean_q) / (std_q if std_q > 0 else 1.0)

        exp_date = datetime.strptime(latest["lot_expiry"], "%Y-%m-%d").date()
        days_left = (exp_date - ref_date).days

        if z_score >= z_threshold:
            alerts.append(
                f"[耗用異常突增] {latest['drug_name']} ({code}): "
                f"最新單日耗用 {latest_qty:.0f} {latest['unit']} "
                f"(歷史均量 {mean_q:.1f}, Z={z_score:.2f}) -> 建議確認臨床開立趨勢與安全庫存水位"
            )
        if days_left <= expiry_warn_days:
            alerts.append(
                f"[近效期預警] {latest['drug_name']} ({code}) 批號 {latest['lot_no']}: "
                f"距離效期 ({latest['lot_expiry']}) 僅剩 {days_left} 天 -> 建議啟動跨藥局先進先出 (FEFO) 移撥"
            )

    return alerts


if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sample_csv = os.path.join(base_dir, "data", "sample_dispensing_log.csv")
    print("=== PharmAI 藥劑部異常耗用與近效期自動稽核報表 ===")
    for item in analyze_dispensing_log(sample_csv):
        print(" •", item)
