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

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function AppSidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <Sidebar className="border-r">
      <SidebarHeader className="flex h-14 items-center border-b px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <LineChart className="h-6 w-6 text-primary" />
          <span>TradingAI</span>
        </Link>
      </SidebarHeader>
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
                  <Code2 className="h-4 w-4" />
                  <span>Strategy Builder</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "backtesting"}
                  onClick={() => setActiveTab("backtesting")}
                  tooltip="Backtesting"
                >
                  <History className="h-4 w-4" />
                  <span>Backtesting</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "pre-built"}
                  onClick={() => setActiveTab("pre-built")}
                  tooltip="Pre-Built Strategies"
                >
                  <BookOpen className="h-4 w-4" />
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
                  <Users className="h-4 w-4" />
                  <span>Community</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "share"}
                  onClick={() => setActiveTab("share")}
                  tooltip="Share Strategies"
                >
                  <Share2 className="h-4 w-4" />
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
                  <Settings className="h-4 w-4" />
                  <span>Account Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activeTab === "billing"}
                  onClick={() => setActiveTab("billing")}
                  tooltip="Billing"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Billing</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <div className="flex items-center gap-2">
          <img
            src="/placeholder-user.jpg"
            alt="User avatar"
            className="rounded-full w-8 h-8"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Pro Plan</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}