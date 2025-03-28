import { BacktestResult, TimeperiodOption } from "../types/BacktestingTypes";

// Mock data for backtesting results
const MOCK_BACKTEST_RESULT: BacktestResult = {
  id: "bt-123",
  strategyName: "Growth Strategy Backtest",
  period: "5y",
  metrics: {
    cumulativeReturn: 68.5,
    annualizedReturn: 12.4,
    sharpeRatio: 1.85,
    maxDrawdown: -18.2,
    benchmarkCumulativeReturn: 54.2,
    benchmarkAnnualizedReturn: 10.1,
    benchmarkSharpeRatio: 1.42,
    benchmarkMaxDrawdown: -22.5,
  },
  monthlyReturns: [
    { month: "Jan", return: 3.2, benchmarkReturn: 2.8 },
    { month: "Feb", return: -1.5, benchmarkReturn: -2.1 },
    { month: "Mar", return: 4.5, benchmarkReturn: 3.6 },
    { month: "Apr", return: 2.1, benchmarkReturn: 1.8 },
    { month: "May", return: -0.8, benchmarkReturn: -1.2 },
    { month: "Jun", return: 3.7, benchmarkReturn: 3.0 },
    { month: "Jul", return: 2.2, benchmarkReturn: 1.5 },
    { month: "Aug", return: -1.1, benchmarkReturn: -1.9 },
    { month: "Sep", return: 0.5, benchmarkReturn: 0.2 },
    { month: "Oct", return: 2.9, benchmarkReturn: 2.4 },
    { month: "Nov", return: 3.8, benchmarkReturn: 3.2 },
    { month: "Dec", return: 1.7, benchmarkReturn: 1.4 },
  ],
  riskAnalysis: {
    beta: 0.92,
    alpha: 2.3,
    standardDeviation: 14.2,
    sortinoRatio: 2.1,
    description:
      "Your strategy demonstrates better risk-adjusted returns than the benchmark with lower volatility. The positive alpha indicates skill in security selection or market timing.",
  },
};

export const backtestingService = {
  // Run a backtest
  runBacktest: async (
    strategyId: string,
    period: TimeperiodOption
  ): Promise<BacktestResult> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(
          `Running backtest for strategy ${strategyId} with period ${period}`
        );
        const result = { ...MOCK_BACKTEST_RESULT, period };
        resolve(result);
      }, 1500);
    });
  },

  // Get backtest results
  getBacktestResult: async (backtestId: string): Promise<BacktestResult> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_BACKTEST_RESULT);
      }, 500);
    });
  },

  // Export backtest results
  exportBacktestResults: async (
    backtestId: string,
    format: "csv" | "pdf"
  ): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Exporting backtest ${backtestId} as ${format}`);
        resolve(true);
      }, 800);
    });
  },
};
