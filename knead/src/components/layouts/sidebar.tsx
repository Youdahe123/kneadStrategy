import {
  BookOpen,
  ChevronDown,
  Code2,
  CreditCard,
  History,
  LogOut,
  Puzzle,
  Settings,
  Share2,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { FirebaseAuthError } from "@/types/firebase";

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
  const navigate = useNavigate();
  const { currentUser, logOut } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logOut();
      navigate({ to: "/login" });
    } catch (error) {
      const firebaseError = error as FirebaseAuthError;
      console.error("Error signing out: ", firebaseError);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const getInitials = () => {
    if (!currentUser?.displayName) return "U";
    return currentUser.displayName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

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
                    <Link
                      to="/dashboard/strategy-builder"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "strategy-builder"}
                        onClick={() => handleTabClick("strategy-builder")}
                        tooltip="Strategy Builder"
                      >
                        <Code2 size={16} />
                        <span>Strategy Builder</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/trade"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "trade"}
                        onClick={() => handleTabClick("trade")}
                        tooltip="Trading"
                      >
                        <TrendingUp size={16} />
                        <span>Trading</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/block-trading"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "block-trading"}
                        onClick={() => handleTabClick("block-trading")}
                        tooltip="Block trading"
                      >
                        <Puzzle size={16} />
                        <span>Block Trading</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/backtesting"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "backtesting"}
                        onClick={() => handleTabClick("backtesting")}
                        tooltip="Backtesting"
                      >
                        <History size={16} />
                        <span>Backtesting</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/pre-built"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "pre-built"}
                        onClick={() => handleTabClick("pre-built")}
                        tooltip="Pre-Built Strategies"
                      >
                        <BookOpen size={16} />
                        <span>Pre-Built Strategies</span>
                      </SidebarMenuButton>
                    </Link>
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
                    <Link
                      to="/dashboard/community"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "community"}
                        onClick={() => handleTabClick("community")}
                        tooltip="Community"
                      >
                        <Users size={16} />
                        <span>Community</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/share"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "share"}
                        onClick={() => handleTabClick("share")}
                        tooltip="Share Strategies"
                      >
                        <Share2 size={16} />
                        <span>Share Strategies</span>
                      </SidebarMenuButton>
                    </Link>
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
                    <Link
                      to="/dashboard/account"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "account"}
                        onClick={() => handleTabClick("account")}
                        tooltip="Account Settings"
                      >
                        <Settings size={16} />
                        <span>Account Settings</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link
                      to="/dashboard/billing"
                      style={{ width: "100%", textDecoration: "none" }}
                    >
                      <SidebarMenuButton
                        isActive={activeTab === "billing"}
                        onClick={() => handleTabClick("billing")}
                        tooltip="Billing"
                      >
                        <CreditCard size={16} />
                        <span>Billing</span>
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div>
              <Button
                variant="ghost"
                className="w-full flex items-center justify-start gap-2 px-2 py-1.5 h-auto hover:bg-sidebar-foreground/5"
              >
                <Avatar className="h-8 w-8 border border-border">
                  {currentUser?.photoURL ? (
                    <AvatarImage src={currentUser.photoURL} alt="User avatar" />
                  ) : null}
                  <AvatarFallback>{getInitials()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium text-sidebar-foreground">
                    {currentUser?.displayName || "User"}
                  </span>
                  <span className="text-xs text-muted-foreground truncate max-w-32">
                    {currentUser?.email}
                  </span>
                </div>
                <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem
              onClick={() => {
                navigate({ to: "/dashboard/account" });
                setActiveTab("account");
              }}
            >
              <User className="mr-2 h-4 w-4" />
              <span>My Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigate({ to: "/dashboard/account" });
                setActiveTab("account");
              }}
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>Account Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
