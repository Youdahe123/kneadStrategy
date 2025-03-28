export { default as BacktestingModule } from "./components/BacktestingModule";
export { default as BacktestingMetrics } from "./components/BacktestMetrics";

// Export hooks
export { useBacktesting } from "./hooks/useBacktesting";

// Export types
export type {
  BacktestResult,
  BacktestMetrics,
  MonthlyReturn,
  RiskAnalysis,
  TimeperiodOption,
} from "./types/BacktestingTypes";

// Export services
export { backtestingService } from "./services/backtestingService";
