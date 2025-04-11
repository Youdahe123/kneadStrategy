import { createFileRoute, Outlet, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import AppSidebar from "@/components/layouts/sidebar";
import Navbar from "@/components/layouts/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { KycGuard } from "@/features/auth/components/kyc/KycGuard";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const router = useRouter();

  const getActiveTabFromPath = (path: string) => {
    const segments = path.split("/");
    const lastSegment = segments[segments.length - 1];

    if (lastSegment === "dashboard") {
      return "strategy-builder";
    }

    return lastSegment;
  };

  const [activeTab, setActiveTab] = useState(
    getActiveTabFromPath(router.state.location.pathname)
  );

  useEffect(() => {
    const tabFromPath = getActiveTabFromPath(router.state.location.pathname);
    if (tabFromPath !== activeTab) {
      setActiveTab(tabFromPath);
    }
  }, [router.state.location.pathname]);

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    router.navigate({ to: `/dashboard/${newTab}` });
  };

  return (
    <KycGuard>
      <ProtectedRoute>
        <SidebarProvider>
          <div className="flex w-full min-h-screen bg-background">
            <AppSidebar
              setActiveTab={handleTabChange}
              isOpen={isSidebarOpen}
              setIsOpen={setIsSidebarOpen}
            />
            <div className="flex w-full flex-col min-h-screen">
              <Navbar />
              <main className="w-full h-full flex flex-col items-center overflow-auto">
                <Outlet />
              </main>
            </div>
          </div>
        </SidebarProvider>
      </ProtectedRoute>
    </KycGuard>
  );
}
