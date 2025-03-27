import React, { Suspense } from "react";
import { SkeletonType } from "@/components/ui/skeletons";
import LoadingState from "@/components/ui/loading";

interface SuspenseWrapperProps {
  children: React.ReactNode;
  skeletonType?: SkeletonType;
}

const SuspenseWrapper: React.FC<SuspenseWrapperProps> = ({
  children,
  skeletonType,
}) => {
  return (
    <Suspense
      fallback={
        <LoadingState isLoading={true} skeletonType={skeletonType}>
          {null}
        </LoadingState>
      }
    >
      {children}
    </Suspense>
  );
};

export default SuspenseWrapper;
