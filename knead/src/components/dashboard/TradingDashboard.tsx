"use client";

import { useState } from "react";
import styled from "styled-components";
import Sidebar from "./AppSidebar";
import Header from "./Header";
import StrategyBuilder from "./StrategyBuilder";
import BacktestingModule from "./BacktestingModule";
import PreBuiltStrategies from "./PreBuiltStrategies";
import CommunitySection from "./CommunitySection";
import AccountSettings from "./AccountSettings";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "styled-components";
import { lightTheme } from "@/theme";
const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.background};
`;

const MainContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
  overflow: auto;
  padding: 1.5rem;
  background-color: ${({ theme }) => theme.cardBackground};
`;

export default function TradingDashboard() {
  const [activeTab, setActiveTab] = useState("strategy-builder");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <ThemeProvider theme={lightTheme}>
      <SidebarProvider>
        <Container>
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
          />
          <MainContainer>
            <Header activeTab={activeTab} setIsOpen={setIsSidebarOpen} />
            <MainContent>
              {activeTab === "strategy-builder" && <StrategyBuilder />}
              {activeTab === "backtesting" && <BacktestingModule />}
              {activeTab === "pre-built" && <PreBuiltStrategies />}
              {activeTab === "community" && <CommunitySection />}
              {activeTab === "account" && <AccountSettings />}
            </MainContent>
          </MainContainer>
        </Container>
      </SidebarProvider>
    </ThemeProvider>
  );
}