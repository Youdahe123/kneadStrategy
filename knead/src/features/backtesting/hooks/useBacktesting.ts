import { useState } from "react";
import { BacktestResult, TimeperiodOption } from "../types/BacktestingTypes";
import { backtestingService } from "../services/backtestingService";

export const useBacktesting = () => {
  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(
    MOCK_BACKTEST_RESULT
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<TimeperiodOption>("5y");

  // Run a backtest
  const runBacktest = async (strategyId: string, period: TimeperiodOption) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await backtestingService.runBacktest(strategyId, period);
      setBacktestResult(result);
      setSelectedPeriod(period);
      return result;
    } catch (err: any) {
      const errorMessage =
        err.message || "An error occurred while running the backtest";
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  // Export backtest results
  const exportResults = async (format: "csv" | "pdf") => {
    if (!backtestResult) {
      setError("No backtest results to export");
      return false;
    }

    try {
      return await backtestingService.exportBacktestResults(
        backtestResult.id,
        format
      );
    } catch (err: any) {
      setError(err.message || "Failed to export results");
      return false;
    }
  };

  return {
    backtestResult,
    isLoading,
    error,
    selectedPeriod,
    setSelectedPeriod,
    runBacktest,
    exportResults,
  };
};

// Provide default mock data for initial state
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
