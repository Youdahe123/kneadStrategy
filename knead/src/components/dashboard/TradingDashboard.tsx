"use client"

import { useState } from "react"
import Sidebar from "./AppSidebar"
import Header from "./Header"
import StrategyBuilder from "./StrategyBuilder"
import BacktestingModule from "./BacktestingModule"
import PreBuiltStrategies from "./PreBuiltStrategies"
import CommunitySection from "./CommunitySection"
import AccountSettings from "./AccountSettings"
import { SidebarProvider } from "@/components/ui/sidebar"

export default function TradingDashboard() {
  const [activeTab, setActiveTab] = useState("strategy-builder")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1">
          <Header activeTab={activeTab} />
          <main className="flex-1 overflow-auto p-6">
            {activeTab === "strategy-builder" && <StrategyBuilder />}
            {activeTab === "backtesting" && <BacktestingModule />}
            {activeTab === "pre-built" && <PreBuiltStrategies />}
            {activeTab === "community" && <CommunitySection />}
            {activeTab === "account" && <AccountSettings />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}