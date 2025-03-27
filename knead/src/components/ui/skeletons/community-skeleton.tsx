import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const CommunitySectionSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <Skeleton className="h-8 w-36 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>

      {/* Tab list */}
      <Skeleton className="h-10 w-96 mb-4" />

      {/* Strategy cards grid */}
      <div className="flex flex-col gap-4">
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[200px] w-full rounded-lg" />
          ))}
        </div>

        {/* Load more button */}
        <div className="flex items-center justify-center">
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  );
};

export default CommunitySectionSkeleton;
