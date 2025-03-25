import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const BacktestingModuleSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <Skeleton className="h-8 w-56 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-36" />
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Main performance chart card */}
      <Skeleton className="h-[450px] w-full rounded-lg" />

      {/* Performance metrics grid */}
      <div className="grid gap-6 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[120px] w-full rounded-lg" />
        ))}
      </div>

      {/* Bottom charts grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <Skeleton className="h-[350px] w-full rounded-lg" />
        <Skeleton className="h-[350px] w-full rounded-lg" />
      </div>
    </div>
  );
};

export default BacktestingModuleSkeleton;
