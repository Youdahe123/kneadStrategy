import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const BillingSkeleton: React.FC = () => {
  return (
    <div className="grid gap-6 max-w-7xl w-full bg-background text-foreground p-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <Skeleton className="h-8 w-56 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <Skeleton className="h-10 w-48" />
      </div>

      {/* Tab list */}
      <Skeleton className="h-10 w-96 mb-4" />

      {/* Subscription card */}
      <Skeleton className="h-[480px] w-full rounded-lg" />
    </div>
  );
};

export default BillingSkeleton;
