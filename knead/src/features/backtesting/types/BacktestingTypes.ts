export interface BacktestResult {
  id: string;
  strategyName: string;
  period: string;
  metrics: BacktestMetrics;
  monthlyReturns: MonthlyReturn[];
  riskAnalysis: RiskAnalysis;
}

export interface BacktestMetrics {
  cumulativeReturn: number;
  annualizedReturn: number;
  sharpeRatio: number;
  maxDrawdown: number;
  benchmarkCumulativeReturn: number;
  benchmarkAnnualizedReturn: number;
  benchmarkSharpeRatio: number;
  benchmarkMaxDrawdown: number;
}

export interface MonthlyReturn {
  month: string;
  return: number;
  benchmarkReturn: number;
}

export interface RiskAnalysis {
  beta: number;
  alpha: number;
  standardDeviation: number;
  sortinoRatio: number;
  description: string;
}

export type TimeperiodOption = "1y" | "3y" | "5y" | "10y" | "max";
