import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/mode-toggle";

interface HeaderProps {
  activeTab: string;
}

export default function Navbar({ activeTab }: HeaderProps) {
  return (
    <header className="flex h-14 items-center gap-4 border-b border-border bg-sidebar px-6">
      <SidebarTrigger className="cursor-pointer" />
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-foreground">
          {activeTab === "strategy-builder" && "Strategy Builder"}
          {activeTab === "backtesting" && "Backtesting"}
          {activeTab === "pre-built" && "Pre-Built Strategies"}
          {activeTab === "community" && "Community"}
          {activeTab === "share" && "Share Strategies"}
          {activeTab === "account" && "Account Settings"}
          {activeTab === "billing" && "Billing"}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <Button variant="ghost" size="sm">
          Help
        </Button>
        <Button variant="outline" size="sm">
          New Strategy
        </Button>
      </div>
    </header>
  );
}
