# PharmAI 臨床藥事 AI 輔助與衛教工作台 (Pharmacist AI Liaison PoC)

> **線上互動展示（GitHub Pages Live Demo）**：https://ray1119ray.github.io/pharmai-clinical-assistant/

本專案為針對醫院藥劑部第一線臨床痛點所設計之**「臨床藥事 AI 概念驗證原型（Proof-of-Concept）」**，結合**確定性實證藥學規則引擎（防範大型語言模型算術與劑量幻覺）**、**分齡與多國語言個人化用藥衛教生成**、**結構化 SOAP 照會紀錄／Naranjo ADR 評估**，以及**瀏覽器本地端個資去識別化自動遮罩（PHI Redaction Guard）**與 **Python 藥庫異常耗用自動化預警腳本**。

---

## 核心設計理念：為何醫院藥事 AI 需要「規則護欄 ＋ 人機協作」？

單純使用通用型生成式 AI（如直接詢問 LLM 處方劑量）在醫療場域面臨兩大風險：**數值計算與劑量幻覺（Hallucination）**以及**病患個人健康資訊外洩（PHI Leakage）**。本原型採用「**Hybrid Clinical Guardrail（混合式實證護欄）**」與「**Human-in-the-Loop（藥師專業覆核）**」架構：

1. **零幻覺腎功能與交互作用初篩**：
   - 內建透明可稽核之 **Cockcroft-Gault 肌酸酐清除率（CrCl）即時運算公式**，自動比對高警訊藥品（如 `Warfarin`、`Rivaroxaban`、`Metformin`、`Levofloxacin`、`Gabapentin`、`NSAIDs`）之腎功能劑量閾值與 CYP450 / P-gp / 金屬離子螯合交互作用。
2. **分齡分眾與外籍照護雙語用藥衛教單（一鍵 A4 列印）**：
   - 針對台灣高齡化社會與外籍家庭看護照護需求，支援一鍵切換：**高齡長者白話大字版**、**一般成人標準版**、**繁中＋印尼語雙語版**、**繁中＋越南語雙語版**及**英文國際門診版**，並內建藥師回覆示教（Teach-back）覆核檢核點。
3. **SOAP 臨床藥事照會草稿與 Naranjo ADR 量表自動彙整**：
   - 將篩檢出之藥物治療問題（DRPs）自動轉化為結構化 `S / O / A / P` 照會建議草稿，並整合 **Naranjo 藥物不良反應因果關係評分器**，大幅降低藥師文書撰寫負荷。
4. **本地端醫療個資去識別化遮罩（PHI Redaction Guard）**：
   - 於瀏覽器端離線自動偵測並遮蔽台灣身分證字號、病歷號、手機號碼、出生日期與病患姓名，確保在串接任何大型語言模型前符合醫療資安與個資保護原則。
5. **藥庫耗用異常與近效期預警 Python 自動化腳本**：
   - 隨附 [`scripts/pharmacy_inventory_anomaly.py`](scripts/pharmacy_inventory_anomaly.py) 與模擬資料 [`data/sample_dispensing_log.csv`](data/sample_dispensing_log.csv)，以 Z-score 統計自動偵測異常請領波動與 90 天內近效期批號（FEFO 移撥預警）。

---

## 系統架構流程

```mermaid
flowchart LR
    A["模擬處方與生理參數<br/>(Age, Wt, SCr, Meds)"] --> B["確定性實證藥學引擎<br/>Cockcroft-Gault CrCl & DDI 比對"]
    B --> C["分眾/多語衛教單生成<br/>(高齡大字 / 印尼語 / 越南語 / 英文)"]
    B --> D["結構化 SOAP 照會草稿<br/>+ Naranjo ADR 因果評分"]
    E["臨床諮詢自由文字"] --> F["本地 PHI 個資自動遮罩<br/>(身分證/病歷號/姓名/電話)"]
    F --> G["安全 AI Prompt / 選配 Gemini API 潤飾"]
    C & D & G --> H["執業藥師專業覆核<br/>(Human-in-the-Loop)"]
```

---

## 本地執行與測試方式

1. **前端臨床工作台**：直接於瀏覽器開啟 `index.html`，或造訪 GitHub Pages 線上展示網址（無須安裝後端伺服器、免填 API Key 即可完整體驗 4 組預設高風險臨床情境）。
2. **Python 藥庫異常耗用稽核腳本**：
   ```bash
   python3 scripts/pharmacy_inventory_anomaly.py
   ```

---

## 免責與資安聲明

本儲存庫所有資料均為**合成模擬處方與測試數據（Synthetic Data）**，不含任何醫療機構真實病患個資或內部機密參數。系統輸出僅供藥事 AI 輔助流程概念驗證，實際臨床處方審核與衛教均須由執業藥師依最新仿單與病患個別狀況專業判斷。
