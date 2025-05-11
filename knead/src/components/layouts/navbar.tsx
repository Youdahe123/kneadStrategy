import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/components/ui/mode-toggle";
import MarketStatus from "../ui/market-status";
import { TestJWT } from "@/components/TestJWT";
import { KycStatus } from "@/features/auth/components/kyc/KycStatus";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Shield } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-14 items-center justify-between gap-4 border-b border-border bg-sidebar px-6">
      <SidebarTrigger className="cursor-pointer" />
      <div className="flex items-center gap-4">
        <TestJWT />

        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2"
            >
              <Shield className="h-4 w-4" />
              KYC Status
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>KYC Verification Status</DialogTitle>
              <DialogDescription>
                View your current KYC verification status and any pending
                requirements.
              </DialogDescription>
            </DialogHeader>
            <KycStatus />
          </DialogContent>
        </Dialog>
        <div className="flex items-center gap-4">
          <MarketStatus />
          <Button variant="outline" size="sm">
            New Strategy
          </Button>
        </div>
        <ModeToggle />
      </div>
    </header>
  );
}
