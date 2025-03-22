import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import AppSidebar from "@/components/sidebar";
import Navbar from "@/components/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const getActiveTabFromPath = (path: string) => {
    const segments = path.split("/");
    const lastSegment = segments[segments.length - 1];

    if (lastSegment === "dashboard") {
      return "strategy-builder";
    }

    return lastSegment;
  };

  const [activeTab, setActiveTab] = useState(
    getActiveTabFromPath(location.pathname)
  );

  useEffect(() => {
    navigate(`/dashboard/${activeTab}`, { replace: true });
  }, [activeTab, navigate]);

  // Update activeTab when URL changes
  useEffect(() => {
    const tabFromPath = getActiveTabFromPath(location.pathname);
    if (tabFromPath !== activeTab) {
      setActiveTab(tabFromPath);
    }
  }, [location.pathname]);

  return (
    <SidebarProvider>
      <div className="flex w-full min-h-screen bg-background">
        <AppSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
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
  );
}
