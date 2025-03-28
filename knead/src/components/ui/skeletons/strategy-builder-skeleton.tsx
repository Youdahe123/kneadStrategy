import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const StrategyBuilderSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <Skeleton className="h-8 w-52 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Two column layout */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Strategy Parameters Card */}
        <Skeleton className="h-[380px] w-full rounded-lg" />

        {/* AI Strategy Assistant Card */}
        <Skeleton className="h-[380px] w-full rounded-lg" />

        {/* Strategy Composition - spans both columns */}
        <Skeleton className="h-[500px] w-full rounded-lg md:col-span-2" />
      </div>
    </div>
  );
};

export default StrategyBuilderSkeleton;
