import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SkeletonType } from "@/components/ui/skeletons";
import {
  StrategyBuilderSkeleton,
  BacktestingModuleSkeleton,
  PreBuiltStrategiesSkeleton,
  TradeSkeleton,
  CommunitySectionSkeleton,
  ShareStrategiesSkeleton,
  AccountSettingsSkeleton,
  BillingSkeleton,
} from "@/components/ui/skeletons";

interface LoadingStateProps {
  children: React.ReactNode;
  isLoading: boolean;
  skeletonClassName?: string;
  skeletonType?: SkeletonType;
}

const LoadingState: React.FC<LoadingStateProps> = ({
  children,
  isLoading,
  skeletonClassName = "",
  skeletonType,
}) => {
  if (!isLoading) {
    return <>{children}</>;
  }

  const renderSkeleton = () => {
    if (skeletonType) {
      switch (skeletonType) {
        case "strategy-builder":
          return <StrategyBuilderSkeleton />;
        case "backtesting":
          return <BacktestingModuleSkeleton />;
        case "prebuilt-strategies":
          return <PreBuiltStrategiesSkeleton />;
        case "trade":
          return <TradeSkeleton />;
        case "community":
          return <CommunitySectionSkeleton />;
        case "share-strategies":
          return <ShareStrategiesSkeleton />;
        case "account-settings":
          return <AccountSettingsSkeleton />;
        case "billing":
          return <BillingSkeleton />;
      }
    }

    return (
      <div className={skeletonClassName || "w-full"}>
        <Skeleton className="w-full h-8 mb-4" />
        <Skeleton className="w-3/4 h-8 mb-4" />
        <Skeleton className="w-1/2 h-8" />
      </div>
    );
  };

  return <div className="relative w-full">{renderSkeleton()}</div>;
};

export default LoadingState;
