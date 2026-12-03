# ARCHITECTURE.md — 系統最高指導原則

> **核心範式：確定性程式碼 + 結構化 AI 管線（Neuro-Symbolic Pipeline）**
>
> 本專案全面禁止「把所有問題丟給單一 AI 聊天室自由回答」的傳統對話式架構。所有功能開發、資料流設計與 UI 互動，皆須嚴格遵守以下開發鐵律。

---

## 1. 系統總覽與管線架構

```mermaid
flowchart LR
    U["使用者自然語言輸入"] --> E["① 前端萃取端點 (LLM Extractor)"]
    E -->|輸出標準 JSON Patch| M[("Structured User Memory\n本地結構化記憶 JSON")]
    UI["滑桿 / 數值調整 / 模式切換\n(大學生 / 新鮮人 / 長輩大字)"] -->|直接更新| M
    M -->|純本地同步呼叫\n0 Token / <1ms| D["確定性運算引擎\nlib/financeEngine.ts"]
    D -->|輸出精準結果\nPipelineResult| C{"快取與觸發判斷\n(Cache / Fallback)"}
    C -->|即時渲染數據與預警色| V["前端儀表板 / 隱私面板"]
    C -->|僅在點擊「生成白話解析」\n或新自然語言需求時| T["② 後端翻譯端點 (LLM Translator)"]
    T -->|客群語氣白話建議 +\n一鍵代勞確認單| V
```

---

## 2. 核心開發鐵律

### 鐵律一：職責嚴格分離（AI 不做算數、程式負責計算）
1. **純確定性運算（`lib/financeEngine.ts`）**：
   - 所有的金額加減乘除、**每日可用預算**、**三鍋水位分配**（日常開銷鍋／緊急備用鍋／目標儲蓄鍋）、**備用金月數**、**儲蓄率**與**風險預警變色邏輯**，一律寫在純 TypeScript 確定性函式庫中。
   - 必須達成 **0 Token 消耗**、**100% 數學精準**、**無外部副作用（Pure Functions）**，相同輸入永遠產出相同輸出。
2. **AI（LLM）僅允許出現在管線的兩個端點**：
   - **① 前端萃取端點（Extractor）**：將使用者的自然語言需求（例如：「我剛畢業月薪四萬二，房租一萬五，想存十萬出國」）轉為符合 Schema 的標準 JSON，更新至 `UserMemory`。**嚴禁在此階段進行任何財務試算或建議生成。**
   - **② 後端翻譯端點（Translator）**：接收確定性引擎算出的 `PipelineResult` 與 `UserMemory.stage`（客群身分），將冷冰冰的精準數字翻譯成符合客群語氣的白話解析，並產出「一鍵代勞確認單」文案。**嚴禁修改或重新計算引擎輸出的任何數字。**

---

### 鐵律二：結構化記憶儲存（Structured User Memory）
1. 所有使用者背景資料（身分階段、月收入、固定支出、現有資產水位、財務目標、介面偏好模式）必須以乾淨、可驗證的 JSON Schema（對應 `UserMemory` 型別）儲存在本地狀態／記憶層（如 `localStorage` / 狀態管理 Store）。
2. **「AI 對我的了解」隱私面板**必須直接綁定此 `UserMemory` JSON，讓使用者可隨時檢視、手動修正或刪除單一欄位。
3. **禁止重傳冗長對話歷史**：每次呼叫 LLM 端點時，只傳送精簡的 `UserMemory` JSON 與當前請求，不夾帶無關的歷史聊天紀錄，以壓低延遲與 Token 成本。

---

### 鐵律三：快速互動與低 Token 策略（Fast Interaction & Low-Token）
1. **即時本地重算優先**：
   - 當使用者拖曳滑桿、修改金額數字，或切換 **「大學生（student）／新鮮人（fresh_grad）／長輩大字模式（senior_large_text）」** 時，**只觸發本地 `computeFinancePipeline(memory)`** 即時重算並更新畫面，**絕對不呼叫 AI API**。
2. **按需觸發 LLM + 快取（Cache）**：
   - 僅在「輸入新的自然語言需求」或「明確點擊『生成白話解析』按鈕」時，才呼叫對應的 AI 端點。
   - 必須依據 `PipelineResult.cacheKey`（由關鍵數值與客群模式雜湊組成）快取翻譯結果；若數值未變動，直接命中快取。
3. **本地降級備援（Offline / Rate-Limit Fallback）**：
   - 當處於無網路環境、API 逾時或遭遇限流（Rate Limit）時，必須自動切換至**本地模板翻譯器（Deterministic Fallback）**，依據 `PipelineResult` 的風險等級與 `UserStage` 填入預設白話模板與確認單，確保展覽與實機操作 100% 流暢不中斷。

---

## 3. 目錄與模組邊界規範

| 檔案 / 目錄 | 職責說明 | 允許依賴 | 禁止事項 |
| :--- | :--- | :--- | :--- |
| `ARCHITECTURE.md` | 系統最高架構指導原則 | 無 | — |
| `lib/financeEngine.ts` | 純確定性財務運算引擎、`UserMemory` 與 `PipelineResult` 型別定義 | 純 TypeScript 標準語法 | 禁止呼叫 `fetch`、LLM SDK、DOM 或任何非確定性 API（如 `Math.random()`） |
| `lib/aiPipeline.ts` *(規劃中)* | ① 前端萃取端點、② 後端翻譯端點、快取層與本地 Fallback | `UserMemory` / `PipelineResult` | 禁止在 Prompt 中要求 LLM 自行計算總額、百分比或預警等級 |
| UI 元件層 *(規劃中)* | 滑桿控制、三鍋水位視覺化、「AI 對我的了解」隱私面板 | `lib/financeEngine.ts`、`lib/aiPipeline.ts` | 禁止在 UI 元件內散落硬編碼的財務公式 |

---

## 4. 開發審查檢查表（PR / Commit Checklist）
- [ ] 是否有任何金額、比例、預算、預警邏輯寫在 Prompt 或 AI 回覆解析中？（若有，**必須移回 `lib/financeEngine.ts`**）
- [ ] 拖曳滑桿或切換模式時，Network 面板是否保持 **0 次 LLM API 請求**？
- [ ] `UserMemory` 是否可完整序列化為 JSON 並於隱私面板直接讀寫？
- [ ] 當斷網或 API 回傳錯誤時，畫面是否仍能透過 Fallback 正常顯示數字與建議？
