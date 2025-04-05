import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/ui/mode-toggle";
import MarketStatus from "../ui/market-status";
import { TestJWT } from "@/components/TestJWT";


export default function Navbar() {
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b border-border bg-sidebar px-6">
      <SidebarTrigger className="cursor-pointer" />
      <div className="flex items-center gap-4">
        <TestJWT />
        <ModeToggle />
        <Button variant="ghost" size="sm">
          Help
        </Button>
        <div className="flex items-center gap-4">
          <MarketStatus />
          <Button variant="outline" size="sm">
            New Strategy
          </Button>
        </div>
      </div>
    </header>
  );
}
