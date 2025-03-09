import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import styled from "styled-components";

interface HeaderProps {
  activeTab: string;
  setIsOpen: (open: boolean) => void; // Prop to toggle sidebar
}

const HeaderStyled = styled.header`
  display: flex;
  height: 3.5rem;
  align-items: center;
  gap: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  background-color: rgba(128, 128, 128, 0.4);
  padding-left: 1.5rem;
  padding-right: 1.5rem;
`;

const Title = styled.h1`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

const FlexSection = styled.div`
  flex: 1;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export default function Header({ activeTab, setIsOpen }: HeaderProps) {
  return (
    <HeaderStyled>
      <SidebarTrigger onClick={() => setIsOpen((prev) => !prev)} />
      <FlexSection>
        <Title>
          {activeTab === "strategy-builder" && "Strategy Builder"}
          {activeTab === "backtesting" && "Backtesting"}
          {activeTab === "pre-built" && "Pre-Built Strategies"}
          {activeTab === "community" && "Community"}
          {activeTab === "share" && "Share Strategies"}
          {activeTab === "account" && "Account Settings"}
          {activeTab === "billing" && "Billing"}
        </Title>
      </FlexSection>
      <ButtonGroup>
        <Button variant="outline" size="sm">
          Help
        </Button>
        <Button size="sm">New Strategy</Button>
      </ButtonGroup>
    </HeaderStyled>
  );
}