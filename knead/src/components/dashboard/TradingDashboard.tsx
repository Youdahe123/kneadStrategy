"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StrategyBuilder from "./StrategyBuilder";
import BacktestingModule from "./BacktestingModule";
import PreBuiltStrategies from "./PreBuiltStrategies";
import CommunitySection from "./CommunitySection";
import AccountSettings from "./AccountSettings";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function TradingDashboard() {
  const [activeTab, setActiveTab] = useState("strategy-builder");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <SidebarProvider>
      <div className="flex w-full min-h-screen bg-white dark:bg-gray-900">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        <div className="flex w-full flex-col min-h-screen">
          <Header activeTab={activeTab} setIsOpen={setIsSidebarOpen} />
          <main className="w-full h-full overflow-auto bg-gray-50 dark:bg-gray-800">
            {activeTab === "strategy-builder" && <StrategyBuilder />}
            {activeTab === "backtesting" && <BacktestingModule />}
            {activeTab === "pre-built" && <PreBuiltStrategies />}
            {activeTab === "community" && <CommunitySection />}
            {activeTab === "account" && <AccountSettings />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
