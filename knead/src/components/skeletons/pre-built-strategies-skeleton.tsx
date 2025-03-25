import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const PreBuiltStrategiesSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <Skeleton className="h-8 w-56 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-36" />
          <Skeleton className="h-10 w-20" />
        </div>
      </div>

      {/* Tab list */}
      <Skeleton className="h-10 w-full max-w-md mb-4" />

      {/* Strategy cards grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-[260px] w-full rounded-lg" />
        ))}
      </div>

      {/* Load more button */}
      <div className="flex justify-center items-center mt-4">
        <Skeleton className="h-10 w-48" />
      </div>
    </div>
  );
};

export default PreBuiltStrategiesSkeleton;
