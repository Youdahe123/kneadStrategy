import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/loading-spinner";

interface SuspenseWrapperProps {
  children: React.ReactNode;
}

const SuspenseWrapper = ({ children }: SuspenseWrapperProps) => (
  <div className="relative flex items-center justify-center flex-1 w-full h-full">
    <Suspense fallback={<LoadingSpinner logoSrc="/assets/kneadlogo.jpeg" />}>
      {children}
    </Suspense>
  </div>
);

export default SuspenseWrapper;
