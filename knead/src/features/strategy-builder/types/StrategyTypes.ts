export type InvestmentGoal =
  | "growth"
  | "income"
  | "preservation"
  | "speculation";
export type RiskTolerance =
  | "conservative"
  | "moderate"
  | "aggressive"
  | "very-aggressive";
export type TimeHorizon = "0-2" | "3-5" | "5-10" | "10+";

export interface StrategyFormData {
  name: string;
  investmentGoal: InvestmentGoal | "";
  riskTolerance: RiskTolerance | "";
  timeHorizon: TimeHorizon | "";
  naturalLanguageDescription: string;
}

export interface AssetAllocation {
  assetClass: string;
  percentage: number;
  color: string;
}

export interface StrategyResult {
  assetAllocation: AssetAllocation[];
  insights: string;
}
