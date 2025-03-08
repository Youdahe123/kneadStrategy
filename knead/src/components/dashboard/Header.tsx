import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"

interface HeaderProps {
  activeTab: string
}

export default function Header({ activeTab }: HeaderProps) {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-6">
      <SidebarTrigger />
      <div className="flex-1">
        <h1 className="text-lg font-semibold">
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
        <Button variant="outline" size="sm">
          Help
        </Button>
        <Button size="sm">New Strategy</Button>
      </div>
    </header>
  )
}