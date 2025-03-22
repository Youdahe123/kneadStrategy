"use client";

import { useState } from "react";
import AppSidebar from "@/components/sidebar";
import Navbar from "@/components/navbar";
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
      <div className="flex w-full min-h-screen bg-background">
        <AppSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        <div className="flex w-full flex-col min-h-screen">
          <Navbar activeTab={activeTab} />
          <main className="w-full h-full flex flex-col items-center overflow-auto ">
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
