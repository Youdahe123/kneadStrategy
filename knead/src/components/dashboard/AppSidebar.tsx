import styled from "styled-components";
import {
  BarChart3,
  BookOpen,
  Code2,
  CreditCard,
  History,
  LineChart,
  Settings,
  Share2,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from "@/components/ui/sidebar";

const StyledSidebar = styled(Sidebar)`
  border-right: 1px solid ${({ theme }) => theme.borderColor};
`;

const StyledSidebarHeader = styled(SidebarHeader)`
  display: flex;
  height: 3.5rem;
  align-items: center;
  border-bottom: 1px solid ${({ theme }) => theme.borderColor};
  padding: 0 1rem;
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
`;

const LogoIcon = styled.img.attrs({
  src: "/assets/kneadlogo.jpeg",
  alt: "Knead Logo",
})`
  width: 24px;
  height: 24px;
`;

const StyledSidebarFooter = styled(SidebarFooter)`
  border-top: 1px solid ${({ theme }) => theme.borderColor};
  padding: 1rem;
`;

const FooterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AvatarImage = styled.img`
  border-radius: 50%;
  width: 2rem;
  height: 2rem;
`;

const FooterTextContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;

const UserPlan = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.muted};
`;

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AppSidebar({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
}: SidebarProps) {
  return (
    <StyledSidebar style={{ display: isOpen ? "block" : "none" }}>
      <StyledSidebarHeader>
        <LogoLink to="/dashboard" onClick={() => setIsOpen(!isOpen)}>
          <LogoIcon />
        </LogoLink>
      </StyledSidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "strategy-builder"}
                  onClick={() => setActiveTab("strategy-builder")}
                  tooltip="Strategy Builder"
                >
                  <Code2 size={16} />
                  <span>Strategy Builder</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "backtesting"}
                  onClick={() => setActiveTab("backtesting")}
                  tooltip="Backtesting"
                >
                  <History size={16} />
                  <span>Backtesting</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "pre-built"}
                  onClick={() => setActiveTab("pre-built")}
                  tooltip="Pre-Built Strategies"
                >
                  <BookOpen size={16} />
                  <span>Pre-Built Strategies</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Social</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "community"}
                  onClick={() => setActiveTab("community")}
                  tooltip="Community"
                >
                  <Users size={16} />
                  <span>Community</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "share"}
                  onClick={() => setActiveTab("share")}
                  tooltip="Share Strategies"
                >
                  <Share2 size={16} />
                  <span>Share Strategies</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "account"}
                  onClick={() => setActiveTab("account")}
                  tooltip="Account Settings"
                >
                  <Settings size={16} />
                  <span>Account Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "billing"}
                  onClick={() => setActiveTab("billing")}
                  tooltip="Billing"
                >
                  <CreditCard size={16} />
                  <span>Billing</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <StyledSidebarFooter>
        <FooterContainer>
          <AvatarImage src="/placeholder-user.jpg" alt="User avatar" />
          <FooterTextContainer>
            <UserName>John Doe</UserName>
            <UserPlan>Pro Plan</UserPlan>
          </FooterTextContainer>
        </FooterContainer>
      </StyledSidebarFooter>
    </StyledSidebar>
  );
}