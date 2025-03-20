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
import { ThemeProvider } from "styled-components";
import { lightTheme } from "@/theme";

export default function TradingDashboard() {
  const [activeTab, setActiveTab] = useState("strategy-builder");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <ThemeProvider theme={lightTheme}>
      <SidebarProvider>
        <div className="flex min-h-screen bg-white dark:bg-gray-900">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
          />
          <div className="flex flex-1 flex-col min-h-screen">
            <Header activeTab={activeTab} setIsOpen={setIsSidebarOpen} />
            <main className="flex-1 overflow-auto p-6 bg-gray-50 dark:bg-gray-800">
              {activeTab === "strategy-builder" && <StrategyBuilder />}
              {activeTab === "backtesting" && <BacktestingModule />}
              {activeTab === "pre-built" && <PreBuiltStrategies />}
              {activeTab === "community" && <CommunitySection />}
              {activeTab === "account" && <AccountSettings />}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
