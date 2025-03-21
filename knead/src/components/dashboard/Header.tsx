import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

interface HeaderProps {
  activeTab: string;
  setIsOpen: (open: boolean) => void; // Prop to toggle sidebar
}

export default function Header({ activeTab, setIsOpen }: HeaderProps) {
  return (
    <header className="flex h-14 items-center gap-4 border-b border-gray-200 dark:border-gray-700 bg-gray-200/40 px-6">
      <SidebarTrigger
        className="cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      />
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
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
