import {
  BookOpen,
  ChevronDown,
  Code2,
  CreditCard,
  History,
  LogOut,
  Puzzle,
  Share,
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
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";

interface SidebarProps {
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AppSidebar({
  setActiveTab,
  isOpen,
  setIsOpen,
}: SidebarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth0();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout({ logoutParams: { returnTo: window.location.origin } });
      navigate({ to: "/login" });
    } catch (error) {
      console.error("Error signing out: ", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const getInitials = () => {
    if (!user?.name) return "U";
    return user.name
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
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/strategy-builder"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("strategy-builder")}
                  >
                    <Code2 className="h-4 w-4" />
                    <span>Strategy Builder</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/backtesting"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("backtesting")}
                  >
                    <History className="h-4 w-4" />
                    <span>Backtesting</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/trade"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("trade")}
                  >
                    <TrendingUp className="h-4 w-4" />
                    <span>Trade</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/block-trading"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("block-trading")}
                  >
                    <Puzzle className="h-4 w-4" />
                    <span>Block Trading</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/pre-built"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("pre-built")}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Pre-Built Strategies</span>
                  </Link>
                </div>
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
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/community"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("community")}
                  >
                    <Users className="h-4 w-4" />
                    <span>Community</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/share"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("share")}
                  >
                    <Share className="h-4 w-4" />
                    <span>Share Strategies</span>
                  </Link>
                </div>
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
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/account"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("account")}
                  >
                    <User className="h-4 w-4" />
                    <span>Account Settings</span>
                  </Link>
                </div>
                <div className="p-2 hover:bg-accent rounded-md">
                  <Link
                    to="/dashboard/billing"
                    className="flex items-center gap-2"
                    onClick={() => handleTabClick("billing")}
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Billing</span>
                  </Link>
                </div>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="w-full appearance-none bg-transparent border-none p-0 m-0 cursor-pointer">
              <SidebarMenuButton className="w-full">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user?.picture}
                      alt={user?.name || "User"}
                    />
                    <AvatarFallback>{getInitials()}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{user?.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {user?.email}
                    </span>
                  </div>
                </div>
              </SidebarMenuButton>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link
                to="/dashboard/account"
                className="flex items-center gap-2"
                onClick={() => handleTabClick("account")}
              >
                <User className="h-4 w-4" />
                <span>Account Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="flex items-center gap-2 text-destructive focus:text-destructive"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              <LogOut className="h-4 w-4" />
              <span>{isLoggingOut ? "Signing out..." : "Sign out"}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
