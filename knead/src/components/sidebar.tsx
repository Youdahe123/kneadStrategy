import {
  BookOpen,
  ChevronDown,
  Code2,
  CreditCard,
  History,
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
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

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
    <Sidebar className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="flex h-16 items-center justify-center border-b border-sidebar-border">
        <Link
          className="flex items-center gap-2 font-semibold text-sidebar-foreground no-underline"
          to="/dashboard"
          onClick={() => setIsOpen(!isOpen)}
        >
          <img
            src="/assets/kneadlogo.jpeg"
            alt="Knead Logo"
            width={32}
            height={32}
            className="rounded-sm"
          />

          <span className="text-lg font-medium">Knead</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="overflow-x-hidden">
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="text-sidebar-foreground hover:text-sidebar-foreground">
                Platform
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="text-sidebar-foreground hover:text-sidebar-foreground">
                Social
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger className="text-sidebar-foreground hover:text-sidebar-foreground">
                Account
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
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
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <img
            className="rounded-full size-8"
            src="/assets/placeholder-user.png"
            alt="User avatar"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">
              John Doe
            </span>
            <span className="text-xs text-muted-foreground">Pro Plan</span>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
