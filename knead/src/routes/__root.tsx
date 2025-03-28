import { Outlet, createRootRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/context/theme-provider";
import { AuthProvider } from "@/features/auth/hooks/useAuth";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AuthProvider>
        <div className="min-h-screen">
          <Outlet />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}
