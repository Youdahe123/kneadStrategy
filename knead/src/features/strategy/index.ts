export { default as StrategyBuilder } from "./components/StrategyBuilder";
export { default as StrategyParameters } from "./components/StrategyParameters";
export { default as AIStrategyAssistant } from "./components/AIStrategyAssistant";
export { default as StrategyComposition } from "./components/StrategyComposition";

export { useStrategyGeneration } from "./hooks/useStrategyGeneration";

export type {
  StrategyFormData,
  StrategyResult,
  AssetAllocation,
  InvestmentGoal,
  RiskTolerance,
  TimeHorizon,
} from "./types/StrategyTypes";

export { strategyService } from "./services/strategyService";
