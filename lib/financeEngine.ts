/**
 * lib/financeEngine.ts
 *
 * 純 TypeScript 確定性財務運算引擎（Neuro-Symbolic Pipeline 之 Symbolic 核心）。
 *
 * 開發鐵律：
 * 1. 本模組嚴禁呼叫任何 LLM API、fetch、DOM 或非確定性函式（如 Math.random）。
 * 2. 所有金額加減、每日可用預算、三鍋水位分配、備用金月數、儲蓄率與風險預警變色，
 *    皆在此以 100% 精準且零 Token 的純函式完成。
 */

// ============================================================================
// 1. 輸入 Schema：Structured User Memory
// ============================================================================

/** 使用者身分／顯示模式 */
export type UserStage = 'student' | 'fresh_grad' | 'senior_large_text';

/** 單項固定支出明細 */
export interface FixedExpenseItem {
  id: string;
  label: string;
  amount: number;
}

/** 使用者財務目標 */
export interface FinancialGoal {
  title: string;
  targetAmount: number;
  currentSaved: number;
  targetMonths?: number;
}

/** 介面與隱私偏好設定 */
export interface UserPreferences {
  largeTextMode: boolean;
  /** 三鍋分配權重（加總應為 100，引擎會自動正規化） */
  potWeights: {
    dailyLiving: number; // 日常開銷鍋 (%)
    emergency: number;   // 緊急備用鍋 (%)
    goalSavings: number; // 目標儲蓄鍋 (%)
  };
  /** 風險警戒線設定（月數） */
  minEmergencyMonths: number;
}

/**
 * 結構化使用者記憶（Structured User Memory）
 * 對應本地儲存 JSON 與「AI 對我的了解」隱私面板之唯一資料來源。
 */
export interface UserMemory {
  schemaVersion: '1.0';
  updatedAt: string; // ISO 8601
  stage: UserStage;
  monthlyIncome: number;
  fixedExpenses: FixedExpenseItem[];
  /** 若未提供 fixedExpenses 明細時，可直接使用的固定支出總額 */
  fixedExpensesTotalOverride?: number;
  /** 目前已累積的緊急備用金餘額 */
  currentEmergencyFund: number;
  /** 當月天數（預設 30） */
  daysInMonth?: number;
  goal: FinancialGoal;
  preferences: UserPreferences;
}

// ============================================================================
// 2. 輸出 Schema：PipelineResult
// ============================================================================

export type RiskLevel = 'safe' | 'caution' | 'danger';
export type RiskColorToken = 'emerald' | 'amber' | 'rose';

/** 三鍋水位分配結果 */
export interface ThreePotResult {
  dailyLiving: {
    monthlyBudget: number;
    ratioPercent: number;
  };
  emergency: {
    monthlyAllocation: number;
    ratioPercent: number;
    currentBalance: number;
    targetBalance: number;
    fillPercent: number; // 0 ~ 100
  };
  goalSavings: {
    monthlyAllocation: number;
    ratioPercent: number;
    currentSaved: number;
    targetAmount: number;
    fillPercent: number; // 0 ~ 100
    estimatedMonthsToGoal: number | null;
  };
}

/**
 * 確定性引擎輸出結果（PipelineResult）
 * 供前端即時渲染儀表板，並作為 ② 後端翻譯端點（LLM Translator）的唯讀輸入。
 */
export interface PipelineResult {
  /** 用於 AI 翻譯快取的確定性鍵值 */
  cacheKey: string;
  stage: UserStage;
  summary: {
    monthlyIncome: number;
    totalFixedExpenses: number;
    /** 扣除固定支出後的可支配餘額（可能為負數，代表超支） */
    disposableIncome: number;
    /** 每日可用預算（無條件捨去至整數，最低為 0） */
    dailyAvailableBudget: number;
    /** 儲蓄率百分比（-100 ~ 100，保留小數點後 1 位） */
    savingsRatePercent: number;
    /** 緊急備用金可支撐月數（保留小數點後 1 位） */
    emergencyFundMonths: number;
  };
  pots: ThreePotResult;
  risk: {
    level: RiskLevel;
    colorToken: RiskColorToken;
    /** 確定性觸發原因代碼，供本地 Fallback 與 LLM Translator 翻譯 */
    reasons: Array<
      | 'NEGATIVE_DISPOSABLE_INCOME'
      | 'LOW_DAILY_BUDGET'
      | 'INSUFFICIENT_EMERGENCY_FUND'
      | 'LOW_SAVINGS_RATE'
      | 'HEALTHY_CASHFLOW'
    >;
  };
}

// ============================================================================
// 3. 預設值與確定性輔助函式
// ============================================================================

export const DEFAULT_USER_MEMORY: UserMemory = {
  schemaVersion: '1.0',
  updatedAt: '2026-01-01T00:00:00.000Z',
  stage: 'fresh_grad',
  monthlyIncome: 40000,
  fixedExpenses: [
    { id: 'rent', label: '房租與水電', amount: 12000 },
    { id: 'comm', label: '電信與通勤', amount: 2500 },
  ],
  currentEmergencyFund: 60000,
  daysInMonth: 30,
  goal: {
    title: '第一桶緊急備用金',
    targetAmount: 150000,
    currentSaved: 30000,
  },
  preferences: {
    largeTextMode: false,
    potWeights: {
      dailyLiving: 50,
      emergency: 30,
      goalSavings: 20,
    },
    minEmergencyMonths: 3,
  },
};

function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * 計算固定支出總額
 */
export function calculateTotalFixedExpenses(memory: UserMemory): number {
  if (
    typeof memory.fixedExpensesTotalOverride === 'number' &&
    Number.isFinite(memory.fixedExpensesTotalOverride)
  ) {
    return clampNonNegative(memory.fixedExpensesTotalOverride);
  }
  return memory.fixedExpenses.reduce(
    (sum, item) => sum + clampNonNegative(item.amount),
    0
  );
}

/**
 * 正規化三鍋權重，確保總和為 100%
 */
export function normalizePotWeights(weights: UserPreferences['potWeights']): {
  dailyLiving: number;
  emergency: number;
  goalSavings: number;
} {
  const d = clampNonNegative(weights.dailyLiving);
  const e = clampNonNegative(weights.emergency);
  const g = clampNonNegative(weights.goalSavings);
  const total = d + e + g;

  if (total === 0) {
    return { dailyLiving: 50, emergency: 30, goalSavings: 20 };
  }

  const dailyLiving = Math.round((d / total) * 100);
  const emergency = Math.round((e / total) * 100);
  const goalSavings = Math.max(0, 100 - dailyLiving - emergency);

  return { dailyLiving, emergency, goalSavings };
}

/**
 * 評估財務風險等級與對應變色 Token
 */
export function evaluateRiskStatus(params: {
  disposableIncome: number;
  dailyAvailableBudget: number;
  emergencyFundMonths: number;
  savingsRatePercent: number;
  minEmergencyMonths: number;
}): PipelineResult['risk'] {
  const reasons: PipelineResult['risk']['reasons'] = [];

  if (params.disposableIncome <= 0) {
    reasons.push('NEGATIVE_DISPOSABLE_INCOME');
  }
  if (params.dailyAvailableBudget > 0 && params.dailyAvailableBudget < 250) {
    reasons.push('LOW_DAILY_BUDGET');
  }
  if (params.emergencyFundMonths < params.minEmergencyMonths) {
    reasons.push('INSUFFICIENT_EMERGENCY_FUND');
  }
  if (params.savingsRatePercent < 10) {
    reasons.push('LOW_SAVINGS_RATE');
  }

  if (
    reasons.includes('NEGATIVE_DISPOSABLE_INCOME') ||
    params.emergencyFundMonths < 1
  ) {
    return { level: 'danger', colorToken: 'rose', reasons };
  }

  if (reasons.length > 0) {
    return { level: 'caution', colorToken: 'amber', reasons };
  }

  return {
    level: 'safe',
    colorToken: 'emerald',
    reasons: ['HEALTHY_CASHFLOW'],
  };
}

/**
 * 建立確定性快取鍵值（相同關鍵數值與客群階段會產生相同 cacheKey）
 */
export function buildCacheKey(
  memory: UserMemory,
  totalFixedExpenses: number,
  weights: { dailyLiving: number; emergency: number; goalSavings: number }
): string {
  return [
    memory.schemaVersion,
    memory.stage,
    Math.round(clampNonNegative(memory.monthlyIncome)),
    Math.round(totalFixedExpenses),
    Math.round(clampNonNegative(memory.currentEmergencyFund)),
    Math.round(clampNonNegative(memory.goal.targetAmount)),
    Math.round(clampNonNegative(memory.goal.currentSaved)),
    `${weights.dailyLiving}-${weights.emergency}-${weights.goalSavings}`,
  ].join('|');
}

// ============================================================================
// 4. 主入口：確定性財務管線運算
// ============================================================================

/**
 * 執行完整的確定性財務運算管線。
 * 供滑桿拖曳、數值修改、身分模式切換時即時同步呼叫。
 */
export function computeFinancePipeline(memory: UserMemory): PipelineResult {
  const monthlyIncome = clampNonNegative(memory.monthlyIncome);
  const totalFixedExpenses = calculateTotalFixedExpenses(memory);
  const disposableIncome = monthlyIncome - totalFixedExpenses;
  const positiveDisposable = Math.max(0, disposableIncome);

  const daysInMonth =
    memory.daysInMonth && memory.daysInMonth > 0 ? memory.daysInMonth : 30;

  const weights = normalizePotWeights(memory.preferences.potWeights);

  // 三鍋每月分配金額
  const dailyMonthlyBudget = Math.round(
    (positiveDisposable * weights.dailyLiving) / 100
  );
  const emergencyMonthlyAllocation = Math.round(
    (positiveDisposable * weights.emergency) / 100
  );
  const goalMonthlyAllocation = Math.max(
    0,
    positiveDisposable - dailyMonthlyBudget - emergencyMonthlyAllocation
  );

  // 每日可用預算（來自日常開銷鍋）
  const dailyAvailableBudget = Math.floor(dailyMonthlyBudget / daysInMonth);

  // 儲蓄率 = (緊急備用鍋 + 目標儲蓄鍋) / 月收入
  const totalMonthlySavings =
    emergencyMonthlyAllocation + goalMonthlyAllocation;
  const savingsRatePercent =
    monthlyIncome > 0
      ? roundToOneDecimal((totalMonthlySavings / monthlyIncome) * 100)
      : 0;

  // 緊急備用金可支撐月數（以固定支出為基準；若固定支出為 0 則以月收入 50% 估算基本開銷）
  const monthlyEssentialBurn =
    totalFixedExpenses > 0 ? totalFixedExpenses : Math.max(1, monthlyIncome * 0.5);
  const currentEmergencyFund = clampNonNegative(memory.currentEmergencyFund);
  const emergencyFundMonths = roundToOneDecimal(
    currentEmergencyFund / monthlyEssentialBurn
  );

  const minEmergencyMonths = clampNonNegative(
    memory.preferences.minEmergencyMonths || 3
  );
  const targetEmergencyBalance = Math.round(
    monthlyEssentialBurn * minEmergencyMonths
  );
  const emergencyFillPercent =
    targetEmergencyBalance > 0
      ? Math.min(
          100,
          Math.round((currentEmergencyFund / targetEmergencyBalance) * 100)
        )
      : 100;

  // 目標儲蓄鍋進度
  const goalTarget = clampNonNegative(memory.goal.targetAmount);
  const goalCurrent = clampNonNegative(memory.goal.currentSaved);
  const goalFillPercent =
    goalTarget > 0
      ? Math.min(100, Math.round((goalCurrent / goalTarget) * 100))
      : 100;
  const remainingGoal = Math.max(0, goalTarget - goalCurrent);
  const estimatedMonthsToGoal =
    remainingGoal === 0
      ? 0
      : goalMonthlyAllocation > 0
        ? Math.ceil(remainingGoal / goalMonthlyAllocation)
        : null;

  const risk = evaluateRiskStatus({
    disposableIncome,
    dailyAvailableBudget,
    emergencyFundMonths,
    savingsRatePercent,
    minEmergencyMonths,
  });

  return {
    cacheKey: buildCacheKey(memory, totalFixedExpenses, weights),
    stage: memory.stage,
    summary: {
      monthlyIncome,
      totalFixedExpenses,
      disposableIncome,
      dailyAvailableBudget,
      savingsRatePercent,
      emergencyFundMonths,
    },
    pots: {
      dailyLiving: {
        monthlyBudget: dailyMonthlyBudget,
        ratioPercent: weights.dailyLiving,
      },
      emergency: {
        monthlyAllocation: emergencyMonthlyAllocation,
        ratioPercent: weights.emergency,
        currentBalance: currentEmergencyFund,
        targetBalance: targetEmergencyBalance,
        fillPercent: emergencyFillPercent,
      },
      goalSavings: {
        monthlyAllocation: goalMonthlyAllocation,
        ratioPercent: weights.goalSavings,
        currentSaved: goalCurrent,
        targetAmount: goalTarget,
        fillPercent: goalFillPercent,
        estimatedMonthsToGoal,
      },
    },
    risk,
  };
}
