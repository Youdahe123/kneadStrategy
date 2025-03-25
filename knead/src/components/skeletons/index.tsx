// Export all skeleton components
export { default as StrategyBuilderSkeleton } from "./strategy-builder-skeleton";
export { default as BacktestingModuleSkeleton } from "./backtesting-module-skeleton";
export { default as PreBuiltStrategiesSkeleton } from "./pre-built-strategies-skeleton";
export { default as TradeSkeleton } from "./trading-skeleton";
export { default as CommunitySectionSkeleton } from "./community-skeleton";
export { default as ShareStrategiesSkeleton } from "./share-strategies-skeleton";
export { default as AccountSettingsSkeleton } from "./account-settings-skeleton";
export { default as BillingSkeleton } from "./billing-skeleton";

// Export type for skeleton identifiers
export type SkeletonType =
  | "strategy-builder"
  | "backtesting"
  | "prebuilt-strategies"
  | "trade"
  | "community"
  | "share-strategies"
  | "account-settings"
  | "billing";
