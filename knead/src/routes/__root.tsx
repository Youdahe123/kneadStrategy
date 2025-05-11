import { createRootRoute, Outlet } from "@tanstack/react-router";
import { ThemeProvider } from "@/context/theme-provider";
import { Auth0ProviderWithNavigate } from "@/context/auth0-provider";

export const Route = createRootRoute({
  component: () => {
    return (
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Auth0ProviderWithNavigate>
          <div className="min-h-screen">
            <Outlet />
          </div>
        </Auth0ProviderWithNavigate>
      </ThemeProvider>
    );
  },
});
