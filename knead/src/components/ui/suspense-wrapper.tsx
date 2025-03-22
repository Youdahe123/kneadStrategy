import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/loading-spinner";

interface SuspenseWrapperProps {
  children: React.ReactNode;
}

const SuspenseWrapper = ({ children }: SuspenseWrapperProps) => (
  <div className="relative flex-1 w-full h-full">
    <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
  </div>
);

export default SuspenseWrapper;
