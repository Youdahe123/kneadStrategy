import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const TradeSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div className="flex flex-col mb-4 sm:mb-0">
          <Skeleton className="h-8 w-44 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
      </div>

      {/* Tabs */}
      <Skeleton className="h-10 w-48 mb-4" />

      {/* Two column layout */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Trade form column */}
        <div className="md:col-span-1">
          <Skeleton className="h-[500px] w-full rounded-lg" />
        </div>

        {/* Market overview column */}
        <div className="md:col-span-1 my-2">
          <Skeleton className="h-[500px] w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default TradeSkeleton;
